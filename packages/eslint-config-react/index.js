import eslintReact from "@eslint-react/eslint-plugin";
import { defineConfig } from "eslint/config";

/**
 * @typedef {object} EslintConfigReactOptions
 * @property {string[]} [files] The React files to lint. Defaults to `**\/*.tsx`.
 */

/**
 * The shared eslint config for React components, layered on @fshowalter/eslint-config-typed
 * (or @fshowalter/eslint-config-astro).
 * @param {EslintConfigReactOptions} [options]
 */
export default function eslintConfigReact({ files = ["**/*.tsx"] } = {}) {
  return defineConfig({
    extends: [eslintReact.configs["recommended-typescript"]],
    files,
    rules: {
      "@eslint-react/no-array-index-key": "off",
      "@typescript-eslint/explicit-function-return-type": "error",
    },
  });
}
