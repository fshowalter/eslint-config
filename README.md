# eslint-config-frank-frontend

Shared eslint config for my Astro + Tailwind sites, built on
[eslint-config-frank](https://github.com/fshowalter/eslint-config-frank). Adds
Astro, better-tailwindcss and, optionally, React and Vitest rules.

## Install

Install both packages. `allow-git = "root"` only allows git dependencies the
project lists itself, so this package takes the base as a peer dependency:

```
npm install -D git+https://github.com/fshowalter/eslint-config-frank.git git+https://github.com/fshowalter/eslint-config-frank-frontend.git
```

`eslint.config.js`:

```js
import frankFrontend from "eslint-config-frank-frontend";

export default frankFrontend({
  tsconfigRootDir: import.meta.dirname,
  react: true,
  vitest: true,
});
```

Options: `tailwindEntryPoint` (default `src/css/tailwind.css`), `react`,
`vitest` (both default `false`) and `ignores` (extra paths, added to `dist/`,
`.astro/`, `content/`, `public/` and `coverage/`).

`package.json` scripts use the base package's CLI:

```json
"lint": "eslint-frank",
"lint:fix": "eslint-frank --fix"
```
