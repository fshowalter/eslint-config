# eslint-config-frank-react

Shared eslint rules for React, layered on
[eslint-config-frank](https://github.com/fshowalter/eslint-config-frank) or
[eslint-config-frank-frontend](https://github.com/fshowalter/eslint-config-frank-frontend).

## Install

`allow-git = "root"` only allows git dependencies the project lists itself, so
this package takes the base as a peer dependency. Install both:

```
npm install -D git+https://github.com/fshowalter/eslint-config-frank.git git+https://github.com/fshowalter/eslint-config-frank-react.git
```

`eslint.config.js`:

```js
import { defineConfig } from "eslint-config-frank";
import frankFrontend from "eslint-config-frank-frontend";
import frankReact from "eslint-config-frank-react";

export default defineConfig(
  frankFrontend({ tsconfigRootDir: import.meta.dirname }),
  frankReact(),
);
```

Options: `files`, the files to apply the rules to (default
`**/*.tsx`).
