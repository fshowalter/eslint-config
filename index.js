import eslintReact from "@eslint-react/eslint-plugin";
import { defineConfig } from "eslint-config-frank";

/**
 * @typedef {object} FrankReactOptions
 * @property {string[]} [files] The React files to lint. Defaults to `**\/*.tsx`.
 */

/**
 * The shared eslint config for React components, layered on eslint-config-frank
 * (or eslint-config-frank-astro-and-tailwind).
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
