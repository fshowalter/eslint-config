# eslint-configs

My shared eslint configs, one package per folder, released together under one
version.

| Package                                                             | For                                                                                                                                     |
| ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| [`@fshowalter/eslint-config-typed`](packages/eslint-config-typed)   | The base: eslint recommended, unicorn, perfectionist and typescript-eslint's type-checked rules, plus the `separate-type-imports` rule. |
| [`@fshowalter/eslint-config-astro`](packages/eslint-config-astro)   | Astro sites (with Tailwind), built on the base.                                                                                         |
| [`@fshowalter/eslint-config-react`](packages/eslint-config-react)   | React components; layer on the base or the Astro config.                                                                                |
| [`@fshowalter/eslint-config-vitest`](packages/eslint-config-vitest) | Vitest tests; layer on the base or the Astro config.                                                                                    |

eslint is a peer dependency of each, and the layers peer-depend on the base, so
a project installs eslint and every package it uses. See each package's README.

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
  committed version and every peer range on a sibling package to the next major,
  and the release publishes that major. A commit with a `BREAKING CHANGE:` line
  but no bump makes the release fail instead of shipping a patch.

The committed versions are `X.0.0` for the current major; the released version
comes from the tags and is never committed.
