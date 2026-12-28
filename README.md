# Lydia Gregory

The homepage uses React, Tailwind CSS, and Vite. Use Node 24 or newer and pnpm 12.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the URL Vite prints. Edit the page layout in `src/App.jsx`, the bio and
skills in `src/Profile.jsx`, and experience and education in `src/Timeline.jsx`.
The theme lives in `src/index.css`. The blank page at `/portfolio/` lives in
`public/portfolio/index.html` and has no link from the homepage.

Run `pnpm lint` to check Tailwind classes in JSX or `pnpm lint:fix` to apply
the suggested changes. With the ESLint extension enabled, VS Code applies
these fixes when you save a JSX file.

Run `pnpm build` followed by `pnpm preview` to check the production site.
The build renders the homepage into `dist/index.html` so the text and links
are available even with JavaScript disabled.

## GitHub Pages

Before merging the migration, choose **GitHub Actions** under
**Settings → Pages → Build and deployment → Source**. Pull requests build
the site for review. Pushes to `main` deploy the contents of `dist/`.
