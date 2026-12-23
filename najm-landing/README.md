# NAJM Landing — Sprint 02 · Task 01

Landing page responsive réalisée avec **React + Vite + CSS natif** pour le Sprint 02 de NAJM.

## Fonctionnalités

- Structure en composants réutilisables : Header, Hero, Program, SectionTitle, FeatureCard, Project, CTA et Footer.
- Données du programme séparées dans `src/data/program.js`.
- `program.map()` avec une `key` unique et transmission des contenus par props.
- Mise en page responsive desktop / mobile.
- Navigation par ancres, lien e-mail et styles de focus clavier.
- Année du copyright calculée automatiquement.

## Installation

Prérequis : Node.js et npm installés.

```bash
npm install
npm run dev
```

Ouvrir l'adresse indiquée par Vite, généralement `http://localhost:5173`.

## Vérifier le build

```bash
npm run build
npm run preview
```

Le dossier `dist/` est généré par le build. Ne pas le committer.

## Structure

```text
najm-landing/
├── docs/
├── src/
│   ├── components/
│   │   ├── CTA.jsx
│   │   ├── FeatureCard.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Program.jsx
│   │   ├── Project.jsx
│   │   └── SectionTitle.jsx
│   ├── data/
│   │   └── program.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Captures d'écran à ajouter

Après avoir lancé le site :
- capture desktop à 1440 px de large → `docs/desktop.png`
- capture mobile à 390 px de large → `docs/mobile.png`

## GitHub

Créer un dépôt public nommé `najm-landing`, puis :

```bash
git init
git add .
git commit -m "Create NAJM React landing page"
git branch -M main
git remote add origin https://github.com/USERNAME/najm-landing.git
git push -u origin main
```

Remplacer `USERNAME` par votre identifiant GitHub.

## Auteur

À compléter : nom de l'étudiant et groupe (G1 ou G2).

© NAJM — Formation web G1 & G2
