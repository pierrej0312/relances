# Mission 5 — La carte de candidature

- Durée : 30 min · Seul ou en binôme · Livrable : le gabarit de `carte-candidature.ts` et les tests 5.1 à 5.4 de `carte-candidature.spec.ts`, verts
- Branche : `mission-5`, créée pendant la bascule collective depuis la correction de la Mission 4 (fiche « Git de survie », section 4)
- Place dans le fil rouge : la règle (`relanceDue`), le libellé (`statutRelance`) et le service existent et sont testés. La carte est le premier élément visible ; le tableau de la Mission 6 en affiche une par candidature.
- Objectifs : tester un composant avec TestBed et `ComponentFixture` ; fournir des entrées avec `setInput` ; vérifier le rendu ; écouter une sortie avec un espion `vi.fn()` ; simuler un clic.
- Prérequis : démos sur le composant `Bandeau` (rendu, `setInput`, espion `vi.fn()` sur la sortie `fermer`) ; vous transposez à la carte. Tout le monde part de la même base : votre travail du matin reste dans `mon-travail`.

## Contexte

Le matin, sur la liste, chaque candidature tient sur une carte : l'entreprise, la ville et le poste, où en est la relance, et un bouton « Relancer ». Le bouton n'est cliquable que si la relance est due : impossible de relancer Logiwal, qui a refusé, ni Sambrelec Digital, contactée il y a trois jours. Le composant `CarteCandidature` déclare déjà ses entrées et sa sortie ; son gabarit est vide.

## Ce que la carte doit faire

Entrées déjà déclarées : `candidature` (obligatoire, une `Candidature`) et `aujourdHui` (obligatoire, date `AAAA-MM-JJ`). Sortie déjà déclarée : `relancer`, qui émet un `number`.

Points d'accroche imposés (les tests les cherchent) :

| Élément | Contenu |
|---|---|
| `<h3>` | le nom de l'entreprise, seul |
| élément de classe `lieu` | la ville et le poste |
| élément de classe `statut` | le libellé du pipe `statutRelance` pour la date `aujourdHui` |
| `<button>` de texte `Relancer` | actif si et seulement si `relanceDue(candidature, aujourdHui)` vaut `true` ; au clic, émet l'`id` de la candidature sur `relancer` |

Le 2026-12-09, avec les données d'exemple :

| Candidature | Statut affiché | Bouton |
|---|---|---|
| Altimeuse (id 12), Liège, Développeur .NET junior | `Sans réponse depuis 14 jours` | actif, émet `12` |
| Sambrelec Digital (id 14) | `Relance dans 4 jours` | désactivé |
| Logiwal (id 15) | `Refusée` | désactivé |

La spec déclare déjà `altimeuse`, `sambrelec` et `logiwal`.

## Ordre d'un test de composant (zoneless)

1. `TestBed.createComponent(CarteCandidature)` ;
2. `fixture.componentRef.setInput(...)` pour **les deux** entrées ;
3. `await fixture.whenStable()` ;
4. lecture du DOM dans `fixture.nativeElement`, puis assertions.

Pas de `fixture.detectChanges()` dans cette journée.

## Consignes

En TDD, un test à la fois, même méthode qu'en Mission 2.

**5.1 — `affiche l'entreprise, la ville et le poste`.** Carte d'Altimeuse : le `h3` contient exactement `Altimeuse` ; l'élément `.lieu` contient `Liège` et `Développeur .NET junior`.

**5.2 — `affiche le statut de relance`.** Carte d'Altimeuse le 2026-12-09 : l'élément `.statut` contient exactement `Sans réponse depuis 14 jours`.

**5.3 — `désactive « Relancer » quand la relance n'est pas due`.** Le bouton est désactivé (`disabled`) pour Sambrelec Digital et pour Logiwal.

**5.4 — `émet l'identifiant au clic quand la relance est due`.** Carte d'Altimeuse : le bouton est actif ; un clic émet `12`, une seule fois.

**Bonus 5.5 — `(bonus) n'émet rien si le bouton est désactivé`.** Carte de Logiwal : un clic n'émet rien. Ce test passe sans nouveau code : c'est un test de caractérisation. Expliquez pourquoi il passe.

## Messages que vous pouvez rencontrer

| Message | Cause | Correction |
|---|---|---|
| `TS2339: Property 'entreprise' does not exist on type 'InputSignal<Candidature>'.` | entrée lue sans parenthèses dans le gabarit | `candidature().entreprise` |
| `NG0950: Input "candidature" is required but no value is available yet.` | `whenStable` (ou la lecture du DOM) avant le `setInput` de cette entrée | relire l'ordre ci-dessus ; le nom entre guillemets dit quelle entrée manque |
| `NG8004: No pipe found with name 'statutRelance'.` | pipe absent du tableau `imports` du composant | l'ajouter à `imports`, et l'importer en tête de fichier |
| `TS2304: Cannot find name 'relanceDue'.` | fonction utilisée sans `import` en tête de fichier | `import { relanceDue } from './relance-due';` |
| `NG8109: aRelancer is a function and should be invoked` (avertissement) | signal ou `computed` écrit sans parenthèses dans le gabarit | `aRelancer()` |
| reçu `' Sans réponse depuis 14 jours '`, espaces autour | retours à la ligne autour de `{{ }}` dans le gabarit | écrire la balise sur une seule ligne |

Les erreurs `TS…` et `NG8004` empêchent la compilation : la sortie affiche `Application bundle generation failed` et aucun test ne tourne.

## Indices

> **Indice 1 (5.1, test)** — Les éléments se trouvent avec `fixture.nativeElement.querySelector('h3')`, `querySelector('.lieu')`, et leur texte avec `.textContent`. Pour `.lieu`, `toContain` suffit : l'ordre et le séparateur sont libres.

> **Indice 2 (5.1, gabarit)** — `candidature` est un signal : dans le gabarit, on lit sa valeur en l'appelant, `{{ candidature().entreprise }}`, puis `ville` et `poste` de la même façon.

> **Indice 1 (5.2)** — Le pipe s'écrit dans le gabarit `{{ candidature() | statutRelance: aujourdHui() }}`. Le composant est autonome (standalone) : ce qu'il utilise dans son gabarit doit figurer dans son tableau `imports`.

> **Indice 2 (5.2)** — En tête de `carte-candidature.ts` : `import { StatutRelancePipe } from './statut-relance.pipe';`, puis `imports: [StatutRelancePipe]` dans `@Component`.

> **Indice 1 (5.3)** — La règle existe déjà (`relanceDue`, Mission 2) : ne la réécrivez pas dans le gabarit. Le bouton est **désactivé** quand la relance **n'est pas** due.

> **Indice 2 (5.3)** — Dans la classe, un `computed` (importé depuis `@angular/core`) nommé `aRelancer`, qui appelle `relanceDue` avec les deux entrées lues comme signaux. Dans le gabarit : `[disabled]="!aRelancer()"`. Sans le `!`, le bouton est désactivé exactement quand il faudrait relancer, et 5.3 échoue sur Sambrelec Digital avec `expected false to be true`.

> **Indice 1 (5.4, test)** — Abonnez l'espion à la sortie avant le clic : `fixture.componentInstance.relancer.subscribe(espion)`. Le clic (`bouton.click()`) déclenche l'émission immédiatement : pas besoin d'attendre après.

> **Indice 2 (5.4, gabarit)** — Une sortie déclarée avec `output()` émet avec `.emit(valeur)` : `(click)="relancer.emit(candidature().id)"`.

## Refactor

Après 5.2, les tests répètent les mêmes lignes de préparation. Écrivez dans la spec une fonction `async creerCarte(candidature)` qui fait les étapes 1 à 3 et renvoie de quoi lire la carte (la fixture, l'élément racine, le bouton). Chaque test n'écrit plus que ce qui le distingue.

## Réussi si

- [ ] 5.1 à 5.4 sont verts ; chacun a été vu rouge avant son code.
- [ ] Les deux `setInput` précèdent toujours `await fixture.whenStable()` ; aucun `detectChanges()` dans la spec.
- [ ] La sortie est vérifiée par `toHaveBeenCalledExactlyOnceWith(12)`.
- [ ] La règle d'activation vient de `relanceDue`, le libellé de `statutRelance` : aucune règle métier recopiée dans le composant.
- [ ] Les tests de `relanceDue`, du pipe et du service sont toujours verts.

## Pour aller plus loin

- La correction vérifie en 5.4 que le bouton est actif avant de regarder l'espion. Que dirait l'échec sans cette ligne, si le bouton était désactivé par erreur ?
- Corvex Software (id 13), contactée le 2026-12-02 : quels statut et état du bouton attendez-vous ? Écrivez le test.
- Référence : « Component testing scenarios », https://angular.dev/guide/testing/components-scenarios

## Correction

Correction projetée en salle, puis publiée sur GitHub. Elle sert de point de départ commun à la Mission 6.
