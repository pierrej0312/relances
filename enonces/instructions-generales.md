# Instructions générales — Testing Angular, mercredi 9 décembre 2026

## Où sont les énoncés

Dans le dossier `enonces/` du dépôt : sur GitHub, dans le navigateur (branche `depart`), ou dans votre copie après le clone. Un fichier par mission (`mission-1.md` à `mission-7.md`), ces instructions, la fiche « Git de survie » et la cheatsheet de la journée, `enonces/cheatsheet-testing-angular.pdf`.

## Dossier de travail

Le projet va dans `C:\Users\<votre identifiant>\dev\relances`. Ouvrez l'invite de commandes (menu Démarrer, « Invite de commandes ») : elle s'ouvre dans `C:\Users\<votre identifiant>`. Puis :

```
mkdir dev
cd dev
```

Si `dev` existe déjà, `mkdir` le signale : passez au `cd dev`. C'est dans ce terminal que se fait le `git clone` (fiche « Git de survie », section 1).

- Pas dans un dossier synchronisé par OneDrive (Bureau, Documents, ou tout chemin qui contient `OneDrive`) : après `npm install`, le projet compte près de 20 000 fichiers dans `node_modules`.
- Un chemin court, sans espace.

Toutes les commandes ci-dessous se lancent à la racine du projet, dans le dossier qui contient `package.json`.

## Lancer les tests

| Commande | Effet |
|---|---|
| `npx ng test` | Mode surveillance : les tests se relancent à chaque enregistrement. `q` pour arrêter, `h` pour la liste des raccourcis. |
| `npx ng test --no-watch` | Une seule exécution, puis le terminal rend la main. |
| `npx ng test --no-watch --reporters verbose` | Affiche chaque test, y compris les `it.todo` qui restent à écrire. |
| `npx ng test --filter StatutRelancePipe` | Seulement les tests dont le nom (`describe` ou `it`) correspond au motif : ici, le fichier du pipe. |
| `npx ng test --no-watch --coverage` | Ajoute le rapport de couverture : tableau dans le terminal, version détaillée dans `coverage/relances/index.html`. Aucun rapport tant qu'un test est rouge. |

**Tapez `q` pour arrêter `npx ng test` avant toute commande Git** : en mode surveillance, Vitest lit vos touches comme des raccourcis.

Pour ne lancer qu'un fichier, filtrez sur le nom de son `describe` :

| Fichier | Commande |
|---|---|
| `jours-entre.spec.ts` | `npx ng test --filter joursEntre` |
| `relance-due.spec.ts` | `npx ng test --filter relanceDue` |
| `statut-relance.pipe.spec.ts` | `npx ng test --filter StatutRelancePipe` |
| `candidature.service.spec.ts` | `npx ng test --filter CandidatureService` |
| `carte-candidature.spec.ts` et `carte-candidature.atl.spec.ts` | `npx ng test --filter CarteCandidature` (les deux fichiers) |
| `tableau-relances.spec.ts` | `npx ng test --filter TableauRelances` |

Un seul fichier par son chemin : `npx ng test --include src/app/features/candidatures/carte-candidature.spec.ts`.

`npx` utilise le CLI Angular du projet (version 22.3), quel que soit celui installé sur le poste. Si `ng` demande au premier lancement `Would you like to share pseudonymous usage data about this project with the Angular Team…`, répondez `N` puis Entrée.

## Lire le résumé

```
 Test Files  2 passed | 6 skipped (8)
      Tests  6 passed | 25 todo (31)
```

- `Test Files` compte des fichiers `*.spec.ts`, `Tests` compte des `it`.
- `passed` : vert. `failed` : rouge.
- `todo` : un `it.todo(...)`, test listé mais pas encore écrit.
- `skipped` : fichier ou test qui n'a pas été exécuté (fichier qui ne contient que des `it.todo`, ou test écarté par `--filter`).

## Lire un échec

Sortie réelle de la Mission 1 (attendu `7` remplacé par `8`) :

```
 FAIL   relances  src/app/shared/jours-entre.spec.ts > joursEntre > compte les jours entre deux dates du même mois
AssertionError: expected 7 to be 8 // Object.is equality

- Expected
+ Received

- 8
+ 7

 ❯ src/app/shared/jours-entre.spec.ts:13:22
     11|
     12|     // Assert
     13|     expect(resultat).toBe(8);
       |                      ^
```

1. **Quel test** : fichier, puis `describe`, puis `it`, séparés par `>`.
2. **Quelle assertion** : `expected 7 to be 8` se lit « reçu 7, attendu 8 ». Le bloc suivant le redit : ligne `-` pour l'attendu (`Expected`), ligne `+` pour le reçu (`Received`).
3. **Où** : `fichier:ligne:colonne`, puis l'extrait de code ; le `^` pointe l'assertion qui a échoué.

Autres cas de la journée :

| Ce que vous lisez | Ce que cela veut dire |
|---|---|
| `Error: À implémenter (Mission 2)` | le test appelle un squelette pas encore écrit : c'est le rouge attendu, écrivez le code |
| `Application bundle generation failed` puis `✘ [ERROR]` | erreur de compilation : aucun test n'a tourné, corrigez d'abord l'erreur signalée (fichier et ligne indiqués) |
| plusieurs tests rouges d'un coup | lisez le premier : les suivants en sont souvent la conséquence |
| test vert dès son écriture | inversez l'attendu une seconde : s'il ne devient pas rouge, il ne teste rien |
