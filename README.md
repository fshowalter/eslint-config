# @fshowalter/eslint-config

Shared base eslint config, dependencies and CLI for my projects. Includes the
`separate-type-imports` rule (formerly `eslint-plugin-separate-type-imports`).

For Astro sites, add
[@fshowalter/eslint-config-astro-and-tailwind](https://github.com/fshowalter/eslint-config-frank-astro-and-tailwind)
as well.

## Install

```
npm install -D @fshowalter/eslint-config
```

`eslint.config.js`:

```js
import frank from "@fshowalter/eslint-config";

export default frank({ tsconfigRootDir: import.meta.dirname });
```

Options: `ignores` (extra paths, added to `coverage/`) and
`restrictParentImports` (ban `../` imports, default `true`).

`package.json` scripts:

```json
"lint": "eslint-frank",
"lint:fix": "eslint-frank --fix"
```

`eslint-frank` runs this package's eslint and forwards every argument. With no
files it lints `.`.

If you use knip, add `"eslint": true` to `knip.json`, since eslint is no longer
a direct dependency.
