# neV.COMMERCE — revue d’intégration et préparation du pilote

**Date de vérification : 27 décembre 2026**  
**Périmètre :** dépôt `neV-WORLD/neV.WORLD`, branche `main`, et PR #2 `feat/nev-commerce-foundation`.

> Ce document est une revue technique et un outil de décision. Il ne valide aucune marque, aucun produit ni aucune ouverture commerciale.

## 1. Résumé exécutif

La fondation neV.COMMERCE existe déjà dans la PR #2 : page de présentation, principes de marque et parcours commercial cible. La PR est toujours ouverte et en brouillon.

Un écart d’intégration important doit être traité avant fusion : la PR #2 a été construite autour de l’ancien portail statique, tandis que la branche `main` actuelle décrit et contient un portail Node.js dynamique servi par `modules/neV.ID/app/server.js`.

**Décision technique recommandée : ne pas fusionner la PR #2 telle quelle.** Conserver ses éléments éditoriaux utiles, puis les adapter au portail Node.js actuel dans une modification distincte et testable.

## 2. Éléments vérifiés dans GitHub

| Élément | Constat |
|---|---|
| Dépôt | `neV-WORLD/neV.WORLD`, public, branche par défaut `main` |
| Dernier commit de `main) | `fd72f70c3bcc5d075ef2c2bcc0ad4386add70033`, daté du 8 décembre 2026 |
| PR #2 | Ouverte, en brouillon, titre « Add neV.COMMERCE foundation to neV.WORLD » |
| Branche de la PR | `feat/nev-commerce-foundation` |
| Tête de branche de la PR | `db3eb5f6391a97f94665ed090a371280e1c71fbe`, datée du 22 novembre 2026 |
| Fichiers de la PR #2 | `ARCHITECTURE.md`, `COMMERCE.md`, `README.md`, `commerce.html`, `index.html`, `style.css` |
| Serveur actuel | `modules/neV.ID/app/server.js` |
| Routage statique déclaré | `portalFiles` contient `/compte.html`, `/style.css`, `/script.js`, `/portal.css` et `/portal.js`; aucune entrée `/commerce.html` n’y figure |

Les contenus de la PR confirment que `commerce.html` est une vitrine conceptuelle. Les marques et emblèmes affichés sont des pistes, pas des identités finales validées. Aucun catalogue réel, panier, commande, paiement ou service de livraison n’est déclaré actif dans `COMMERCE.md`.

## 3. Risque de fusion identifié

La PR #2 modifie également `index.html` et `style.css`, qui appartiennent à l’ancien ensemble de fichiers du portail. La branche principale a depuis évolué vers un service Node.js dynamique.

Une fusion directe pourrait donc réintroduire ou mélanger des éléments de l’ancien portail statique avec l’architecture actuelle. Même si GitHub accepte une fusion, cela ne prouverait pas que les routes, feuilles de style, politiques CSP ou chemins de ressources fonctionnent dans le service Node.js.

**Mesure :** garder la PR #2 ouverte en brouillon jusqu’à ce qu’une intégration adaptée à l’architecture actuelle soit préparée et testée.

## 4. Stratégie d’intégration recommandée

1. Conserver `COMMERCE.md` comme référence éditoriale et métier, après revue.
2. Transformer la page de présentation en page servie par le portail Node.js actuel, sans remplacer son accueil.
3. Ajouter explicitement une route dédiée, par exemple `/commerce`, avec une réponse 404 correcte si la page ou ses ressources sont absentes.
4. Placer les styles et ressources dans un emplacement compatible avec le service actuel et sa politique CSP. Ne pas dépendre d’une ressource externe non autorisée par cette politique.
5. Ajouter un lien vers neV.COMMERCE dans la navigation uniquement après validation de la page et de son parcours.
6. Vérifier les versions desktop et mobile, les liens internes, les ressources, les en-têtes de sécurité et les réponses HTTP.
7. Ne pas ajouter de bouton d’achat actif tant qu’un vrai traitement de commande n’existe pas.

Cette stratégie est une proposition d’intégration, pas une modification déjà appliquée au serveur.

## 5. Préparation du premier univers commercial

Aucun premier univers ne doit être choisi par supposition. Pour chaque candidature, recueillir et faire valider les éléments suivants :

| Champ | Preuve ou validation attendue |
|---|---|
| Projet source | Projet réel auquel l’univers serait rattaché |
| Nom commercial | Validation explicite du propriétaire |
| Emblème | Fichier final et validation de l’identité |
| Positionnement | Public et proposition de valeur formulés sans promesse non démontrée |
| Catégorie initiale | Catégorie cohérente avec le projet source |
| Premier article | Prototype ou description concrète, sans inventer de disponibilité |
| Fabrication / approvisionnement | Source et faisabilité à documenter avant toute annonce |
| Coût et prix | Calcul documenté, à ne pas publier avant validation |
| Qualité et livraison | Critères, responsabilités et limites établis |
| Droits | Vérification des droits sur les noms, visuels et créations utilisés |

**État au 27 décembre :** aucun candidat n’est déclaré validé par cette revue. Les univers neV.NEXUS, neV.MANGA, neV.BOOSTER et NEHODO.22 restent des pistes mentionnées dans la fondation existante.

## 6. Contrôles à effectuer avant toute mise en ligne

- [ ] Route dédiée accessible en HTTP et HTTPS sur l’environnement de prévisualisation.
- [ ] Page servie par le Node.js actuel, sans remplacement de l’accueil.
- [ ] Feuilles de style, polices et images chargées sans erreur.
- [ ] Politique CSP respectée ; aucune ressource bloquée nécessaire au rendu.
- [ ] Navigation clavier et structure sémantique vérifiées.
- [ ] Affichage mobile vérifié sur un navigateur réel.
- [ ] Liens internes et retour vers neV.WORLD vérifiés.
- [ ] Aucun produit, prix, avis, stock ou délai fictif.
- [ ] Aucun bouton d’achat actif ni collecte de paiement.
- [ ] Vérification des journaux et du déploiement de prévisualisation.

## 7. État de cette mission

- Revue du dépôt, de la branche principale, de la PR #2 et des fichiers concernés : effectuée.
- Application Render de prévisualisation : ouverture non obtenue pendant cette vérification ; son état actuel n’est donc pas certifié.
- Code applicatif modifié : non.
- Déploiement déclenché : non.
- Livrable : présent document de revue et de préparation du pilote.

## 8. Prochaine tâche technique

Créer une page neV.COMMERCE native au portail Node.js, dans une branche isolée, avec route explicite, styles compatibles CSP et tests HTTP de fumée. Réutiliser les contenus éditoriaux validés de la PR #2 sans fusionner ses changements historiques de `index.html` et `style.css`.

La mise en œuvre devra rester une vitrine informative tant que le premier univers, les produits, l’approvisionnement et les opérations commerciales ne sont pas validés.
