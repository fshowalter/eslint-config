# eslint-configs

My shared eslint configs, one package per folder, released together under one
version.

| Package                                                             | For                                                                                                                                     |
| ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| [`@fshowalter/eslint-config-typed`](packages/eslint-config-typed)   | The base: eslint recommended, unicorn, perfectionist and typescript-eslint's type-checked rules, plus the `separate-type-imports` rule. |
| [`@fshowalter/eslint-config-astro`](packages/eslint-config-astro)   | Astro sites (with Tailwind), built on the base.                                                                                         |
| [`@fshowalter/eslint-config-react`](packages/eslint-config-react)   | React components; layer on the base or the Astro config.                                                                                |
| [`@fshowalter/eslint-config-vitest`](packages/eslint-config-vitest) | Vitest tests; layer on the base or the Astro config.                                                                                    |

**How they combine:** start from exactly one config that includes the base,
either `-typed` or `-astro` (which builds on `-typed`), then add `-react` and
`-vitest` as needed. The add-ons only cover their own files and don't include
the base again: a second copy listed later would re-enable rules the Astro
config turns off. Combine them with `defineConfig` from `eslint/config`:

```js
import eslintConfigAstro from "@fshowalter/eslint-config-astro";
import eslintConfigReact from "@fshowalter/eslint-config-react";
import eslintConfigVitest from "@fshowalter/eslint-config-vitest";
import { defineConfig } from "eslint/config";

export default defineConfig(
  eslintConfigAstro({ tsconfigRootDir: import.meta.dirname }),
  eslintConfigReact(),
  eslintConfigVitest(),
);
```

eslint is a peer dependency of each, so a project installs it alongside.
`-astro` depends on `-typed` at the exact version released with it, so an
Astro site installs eslint, Tailwind and `-astro` (plus `-react`/`-vitest`) and
gets the matching base automatically. `-react` and `-vitest` peer-depend on the
base: on an Astro site `-astro` provides it, and anywhere else the project
installs `-typed` itself. See each package's README.

## Development

npm workspaces: `npm ci` at the root links the packages to each other, and the
root scripts (`test`, `lint`, `check`, `knip`, `format`, `build:types`) cover
all of them. `types/` in each package is generated from the JSDoc and
committed; run `npm run build:types` after changing an exported signature.

## Releases

Every push to `main` runs `.github/workflows/release.yml`. If anything a
package ships changed since the last `v*` tag (its `files`, or the
`dependencies`, `peerDependencies`, `exports` or similar fields), it publishes
**all four** packages at the next version and tags it. Publishing uses npm
trusted publishing, so there are no tokens.

- **Patch** by default; run the workflow by hand with `bump: minor` for a minor.
- **Major:** run `npm run bump-major` in the breaking change. It moves every
  committed version and every dependency (exact) and peer range on a sibling
  package to the next major,
  and the release publishes that major. A commit with a `BREAKING CHANGE:` line
  but no bump makes the release fail instead of shipping a patch.

The committed versions are `X.0.0` for the current major; the released version
comes from the tags and is never committed.
