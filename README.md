# Lydia Gregory

The homepage uses React, Tailwind CSS, and Vite. Use Node 24 or newer and pnpm 12.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the URL Vite prints. Edit the homepage in `src/App.jsx` and the theme in
`src/index.css`. The blank page at `/portfolio/` lives in
`public/portfolio/index.html` and has no link from the homepage.

Run `pnpm build` followed by `pnpm preview` to check the production site.
The build renders the homepage into `dist/index.html` so the text and links
are available even with JavaScript disabled.

## GitHub Pages

Before merging the migration, choose **GitHub Actions** under
**Settings → Pages → Build and deployment → Source**. Pull requests build
the site for review. Pushes to `main` deploy the contents of `dist/`.
