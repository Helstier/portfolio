# Jan Rain Alcantara | Developer Portfolio

Single-page portfolio built with **React + Vite + Tailwind CSS v4**, deployed on GitHub Pages.

Live site: https://helstier.github.io/portfolio/

## Run locally
```bash
npm install
npm run dev
```

## Edit your content
All text, skills, experience, projects and links live in `src/data/portfolio.js`.
Empty strings (for example `linkedin: ''`) are hidden automatically.

## Features
- Responsive navbar with mobile menu and active-section highlight
- Persistent dark / light mode (`useState` + `useEffect` + `localStorage`)
- Projects: category filter, live search (`useMemo`) and a details modal
- Live GitHub repositories (`fetch`, `async/await`, `try/catch`, loading and error states)
- Contact form with validation
- All repeating content rendered from arrays with `.map()` and unique keys

## Deploy (GitHub Pages)
1. The repo name must match `base` in `vite.config.js` (currently `/portfolio/`).
2. Push to `main`. In the repo go to **Settings > Pages > Build and deployment > Source: GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push.
