# eslint-config-frank-astro-and-tailwind

Shared eslint config for my Astro + Tailwind sites, built on
[eslint-config-frank](https://github.com/fshowalter/eslint-config-frank). Adds
Astro and better-tailwindcss rules. For React components and Vitest tests, layer
[eslint-config-frank-react](https://github.com/fshowalter/eslint-config-frank-react)
and
[eslint-config-frank-vitest](https://github.com/fshowalter/eslint-config-frank-vitest)
on top.

## Install

Install both packages. `allow-git = "root"` only allows git dependencies the
project lists itself, so this package takes the base as a peer dependency:

```
npm install -D git+https://github.com/fshowalter/eslint-config-frank.git git+https://github.com/fshowalter/eslint-config-frank-astro-and-tailwind.git
```

`eslint.config.js`:

```js
import frankAstroAndTailwind from "eslint-config-frank-astro-and-tailwind";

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
