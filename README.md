# eslint-config-frank-vitest

Shared eslint rules for Vitest, layered on
[eslint-config-frank](https://github.com/fshowalter/eslint-config-frank) or
[eslint-config-frank-astro-and-tailwind](https://github.com/fshowalter/eslint-config-frank-astro-and-tailwind).

## Install

`allow-git = "root"` only allows git dependencies the project lists itself, so
this package takes the base as a peer dependency. Install both:

```
npm install -D git+https://github.com/fshowalter/eslint-config-frank.git git+https://github.com/fshowalter/eslint-config-frank-vitest.git
```

`eslint.config.js`:

```js
import { defineConfig } from "eslint-config-frank";
import frankAstroAndTailwind from "eslint-config-frank-astro-and-tailwind";
import frankVitest from "eslint-config-frank-vitest";

export default defineConfig(
  frankAstroAndTailwind({ tsconfigRootDir: import.meta.dirname }),
  frankVitest(),
);
```

Options: `files`, the files to apply the rules to (default
`src/**/?(*.)+(spec|test).[jt]s?(x)`).
