import eslintReact from "@eslint-react/eslint-plugin";
import { defineConfig } from "@fshowalter/eslint-config";

/**
 * @typedef {object} FrankReactOptions
 * @property {string[]} [files] The React files to lint. Defaults to `**\/*.tsx`.
 */

/**
 * The shared eslint config for React components, layered on @fshowalter/eslint-config
 * (or @fshowalter/eslint-config-astro-and-tailwind).
 * @param {FrankReactOptions} [options]
 */
export default function frankReact({ files = ["**/*.tsx"] } = {}) {
  return defineConfig({
    extends: [eslintReact.configs["recommended-typescript"]],
    files,
    rules: {
      "@eslint-react/no-array-index-key": "off",
      "@typescript-eslint/explicit-function-return-type": "error",
    },
  });
}
