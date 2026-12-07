# Git de survie — Relances

Seules commandes Git de la journée. L'adresse du dépôt (`<url-du-depot>`) est projetée au tableau. Le matin, seule la branche `depart` est en ligne ; chaque correction est publiée par le formateur au moment où il la projette.

**Avant toute commande Git : tapez `q` pour arrêter `npx ng test`.** Tant que les tests tournent en mode surveillance, Vitest lit vos touches comme des raccourcis, et la commande Git ne s'exécute pas.

## 1. Le matin : cloner et créer votre branche

Dans le terminal ouvert sur votre dossier `dev` (voir « Instructions générales ») :

```
git clone <url-du-depot> relances
cd relances
git switch depart
git switch -c mon-travail
npm install
```

`mon-travail` est votre branche pour les Missions 1 à 4. `npm install` ne se lance qu'une fois : le `package.json` est le même sur toutes les branches. Des lignes `npm warn` peuvent s'afficher ; une ligne qui commence par `npm error` signale un échec : appelez le formateur.

## 2. Où en suis-je ?

```
git status
```

La première ligne donne la branche courante (`On branch mon-travail`). Suivent les fichiers modifiés depuis la dernière sauvegarde ; `nothing to commit, working tree clean` : tout est sauvegardé.

## 3. Sauvegarder votre essai

```
git add -A
git commit -m "mon travail"
```

`nothing to commit, working tree clean` : rien n'a changé depuis la dernière sauvegarde, continuez.

**Si le premier commit échoue avec « Author identity unknown »**, Git ne sait pas qui vous êtes. Une fois pour toutes sur ce poste :

```
git config --global user.name "Prénom Nom"
git config --global user.email "prenom.nom@example.com"
```

Puis relancez le `git commit`. L'adresse ne sort pas de votre poste : vous ne poussez rien sur GitHub. `git config --global user.name` sans valeur affiche le nom enregistré.

## 4. Repartir d'une correction

Au début des Missions 5 et 6, toute la classe repart de la même base. Attendez que le formateur annonce la correction publiée, puis :

```
git add -A
git commit -m "mon travail"
git fetch
git switch -c mission-5 origin/correction-mission-4
```

`git fetch` télécharge depuis GitHub les branches publiées depuis votre clone, dont la nouvelle correction, sans toucher à vos fichiers ni à votre branche. Pas de nouvel `npm install`. Votre essai reste intact : `git switch mon-travail` pour le retrouver.

Même principe si vous avez décroché, une fois la correction de la mission précédente publiée :

| Pour faire la mission | Commande, après le commit et le `git fetch` |
|---|---|
| 3 | `git switch -c mission-3 origin/correction-mission-2` |
| 4 | `git switch -c mission-4 origin/correction-mission-3` |
| 5 | `git switch -c mission-5 origin/correction-mission-4` |
| 6 | `git switch -c mission-6 origin/correction-mission-5` |
| 7 | `git switch -c mission-7 origin/correction-mission-6` |

| Message | Ce qu'il veut dire | Que faire |
|---|---|---|
| `error: Your local changes to the following files would be overwritten by checkout` | des modifications non sauvegardées | section 3, puis relancer le `git switch` |
| `fatal: a branch named 'mission-5' already exists` | la branche existe déjà | `git switch mission-5` |
| `fatal: invalid reference: origin/correction-mission-5` | correction pas encore publiée, ou `git fetch` oublié | `git fetch`, puis relancer ; sinon, attendre l'annonce du formateur |

## 5. Lire une correction sur GitHub

Une fois la correction publiée : sur la page du dépôt, choisissez sa branche dans le menu des branches, au-dessus de la liste des fichiers, puis ouvrez `src/app/features/candidatures/`. Chaque branche de correction se termine par un commit nommé « Correction de la mission N : … » : ouvrez-le pour ne voir que ce que la mission a changé.

## 6. Le terminal ne rend plus la main

Git affiche les longues sorties (`git log`, `git branch`…) page par page. Si la sortie tient sur l'écran, l'invite revient tout de suite. Si elle dépasse l'écran, la dernière ligne affiche `:` et l'invite ne revient pas : tapez `q` pour sortir.

## 7. Plan B sans Git : « Download ZIP »

1. Sur GitHub, choisissez **d'abord** la branche dans le menu des branches (`depart` le matin), puis bouton **Code**, **Download ZIP**.
2. Extrayez l'archive dans votre dossier `dev`, ouvrez un terminal dans le dossier extrait, lancez `npm install`.
3. Aux bascules, une fois la correction publiée : téléchargez le ZIP de sa branche (même procédure), renommez votre dossier `src` en `src-mon-essai`, puis copiez le dossier `src` de l'archive à sa place. Pas de nouvel `npm install`.
