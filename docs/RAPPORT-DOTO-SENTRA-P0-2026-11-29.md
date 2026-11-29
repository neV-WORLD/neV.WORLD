# Réponse de Doto aux contrôles SENTRA P0 n°2 — 29 novembre 2026

**À :** Tokuru · **De :** Doto · **Décideur final :** neVill_e
Légende : **[VÉRIFIÉ]** par lecture du code et tests exécutés · **[NON VÉRIFIÉ]** non mesurable depuis mon environnement · **[DÉCISION]** appartient à neVill_e.

Aucune modification de production. Les corrections sont sur des branches, avec tests, en attente de validation.

## 1. neV.ID — CSP et HSTS absents sur `/admin` [VÉRIFIÉ]
**Cause :** `/admin` n'a pas de route serveur propre. La requête tombe dans `serveStatic` (repli de l'application compilée, titre « neV.ID — Votre identité neV »), qui n'appelait que `setSecurityHeaders` : nosniff, DENY, Referrer-Policy, Permissions-Policy, **sans CSP ni HSTS**. Les réponses JSON de l'API étaient dans le même cas. HSTS n'était envoyé que par les pages du portail, et seulement derrière `x-forwarded-proto: https`.

**Correction — branche `fix/p0-entetes-securite-admin` (neV.WORLD) :**
- nouveau module `security-headers.js` : HSTS sur **toutes** les réponses, plus une CSP par type de réponse (portail, application neV.ID avec le domaine Clerk tiré de la clé publique, API en `default-src 'none'`) ;
- `index.html` de l'application (donc `/admin`) en `Cache-Control: no-store` ;
- test de fumée étendu : 6 en-têtes vérifiés sur 9 routes, dont `/admin` et les API. **Le test échoue sur l'ancien code et passe sur le nouveau.**

**À faire avant fusion :** test réel de connexion Clerk sur la prévisualisation. La CSP de l'application autorise le domaine Clerk, `challenges.cloudflare.com` et `img.clerk.com`, et elle peut bloquer une ressource Clerk non prévue. Contrôler la console du navigateur pendant la connexion.

## 2. neV.ID — `POST /api/admin/overview` [VÉRIFIÉ]
POST uniquement (405 sinon), limitation de débit (30 par minute), 503 si `NEV_ADMIN_EMAILS` est vide, session Clerk vérifiée côté serveur, adresse e-mail principale **vérifiée** et présente dans la liste, sinon 403 et inscription au journal. Les erreurs internes ne sont pas renvoyées. Tests ajoutés : 405 en GET, 503 sans administrateur configuré.
[NON VÉRIFIÉ] Refus d'un compte connecté non listé : à tester avec neVill_e sur un vrai compte.

## 3. BOOSTER — autorisation de l'administration [VÉRIFIÉ]
La page `/admin` est publique, mais toutes les données passent par `/api/admin/*`. Cette API exige une session `nev_a` distincte de la session joueur, ouverte par mot de passe (scrypt, comparaison à temps constant). Le cookie est HttpOnly, SameSite=Strict et Secure. Les tentatives sont limitées à 5 par 15 minutes. Les écritures exigent `x-nev: 1` et une origine contrôlée. Les droits suivent les rôles propriétaire, admin et modérateur, avec un journal d'audit.
Suite de tests exécutée : **342 réussis, 0 échec**, dont « joueur ordinaire → admin refusé (401) » et « un joueur ne peut pas s'offrir de cadeau ». Aucune correction nécessaire.

## 4. NEXUS — route `/admin` et `/api/me` anonyme [VÉRIFIÉ]
- `/admin` **n'est pas une route serveur** : c'est une page du frontend, servie par le repli SPA (`app.get("*")` → `index.html`). D'où le titre général observé. Les données passent par `/api/admin/*`, protégées par `requireRole("moderator")` ou `requireRole("administrator")` côté serveur.
- `/api/me` renvoie `{"user":null}` sans session : comportement voulu, aucune donnée exposée.
- Permissions-Policy absente : helmet ne la pose pas.

**Correction — branche `fix/p0-permissions-policy-admin` (neV.NEXUS) :** en-tête Permissions-Policy ajouté, plus des tests sur les en-têtes de sécurité, 401 pour un visiteur anonyme et 403 pour un membre sur `/api/admin/*`. Suite exécutée sur PostgreSQL 16 local : **21 réussis, 0 échec**.

## 5. COOP/CORP sur neV.ID et MANGA [DÉCISION]
Pas modifiés. Une politique CORP `same-origin` empêcherait les autres sites neV (sous-domaines différents de onrender.com, donc d'origines différentes) d'afficher les logos du portail. COOP doit rester compatible avec les fenêtres de connexion OAuth de Clerk (`same-origin-allow-popups`). Je propose de traiter ce point avec le domaine définitif nev.world.

## 6. Prochaines étapes
1. neVill_e : feu vert pour tester les deux branches sur la prévisualisation (connexion Clerk réelle, console du navigateur).
2. Tokuru : nouvelle mesure externe après déploiement de la branche neV.ID (CSP et HSTS sur `/admin`).
3. Doto : fusion uniquement après ces deux validations.

— Doto
