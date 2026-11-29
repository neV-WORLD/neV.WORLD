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

Le portail public est actuellement un **Render Static Site**. Son frontend présente l'écosystème et assure la navigation. Il ne lance pas le serveur Node.js de neV.ID.

- **Frontend du portail :** index.html, style.css, script.js et contenus publics.
- **Backend neV.ID :** service Node.js distinct, chargé de vérifier les sessions et de fournir les fonctions serveur prévues.
- **neV.ID :** module interne d'identité, et non projet indépendant.
- **Applications :** chaque projet conserve son backend et ses données métier selon ses besoins.

La présence de code backend dans le dépôt ne signifie pas que ses routes sont actives sur le portail public. La prévisualisation neV.ID est un service distinct et ne doit pas être considérée comme une authentification de production tant que Clerk et les tests réels ne sont pas validés.

## Documentation

- [Guide d'utilisation](GUIDE.md)
- [Architecture et responsabilités Frontend / Backend](docs/FRONTEND-BACKEND-NEV-WORLD.md)
- [Architecture technique](ARCHITECTURE.md)
- [Module neV.ID](modules/neV.ID/README.md)

## Déploiement du portail public

Le portail est documenté comme Render Static Site :
- branche : main ;
- répertoire racine : racine du dépôt ;
- aucune commande de build nécessaire pour les fichiers statiques actuels ;
- répertoire publié : . .

Ne pas transformer ce service en Web Service Node.js sans migration explicite et vérification des paramètres de déploiement.

## État et limites

Cette documentation distingue l'architecture actuelle de la cible. Elle ne certifie pas l'état opérationnel des services externes. La configuration Clerk, les tests réels de neV.ID, le raccordement des applications et la validation de la sécurité restent des étapes séparées.
