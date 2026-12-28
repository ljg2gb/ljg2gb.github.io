# Project conventions

## Imports

Keep reusable components in `components/` folders. Use `src/components/` for
shared components and `src/portfolio/components/` for portfolio components.

Use `@/` for imports from `src/` and `#ssr/` for the generated server bundle
in Node scripts. Avoid relative imports.

## Markup formatting

Leave one blank line between adjacent sibling elements in HTML and JSX.
Apply the same spacing to React components and JSX expressions that render
children. Preserve the spacing around markup within running text.

## Tailwind CSS

Check for Tailwind IntelliSense `suggestCanonicalClasses` warnings when editing
markup. Run `pnpm lint:fix` to apply canonical classes in JSX, then run
`pnpm lint` to confirm the warnings are resolved.

## Pull requests

Use flat, hyphenated branch names without slashes for new PRs, such as
`design-system-link-and-section`.

Before every push to a new or existing PR, verify the changes locally.

- Run `pnpm lint:fix` and `pnpm lint`. Check JSX, HTML, and CSS files with
  Tailwind IntelliSense and review any automatic fixes.
- Run `pnpm build` and check the prerendered homepage and section headings
  in `dist/index.html`.
- Verify that ESLint rejects sibling and parent imports and accepts aliases
  and package imports. Test any other behavior the changes affect.
- Run `git diff --cached --check` before committing and `git diff --check`
  against the PR base branch before pushing. Fix failures and rerun the checks.

After pushing, check the GitHub Actions results for the new commit.
Keep PR descriptions to a short list of bullets summarizing the main changes.
Leave out verification steps and test results.
