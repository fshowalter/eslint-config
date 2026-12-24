# @fshowalter/eslint-config-typed

Shared base eslint config and plugins for my projects, with typescript-eslint's
**type-checked** rules. That means the project needs `typescript` and a
`tsconfig.json` covering the files it lints (plain JavaScript works too, with
`allowJs`/`checkJs`). Includes the `separate-type-imports` rule (formerly
`eslint-plugin-separate-type-imports`).

Formerly `@fshowalter/eslint-config`.

For Astro sites, add
[@fshowalter/eslint-config-astro](https://github.com/fshowalter/eslint-configs/tree/main/packages/eslint-config-astro)
as well.

## Install

eslint is a peer dependency, so install it alongside:

```
npm install -D eslint @fshowalter/eslint-config-typed
```

`eslint.config.js`:

```js
import eslintConfigTyped from "@fshowalter/eslint-config-typed";

export default eslintConfigTyped({ tsconfigRootDir: import.meta.dirname });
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
