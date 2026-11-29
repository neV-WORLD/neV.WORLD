# neV.WORLD — séparation Frontend / Backend

**Statut :** clarification documentaire de l'architecture cible et de l'état observé.

## 1. Règle fondamentale

- **Frontend :** présente l'information, affiche l'interface et recueille les actions de l'utilisateur.
- **Backend :** applique les règles métier, vérifie l'identité et les permissions, traite les données et communique avec les services externes.
- **Base de données :** conserve les données nécessaires de manière durable.
- **neV.ID :** fournit l'identité commune ; il ne remplace pas les backends métier des applications.
- **SENTRA :** supervise la sécurité et l'état de l'écosystème ; il ne doit pas devenir un accès universel non contrôlé.

Une donnée ou une décision sensible ne doit jamais être protégée uniquement par du code frontend.

## 2. Frontend du portail neV.WORLD

Le frontend du portail est public. Il est rendu par le serveur Node.js du portail : aucun site statique (décision du fondateur).

Responsabilités :
- accueil, Explorer et pages de présentation des projets ;
- identité visuelle, responsive design, animations et transitions ;
- navigation, liens et contenus publics ;
- formulaires et composants d'interface ;
- affichage des données reçues d'une API, après validation côté serveur lorsque ces données sont privées.

Fichiers associés au portail :
- `modules/neV.ID/app/portal-pages.js` : pages rendues côté serveur ;
- `portal.css` et `portal.js` : styles et interactions du navigateur ;
- `projects.json` : catalogue éditorial public ;
- `logos/` : identités visuelles des projets.

Le frontend ne doit contenir aucune clé secrète, aucun mot de passe, aucune chaîne de connexion, aucune décision définitive de rôle administrateur et aucun accès direct à une base de données privée.

## 3. Backend et services serveur

Le backend est responsable de :
- vérification des sessions et jetons avec neV.ID/Clerk ;
- contrôle d'autorisation à chaque opération protégée ;
- endpoints API et validation des entrées ;
- administration, avec rôles vérifiés côté serveur ;
- journalisation des opérations sensibles et erreurs ;
- limitation de débit, contrôles d'origine et protections HTTP ;
- accès aux bases de données et services externes ;
- traitements asynchrones, notifications et tâches planifiées si nécessaires.

Les secrets sont conservés dans les variables d'environnement du service concerné, jamais dans le dépôt ni dans les variables publiques du frontend.

## 4. Répartition entre les projets

| Domaine | Frontend | Backend / données |
|---|---|---|
| Portail neV.WORLD | Présentation, Explorer, navigation | API du portail pour les fonctions dynamiques ou privées |
| neV.ID | Inscription, connexion, profil, paramètres | Vérification des sessions, identité et permissions communes |
| neV.BOOSTER | Interface et parcours bien-être | Exercices dynamiques, comptes et données propres à Booster |
| neV.MANGA | Catalogue, univers et lecture | Gestion éditoriale privée et publication si activées |
| neV.NEXUS | Interface de mise en relation | Profils, opportunités, échanges et autorisations propres à Nexus |
| neV.COMMERCE | Catalogue, panier et parcours d'achat | Prix de référence, commandes, paiements et stocks si activés |
| neV.GAME | Interface de jeu | Comptes, progression et données de jeu si nécessaires |
| NEHODO.22 | Présentation et consultation des offres | Comptes clients, commandes et documents privés si activés |
| SENTRA | Console de supervision | États, alertes, incidents et historiques avec accès limité |

Chaque application conserve ses données métier et son backend lorsque ses besoins le justifient. neV.ID mutualise l'identité, pas toutes les permissions métier ni toutes les bases de données.

## 5. Architecture logique cible

Navigateur → Frontend neV.WORLD → appels HTTPS vers les API autorisées → backend du service concerné → base du projet et services externes.

Le backend concerné authentifie l'utilisateur via neV.ID, vérifie les permissions propres au projet, valide les données et journalise les opérations sensibles. SENTRA supervise avec un accès dédié, limité et journalisé.

## 6. État observé (vérifié sur GitHub et Render le 29/11/2026)

1. Le portail public est un **Web Service Node.js dynamique** (`nev-id-preview`), pas un Static Site. Le service statique `nev-world` n'existe plus dans Render ; il reste un Static Site hérité, `nev-world-commerce-preview`, à supprimer.
2. Le même serveur Node.js fournit les pages du portail, neV.ID, `/admin` et les routes `/api/me`, `/api/projects`, `/api/admin/overview` et `/api/health`.
3. Clerk est configuré en instance de développement ; la vérification de session se fait côté serveur. Les tests réels d'authentification, la clé de production et la propagation de session entre applications restent à valider.
4. L'administration `/admin` est protégée par session Clerk et liste `NEV_ADMIN_EMAILS` côté serveur. Non testée connectée, elle n'est pas validée comme administration de production.
5. Comportement depuis l'extérieur (en-têtes, certificats, routes en production) : **non vérifié**.

**Conséquence :** le portail reste dynamique. Le Static Site hérité doit disparaître plutôt que d'être conservé.

## 7. Contrat de sécurité obligatoire pour chaque API privée

1. Vérifier la méthode HTTP et le format des entrées.
2. Authentifier la session côté serveur.
3. Vérifier l'autorisation pour la ressource et l'action demandées.
4. Valider et normaliser les données.
5. Appliquer les limites de débit et protections adaptées.
6. Enregistrer les actions sensibles sans exposer de secrets.
7. Renvoyer uniquement les données nécessaires.

Un utilisateur connecté n'est pas automatiquement administrateur. Un administrateur d'un projet n'est pas automatiquement administrateur de tous les autres.

## 8. Ordre de mise en œuvre

1. Conserver le portail dynamique (aucun site statique) et clarifier ses responsabilités.
2. Aligner la branche suivie par `nev-id-preview` sur `main`, puis lui associer le domaine définitif.
3. Poursuivre la configuration Clerk (développement puis production), sans clé dans Git.
4. Tester inscription, connexion, déconnexion, profil et vérification API.
5. Définir un contrat d'intégration commun : identité, jetons, rôles et erreurs.
6. Raccorder une seule application pilote, sans supprimer son authentification existante.
7. Ajouter le stockage durable et les sauvegardes selon les besoins réels.
8. Étendre progressivement aux autres applications après tests et restauration.

## 9. Hors périmètre de cette clarification

- Aucun code applicatif modifié.
- Aucun secret, variable Render ou configuration Clerk modifié.
- Aucun service Render modifié ou redéployé.
- Aucun changement de dépôt, de visibilité ou de branche principale.
- Aucune authentification déclarée opérationnelle sans tests réels.
