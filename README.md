# @fshowalter/eslint-config-astro-and-tailwind

Shared eslint config for my Astro + Tailwind sites, built on
[@fshowalter/eslint-config](https://github.com/fshowalter/eslint-config). Adds
Astro and better-tailwindcss rules. For React components and Vitest tests, layer
[@fshowalter/eslint-config-react](https://github.com/fshowalter/eslint-config-react)
and
[@fshowalter/eslint-config-vitest](https://github.com/fshowalter/eslint-config-vitest)
on top.

## Install

Install both packages. This package takes the base as a peer dependency, so
the project lists the base itself (which also links its `eslint-frank` CLI):

```
npm install -D @fshowalter/eslint-config @fshowalter/eslint-config-astro-and-tailwind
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

`package.json` scripts use the base package's CLI:

```json
"lint": "eslint-frank",
"lint:fix": "eslint-frank --fix"
```
