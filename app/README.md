# Portfolio — React app

The source for https://mahmoud51321.github.io/Portfolio/ : React 18, TypeScript, Tailwind CSS 3, built with Vite.

The repository root holds the production build (`index.html` and `assets/`), which is what GitHub Pages serves. This folder is the source that build comes from.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173/Portfolio/
npm run build    # type-checks, then writes dist/
```

## Publish

```bash
npm run build
cp -r dist/* ..   # index.html and assets/ land at the repository root
```

Commit the root files and GitHub Pages rebuilds from `main`.

## Layout

- `index.html` — the Vite entry: page metadata, Google Fonts, the empty `#root`
- `src/main.tsx` — mounts `<App />` into `#root`
- `src/App.tsx` — the page: nav, sections in order, footer
- `src/components/` — one component per section, plus the small shared pieces
  - `Nav`, `ThemeToggle` — the fixed header, the mobile menu, the light/dark switch
  - `Hero`, `Stats`, `ProfileArt` — the opening screen
  - `About`, `Skills`, `Services` — the middle sections
  - `Experience` — the alternating timeline
  - `Projects`, `ProjectCard`, `ClientWork` — the filtered work grid
  - `Testimonial`, `Contact`, `Footer`
  - `Reveal` — fades a block up the first time it scrolls into view
  - `SectionNumber` — the small label above each heading
- `src/data/site.ts` — all the content: skills, services, experience, projects, contact links
- `src/hooks/` — `useTheme` (light/dark), `useTypedRole` (the typing line), `useActiveSection` (nav highlight)
- `src/index.css` — the design tokens for both themes, plus the backdrop, noise and keyframes

## Notes

- `base: '/Portfolio/'` in `vite.config.ts` is required: the site is a GitHub Pages project page, not a root site.
- Tailwind's breakpoints are redefined as max-widths (`w800:`, `w700:` …) because the design was drawn desktop-first.
- Colours are CSS variables, so `bg-surface` or `text-muted` follow the theme and `dark:` is only needed for one-off overrides.
