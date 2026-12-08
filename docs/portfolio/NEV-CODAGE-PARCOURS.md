# neV.Codage — parcours appliqué v0.1

Date de publication : 8 décembre 2026.

## Objectif

Apprendre les bases du développement logiciel en construisant des éléments réutilisables dans les projets du portefeuille neV.WORLD. Chaque séance doit produire un résultat observable : écran, action, donnée, correction ou test.

## Parcours de progression

### Niveau 1 — Comprendre une application web
- Identifier les fichiers principaux d'un projet.
- Distinguer HTML, CSS et JavaScript.
- Comprendre un composant.
- Modifier un texte, une section ou un style.
- Lancer le projet localement et lire une erreur simple.

### Niveau 2 — Manipuler des données
- Créer un formulaire.
- Récupérer et valider les valeurs saisies.
- Afficher une liste.
- Filtrer et rechercher des éléments.
- Conserver temporairement les données dans le navigateur.

### Niveau 3 — Construire un backend simple
- Comprendre une route HTTP.
- Recevoir une requête et renvoyer une réponse.
- Distinguer GET, POST, PUT et DELETE.
- Valider les données côté serveur.
- Gérer proprement les erreurs.

### Niveau 4 — Relier l'ensemble
- Connecter le frontend à l'API.
- Enregistrer les données.
- Afficher l'état réel.
- Tester le parcours complet.
- Préparer le déploiement.

## Projet-école : Gestionnaire de demandes

Le projet sert de support d'apprentissage transversal. Ses cas d'usage pourront ensuite être adaptés à LEADFLOW (prospect), neV.NEXUS (opportunité) ou NARRIX (fiche de projet), sans supposer que ces intégrations existent déjà.

### Modèle de données initial

```ts
type Item = {
  id: string;
  title: string;
  description: string;
  status: "new" | "active" | "done";
  createdAt: string;
};
```

### Opérations prévues
- Créer un élément.
- Afficher la liste.
- Modifier un élément.
- Supprimer un élément.
- Filtrer par statut.
- Rechercher par titre.

## Ordre de réalisation

1. Afficher une liste statique.
2. Ajouter un formulaire.
3. Ajouter un élément en mémoire.
4. Ajouter la modification.
5. Ajouter la suppression.
6. Ajouter le stockage local.
7. Remplacer le stockage local par une API.
8. Ajouter une base de données.
9. Ajouter les contrôles d'erreur.
10. Tester le parcours complet.

## Critères d'acceptation

- Un élément peut être ajouté.
- Il apparaît immédiatement dans la liste.
- Son statut est visible.
- Il peut être supprimé.
- Un titre vide est refusé avec un message explicite.
- Après activation du stockage local, les éléments persistent au rechargement.

## Vérifications à exécuter pendant le développement

- Le projet démarre sans erreur.
- Les actions correspondent aux données affichées.
- Une saisie invalide ne casse pas l'application.
- Le rechargement respecte le comportement attendu.
- Les modifications n'introduisent pas de régression visible.

## Statut honnête

Ce document formalise le parcours et le prototype pédagogique définis dans l'échange. Aucun dépôt de code dédié, prototype exécutable, test automatisé ou déploiement de neV.Codage n'a été identifié au moment de sa publication.

## Prochaine étape

Créer le prototype initial dans un dépôt explicitement désigné, choisir la pile technique, puis réaliser et tester les fonctionnalités une par une.
