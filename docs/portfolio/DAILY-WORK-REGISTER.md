# Registre des travaux et publications du portefeuille neV.WORLD

Mise à jour : 8 décembre 2026, 19:06 (CET).

Ce registre compare les livrables effectivement repérés, les publications GitHub et les déploiements Render. Il distingue systématiquement un document publié, un logiciel implémenté, un test exécuté et une version déployée.

## État vérifié des produits et publications

| Projet / module | Travail déjà réalisé | État de publication vérifié | Suite nécessaire |
|---|---|---|---|
| neV.WORLD | Portail central, architecture frontend/backend et module neV.ID intégrés au dépôt | Service de prévisualisation Render actif sur une branche dédiée ; dernier déploiement observé le 29 novembre 2026 | Vérifier l'alignement de la branche de déploiement avec la branche principale avant toute bascule |
| neV.MANGA / PROJECT: BEYOND | Site multi-œuvres, accueil visuel, personnages, familles, univers et chapitres narratifs | Déploiement Render `live` sur le commit du 8 décembre ; pack visuel desktop/mobile intégré ; chapitres narratifs 1 à 9 présents | Vérifier le rattachement du service Render au dépôt canonique ; les planches dessinées restent à produire |
| NARRIX | Studio de création Beta 0.7 : pages, dessin, formes, cases, bulles, texte, calques, import d'images et exports PNG/`.NRX` | Bêta publiée dans GitHub et déploiement Render `live` confirmé le 8 décembre | Recette de sauvegarde/reprise et d'export/import ; stockage actuel local au navigateur ; aucune IA connectée |
| neV.NEXUS | Application connectée avec API, PostgreSQL, comptes, ressources, besoins, opportunités et modération | Pilote Render `live`, accès sur invitation ; fiche MVP publiée dans le dépôt | Validation juridique, sécurité indépendante, e-mail, sauvegardes et pilote supervisé avant ouverture publique |
| neV.BOOSTER | Application web/PWA, serveur Node.js, SQLite et disque persistant ; version V30 identifiée | Application Render `live` sur le déploiement V30 ; fiche UX/données publiée dans le dépôt | Recette complète, sauvegardes/restauration, accessibilité et vérification des parcours destinés aux mineurs |
| NEHODO.22 | Site de présentation, espace d'administration et serveur Node.js | Service Render `live` ; fiche de cadrage offre/MVP publiée dans le dépôt | Confirmer les prestations, exemples réels, coordonnées, tarifs et conditions avant de les présenter comme engagements commerciaux |
| neV.COMMERCE | Fondation de boutique et catalogue de références produit | Service Render de prévisualisation actif sur une branche dédiée ; ce n'est pas une preuve de lancement commercial | Revoir catalogue, paiement, logistique et conditions avant publication d'une boutique de production |
| neV.ID | Module d'identité transversal, avec neV.BOOSTER comme pilote | Inclus dans le dépôt neV.WORLD ; service de prévisualisation Render actif | Vérifier la configuration d'identité et l'alignement de la branche ; ne pas le compter comme projet indépendant |
| neV.Codage | Parcours appliqué en quatre niveaux et projet-école « Gestionnaire de demandes » | Document publié dans `docs/portfolio/NEV-CODAGE-PARCOURS.md` du dépôt neV.WORLD | Choisir l'emplacement du prototype exécutable avant de créer un dépôt dédié |
| OMNIX | Document maître V0.1 disponible ; le nom OMNIX est établi, le concept 3D et les fonctions restent des pistes de travail | Document de travail non publié ; aucun dépôt ou déploiement dédié identifié | Valider le public prioritaire et le cas d'usage avant toute publication de spécification |
| LEADFLOW | Réflexions sur une offre et un processus de suivi de prospects | Aucun livrable produit ou dépôt dédié suffisamment consolidé pour publication | Reconstituer et valider le cahier des charges avant publication |
| SENTRA | Contrôles P0 et rapports techniques antérieurs présents dans le dépôt neV.WORLD | Publications documentaires antérieures identifiées ; aucun nouveau déploiement de produit confirmé | Reconstituer le périmètre et l'état actuel à partir des rapports avant toute nouvelle publication |
| neV.GAMES | Nom et piste créative évoqués | Aucun livrable de produit validé ou déploiement identifié | Définir le périmètre avant publication |
| neV.SECURITE | Projet répertorié dans le portefeuille | Aucun livrable publiable confirmé dans les sources consultées | Reconstituer le périmètre et les travaux existants |

## Éléments non publiés dans cette mise à jour
Les projets suspendus, les documents de travail non validés et les éléments dont la publication n'a pas été autorisée ne sont pas transformés en annonces publiques. Le module neV.ID reste rattaché à neV.WORLD et ne constitue pas un projet indépendant.

## Règles de preuve

- **Publié dans GitHub** : un fichier ou du code a été ajouté au dépôt et un commit existe.
- **Implémenté** : le code correspondant existe réellement dans le produit.
- **Testé** : les contrôles ont été exécutés et leurs résultats sont disponibles.
- **Déployé** : l'hébergement confirme un déploiement `live`.
- **En prévisualisation** : le service est accessible, mais ne doit pas être présenté comme une ouverture publique de production.

La publication d'un document de cadrage ne prouve ni l'implémentation, ni les tests, ni le déploiement. Les états ci-dessus sont limités aux preuves consultées le 8 décembre 2026 ; ils ne constituent pas une certification de sécurité ou de disponibilité.

---

## Vérification complémentaire — 27 décembre 2026

Cette section complète l'instantané historique du 8 décembre ; elle ne réécrit pas rétroactivement les états antérieurs.

| Projet / module | Objectif | État vérifié le 27 décembre | Priorité | Dernière mission connue | Prochaine tâche |
|---|---|---|---|---|---|
| neV.WORLD | Portail mère de l'écosystème | Dépôt public `neV-WORLD/neV.WORLD`, branche `main`, commit `fd72f70` du 8 décembre ; portail Node.js dynamique décrit dans README et ARCHITECTURE | Haute | Architecture / registre, 8 décembre | Aligner les branches et le service Render après vérification |
| neV.COMMERCE | Espace commercial central réunissant des marques distinctes | Fondation dans PR #2 ouverte en brouillon ; branche de novembre fondée sur l'ancien portail statique ; URL Render non accessible lors de la vérification de ce jour | Haute | Revue d'intégration, 27 décembre | Adapter la vitrine au portail Node.js actuel ; ne pas fusionner PR #2 telle quelle |
| neV.ID | Module transversal d'identité | Intégré au dépôt mère ; code serveur présent sous `modules/neV.ID/app` ; tests réels Clerk et configuration de production non certifiés par cette mission | Haute | Revue indirecte du portail, 27 décembre | Vérifier les flux réels et la configuration de production séparément |
| neV.MANGA / PROJECT: BEYOND | Plateforme éditoriale et œuvre narrative | Recette V12.2 ajoutée et commitée le 26 décembre selon le compte rendu de mission ; recette navigateur non exécutée | Haute | 26 décembre | Exécuter les contrôles sur navigateur réel |
| neV.BOOSTER | PWA de bien-être et habitudes | PR documentaire #2 signalée ouverte le 25 décembre ; état de production non revérifié | Haute | 25 décembre | Exécuter la recette de publication, sauvegarde et restauration |
| neV.NEXUS | Mise en relation et opportunités | Protocole de sécurité des tests ajouté sur `main` le 24 décembre ; tests automatisés retenus en attente de sécurisation de la base de test | Haute | 24 décembre | Corriger le helper de test et isoler les données de test |
| OMNIX | Atelier de création 3D | Complément de cadrage V0.2 créé localement le 23 décembre ; non publié dans GitHub ; aucun dépôt dédié identifié dans cette vérification | Haute | 23 décembre | Choisir un cas d'usage de démonstration et retrouver le document maître |
| LEADFLOW | Service d'acquisition de clients puis logiciel | PR documentaire #6 signalée ouverte le 22 décembre ; état courant non revérifié | Moyenne | 22 décembre | Valider le pilote et les hypothèses avec des observations réelles |
| NARRIX | Logiciel de création de mangas et BD | PR #1 et PR #2 signalées ouvertes dans les comptes rendus précédents ; tests navigateur non réalisés | Haute | 22 décembre ou antérieure | Coordonner les PR et exécuter les tests navigateur |
| neV.GAMES | Projet de jeu | Concept identifié dans les échanges ; état du dépôt non contrôlé le 27 décembre | Moyenne | Non vérifiée | Retrouver le dépôt et reconstituer les décisions |
| NEXIRA | IA personnelle locale | Développement local suspendu selon le dernier état connu | Moyenne | Antérieure | Vérifier les artefacts et décider d'une reprise sans prétendre à une installation active |
| NEHODO.22 | Activité de conception / architecture | Site et service mentionnés dans l'instantané du 8 décembre ; état courant non contrôlé | Moyenne | Non vérifiée | Auditer le site et valider les contenus commerciaux |
| SENTRA | Initiative de supervision distincte | Rapports antérieurs repérés dans le dépôt mère ; état courant non contrôlé | Moyenne | Antérieure | Reconstituer son périmètre depuis les rapports existants |
| neV.Codage | Parcours d'apprentissage | Document historique référencé dans le dépôt mère ; prototype exécutable non confirmé | Basse | Antérieure | Identifier l'emplacement du prototype |
| neV.SECURITE | Initiative sécurité | Mention historique dans le registre ; périmètre actuel non vérifié | Moyenne | Antérieure | Reconstituer les livrables existants |

### Œuvres narratives séparées des logiciels

| Œuvre | État connu | Prochaine tâche |
|---|---|---|
| PROJECT: BEYOND | Œuvre associée à neV.MANGA ; continuité narrative à poursuivre séparément du logiciel | Reprendre le document maître et vérifier la progression des arcs |
| Ryuji Uchiha | Projet narratif distinct ; état actuel non vérifié | Retrouver les éléments canoniques |
| Pochi Hoki | Projet narratif distinct ; état actuel non vérifié | Retrouver les éléments canoniques |

**Règle de lecture :** « dernière mission connue » peut provenir d'un compte rendu antérieur ; cela ne signifie pas que le dépôt ou le service a été recontrôlé aujourd'hui. Aucun état Render non consulté n'est présenté comme actif. neV.WORLD reste l'écosystème mère et neV.ID un module transversal.
