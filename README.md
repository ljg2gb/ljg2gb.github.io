# Lydia Gregory

The homepage uses React, Tailwind CSS, and Vite. Use Node 24 or newer and pnpm 12.

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install --only-shell chromium
pnpm dev
```

Open the URL Vite prints. Edit the page layout in `src/App.jsx`, the bio and
skills in `src/Profile.jsx`, and experience and education in `src/Timeline.jsx`.
The shared theme lives in `src/index.css`.

Run `pnpm lint` to check Tailwind classes in JSX or `pnpm lint:fix` to apply
the suggested changes. With the ESLint extension enabled, VS Code applies
these fixes when you save a JSX file.

Run `pnpm build` followed by `pnpm preview` to check the production site.
The build prerenders both pages into `dist/index.html` and
`dist/portfolio/index.html` so they work with JavaScript disabled.

## Architecture portfolio

Open `/portfolio/` directly. The homepage has no link to the portfolio.
Edit `src/portfolio/pages/projects.js` to change the sections and page order.
The 2019 layouts and captions live in `src/portfolio/pages/Selections.jsx`.
Artwork positions use points on the 1008 × 612 pt sheet. The viewer and PDF
share the same contents and numbering.
The cover and contents precede the numbered project pages.

Each sheet is 14 × 8.5 inches. The viewer scales the entire sheet to fit the
screen. Keep page layouts independent of viewport size and use
`src/portfolio/portfolio.css` for styles shared by screen and print.

**Download PDF** generates a fresh copy in development. The production build
uses Playwright's Chromium to write `dist/portfolio/lydia-gregory-portfolio.pdf`.
The export checks for missing images, failed fonts, page overflow, and the
30 MB file limit. Review the PDF after layout changes.

## GitHub Pages

Before merging the migration, choose **GitHub Actions** under
**Settings → Pages → Build and deployment → Source**. Pull requests build
the site for review. Pushes to `main` deploy the contents of `dist/`.
