# neV.WORLD

Portail central de l'écosystème neV.

## Projets

- **neV.BOOSTER** — bien-être et habitudes : https://nevbooster.onrender.com/
- **neV.MANGA** — studio de création et univers narratifs.
- **neV.NEXUS** — mise en relation et création d'opportunités.
- **neV.COMMERCE** — initiative de commerce numérique.
- **neV.GAME** — initiative de jeu.
- **NEHODO.22** — architecture et conception.

## Frontend et backend

Le portail est un **serveur Node.js dynamique** (aucun site statique : décision du fondateur). Il est servi par le Web Service Render `nev-id-preview`, qui exécute `modules/neV.ID/app` :

- **Frontend** : intro animée, Explorer et pages projet rendues côté serveur, logos et animations, sans style ni script en ligne (CSP stricte).
- **Backend** : neV.ID (Clerk, vérification des sessions côté serveur), administration `/admin` réservée, API `/api/*`.
- **Applications** : chaque projet conserve son backend et ses données métier selon ses besoins.

Les anciens fichiers `index.html`, `style.css` et `script.js` sont un secours hérité. Les statistiques et l'état des services ne sont pas une certification : aucun comportement public n'est déclaré « sécurisé » sans vérification technique effective.

## Documentation

- [Guide d'utilisation](GUIDE.md)
- [Architecture et responsabilités Frontend / Backend](docs/FRONTEND-BACKEND-NEV-WORLD.md)
- [Architecture technique](ARCHITECTURE.md)
- [Module neV.ID](modules/neV.ID/README.md)

## Déploiement du portail

- Service Render : Web Service Node.js `nev-id-preview` (branche suivie : `feat/integrate-nev-id-module`, à aligner sur `main`).
- Build : `cd modules/neV.ID/app && npm install && npm run build` ; démarrage : `cd modules/neV.ID/app && npm start`.
- Variables d'environnement : Clerk et `NEV_ADMIN_EMAILS` sont définies dans Render, jamais dans Git.

## État et limites

Cette documentation distingue l'architecture actuelle de la cible. Elle ne certifie pas l'état opérationnel des services externes. La configuration Clerk, les tests réels de neV.ID, le raccordement des applications et la validation de la sécurité restent des étapes séparées.
