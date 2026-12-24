# @fshowalter/eslint-config-astro

Shared eslint config for my Astro sites, built on
[@fshowalter/eslint-config-typed](https://github.com/fshowalter/eslint-configs/tree/main/packages/eslint-config-typed). Adds
Astro and better-tailwindcss rules. For React components and Vitest tests, layer
[@fshowalter/eslint-config-react](https://github.com/fshowalter/eslint-configs/tree/main/packages/eslint-config-react)
and
[@fshowalter/eslint-config-vitest](https://github.com/fshowalter/eslint-configs/tree/main/packages/eslint-config-vitest)
on top.

The sites all use Tailwind, so this includes better-tailwindcss: its rules
cover `**/*.{astro,tsx}` (React components too), and it expects Tailwind 4 with
an entry point at `src/css/tailwind.css` (see `tailwindEntryPoint`).

Formerly `@fshowalter/eslint-config-astro-and-tailwind`.

## Install

eslint and Tailwind are peer dependencies, so install them alongside. The base
comes with it, at the exact version released with this one:

```
npm install -D eslint tailwindcss @fshowalter/eslint-config-astro
```

`eslint.config.js`:

```js
import eslintConfigAstro from "@fshowalter/eslint-config-astro";

export default eslintConfigAstro({
  tsconfigRootDir: import.meta.dirname,
});
```

Options: `tailwindEntryPoint` (default `src/css/tailwind.css`) and `ignores` (extra paths, added to `dist/`,
`.astro/`, `content/`, `public/` and `coverage/`).

`package.json` scripts:

```json
"lint": "eslint .",
"lint:fix": "eslint --fix ."
```
