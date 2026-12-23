import vitestPlugin from "@vitest/eslint-plugin";
import { defineConfig } from "eslint-config-frank";

/**
 * @typedef {object} FrankVitestOptions
 * @property {string[]} [files] The test files to lint. Defaults to
 *   `src/**\/?(*.)+(spec|test).[jt]s?(x)`.
 */

/**
 * The shared eslint config for Vitest tests, layered on eslint-config-frank
 * (or eslint-config-frank-astro-and-tailwind).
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
