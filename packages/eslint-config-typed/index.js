import eslint from "@eslint/js";
import perfectionist from "eslint-plugin-perfectionist";
import eslintPluginUnicorn from "eslint-plugin-unicorn";
import { defineConfig } from "eslint/config";
import tsEslint from "typescript-eslint";

import separateTypeImports from "./plugin/index.js";

// Re-exported so configs built on this one (@fshowalter/eslint-config-astro)
// use the same typescript-eslint this config registers. For combining configs,
// projects use defineConfig from eslint/config: eslint is their own dependency.
export { default as tsEslint } from "typescript-eslint";

/**
 * @typedef {object} EslintConfigTypedOptions
 * @property {string} tsconfigRootDir The project root; pass `import.meta.dirname`.
 * @property {string[]} [ignores] Extra paths to ignore, added to `coverage/`.
 * @property {boolean} [restrictParentImports] Ban `../` imports. Defaults to true.
 */

/**
 * The shared base eslint config.
 * @param {EslintConfigTypedOptions} options
 */
export default function eslintConfigTyped({
  ignores = [],
  restrictParentImports = true,
  tsconfigRootDir,
}) {
  return defineConfig(
    {
      ignores: ["coverage/", ...ignores],
    },
    eslint.configs.recommended,
    eslintPluginUnicorn.configs.unopinionated,
    perfectionist.configs["recommended-natural"],
    tsEslint.configs.recommendedTypeChecked,
    {
      languageOptions: {
        parserOptions: {
          project: true,
          tsconfigRootDir,
          warnOnUnsupportedTypeScriptVersion: false,
        },
      },
    },
    {
      rules: {
        // node:test's describe/it return promises that are not meant to be
        // awaited. Exempt only those two imports, so any other floating promise
        // still errors.
        "@typescript-eslint/no-floating-promises": [
          "error",
          {
            allowForKnownSafeCalls: [
              {
                from: "package",
                name: ["describe", "it"],
                package: "node:test",
              },
            ],
          },
        ],
        "unicorn/no-array-reverse": "off",
        "unicorn/no-top-level-side-effects": "off",
        "unicorn/prefer-await": "off",
        "unicorn/prefer-minimal-ternary": "off",
        "unicorn/prefer-number-coercion": "off",
        "unicorn/require-array-sort-compare": "off",
      },
    },
    restrictParentImports
      ? {
          rules: {
            "no-restricted-imports": [
              "error",
              {
                patterns: [
                  {
                    group: ["../*"],
                    message: "no relative imports outside current folder",
                  },
                ],
              },
            ],
          },
        }
      : {},
    {
      // TypeScript-syntax rules. JSDoc-typed JavaScript has no such syntax.
      files: ["**/*.{ts,tsx,mts,cts}"],
      plugins: {
        "separate-type-imports": separateTypeImports,
      },
      rules: {
        "@typescript-eslint/array-type": "error",
        "@typescript-eslint/consistent-type-definitions": ["error", "type"],
        // Replaced by separate-type-imports.
        "@typescript-eslint/consistent-type-imports": "off",
        "separate-type-imports/separate-type-imports": "error",
      },
    },
  );
}
