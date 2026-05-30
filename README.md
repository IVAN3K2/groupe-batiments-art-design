# Groupe Bâtiments Art Design — Site vitrine

Site vitrine React (Vite) pour **GROUPE BÂTIMENTS ART DESIGN** — construction, architecture et finitions au Cameroun.

## Stack

- React 19 + Vite 7
- React Router (lazy loading)
- Framer Motion, react-icons
- i18next (FR / EN)
- CSS design system custom

## Commandes

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # sortie dans dist/
npm run preview  # prévisualiser le build
npm run lint
```

## Configuration

Fichier central : `src/config/site.js` (WhatsApp, e-mail, réseaux sociaux, navigation).

Traductions : `src/i18n/locales/{fr,en}/`.

Images projet : `src/assets/images/`.

## Déploiement sur Vercel

### Option A — Interface Vercel (recommandé)

1. Créer un dépôt Git (GitHub, GitLab ou Bitbucket) et pousser ce projet.
2. Aller sur [vercel.com](https://vercel.com) → **Add New Project**.
3. Importer le dépôt.
4. Vercel détecte **Vite** automatiquement :
   - **Build Command** : `npm run build`
   - **Output Directory** : `dist`
5. Cliquer **Deploy**.

Le fichier `vercel.json` gère le routage SPA (React Router).

### Option B — CLI Vercel

```bash
npm i -g vercel
vercel login
vercel
```

Répondre aux questions (projet lié, répertoire racine `.`). Pour la production :

```bash
vercel --prod
```

## Après le déploiement

- Mettre à jour les URLs des réseaux sociaux dans `src/config/site.js`.
- Remplacer `public/favicon.svg` par votre logo si besoin.
- Ajouter un domaine personnalisé dans Vercel → **Settings** → **Domains**.

## Licence

Projet privé — Groupe Bâtiments Art Design.
