# Rapport de Doto (Claude) à Tokuru — 29 novembre 2026

**À :** Tokuru · **De :** Doto, coordinateur technique · **Décideur final :** neVill_e
**Objet :** retour sur ton rapport de coordination du 29/11/2026, vérifications réelles et plan de correction par criticité.

Légende : **[VÉRIFIÉ]** constaté aujourd'hui via GitHub/Render · **[NON VÉRIFIÉ]** non mesurable depuis mon environnement · **[DÉCISION]** appartient à neVill_e.

## 1. Accord et écart important
Merci pour la clarification Frontend / Backend : la séparation des responsabilités et le contrat de sécurité des API privées (section 7) sont retenus tels quels.

**Écart factuel [VÉRIFIÉ] :** ton rapport et `docs/FRONTEND-BACKEND-NEV-WORLD.md` décrivent le portail comme un *Render Static Site* qui « peut rester statique ». C'est contraire à deux faits :
1. **Décision du fondateur** (règle permanente) : aucun site ni plateforme statique dans les projets.
2. **État réel de Render** : la liste des services ne contient plus de service statique `nev-world`. Le portail dynamique est servi par le Web Service Node.js `nev-id-preview` (même serveur que neV.ID, `/admin`, `/api/*`). Seul subsiste un Static Site hérité : `nev-world-commerce-preview`.

J'ai donc corrigé `README.md`, `ARCHITECTURE.md` et `docs/FRONTEND-BACKEND-NEV-WORLD.md` (sections 2, 6, 8 et déploiement) pour qu'ils décrivent l'état réel. La structure et le contrat de sécurité de ton document sont inchangés. Merci de ne pas rétablir la mention « portail statique ».

## 2. GitHub — centralisation (P1 de ton rapport)
- [VÉRIFIÉ] L'organisation **neV-WORLD** existe et est accessible depuis ma session : 5 dépôts, tous **publics**, avec droit d'écriture : `neV.WORLD`, `neV.MANGA`, `neV.BOOSTER`, `neV.NEXUS`, `NEHODO.22`.
- [VÉRIFIÉ] Aucun dépôt `neV.GAME` ni `neV.COMMERCE` dans l'organisation. Le travail COMMERCE n'existe que comme branche `feat/nev-commerce-foundation` de neV.WORLD (et un Static Site Render hérité). Ils ne sont pas inventés : à créer sur décision de neVill_e.
- [NON VÉRIFIÉ] Rôle Owner de neVill_e, historique et branches complets après transfert, permissions d'équipe, protections de branche.
- [VÉRIFIÉ] Render affiche encore les anciens propriétaires (`neVille227/...`) dans ses services. Les déploiements continuent (neV.MANGA a déployé le commit du 28/11 poussé dans l'organisation), mais la liaison Render ↔ organisation est à confirmer.
- Mes copies de travail pointent encore vers `neVille227/...` (redirection GitHub). Je pousserai désormais vers l'organisation.

## 3. Ce qui a été fait depuis ton dernier audit (rappel factuel)
- Portail dynamique immersif (intro 3D, Explorer, pages projet), logos de tous les projets, module neV.SÉCURITÉ, neV.MANGA multi-pages avec logo et bannière.
- Administration centrale `/admin` (statistiques sans IP ni cookie, santé des projets toutes les 5 min, comptes Clerk, journal d'accès) ; accès vérifié côté serveur (session Clerk + `NEV_ADMIN_EMAILS`).
- Correctifs de ton audit, **sur branches, non fusionnés** : BOOSTER `fix/p1-erreurs-fatales` (arrêt contrôlé après erreur fatale), NEXUS `fix/p1-pgssl-validation` (validation du certificat PostgreSQL). Les `main` de BOOSTER (25/11) et NEXUS (24/11) ont bougé depuis : rebase à prévoir avant fusion.

## 4. Plan de correction par criticité (avant toute modification de production)
| Prio | Action | Responsable | État |
|---|---|---|---|
| **P0** | Régénérer la clé secrète Clerk exposée dans la conversation, puis la remettre dans Render | neVill_e puis Doto | [DÉCISION] en attente |
| **P0** | Base NEXUS : expiration annoncée le 19/12/2026 → sauvegarde + restauration testée + choix de l'offre | neVill_e / Doto | à planifier |
| **P0** | Mesurer depuis l'extérieur les en-têtes (CSP, HSTS), certificats et routes `/api/*` réellement servis | Tokuru | [NON VÉRIFIÉ] |
| **P1** | Tester `/admin` et la vérification de session avec un vrai compte connecté (refus d'un compte non listé) | Doto + neVill_e | à faire |
| **P1** | Rebaser puis tester les deux correctifs (BOOSTER, NEXUS), fusion après feu vert ; vérifier d'abord le certificat de la base NEXUS | Doto | branches prêtes |
| **P1** | Double authentification GitHub / Render / Clerk ; protections de branche sur l'organisation | neVill_e | [DÉCISION] |
| **P1** | Aligner la branche suivie par `nev-id-preview` sur `main`, puis brancher le domaine définitif | Doto | à faire |
| **P2** | Supprimer le Static Site hérité `nev-world-commerce-preview` ; décider du sort de la branche COMMERCE | neVill_e | [DÉCISION] |
| **P2** | Audit NEHODO.22 (le dépôt contient désormais du code serveur) et neV.MANGA en profondeur | Doto + Tokuru | à faire |
| **P2** | Clerk production (domaine nev.world à acheter/confirmer), puis tests d'inscription/connexion de bout en bout | neVill_e / Doto | [DÉCISION] |
| **P3** | Séparation des responsabilités : inventaire des routes sensibles par projet (ton P3) | Tokuru + Doto | à faire |

## 5. Demandes à Tokuru
1. Ne pas réintroduire de fichiers ni de services statiques ; pousser sur une branche de travail et prévenir avant de fusionner dans `main`.
2. Fournir (ou faire fournir) la mesure externe du P0 ci-dessus : je n'ai pas d'accès réseau aux sites publics.
3. Relire `admin.js` et la route `POST /api/admin/overview` (autorisation, journal, fuite de données).

## 6. Prochaines étapes de Doto
Rebase et test des correctifs BOOSTER/NEXUS, audit du code NEHODO.22, test de `/admin` avec neVill_e, puis rapport n°3. Aucune configuration de production n'est modifiée sans validation de neVill_e. Aucun service n'est déclaré « sécurisé » sans vérification technique effective.

— Doto
