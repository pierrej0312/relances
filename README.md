# Relances

Petite application Angular de suivi de candidatures : elle indique quelles candidatures relancer aujourd'hui.
Projet fil rouge de la journée « Tester une application Angular » (Technifutur, .NET 2026).

Angular 22.3, tests avec Vitest et jsdom (outillage par défaut du CLI), Angular Testing Library.

## Démarrer

```
git clone <url-du-depot> relances
cd relances
git switch depart
git switch -c mon-travail
npm install
npx ng test
```

`npx ng test` lance les tests en mode surveillance : ils se relancent à chaque enregistrement. `q` (ou `Ctrl+C`) pour arrêter.
Exécution unique : `npx ng test --no-watch`. Couverture : `npx ng test --no-watch --coverage` (rapport dans `coverage/relances/index.html`).

Sans Git : bouton **Code > Download ZIP** sur la page GitHub du dépôt, choisir d'abord la branche `depart`, extraire, puis `npm install`.

## Branches

| Branche | Contenu |
|---|---|
| `depart` | Point de départ : modèles, données d'exemple, `joursEntre` (exemple complet et testé), squelettes à compléter, listes de tests en `it.todo` |
| `correction-mission-2` | `relanceDue` et ses tests |
| `correction-mission-3` | + `StatutRelancePipe` |
| `correction-mission-4` | + `CandidatureService` (HTTP) |
| `correction-mission-5` | + `CarteCandidature` (TestBed) |
| `correction-mission-6` | + tests de `TableauRelances` avec un service simulé |
| `correction-mission-7` | + tests de la carte avec Angular Testing Library |

Chaque correction contient les précédentes. Le `package.json` est le même sur toutes les branches : pas de `npm install` en changeant de branche.

Lire une correction : ouvrir la branche sur la page GitHub du dépôt (liste des branches), sans rien changer chez soi.

Repartir d'une correction (fait ensemble en salle au début des missions 5 et 6) :

```
git add -A
git commit -m "mon travail"
git fetch
git switch -c mission-5 origin/correction-mission-4
```

Votre travail reste dans la branche `mon-travail`. Pour la mission 6 : `git switch -c mission-6 origin/correction-mission-5`.

## Règles métier

- Dates au format `AAAA-MM-JJ`, délais en jours calendaires.
- Une candidature « envoyée » ou « relancée » se relance quand le dernier contact date d'au moins 7 jours.
- Une candidature « refusée » ou au stade « entretien » ne se relance jamais.
- Après deux relances sans réponse, on arrête.
- La date du jour n'est jamais lue dans le code métier : elle est passée en paramètre, ou fournie par le jeton `AUJOURDHUI`.

Les entreprises des données d'exemple sont inventées.
