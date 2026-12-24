# @fshowalter/eslint-config-vitest

Shared eslint rules for Vitest, layered on
[@fshowalter/eslint-config-typed](https://github.com/fshowalter/eslint-configs/tree/main/packages/eslint-config-typed) or
[@fshowalter/eslint-config-astro](https://github.com/fshowalter/eslint-configs/tree/main/packages/eslint-config-astro).

This is an add-on: it only covers Vitest test files and doesn't include the base. Start
from one config that does (`@fshowalter/eslint-config-typed`, or
`@fshowalter/eslint-config-astro` for Astro sites) and list this after it. It
still peer-depends on the base, which registers the typescript-eslint plugin
its rules use.

## Install

eslint and the base are peer dependencies, so install all three:

```
npm install -D eslint @fshowalter/eslint-config-typed @fshowalter/eslint-config-vitest
```

`eslint.config.js`:

```js
import { defineConfig } from "eslint/config";
import eslintConfigAstro from "@fshowalter/eslint-config-astro";
import eslintConfigVitest from "@fshowalter/eslint-config-vitest";

export default defineConfig(
  eslintConfigAstro({ tsconfigRootDir: import.meta.dirname }),
  eslintConfigVitest(),
);
```

Options: `files`, the files to apply the rules to (default
`src/**/?(*.)+(spec|test).[jt]s?(x)`).
