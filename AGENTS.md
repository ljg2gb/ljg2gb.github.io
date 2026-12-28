# Project conventions

## Imports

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
