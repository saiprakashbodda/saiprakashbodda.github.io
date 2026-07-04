# saiprakashbodda.github.io

Personal portfolio of **Bodda Sai Prakash** — Backend Software Engineer.

🔗 **Live:** https://saiprakashbodda.github.io

## Tech stack

- **React 18 + Vite** — fast, component-based single-page site
- **Plain modern CSS** — design tokens, responsive layout, light/dark theme
- **GitHub Actions → GitHub Pages** — automated build & deploy on every push to `main`

## Local development

```bash
npm install
npm run dev        # dev server at http://localhost:5173
```

## Production build

```bash
npm run build      # outputs static site to dist/
npm run preview    # preview the production build locally
```

## Deployment

Every push to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml),
which builds the site and publishes `dist/` to GitHub Pages.

> One-time setup: **Settings → Pages → Source → GitHub Actions.**

## Content

All resume content lives in [`src/data/resume.js`](src/data/resume.js) — edit that file
to update the site. Sections are rendered from that single source of truth.
