# Mission 7 — La carte avec Testing Library

- Durée : 20 min · Seul ou en binôme · Livrable : les tests 7.1 à 7.3 de `carte-candidature.atl.spec.ts`, verts, et un argument pour et un contre Angular Testing Library en commentaire en tête du fichier
- Branche : `mission-6`, sans changer de branche (point de reprise : la correction de la Mission 6, une fois publiée ; fiche « Git de survie », section 4)
- Place dans le fil rouge : la carte est écrite et testée avec TestBed depuis la Mission 5. Vous réécrivez ses tests du point de vue de la personne qui l'utilise, pour comparer les deux approches avant le Labo Angular.
- Objectifs : rendre un composant avec `render` ; le retrouver par rôle et par texte avec `screen` ; vérifier avec les matchers de jest-dom ; cliquer avec `user-event` ; écouter une sortie avec `outputBinding`.
- Prérequis : présentation d'Angular Testing Library (`render`, `screen`, requêtes, jest-dom, `user-event`).

## Contexte

Les tests de la Mission 5 connaissent la structure HTML de la carte : un `h3`, des classes `lieu` et `statut`. Renommez une classe et ils cassent, alors que l'écran n'a pas changé pour l'utilisateur. Angular Testing Library cherche ce que l'utilisateur voit et utilise : un titre « Altimeuse », un bouton nommé « Relancer ». Les comportements testés sont ceux de la Mission 5 ; seule la façon de trouver les éléments change.

## Ce que la spec fournit

Les imports sont en place en tête de `carte-candidature.atl.spec.ts` : `render` et `screen` depuis `@testing-library/angular/zoneless`, `inputBinding` et `outputBinding` depuis `@angular/core`, `userEvent`, et les matchers de jest-dom (`import '@testing-library/jest-dom/vitest'`). `altimeuse` et `logiwal` sont déclarées.

Les entrées se passent par l'option `bindings` de `render`, avec une fonction qui renvoie la valeur :

```ts
await render(CarteCandidature, {
  bindings: [inputBinding('candidature', () => altimeuse), inputBinding('aujourdHui', () => '2026-12-09')],
});
```

Angular Testing Library 19.6 publie trois points d'entrée : `@testing-library/angular`, `@testing-library/angular/zone` et `@testing-library/angular/zoneless`. Relances est zoneless : on utilise `/zoneless`. Les exemples en ligne qui passent les entrées par une option `inputs` visent un autre point d'entrée : avec `/zoneless`, cette option n'existe pas.

## Consignes

Contraintes pour les quatre tests : ni `fixture`, ni `querySelector`, ni sélecteur CSS.

**7.1 — `affiche l'entreprise`.** La carte d'Altimeuse affiche un titre dont le nom est `Altimeuse`.

**7.2 — `désactive « Relancer » pour une candidature refusée`.** Carte de Logiwal : le bouton nommé `Relancer` est désactivé.

**7.3 — `émet l'identifiant quand on clique sur « Relancer »`.** La démo l'a fait sur le bandeau (sortie `fermer`) ; faites-le sur la carte. Carte d'Altimeuse : un clic sur `Relancer`, fait avec `user-event`, émet `12`, une seule fois.

**Bonus 7.4 — `(bonus) affiche le statut de relance`.** Carte d'Altimeuse : le texte `Sans réponse depuis 14 jours` est affiché.

La carte existe : ces tests risquent d'être verts dès leur écriture. Pour chacun, changez une seconde le nom cherché (`Altimeuse` → `Altimeusse`) ou l'attendu, constatez le rouge et lisez le message.

## Indices

> **Indice 1 (7.1)** — Un `h3` a le rôle `heading` ; son nom accessible est son texte. On cherche par rôle d'abord : c'est la première ligne du tableau de priorité des requêtes présenté en cours.

> **Indice 2 (7.1)** — `screen.getByRole(rôle, { name: ... })`. Matchers de jest-dom utiles aujourd'hui : `toBeInTheDocument()` (l'élément est présent), `toBeDisabled()` / `toBeEnabled()` (état du bouton), `toHaveTextContent(...)` (texte contenu dans un élément déjà trouvé). En cas de doute sur ce que voit la bibliothèque, `screen.debug()` affiche le DOM rendu.

> **Indice (7.2)** — Un des matchers de jest-dom de l'Indice 2 (7.1) lit l'état désactivé d'un élément : pas besoin de consulter la propriété `disabled`.

> **Indice 1 (7.3)** — Erreur `TS2769` sur `render` : une option n'existe pas dans le point d'entrée `/zoneless`. Relisez l'encadré « Ce que la spec fournit ».

> **Indice 2 (7.3)** — La sortie s'écoute dans le même tableau `bindings`, avec `outputBinding('relancer', espion)`. Avec `user-event` : `const user = userEvent.setup();`, puis `await user.click(...)` (le clic renvoie une promesse).

## Refactor

Ouvrez côte à côte `carte-candidature.spec.ts` (Mission 5) et `carte-candidature.atl.spec.ts`. Notez ce qui a disparu (fixture, `setInput`, `whenStable`, sélecteurs) et ce qui a été ajouté. Écrivez en commentaire, en tête du fichier ATL, un argument pour Angular Testing Library et un argument contre, tirés de cette comparaison.

## Réussi si

- [ ] 7.1, 7.2 et 7.3 sont verts, et chacun a été vu rouge une fois.
- [ ] Aucun `fixture`, `querySelector` ni sélecteur CSS dans `carte-candidature.atl.spec.ts`.
- [ ] La sortie est vérifiée par un espion passé à `outputBinding`, avec `toHaveBeenCalledExactlyOnceWith(12)`.
- [ ] Le commentaire en tête du fichier contient un argument pour et un argument contre, chacun appuyé sur un exemple de vos deux specs.
- [ ] Les tests de la Mission 5 sont toujours verts.

## Pour aller plus loin

- Dans le gabarit de la carte, renommez le temps d'un essai la classe `statut` en `etat`. Quel test de la Mission 5 devient rouge ? Le test 7.4 aussi ? Remettez `statut`.
- Votre test 7.2 utilise `getByRole`. Quand préféreriez-vous `queryByRole`, ou `findByRole` ?
- Référence : « About Queries », https://testing-library.com/docs/queries/about

## Correction

Correction projetée en salle, puis publiée sur GitHub.
