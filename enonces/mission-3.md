# Mission 3 — Dire où en est la candidature

- Durée : 15 min · Seul · Livrable : votre liste de cas, puis `statut-relance.pipe.ts` et les tests 3.1 à 3.3, verts
- Branche : `mon-travail` (point de reprise : la correction de la Mission 2, une fois publiée ; fiche « Git de survie », section 4)
- Place dans le fil rouge : `relanceDue` dit oui ou non. La carte de la Mission 5 affichera une phrase, produite par ce pipe, et la Mission 7 la cherchera au caractère près.
- Objectifs : établir soi-même la liste des cas à partir d'une règle ; tester un pipe isolément, sans TestBed ; réutiliser le code existant au refactor.
- Prérequis : Mission 2 (la constante `DELAI_RELANCE_JOURS` est déjà déclarée dans `relance-due.ts`, même si votre Mission 2 n'est pas finie).

## Contexte

Sur la carte d'une candidature, « true » ne dit rien. La carte doit dire où en est la candidature : encore quatre jours à attendre, à relancer ce matin, ou sans réponse depuis deux semaines. C'est le rôle du pipe `statutRelance` (classe `StatutRelancePipe`). Les libellés sont imposés : la Mission 5 et la Mission 7 les vérifient au caractère près.

## Règle d'affichage

`transform(candidature, aujourdHui)` renvoie un texte. Ne changez pas cette signature : le gabarit de la carte l'appellera sous la forme `candidature() | statutRelance: aujourdHui()`.

| Situation | Libellé exact |
|---|---|
| Statut `'refusee'`, quelle que soit la date | `Refusée` |
| Statut `'entretien'`, quelle que soit la date | `Entretien obtenu` |
| `'envoyee'` ou `'relancee'`, moins de 7 jours depuis le dernier contact, R jours restants (R = 7 − N) | `Relance dans R jours` |
| … et il reste exactement 1 jour | `Relance demain` |
| `'envoyee'` ou `'relancee'`, 7 jours exactement | `À relancer aujourd'hui` |
| `'envoyee'` ou `'relancee'`, plus de 7 jours, N jours écoulés | `Sans réponse depuis N jours` |

- N = `joursEntre(candidature.dernierContact, aujourdHui)`.
- « relancée » se comporte exactement comme « envoyée ».
- Le nombre de relances (`nbRelances`) ne change pas le libellé.
- Copiez les libellés depuis ce tableau : le `À` majuscule accentué et l'apostrophe droite `'` sont ceux du code.

## Consignes

**Étape préalable — Votre liste (3 min, sans code).** Dans `statut-relance.pipe.spec.ts`, remplacez `it.todo('votre liste de cas')` par vos propres `it.todo(...)` : un par cas que vous testeriez, avec la date du dernier contact et le libellé attendu dans l'intitulé. Date du jour : `'2026-12-09'`. Ne descendez pas en fin d'énoncé avant la fin des 3 minutes.

**Comparer (2 min).** Après 3 minutes, le formateur projette la liste officielle ; elle figure aussi en fin d'énoncé, sous « Liste de référence ». Notez les cas que vous n'aviez pas, et ceux que vous aviez en plus. Remplacez ensuite vos `it.todo` par ceux de la liste de référence (la correction suit cette numérotation) ; gardez vos cas en plus à la fin du fichier, pour les bonus.

**3.1, 3.2, 3.3** — En TDD, un test à la fois, même méthode qu'en Mission 2, avec les données de la liste de référence. La spec fournit déjà `pipe` (une instance de `StatutRelancePipe`) et `base` (la candidature Altimeuse des données d'exemple).

**Bonus 3.4 et 3.5**, puis vos cas en plus.

## Indices

> **Indice 1 (3.1)** — Un pipe est une classe : `pipe.transform(...)` s'appelle comme une méthode, sans TestBed. Pour faire varier la date, partez de `base` et ne remplacez que `dernierContact` : `{ ...base, dernierContact: ... }`.

> **Indice 1 (3.2)** — Attendu et reçu identiques à l'œil, et le test reste rouge ? Comparez caractère par caractère le `À` et l'apostrophe.

> **Indice 2 (3.2)** — Dans une chaîne entre apostrophes, l'apostrophe de « aujourd'hui » ferme la chaîne. Échappez-la (`\'`) ou entourez la chaîne de guillemets doubles.

> **Indice (3.3)** — Le nombre de jours fait partie du libellé : une chaîne entre accents graves (`` ` ``) permet d'y insérer `${...}`.

## Refactor

Le pipe ne recalcule pas les jours lui-même et n'écrit pas `7` en dur : il importe `joursEntre` depuis `./jours-entre` et `DELAI_RELANCE_JOURS` depuis `./relance-due`. Les tests restent verts sans être touchés.

## Réussi si

- [ ] Votre liste personnelle est écrite avant la lecture de la liste de référence, puis comparée ; vous savez dire quel cas vous aviez oublié, ou pourquoi aucun.
- [ ] 3.1, 3.2 et 3.3 sont verts, et chacun a été vu rouge avant son code (ou inversé une seconde s'il passait d'emblée).
- [ ] Les libellés renvoyés sont exactement ceux du tableau.
- [ ] Aucun `7` en dur ni `new Date()` dans `statut-relance.pipe.ts` ; la signature `transform(candidature, aujourdHui)` n'a pas changé.

## Pour aller plus loin

- Dernier contact le `'2026-12-15'`, date du jour `'2026-12-09'` : la règle ne dit rien. Lancez le cas : que renvoie votre pipe ? Ce libellé est-il acceptable sur une carte ? Si non, écrivez le test qui fixe votre choix.
- Ce test isolé ne prouve pas que le libellé s'affiche dans un gabarit. Lequel des tests de la Mission 5 le prouvera ?
- Référence : « Testing pipes », https://angular.dev/guide/testing/pipes

## Correction

Correction projetée en salle, puis publiée sur GitHub.

## Liste de référence (après 3 minutes)

Date du jour : `'2026-12-09'`.

- `3.1 annonce la relance dans 4 jours après 3 jours sans réponse` : dernier contact `'2026-12-06'` → `Relance dans 4 jours`
- `3.2 annonce la relance du jour à 7 jours` : `'2026-12-02'` → `À relancer aujourd'hui`
- `3.3 compte les jours sans réponse au-delà de 7 jours` : `'2026-11-25'` → `Sans réponse depuis 14 jours`
- `3.4 (bonus) écrit « demain » au singulier` : `'2026-12-03'` → `Relance demain`
- `3.5 (bonus) affiche les statuts définitifs` : statut `'refusee'` → `Refusée`, statut `'entretien'` → `Entretien obtenu`
