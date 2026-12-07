# Mission 6 — Le tableau des relances

- Durée : 25 min · Seul ou en binôme · Livrable : les tests 6.1 et 6.2 de `tableau-relances.spec.ts`, verts, et chacun vu rouge au moins une fois
- Branche : `mission-6`, créée pendant la bascule collective depuis la correction de la Mission 5 (fiche « Git de survie », section 4)
- Place dans le fil rouge : le tableau assemble tout : il demande les candidatures au service, compte les relances du jour avec `relanceDue`, affiche une carte par candidature et relance au clic.
- Objectifs : remplacer une dépendance par une doublure (`{ provide, useValue }`) ; fixer la date du jour par un provider ; vérifier un appel avec un espion ; écrire des tests sur du code qui existe déjà.
- Prérequis : démo des doublures (`Mocked<T>`, `{ provide, useValue }`, jeton `AUJOURDHUI`). La carte (Mission 5) est corrigée sur cette branche.

## Contexte

Un collègue a écrit le tableau des relances (`tableau-relances.ts`) et l'a branché dans l'application. Il fonctionne, mais aucun test ne le couvre, et vous devrez le modifier au Labo Angular. Avant d'y toucher, vous fixez son comportement actuel par des tests. Ces tests ne doivent dépendre ni du réseau, ni du jour où on les lance : le service est remplacé par une doublure, la date par une valeur fixe.

## Ce que fait le tableau

- À la création, il appelle `lister()` du `CandidatureService` et affiche une `app-carte-candidature` par candidature.
- Il affiche dans l'élément `.compteur` le nombre de candidatures dont la relance est due, au format `2 relances à faire aujourd'hui` (`1 relance à faire aujourd'hui` au singulier).
- Quand une carte émet `relancer`, il appelle `relancer(id, date du jour)` sur le service. Succès : message `Relance enregistrée` dans `.message`. Erreur `DejaRelancee` : message `Relance déjà enregistrée aujourd'hui`.
- La date du jour vient du jeton `AUJOURDHUI` (`src/app/core/aujourdhui.token.ts`), seul endroit de l'application qui lit l'horloge.

## Ce que la spec fournit

- `beforeEach` : `service` est une doublure dont `lister` renvoie `of(CANDIDATURES_EXEMPLE)` et `relancer` renvoie `of(undefined)`, deux fonctions `vi.fn()`.
- `creerTableau()` : déclare la doublure à la place de `CandidatureService` et la date `'2026-12-09'` à la place de `AUJOURDHUI`, crée le composant, attend `whenStable()` et renvoie `{ fixture, element }`.

## Consignes

**Avant 6.1 — Lire (3 min).** Lisez `tableau-relances.ts` puis la spec de départ. Répondez : à quel moment `lister()` est-il appelé ? Pourquoi la doublure doit-elle être prête avant `TestBed.createComponent` ? D'où vient la date passée à `relancer` ?

**6.1 — `affiche une carte par candidature et le compteur du jour`.** Cinq cartes ; compteur exactement `2 relances à faire aujourd'hui` (Altimeuse et Corvex Software).

**6.2 — `relance avec la date fournie par le provider`.** Un clic sur le premier bouton « Relancer » du tableau appelle `relancer` du service avec `12` et `'2026-12-09'`.

**Bonus 6.3 — `(bonus) signale une relance déjà enregistrée`.** Pour ce test seulement, `relancer` renvoie une erreur `DejaRelancee(12)`. Après le clic, `.message` contient exactement `Relance déjà enregistrée aujourd'hui`.

Le code existe : ces tests, écrits après coup pour fixer le comportement actuel, sont des tests de caractérisation, et ils risquent d'être verts dès leur écriture. Un test vert d'emblée ne prouve rien tant qu'on ne l'a pas vu échouer : pour chacun, changez l'attendu (`5` → `4`, `12` → `13`…), constatez le rouge, lisez le message, puis remettez la bonne valeur.

**Après 6.2 — Prédire, puis vérifier (obligatoire).** Sans rien lancer, répondez par écrit, en commentaire en tête de la spec : si le provider fournit `'2026-12-16'` au lieu de `'2026-12-09'`, combien de relances le compteur affiche-t-il ? Justifiez candidature par candidature. Ensuite seulement, remplacez la date dans `creerTableau()`, lancez les tests et comparez avec votre prédiction. Quel autre test devient rouge, et pourquoi ? Remettez `'2026-12-09'`.

Fini avant l'heure : 6.3, puis « Pour aller plus loin ».

## Indices

> **Indice 1 (6.1)** — Une carte, dans le DOM du tableau, est un élément `app-carte-candidature` : c'est le sélecteur du composant.

> **Indice 2 (6.1)** — `querySelectorAll(...)` renvoie une liste dont on compare la `length`. Pour le compteur, l'apostrophe est droite : copiez le libellé depuis cet énoncé.

> **Indice 1 (6.2)** — Le premier bouton du tableau est celui de la première carte, Altimeuse, dont la relance est due : il est actif.

> **Indice 2 (6.2)** — `service.relancer` est un `vi.fn()` : il retient chacun de ses appels et leurs arguments. Le matcher `toHaveBeenCalledWith(...)` vérifie qu'un appel a eu lieu avec ces arguments, comme `Verify()` dans Moq. C'est celui de la correction.

> **Indice 1 (6.3)** — La doublure se reconfigure dans le test, avant le clic : `service.relancer.mockReturnValue(...)`, avec `throwError(() => new DejaRelancee(12))`. `throwError` et `DejaRelancee` sont déjà importés.

> **Indice 2 (6.3)** — Reçu `undefined` à la place du message ? Le clic a modifié un signal, mais le DOM n'est pas encore à jour : attendez la stabilité de la fixture avant de lire `.message`.

## Réussi si

- [ ] 6.1 et 6.2 sont verts, et chacun a été vu rouge une fois en changeant l'attendu.
- [ ] L'appel au service est vérifié avec `toHaveBeenCalledWith`, sur l'identifiant et sur la date fournie par le provider.
- [ ] La spec ne contient ni `provideHttpClient` ni `HttpTestingController` : aucune requête HTTP, même simulée.
- [ ] La date ne vient que du provider `{ provide: AUJOURDHUI, useValue: '2026-12-09' }` : aucun `new Date()` dans la spec ; les tests passeraient à l'identique un autre jour.
- [ ] La prédiction du compteur au `'2026-12-16'` est écrite en commentaire, justifiée, et comparée au résultat obtenu ; le provider est revenu à `'2026-12-09'`.
- [ ] `tableau-relances.ts` n'a pas été modifié.

## Pour aller plus loin

- Écrivez le test du succès : après le clic, `.message` contient `Relance enregistrée`.
- Le tableau finit par faire un appel HTTP à travers le service. Pourquoi ce test n'utilise-t-il pas `HttpTestingController`, alors que la Mission 4 l'utilisait ?
- Référence : « Testing services » (doublure `Mocked<T>` et `vi.fn()`), https://angular.dev/guide/testing/services

## Correction

Correction projetée en salle, puis publiée sur GitHub.
