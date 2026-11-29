// En-têtes de sécurité communs à toutes les réponses du serveur neV.ID / portail.
// Objectif : aucune route (pages, application neV.ID, /admin, API) ne doit sortir
// sans CSP ni HSTS.

export const HSTS_VALUE = "max-age=31536000; includeSubDomains";

// Pages du portail rendues côté serveur : aucune ressource externe hors Google Fonts.
export const PORTAL_CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' https://fonts.googleapis.com",
  "font-src https://fonts.gstatic.com",
  "img-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

// Réponses JSON de l'API : rien ne doit être chargé ni exécuté.
export const API_CSP = "default-src 'none'; frame-ancestors 'none'";

// Domaine Frontend API de Clerk, encodé dans la clé publique (pk_test_/pk_live_ + base64("domaine$")).
export function clerkFrontendApiFromKey(publishableKey) {
  const match = /^pk_(test|live)_([A-Za-z0-9+/=_-]+)$/.exec(String(publishableKey || "").trim());
  if (!match) return null;
  try {
    const decoded = Buffer.from(match[2], "base64").toString("utf-8");
    const domain = decoded.replace(/\$$/, "");
    return /^[a-z0-9.-]+\.[a-z]{2,}$/i.test(domain) ? domain.toLowerCase() : null;
  } catch {
    return null;
  }
}

// Application neV.ID (connexion, compte, /admin) : Clerk charge son interface et
// ses appels depuis son Frontend API, injecte des styles et peut afficher le
// contrôle anti-robot Cloudflare. Liste fondée sur la CSP recommandée par Clerk.
export function buildAccountCsp(publishableKey) {
  const fapi = clerkFrontendApiFromKey(publishableKey);
  const clerk = fapi ? ` https://${fapi}` : "";
  return [
    "default-src 'self'",
    `script-src 'self'${clerk} https://challenges.cloudflare.com`,
    `connect-src 'self'${clerk}`,
    "img-src 'self' data: https://img.clerk.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' data: https://fonts.gstatic.com",
    "worker-src 'self' blob:",
    "frame-src 'self' https://challenges.cloudflare.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ");
}

// En-têtes de base, posés sur TOUTES les réponses. HSTS est envoyé partout :
// les navigateurs l'ignorent en HTTP simple, il ne peut donc pas casser le local.
export function setBaseSecurityHeaders(response) {
  response.setHeader("Strict-Transport-Security", HSTS_VALUE);
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  response.setHeader("X-Frame-Options", "DENY");
  response.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
}
