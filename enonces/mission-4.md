# Mission 4 — Parler à l'API des candidatures

- Durée : 20 min · Seul ou en binôme · Livrable : `candidature.service.ts` et les tests 4.1 à 4.3 de `candidature.service.spec.ts`, verts
- Branche : `mon-travail` (point de reprise : la correction de la Mission 3, une fois publiée ; fiche « Git de survie », section 4)
- Place dans le fil rouge : jusqu'ici, les candidatures étaient dans le code (`CANDIDATURES_EXEMPLE`). Désormais elles viennent d'une API. Le tableau de la Mission 6 appellera ce service.
- Objectifs : tester un service HTTP sans serveur avec `HttpTestingController` ; vérifier la méthode, l'URL et le corps d'une requête ; traduire une erreur HTTP en erreur métier.
- Prérequis : démo du test 4.1 avec le formateur. Les Missions 2 et 3 ne sont pas nécessaires : le service ne les utilise pas.

## Contexte

L'API de Relances n'existe pas encore, mais son contrat est fixé avec l'équipe back-end. Un cas est déjà connu : un double clic sur « Relancer », ou deux onglets ouverts, envoient deux fois la même relance le même jour, et l'API répond `409 Conflict` à la seconde. Le reste de l'application ne doit pas connaître les codes HTTP : le service les traduit en erreurs métier, déjà écrites dans `erreurs.ts`.

## Contrat de l'API

| Méthode du service | Requête | Réponse | Ce que renvoie l'observable |
|---|---|---|---|
| `lister()` | `GET /api/candidatures` | `200`, tableau de candidatures | le tableau |
| `relancer(id, date)` | `POST /api/candidatures/{id}/relances`, corps `{ date }` | `200`, sans contenu | une valeur vide |
| `relancer(id, date)` | idem | `409 Conflict` : relance déjà enregistrée ce jour-là | erreur `DejaRelancee` |
| `relancer(id, date)` | idem | `404 Not Found` : candidature inconnue | erreur `CandidatureIntrouvable` |
| `relancer(id, date)` | idem | toute autre erreur | l'erreur HTTP d'origine, inchangée |

Exemple : `relancer(12, '2026-12-09')` envoie `POST /api/candidatures/12/relances` avec le corps `{ date: '2026-12-09' }`.

La spec fournit déjà le `beforeEach` (`provideHttpClient()` puis `provideHttpClientTesting()`, injection du service et de `HttpTestingController` dans `service` et `http`) et l'`afterEach(() => http.verify())`.

## Style imposé pour toute la journée

- Les assertions sur la **requête** (méthode, corps) s'écrivent dès que `expectOne` l'a trouvée.
- La **valeur reçue** (ou l'erreur) est rangée dans une variable pendant le `subscribe` ; son assertion s'écrit après le `flush`, hors du `subscribe`.

Une assertion placée dans un rappel qui n'est jamais appelé ne s'exécute pas, et le test reste vert. C'est le modèle de la démo et de la correction :

```ts
it('4.1 liste les candidatures avec un GET', () => {
  let recu: unknown;
  service.lister().subscribe(liste => (recu = liste));

  const requete = http.expectOne('/api/candidatures');
  expect(requete.request.method).toBe('GET');
  requete.flush(CANDIDATURES_EXEMPLE);

  expect(recu).toEqual(CANDIDATURES_EXEMPLE);
});
```

Pour ranger une erreur plutôt qu'une valeur : `subscribe({ error: e => (erreur = e) })`, avec `let erreur: unknown;` déclaré avant.

## Consignes

**4.1 — `liste les candidatures avec un GET`.** Fait en démo. Si ce n'est pas encore le cas chez vous, recopiez le test ci-dessus, voyez-le rouge, puis écrivez `lister()`.

**4.2 — `enregistre une relance avec un POST et la date`.** `relancer(12, '2026-12-09')` : la requête part sur `/api/candidatures/12/relances`, en `POST`, avec le corps `{ date: '2026-12-09' }`. Répondez à la requête avec `flush(null)`.

**4.3 — `traduit une réponse 409 en DejaRelancee`.** Même appel ; répondez par une erreur 409 : `flush('Déjà relancée', { status: 409, statusText: 'Conflict' })`. L'erreur reçue par l'abonné doit être une instance de `DejaRelancee`. Écrivez d'abord le test, avec le code de 4.2 inchangé, et lisez l'échec avant d'écrire le moindre `catchError`.

**Bonus 4.4 — `(bonus) traduit une réponse 404 en CandidatureIntrouvable`.** `relancer(99, '2026-12-09')`, réponse `404` (`statusText: 'Not Found'`) → instance de `CandidatureIntrouvable`.

## Indices

> **Indice 1 (4.1)** — Dans le service, `HttpClient` est déjà injecté dans `this.http`. Une requête GET typée s'écrit `this.http.get<Candidature[]>(url)` ; elle renvoie déjà un `Observable` : la méthode n'a qu'à le renvoyer.

> **Indice 1 (4.2)** — Message `Expected one matching request for criteria "Match URL: /api/candidatures/12/relances", found none.` : la requête n'est jamais partie. Un observable de `HttpClient` n'envoie rien tant que personne ne s'y abonne.

> **Indice 2 (4.2)** — Côté service, la forme est `this.http.post<void>(url, { date })` ; l'URL contient l'`id` : une chaîne entre accents graves permet d'y insérer `${id}`. Côté test, le corps se lit dans `requete.request.body` ; c'est un objet : `toBe` compare les références, `toEqual` compare le contenu.

> **Indice 1 (4.3)** — Rouge attendu avant le code : `expected HttpErrorResponse{ …(11) } to be an instance of DejaRelancee`. L'erreur traverse le service sans être touchée. C'est dans le service, entre `http.post(...)` et l'abonné, qu'il faut la remplacer.

> **Indice 2 (4.3)** — Imports à ajouter en tête de `candidature.service.ts` : `catchError` et `throwError` depuis `rxjs` (à côté d'`Observable`), `HttpErrorResponse` depuis `@angular/common/http` (à côté d'`HttpClient`), `DejaRelancee` et `CandidatureIntrouvable` depuis `./erreurs`. Ensuite : `.pipe(catchError((erreur: HttpErrorResponse) => ...))` à la suite du `post` ; dans `catchError`, regardez `erreur.status`, renvoyez `throwError(() => new DejaRelancee(id))` pour le 409, et `throwError(() => erreur)` pour toute autre erreur.

## Refactor

- Vos tests n'appellent ni `TestBed.configureTestingModule` ni `TestBed.inject` : tout passe par le `beforeEach` fourni.
- Côté service, un seul `catchError` traite le 409 et le 404 ; toute autre erreur repart telle quelle.

## Réussi si

- [ ] 4.1, 4.2 et 4.3 sont verts, sans serveur et sans `ng serve`.
- [ ] Dans chaque test, les `expect` sont hors du `subscribe` : ceux de la requête après `expectOne`, ceux de la valeur ou de l'erreur reçue après `flush`.
- [ ] Le test 4.3 a été vu rouge avec le message de l'Indice 1, avant l'ajout du `catchError`.
- [ ] `afterEach(() => http.verify())` est toujours présent et passe.

## Pour aller plus loin

- Dans 4.2, ajoutez juste après le premier appel `service.relancer(13, '2026-12-09').subscribe();`, sans `expectOne` pour cette requête. Quel test échoue en premier, et sur quelle ligne ? Pourquoi les tests suivants échouent-ils aussi ? Retenez : on lit toujours le premier échec. Retirez la ligne.
- Écrivez le test d'une réponse `500` : l'abonné doit recevoir l'erreur HTTP d'origine, avec son `status`.
- Référence : « Test requests », https://angular.dev/guide/http/testing

## Correction

Correction projetée en salle, puis publiée sur GitHub. Elle sert de point de départ commun à la Mission 5.
