# freshbites.co

Static rebuild of the Fresh Bites site (Astro). Pushing to `main` builds and deploys to GitHub Pages via `.github/workflows/deploy.yml`.

- Local dev: `npm install && npm run dev`
- Build: `npm run build` (output in `dist/`)
- Content: `src/pages/*.astro`, shared contact info in `src/data/site.js`
- Custom domain: `public/CNAME` (freshbites.co)
