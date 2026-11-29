# neV.WORLD — Architecture

## 1. Vision

neV.WORLD est le portail central de l'écosystème. Les applications conservent leurs fonctionnalités, leurs données métier et leurs règles d'accès propres.

**neV.ID est un module interne de neV.WORLD**, chargé de fournir l'identité commune aux applications autorisées. Il ne centralise pas automatiquement toutes les données ni tous les droits métier.

## 2. État actuellement documenté

- Portail public : https://nev-world.onrender.com
- Dépôt : neVille227/neV.WORLD, branche main.
- Hébergement du portail : Render Static Site.
- Fichiers principaux du portail : index.html, style.css et script.js.
- Module neV.ID : code frontend et serveur Node présents dans modules/neV.ID/app.
- Prévisualisation neV.ID : https://nev-id-preview.onrender.com, service distinct.
- Clerk : fournisseur retenu, mais configuration réelle et tests d'authentification à finaliser.
- Les applications neV.BOOSTER, neV.MANGA, neV.NEXUS, neV.COMMERCE, neV.GAME et NEHODO.22 gardent leurs responsabilités métier respectives.

Attention : le portail Render de type Static Site ne lance pas le serveur Node de neV.ID. La présence de routes API dans le dépôt ne prouve donc pas qu'elles sont disponibles sur le portail public.

## 3. Frontend du portail

Le frontend est la couche visible par les visiteurs.

Responsabilités :
- accueil, Explorer, pages de présentation et navigation ;
- identité visuelle, responsive design, animations et transitions ;
- contenus publics et liens vers les applications ;
- formulaires et interactions d'interface ;
- affichage des résultats fournis par les API.

Fichiers :
- index.html : structure ;
- style.css : présentation ;
- script.js : interactions côté navigateur ;
- projects.json : catalogue éditorial public lorsqu'il est consommé par le portail.

Le frontend ne contient aucun secret, mot de passe, accès direct à une base privée ni décision finale d'autorisation.

## 4. Backend

Le backend est la couche serveur. Il :
- authentifie les sessions et jetons ;
- vérifie les permissions pour chaque ressource et opération ;
- expose les API et valide les entrées ;
- applique les règles métier ;
- accède aux bases de données et services externes ;
- journalise les opérations sensibles et les erreurs ;
- applique les protections HTTP, limites de débit et contrôles d'origine ;
- gère les tâches planifiées et notifications lorsque nécessaires.

Les clés secrètes et chaînes de connexion restent dans les variables d'environnement des services serveur.

## 5. Responsabilités de neV.ID

### Frontend neV.ID
- inscription, connexion et déconnexion ;
- profil et paramètres de compte ;
- affichage de l'état de session.

### Backend neV.ID
- vérification côté serveur des sessions Clerk ;
- identification du membre ;
- émission ou validation des informations d'identité nécessaires aux applications ;
- contrôle des origines autorisées ;
- gestion des opérations de compte prévues.

neV.ID confirme l'identité. Chaque application reste responsable de ses autorisations métier. Un compte connecté n'obtient pas automatiquement des droits administrateur.

## 6. Répartition par projet

| Projet | Frontend | Backend et données |
|---|---|---|
| neV.WORLD | Portail public, Explorer, navigation | API centrale limitée aux fonctions du portail et à l'administration autorisée |
| neV.ID | Interface de compte | Identité et vérification des sessions |
| neV.BOOSTER | Interface bien-être | Comptes et données métier Booster |
| neV.MANGA | Catalogue et lecture | Publication et gestion éditoriale privée si activées |
| neV.NEXUS | Mise en relation | Profils, opportunités et échanges |
| neV.COMMERCE | Catalogue et parcours d'achat | Prix de référence, commandes, stocks et paiements si activés |
| neV.GAME | Interface de jeu | Progression, résultats et données de jeu si nécessaires |
| NEHODO.22 | Présentation et offres | Comptes clients, commandes et documents privés si activés |
| SENTRA | Console de supervision | Collecte sécurisée des états, alertes et incidents |

SENTRA doit disposer d'accès dédiés, minimaux et journalisés. Il ne doit pas recevoir un accès universel aux données métier.

## 7. Architecture logique cible

Navigateur → Frontend public → API HTTPS du service concerné → authentification via neV.ID → autorisations propres au projet → logique métier → stockage du projet.

Les données métier restent isolées par application. Une base commune ne sera créée que si un besoin concret, un modèle de données et des règles d'accès ont été définis.

## 8. Sécurité minimale des API

Toute route privée doit :
1. vérifier la méthode et les entrées ;
2. authentifier la session côté serveur ;
3. autoriser explicitement l'action sur la ressource ;
4. valider les données ;
5. appliquer des limites et protections adaptées ;
6. journaliser les opérations sensibles sans secrets ;
7. retourner uniquement les données nécessaires.

## 9. Déploiement et précautions

- Le portail public peut rester un Render Static Site.
- Le backend neV.ID doit être hébergé comme service serveur distinct tant que son intégration n'est pas validée.
- La prévisualisation neV.ID ne doit pas être considérée comme une authentification de production.
- Ne pas remplacer les paramètres du Static Site par ceux d'un Web Service sans migration planifiée.
- Ne jamais déployer de secrets dans Git ou dans le bundle frontend.

## 10. Étapes suivantes

1. Vérifier le service Render neV.ID, sa branche et ses variables (sans afficher les valeurs secrètes).
2. Configurer Clerk en environnement de développement.
3. Tester inscription, connexion, déconnexion, profil et endpoints protégés.
4. Définir le contrat d'intégration neV.ID pour les applications.
5. Raccorder une application pilote sans supprimer son authentification existante.
6. Vérifier stockage durable, sauvegardes et restauration.
7. Étendre progressivement après validation.

## 11. Limites de cette documentation

Cette architecture décrit les responsabilités et la cible. Elle ne certifie pas que toutes les fonctions sont actives en production. Aucun code applicatif, service Render, secret, variable d'environnement ou configuration Clerk n'est modifié par cette documentation.
