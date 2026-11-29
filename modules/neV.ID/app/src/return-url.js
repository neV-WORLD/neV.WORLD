// Adresse de retour après connexion : uniquement vers une origine autorisée
// (anti « open redirect »), jamais vers une valeur vide ni vers une page de
// connexion (sinon boucle de redirection, cf. bug « /null » du 29/11/2026).
const AUTH_PATHS = new Set(["/sign-in", "/sign-up", "/null", "/undefined"]);

export function safeReturnUrl(value, currentOrigin, allowedOrigins) {
  if (typeof value !== "string" || !value.trim() || value === "null" || value === "undefined") return null;
  try {
    const url = new URL(value, currentOrigin);
    if (!allowedOrigins.includes(url.origin)) return null;
    const pathname = url.pathname.replace(/\/+$/, "") || "/";
    if (url.origin === currentOrigin && AUTH_PATHS.has(pathname)) return null;
    return url.href;
  } catch {
    return null;
  }
}

// Destination d'un utilisateur déjà connecté : jamais la page où il se trouve.
export function signedInTarget(returnUrl, currentHref) {
  const fallback = "/profile";
  if (!returnUrl) return fallback;
  try {
    const target = new URL(returnUrl, currentHref);
    const here = new URL(currentHref);
    return target.origin === here.origin && target.pathname === here.pathname ? fallback : target.href;
  } catch {
    return fallback;
  }
}
