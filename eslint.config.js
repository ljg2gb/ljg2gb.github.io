import tailwind from "eslint-plugin-better-tailwindcss";

export default [
  {
    files: ["**/*.{js,jsx,mjs}"],
    rules: {
      "no-restricted-imports": ["error", {
        patterns: [{
          regex: "^\\.{1,2}(/|$)",
          message: "Use @/ for source files or a package import for Node scripts.",
        }],
      }],
    },
  },
  {
    files: ["src/**/*.jsx"],
    languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
    plugins: { "better-tailwindcss": tailwind },
    rules: {
      "better-tailwindcss/enforce-canonical-classes": [
        "warn",
        { entryPoint: "src/index.css", rootFontSize: 16, collapse: false },
      ],
    },
  },
];
