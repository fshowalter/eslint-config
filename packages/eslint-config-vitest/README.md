# @fshowalter/eslint-config-vitest

Shared eslint rules for Vitest, layered on
[@fshowalter/eslint-config-typed](https://github.com/fshowalter/eslint-configs/tree/main/packages/eslint-config-typed) or
[@fshowalter/eslint-config-astro](https://github.com/fshowalter/eslint-configs/tree/main/packages/eslint-config-astro).

## Install

eslint and the base are peer dependencies, so install all three:

```
npm install -D eslint @fshowalter/eslint-config-typed @fshowalter/eslint-config-vitest
```

`eslint.config.js`:

```js
import { defineConfig } from "@fshowalter/eslint-config-typed";
import frankAstro from "@fshowalter/eslint-config-astro";
import frankVitest from "@fshowalter/eslint-config-vitest";

export default defineConfig(
  frankAstro({ tsconfigRootDir: import.meta.dirname }),
  frankVitest(),
);
```

Options: `files`, the files to apply the rules to (default
`src/**/?(*.)+(spec|test).[jt]s?(x)`).
