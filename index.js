import { defineConfig } from "@fshowalter/eslint-config";
import vitestPlugin from "@vitest/eslint-plugin";

/**
 * @typedef {object} FrankVitestOptions
 * @property {string[]} [files] The test files to lint. Defaults to
 *   `src/**\/?(*.)+(spec|test).[jt]s?(x)`.
 */

/**
 * The shared eslint config for Vitest tests, layered on @fshowalter/eslint-config
 * (or @fshowalter/eslint-config-astro-and-tailwind).
 * @param {FrankVitestOptions} [options]
 */
export default function frankVitest({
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
