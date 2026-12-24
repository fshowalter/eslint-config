# @fshowalter/eslint-config-react

Shared eslint rules for React, layered on
[@fshowalter/eslint-config](https://github.com/fshowalter/eslint-config) or
[@fshowalter/eslint-config-astro-and-tailwind](https://github.com/fshowalter/eslint-config-astro-and-tailwind).

## Install

eslint and the base are peer dependencies, so install all three:

```
npm install -D eslint @fshowalter/eslint-config @fshowalter/eslint-config-react
```

`eslint.config.js`:

```js
import { defineConfig } from "@fshowalter/eslint-config";
import frankAstroAndTailwind from "@fshowalter/eslint-config-astro-and-tailwind";
import frankReact from "@fshowalter/eslint-config-react";

export default defineConfig(
  frankAstroAndTailwind({ tsconfigRootDir: import.meta.dirname }),
  frankReact(),
);
```

Options: `files`, the files to apply the rules to (default
`**/*.tsx`).
