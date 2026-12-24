# @fshowalter/eslint-config-astro-and-tailwind

Shared eslint config for my Astro + Tailwind sites, built on
[@fshowalter/eslint-config](https://github.com/fshowalter/eslint-config). Adds
Astro and better-tailwindcss rules. For React components and Vitest tests, layer
[@fshowalter/eslint-config-react](https://github.com/fshowalter/eslint-config-react)
and
[@fshowalter/eslint-config-vitest](https://github.com/fshowalter/eslint-config-vitest)
on top.

## Install

eslint and the base are peer dependencies, so install all three:

```
npm install -D eslint @fshowalter/eslint-config @fshowalter/eslint-config-astro-and-tailwind
```

`eslint.config.js`:

```js
import frankAstroAndTailwind from "@fshowalter/eslint-config-astro-and-tailwind";

export default frankAstroAndTailwind({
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
