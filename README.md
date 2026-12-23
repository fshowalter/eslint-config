# @fshowalter/eslint-config-vitest

Shared eslint rules for Vitest, layered on
[@fshowalter/eslint-config](https://github.com/fshowalter/eslint-config) or
[@fshowalter/eslint-config-astro-and-tailwind](https://github.com/fshowalter/eslint-config-astro-and-tailwind).

## Install

This package takes the base as a peer dependency, so the project lists the
base itself (which also links its `eslint-frank` CLI). Install both:

```
npm install -D @fshowalter/eslint-config @fshowalter/eslint-config-vitest
```

`eslint.config.js`:

```js
import { defineConfig } from "@fshowalter/eslint-config";
import frankAstroAndTailwind from "@fshowalter/eslint-config-astro-and-tailwind";
import frankVitest from "@fshowalter/eslint-config-vitest";

export default defineConfig(
  frankAstroAndTailwind({ tsconfigRootDir: import.meta.dirname }),
  frankVitest(),
);
```

Options: `files`, the files to apply the rules to (default
`src/**/?(*.)+(spec|test).[jt]s?(x)`).
