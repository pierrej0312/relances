# Mission 2 — Qui relancer aujourd'hui ?

- Durée : 20 min · Seul ou en binôme · Livrable : `relance-due.ts` et les tests 2.1 à 2.6 de `relance-due.spec.ts`, verts
- Branche : `mon-travail` (point de reprise : `depart`, voir la fiche « Git de survie »)
- Place dans le fil rouge : `joursEntre` existe et est testé. `relanceDue` sera utilisée par la carte (Mission 5) pour activer ou non le bouton « Relancer », et par le tableau (Mission 6) pour compter les relances du jour.
- Objectifs : écrire une fonction en TDD (rouge, vert, refactor) ; isoler la raison de chaque test ; tester une erreur ; traiter la date du jour comme une dépendance.
- Prérequis : Mission 1 ; démo 2.1 et 2.2 faite avec le formateur.

## Contexte

Mercredi 9 décembre 2026, 8h. Le tableur propose de relancer Logiwal, qui a répondu non le 20 novembre. Il ne dit rien pour Corvex Software, sans nouvelles depuis le 2 décembre. La règle tient en cinq lignes, et sa borne de 7 jours se rate d'un jour : vous l'écrivez tests d'abord, dans `src/app/features/candidatures/relance-due.ts`.

## Règle métier

`relanceDue(candidature, aujourdHui)` renvoie `true` si la candidature doit être relancée le jour `aujourdHui`.

- Dates en texte `AAAA-MM-JJ`. Délais en jours calendaires (pas de jours ouvrables, pas de jours fériés). Utilisez `joursEntre(candidature.dernierContact, aujourdHui)`.
- Une relance est due si les trois conditions sont réunies :
  - statut `'envoyee'` ou `'relancee'` ;
  - dernier contact il y a **7 jours ou plus** ;
  - moins de deux relances déjà faites (`nbRelances < 2`).
- Statut `'refusee'` ou `'entretien'` : jamais de relance.
- Dernier contact dans le futur : la fonction lève une erreur dont le message contient le mot `futur`.
- La date du jour arrive en paramètre. `relanceDue` ne lit jamais l'horloge : aucun `new Date()` dans ce fichier.

Dans la spec, la constante `AUJOURDHUI` vaut `'2026-12-09'`, et la fabrique `candidature({ ... })` renvoie une candidature complète (Altimeuse, statut `'envoyee'`, dernier contact `'2026-12-06'`, `nbRelances: 0`) dont vous ne changez que ce qui compte pour le test.

## Méthode, pour chaque test

1. Remplacez le `it.todo(...)` par un `it(...)` complet, en gardant l'intitulé.
2. Enregistrez et regardez-le échouer. Lisez le message : est-ce l'échec attendu ?
3. Écrivez le minimum de code pour le faire passer.
4. Tous les tests verts : relisez le code et le test, nettoyez si besoin.

Un test vert dès son écriture n'est pas une faute, mais il doit être compris : inversez l'attendu une seconde (`true` ↔ `false`), vérifiez qu'il devient rouge, remettez-le, et sachez dire pourquoi il passait.

## Consignes

**2.1 et 2.2 (démo, déjà faits avec le formateur)**
- `2.1 ne relance pas une candidature envoyée il y a 3 jours` : dernier contact `'2026-12-06'` → `false`. Rendu vert par `return false;` (« fake it »).
- `2.2 relance une candidature envoyée il y a 14 jours` : dernier contact `'2026-11-25'` → `true`. Oblige à écrire le vrai calcul avec `joursEntre`.

Si vous avez manqué la démo, voici 2.1 ; écrivez 2.2 sur le même modèle :

```ts
it('2.1 ne relance pas une candidature envoyée il y a 3 jours', () => {
  const c = candidature({ dernierContact: '2026-12-06' });
  expect(relanceDue(c, AUJOURDHUI)).toBe(false);
});
```

**2.3 — `relance à 7 jours exactement, pas à 6`.** Dernier contact `'2026-12-02'` → `true` ; dernier contact `'2026-12-03'` → `false`. Les deux cas dans le même test : ils décrivent la même frontière.

**2.4 — `ne relance jamais une candidature refusée`.** Statut `'refusee'`, dernier contact `'2026-11-09'` (30 jours) → `false`.

**2.5 — `ne relance jamais quand un entretien est obtenu`.** Statut `'entretien'`, dernier contact `'2026-11-25'` → `false`.

**2.6 — `refuse un dernier contact dans le futur`.** Dernier contact `'2026-12-15'` → erreur dont le message contient `futur`.

**Bonus 2.7 — `(bonus) arrête après deux relances sans réponse`.** Statut `'relancee'`, dernier contact `'2026-11-25'`, `nbRelances: 2` → `false`. Sans ce test, la règle des deux relances reste non codée chez vous : la correction la contient.

**Bonus 2.8 — `(bonus) compte correctement à travers le changement d'année`.** Dernier contact `'2026-12-28'`, et cette fois la date du jour est `'2027-01-04'` → `true`.

## Indices

> **Indice 1 (2.4, 2.5)** — Pourquoi 30 jours et 14 jours, et pas le dernier contact par défaut de la fabrique (3 jours) ? Avec 3 jours, que renverrait votre code actuel, avec ou sans règle sur le statut ?

> **Indice 2 (2.4, 2.5)** — Un test ne doit avoir qu'une raison d'être vert. Choisissez des données où seule la règle testée empêche la relance : si vous retirez cette règle du code, le test doit devenir rouge.

> **Indice 1 (2.6)** — Écrit `expect(relanceDue(c, AUJOURDHUI)).toThrow('futur')`, le test échoue même avec le bon code : l'erreur est levée pendant l'appel, avant qu'`expect` ne reçoive quoi que ce soit.

> **Indice 2 (2.6)** — `expect` doit recevoir une fonction qui fera l'appel elle-même : `expect(() => ...)`. Côté code, relisez le dernier test de `jours-entre.spec.ts` : que renvoie `joursEntre` quand le dernier contact est après la date du jour ?

> **Indice (2.8)** — S'il passe d'emblée, cherchez dans `jours-entre.spec.ts` le test qui couvre déjà ce cas.

## Refactor

Les constantes `DELAI_RELANCE_JOURS` (7) et `MAX_RELANCES` (2) sont déclarées en tête de `relance-due.ts`. Une fois au vert, remplacez les `7` et `2` écrits en dur par ces constantes. Les tests restent verts sans être touchés. La Mission 3 réutilisera `DELAI_RELANCE_JOURS`.

## Réussi si

- [ ] `npx ng test --no-watch --reporters verbose` montre 2.1 à 2.6 réussis, et les cinq tests de `joursEntre` toujours verts.
- [ ] Chaque test a été vu rouge avant son code, ou, vert d'emblée, a été inversé une seconde et vous savez dire pourquoi il passait.
- [ ] 2.4 et 2.5 deviennent rouges si l'on retire la règle sur le statut.
- [ ] `relance-due.ts` ne contient aucun `new Date()`, et le corps de `relanceDue` n'écrit ni `7` ni `2` en dur (seules les deux constantes les déclarent).

## Pour aller plus loin

- Une candidature refusée avec un dernier contact le `'2026-12-15'` : erreur ou `false` ? La règle ne tranche pas : décidez, écrivez le test, et regardez ce que fait votre code. Que change l'ordre de vos `if` ?
- Le test 2.1 écrit avec `new Date()` à la place de `AUJOURDHUI` serait vert aujourd'hui. Serait-il encore vert le 16 décembre ? Faites le calcul.
- Référence : `toThrow` dans la documentation de Vitest, https://vitest.dev/api/expect

## Correction

Correction projetée en salle, puis publiée sur GitHub.
