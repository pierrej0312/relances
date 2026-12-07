# Mission 1 — Premier `ng test` sur Relances

- Durée : 15 min · Seul · Livrable : un test cassé puis réparé, et les réponses aux questions de 1.1 à 1.5
- Branche : `mon-travail`, créée depuis `depart` (voir la fiche « Git de survie »)
- Place dans le fil rouge : dans Relances, seule `joursEntre` est écrite et testée. Les autres règles s'écrivent, tests d'abord, à partir de la Mission 2.
- Objectifs : lancer les tests, lire le résumé de Vitest, lire un échec (attendu, reçu, fichier, ligne), filtrer, quitter le mode surveillance.
- Prérequis : `npm install` terminé dans le dossier `relances`.

## Contexte

Relances doit dire chaque matin quelles candidatures relancer. Toutes ses règles reposent sur une seule question : combien de jours se sont écoulés depuis le dernier contact ? La fonction `joursEntre` (`src/app/shared/jours-entre.ts`) y répond, et `jours-entre.spec.ts` la protège avec cinq tests. Avant d'écrire les vôtres, vous apprenez à lire ce que Vitest répond quand tout est vert, et quand un test casse.

## Consignes

**1.1 — Tout lancer une fois.** Dans le terminal, à la racine du projet :

```
npx ng test --no-watch
```

Relevez les deux lignes du résumé, `Test Files` et `Tests`. Répondez : quels sont les deux fichiers qui passent ? Pourquoi les six autres sont-ils « skipped » alors qu'aucun n'est rouge ?

**1.2 — Voir la liste des tests à écrire.**

```
npx ng test --no-watch --reporters verbose
```

Chaque `it.todo` apparaît avec son intitulé. Combien de tests vous attendent dans `relance-due.spec.ts`, et combien d'entre eux sont des bonus ?

**1.3 — Casser un attendu.** Lancez le mode surveillance, et laissez-le tourner :

```
npx ng test
```

Dans `jours-entre.spec.ts`, premier test, remplacez `expect(resultat).toBe(7);` par `expect(resultat).toBe(8);` et enregistrez. Les tests se relancent seuls. Dans le message d'échec, repérez :

- le chemin complet du test (fichier > `describe` > `it`) ;
- la ligne `AssertionError` : quelle valeur est attendue, laquelle est reçue ?
- l'emplacement `fichier:ligne:colonne` et l'extrait de code marqué par `^`.

Remettez `toBe(7)` et enregistrez : tout redevient vert.

**1.4 — Casser le code.** Prédisez d'abord : si le calcul se trompe d'un mois, combien des cinq tests de `joursEntre` passent au rouge ?
Dans `jours-entre.ts`, remplacez `Date.UTC(annee, mois - 1, jour)` par `Date.UTC(annee, mois, jour)` et enregistrez. Combien de tests sont rouges ? Lequel ? Pourquoi les autres restent-ils verts ? Annulez la modification.

**1.5 — Filtrer, puis quitter.** Tapez `q` pour quitter le mode surveillance. Relancez seulement les tests de `joursEntre` :

```
npx ng test --filter joursEntre
```

Comparez le résumé avec celui de 1.1 : que sont devenus les `todo` ? Quittez avec `q`.

## Indices

> **Indice 1 (1.1)** — « skipped » compte des fichiers, `todo` compte des tests. Ouvrez un des fichiers « skipped » : que contient-il à la place de `it(...)` ?

> **Indice 2 (1.4)** — Calculez à la main ce que donne `joursEntre('2026-11-25', '2026-12-09')` si chaque date glisse d'un mois : le 25 novembre devient le 25 décembre, le 9 décembre devient le 9 janvier. Faites de même pour les deux dates du premier test.

## Réussi si

- [ ] Vous lisez dans le résumé de 1.1 : `2 passed | 6 skipped (8)` pour les fichiers, `6 passed | 25 todo (31)` pour les tests.
- [ ] Vous savez dire, sur l'échec de 1.3, que `8` est l'attendu, `7` le reçu, et que l'erreur est à la ligne 13 de `jours-entre.spec.ts`.
- [ ] En 1.4, un seul test est rouge (`traverse un changement de mois`, reçu `15`), et vous savez expliquer pourquoi les quatre autres ne voient rien.
- [ ] Vous savez filtrer par nom de `describe` et quitter le mode surveillance sans fermer le terminal.
- [ ] `jours-entre.ts` et `jours-entre.spec.ts` sont revenus à l'original : `git status` n'affiche aucune modification (sans Git, relancez `npx ng test --no-watch` et retrouvez le résumé de 1.1).

## Pour aller plus loin

- En mode surveillance, tapez `h` : Vitest affiche ses raccourcis. Essayez `t` (filtrer par nom de test) avec le motif `hiver`.
- Le test 4 s'appelle `ne se laisse pas piéger par le passage à l'heure d'hiver`. Relisez le commentaire en tête de `jours-entre.ts` : quel choix du code ce test protège-t-il ?

## Correction

Correction projetée en salle. Pas de code à publier : à la fin de la mission, vos fichiers sont revenus à l'état de `depart`.
