import vitestPlugin from "@vitest/eslint-plugin";
import { defineConfig } from "eslint/config";

/**
 * @typedef {object} EslintConfigVitestOptions
 * @property {string[]} [files] The test files to lint. Defaults to
 *   `src/**\/?(*.)+(spec|test).[jt]s?(x)`.
 */

/**
 * The shared eslint config for Vitest tests, layered on @fshowalter/eslint-config-typed
 * (or @fshowalter/eslint-config-astro).
 * @param {EslintConfigVitestOptions} [options]
 */
export default function eslintConfigVitest({
  files = ["src/**/?(*.)+(spec|test).[jt]s?(x)"],
} = {}) {
  return defineConfig({
    files,
    plugins: {
      vitest: vitestPlugin,
    },
    rules: {
      ...vitestPlugin.configs.recommended.rules,
    },
  });
}
