# @fshowalter/eslint-config

Shared base eslint config and plugins for my projects. Includes the
`separate-type-imports` rule (formerly `eslint-plugin-separate-type-imports`).

For Astro sites, add
[@fshowalter/eslint-config-astro-and-tailwind](https://github.com/fshowalter/eslint-config-astro-and-tailwind)
as well.

## Install

eslint is a peer dependency, so install it alongside:

```
npm install -D eslint @fshowalter/eslint-config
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
"lint": "eslint .",
"lint:fix": "eslint --fix ."
```

The plugins (typescript-eslint, unicorn, perfectionist) come with this package;
eslint itself is the project's own, so the config, its plugins and editor
integrations all use the same copy.
