# Portfolio

My personal portfolio site: selected work, certificates and CV.

**Live:** https://mahmoud51321.github.io/Portfolio/

## Stack

React 19 · Tailwind CSS v4 · esbuild · GitHub Pages

The page is a React app compiled to a single self-contained `index.html` (CSS, JS and the
project screenshots are inlined), which GitHub Pages serves directly.

## What's inside

- `main.jsx`, `App.jsx` — the React app: hero, selected work, about and contact
- `index.css` — Tailwind v4 entry with the colour and type tokens
- `template.html` — the HTML shell the build fills in
- `build.mjs` — compiles the app and writes `dist/index.html`
- `work-*.webp` — screenshots of the live projects, inlined at build time
- `certificate/` — certificate PDFs, `Mahmoud-Elsayed-CV.pdf` at the root

## Run locally

```bash
npm install
npm run build
open dist/index.html
```
