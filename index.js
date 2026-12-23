import eslintReact from "@eslint-react/eslint-plugin";
import vitestPlugin from "@vitest/eslint-plugin";
import frank, { defineConfig, tsEslint } from "eslint-config-frank";
import eslintPluginAstro from "eslint-plugin-astro";
import eslintPluginBetterTailwindcss from "eslint-plugin-better-tailwindcss";

/**
 * @typedef {object} FrankFrontendOptions
 * @property {string} tsconfigRootDir The project root; pass `import.meta.dirname`.
 * @property {string} [tailwindEntryPoint] The Tailwind CSS entry point.
 *   Defaults to `src/css/tailwind.css`.
 * @property {boolean} [react] Lint `*.tsx` files as React. Defaults to false.
 * @property {boolean} [vitest] Lint test files with the Vitest rules.
 *   Defaults to false.
 * @property {string[]} [ignores] Extra paths to ignore, added to `dist/`,
 *   `.astro/`, `content/` and `public/`.
 */

/**
 * The shared eslint config for Astro + Tailwind sites, built on
 * eslint-config-frank.
 * @param {FrankFrontendOptions} options
 */
export default function frankFrontend({
  ignores = [],
  react = false,
  tailwindEntryPoint = "src/css/tailwind.css",
  tsconfigRootDir,
  vitest = false,
}) {
  return defineConfig(
    frank({
      ignores: ["dist/", ".astro/", "content/", "public/", ...ignores],
      tsconfigRootDir,
    }),
    eslintPluginAstro.configs.recommended,
    {
      // Astro's recommended config sets `project: null` for the virtual files
      // it extracts from <script> blocks (`*.astro/*.ts`). Re-enable type
      // information after it, as the sites' original configs did, or the
      // type-checked rules crash on those files.
      languageOptions: {
        parserOptions: {
          extraFileExtensions: [".astro"],
          project: true,
          tsconfigRootDir,
        },
      },
      rules: {
        "astro/no-omitted-end-tags": "off",
        "unicorn/prefer-default-parameters": "off",
        "unicorn/prefer-logical-operator-over-ternary": "off",
        "unicorn/prefer-ternary": "off",
        "unicorn/relative-url-style": "off",
      },
    },
    {
      files: ["**/*.{astro,tsx}"],
      plugins: {
        "better-tailwindcss": eslintPluginBetterTailwindcss,
      },
      rules: {
        ...eslintPluginBetterTailwindcss.configs["recommended-error"].rules,
        "better-tailwindcss/no-conflicting-classes": "error",
        "better-tailwindcss/no-unknown-classes": [
          "error",
          { detectComponentClasses: true },
        ],
      },
      settings: {
        "better-tailwindcss": {
          entryPoint: tailwindEntryPoint,
        },
      },
    },
    react
      ? {
          extends: [eslintReact.configs["recommended-typescript"]],
          files: ["**/*.tsx"],
          rules: {
            "@eslint-react/no-array-index-key": "off",
            "@typescript-eslint/explicit-function-return-type": "error",
          },
        }
      : {},
    {
      extends: [tsEslint.configs.disableTypeChecked],
      ...tsEslint.configs.eslintRecommended,
      files: ["**/*.astro"],
    },
    vitest
      ? {
          files: ["src/**/?(*.)+(spec|test).[jt]s?(x)"],
          plugins: {
            vitest: vitestPlugin,
          },
          rules: {
            ...vitestPlugin.configs.recommended.rules,
          },
        }
      : {},
  );
}
