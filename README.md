# Portfolio

My personal portfolio site: selected work, certificates and CV.

**Live:** https://mahmoud51321.github.io/Portfolio/

## Stack

HTML, CSS and vanilla JavaScript, served directly by GitHub Pages. No build step.

- `index.html` — the page: hero, about, skills, services, experience, selected work, client work, contact
- `style.css` — the light theme, with a dark variant behind the theme toggle
- `script.js` — theme toggle, mobile nav, scroll reveals, contact form checks
- `og-image.jpg` — 1200x630 social preview image
- `work-*.webp` — screenshots of the live projects, loaded lazily
- `img/` — portrait, logo and older project thumbnails
- `certificate/` — certificate PDFs, and `Mahmoud-Elsayed-CV.pdf` at the root

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server
```

The React files from the earlier version (`App.jsx`, `main.jsx`, `index.css`, `build.mjs`, `package.json`, `template.html`) are not used by the live page.
