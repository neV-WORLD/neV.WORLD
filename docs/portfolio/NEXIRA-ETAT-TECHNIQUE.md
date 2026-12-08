# NEXIRA — état technique consolidé

Mise à jour documentaire : 8 décembre 2026.

## Identité et objectif

NEXIRA est l'assistant IA personnel du portefeuille. La direction validée est une application PC-first, locale avec accès cloud/web contrôlé, évolutive vers le mobile. Signature : **THINK • CREATE • EVOLVE**. Langue par défaut : français. Les réponses doivent être concises et ne pas exposer de monologue de raisonnement.

## Environnement connu

- Dossier Windows communiqué : `D:\NEX\NEXIRA`.
- Environnement Windows 11 Pro.
- Modèle local précédemment utilisé : Ollama `qwen3:4b`.
- Une installation v0.1.2 avait été confirmée le 27 novembre 2026 avec 21/21 tests et build frontend réussis.
- Les échanges ultérieurs ont fait évoluer le projet vers la cible v0.7.2 puis un paquet v0.7.3 consacré au moteur vocal.

## Dernier artefact repéré

Nom : `NEXIRA-v0.7.3-MOTEUR-VOIX-CORRIGE.zip`

Deux fichiers de somme de contrôle présents dans la bibliothèque indiquent le SHA-256 suivant :

```text
6eb368d5e03eec569baa5e57f62c62e40d4f907839f46a4ae2913e6382d53177
```

Important : l'archive ZIP elle-même n'a pas été retrouvée dans les fichiers accessibles pendant cette consolidation. La somme de contrôle seule ne permet pas d'inspecter, d'installer ou de vérifier le contenu du paquet. Aucun déploiement distant NEXIRA n'est identifié.

## État de validation connu — à ne pas confondre avec la dernière version

- Le 28 novembre, un audit v0.6.0 était présent sous forme de script PowerShell.
- Le rapport d'audit correspondant contenait seulement 158 octets ; il ne constitue pas un rapport complet de tests.
- Le 30 novembre, le dernier résultat de tests rapporté était 84/86, avec deux tests en échec.
- Deux causes d'échec précédemment rapportées : valeur attendue vide pour `cloudApiKey` mais reçue `undefined`, et test de langue devenu obsolète.
- La cible de validation v0.7.2 incluait frontend (lint, tests, build), Rust/Tauri (`cargo fmt`, `cargo check`) et compilation Windows MSI/EXE. Ces validations finales n'ont pas été confirmées dans les sources accessibles.
- Une version v0.7.3 « moteur voix corrigé » a été empaquetée selon son nom et ses fichiers SHA-256, mais son contenu et son installation ne sont pas vérifiables ici.

## Décisions et exigences à préserver

- Français par défaut, réponses directes et concises.
- Routage local/cloud explicite et contrôlé.
- Ne pas envoyer de contenu sensible au cloud par défaut.
- Mémoire sélective et suppression prudente.
- Chiffrement des contenus de mémoire ; les métadonnées techniques résiduelles doivent être documentées.
- Voix : conserver l'API compatible OpenAI pour Whisper ; moteur Whisper Small INT8 CPU envisagé ; serveur lié à `127.0.0.1`.
- La synchronisation décrite dans la documentation antérieure est un export/import chiffré `.nexira`, pas une synchronisation serveur temps réel.

## Ce qui est réellement publié par ce document

Cette page centralise l'état et les limites connus. Elle ne modifie pas le dossier Windows, n'installe pas la v0.7.3 et ne prétend pas que les tests ou le moteur vocal ont été vérifiés.

## Actions techniques restantes

1. Récupérer l'archive complète v0.7.3 et vérifier son SHA-256 avant extraction.
2. Comparer son contenu au dossier local `D:\NEX\NEXIRA` et préserver une sauvegarde.
3. Installer uniquement après inspection des changements et confirmation du mécanisme de restauration.
4. Exécuter lint, tests, build frontend, contrôles Rust/Tauri et compilation Windows.
5. Tester réellement le microphone, la capture, la transcription Whisper, la gestion des erreurs et le fonctionnement hors ligne.
6. Consigner les résultats exacts, sans masquer les échecs.
7. Après validation, publier le code source dans un dépôt NEXIRA dédié si le propriétaire confirme ce dépôt et son emplacement.

## Limitation d'accès

L'accès actuel permet de publier des documents dans les dépôts GitHub connectés, mais ne donne pas accès au système de fichiers Windows de l'utilisateur. Le dépôt NEXIRA dédié n'apparaît pas parmi les dépôts GitHub accessibles. Aucune modification locale ni installation ne peut donc être déclarée accomplie dans cette mission.
