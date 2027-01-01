import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import net from "node:net";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { buildAccountCsp, clerkFrontendApiFromKey } from "./security-headers.js";
import { safeReturnUrl, signedInTarget } from "./src/return-url.js";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));

function findFreePort() {
  return new Promise((resolve, reject) => {
    const probe = net.createServer();
    probe.once("error", reject);
    probe.listen(0, "127.0.0.1", () => {
      const address = probe.address();
      if (!address || typeof address === "string") {
        probe.close();
        reject(new Error("Unable to obtain a free TCP port."));
        return;
      }
      const { port } = address;
      probe.close((error) => error ? reject(error) : resolve(port));
    });
  });
}

// Tests unitaires de la CSP de l'application neV.ID.
{
  const fakeKey = "pk_test_" + Buffer.from("exemple-12.clerk.accounts.dev$").toString("base64");
  assert.equal(clerkFrontendApiFromKey(fakeKey), "exemple-12.clerk.accounts.dev");
  assert.equal(clerkFrontendApiFromKey("pk_test_!!!"), null);
  assert.equal(clerkFrontendApiFromKey(""), null);
  const csp = buildAccountCsp(fakeKey);
  assert.match(csp, /script-src 'self' https:\/\/exemple-12\.clerk\.accounts\.dev https:\/\/challenges\.cloudflare\.com/);
  assert.match(csp, /connect-src 'self' https:\/\/exemple-12\.clerk\.accounts\.dev/);
  assert.doesNotMatch(buildAccountCsp(""), /undefined|null/);
}

// Adresse de retour : plus jamais de boucle vers « /null » (bug du 29/11/2026).
{
  const o = "https://nev-id-preview.onrender.com", allowed = [o, "https://nev.world"];
  assert.equal(safeReturnUrl(null, o, allowed), null);
  assert.equal(safeReturnUrl("null", o, allowed), null);
  assert.equal(safeReturnUrl("", o, allowed), null);
  assert.equal(safeReturnUrl("/null", o, allowed), null);
  assert.equal(safeReturnUrl("/sign-in", o, allowed), null);
  assert.equal(safeReturnUrl("https://evil.example/x", o, allowed), null);
  assert.equal(safeReturnUrl("/admin", o, allowed), o + "/admin");
  assert.equal(safeReturnUrl("https://nev.world/", o, allowed), "https://nev.world/");
  assert.equal(signedInTarget(null, o + "/null"), "/profile");
  assert.equal(signedInTarget(o + "/null", o + "/null"), "/profile");
  assert.equal(signedInTarget(o + "/admin", o + "/sign-in"), o + "/admin");
}

const port = await findFreePort();
const baseUrl = `http://127.0.0.1:${port}`;
const child = spawn(process.execPath, ["server.js"], {
  cwd: currentDirectory,
  env: {
    ...process.env,
    PORT: String(port),
    VITE_CLERK_PUBLISHABLE_KEY: "",
    CLERK_SECRET_KEY: "",
    NEV_ID_AUTHORIZED_PARTIES: "",
  },
  stdio: ["ignore", "pipe", "pipe"],
});

let serverOutput = "";
child.stdout.on("data", (chunk) => { serverOutput += chunk.toString(); });
child.stderr.on("data", (chunk) => { serverOutput += chunk.toString(); });

async function waitForServer() {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    if (child.exitCode !== null) {
      throw new Error(`neV.ID server exited unexpectedly.\n${serverOutput}`);
    }

    try {
      const response = await fetch(`${baseUrl}/api/health`, {
        signal: AbortSignal.timeout(800),
      });
      if (response.ok) return;
    } catch {
      // The server may still be starting.
    }

    await delay(100);
  }

  throw new Error(`neV.ID server did not become ready.\n${serverOutput}`);
}

try {
  await waitForServer();

  const healthResponse = await fetch(`${baseUrl}/api/health`);
  const health = await healthResponse.json();
  assert.equal(healthResponse.status, 200);
  assert.equal(health.service, "neV.ID");
  assert.equal(health.authenticationConfigured, false);

  const spaResponse = await fetch(`${baseUrl}/profile`);
  assert.equal(spaResponse.status, 200);
  assert.match(spaResponse.headers.get("content-type") || "", /text\/html/);
  assert.match(await spaResponse.text(), /neV\.ID/);

  const wrongMethodResponse = await fetch(`${baseUrl}/api/me`);
  assert.equal(wrongMethodResponse.status, 405);

  const unconfiguredAuthResponse = await fetch(`${baseUrl}/api/me`, {
    method: "POST",
    headers: {
      Origin: baseUrl,
      Accept: "application/json",
    },
  });
  assert.equal(unconfiguredAuthResponse.status, 503);
  const unconfiguredAuth = await unconfiguredAuthResponse.json();
  assert.equal(unconfiguredAuth.error, "AUTH_NOT_CONFIGURED");

  const unknownApiResponse = await fetch(`${baseUrl}/api/not-found`);
  assert.equal(unknownApiResponse.status, 404);

  // Contrat HTTP de /api/projects : lecture publique, méthodes limitées et réponse JSON non mise en cache.
  const projectsResponse = await fetch(`${baseUrl}/api/projects`);
  assert.equal(projectsResponse.status, 200);
  assert.match(projectsResponse.headers.get("content-type") || "", /application\\/json/);
  assert.equal(projectsResponse.headers.get("cache-control"), "no-store");
  const projectsPayload = await projectsResponse.json();
  assert.ok(Array.isArray(projectsPayload.projects));

  const projectsHeadResponse = await fetch(`${baseUrl}/api/projects`, { method: "HEAD" });
  assert.equal(projectsHeadResponse.status, 200);
  assert.equal(await projectsHeadResponse.text(), "");

  const projectsPostResponse = await fetch(`${baseUrl}/api/projects`, { method: "POST" });
  assert.equal(projectsPostResponse.status, 405);
  assert.equal((await projectsPostResponse.json()).error, "METHOD_NOT_ALLOWED");

  // En-têtes de sécurité : aucune route ne doit sortir sans CSP ni HSTS (contrôle SENTRA P0).
  for (const route of ["/", "/explorer", "/admin", "/profile", "/sign-in", "/compte.html", "/portal.css", "/api/health", "/api/projects", "/api/not-found"]) {
    const res = await fetch(`${baseUrl}${route}`);
    for (const header of ["content-security-policy", "strict-transport-security", "x-frame-options", "x-content-type-options", "referrer-policy", "permissions-policy"]) {
      assert.ok(res.headers.get(header), `${route} : en-tête ${header} manquant`);
    }
    assert.match(res.headers.get("content-security-policy"), /frame-ancestors 'none'/, `${route} : frame-ancestors`);
  }
  const adminPage = await fetch(`${baseUrl}/admin`);
  assert.equal(adminPage.headers.get("cache-control"), "no-store");
  assert.doesNotMatch(await adminPage.text(), /NEV_ADMIN_EMAILS|CLERK_SECRET_KEY/);

  // /api/admin/overview : POST uniquement, et refus sans configuration d'administrateur.
  assert.equal((await fetch(`${baseUrl}/api/admin/overview`)).status, 405);
  const adminApi = await fetch(`${baseUrl}/api/admin/overview`, { method: "POST", headers: { Origin: baseUrl } });
  assert.equal(adminApi.status, 503);
  assert.equal((await adminApi.json()).error, "ADMIN_NOT_CONFIGURED");

  console.log("neV.ID smoke tests passed: health, SPA fallback, API methods and unconfigured-auth safety.");
} finally {
  child.kill("SIGTERM");
  await Promise.race([
    new Promise((resolve) => child.once("exit", resolve)),
    delay(3000),
  ]);
  if (child.exitCode === null) child.kill("SIGKILL");
}
