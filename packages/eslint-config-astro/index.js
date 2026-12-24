import eslintConfigTyped, { tsEslint } from "@fshowalter/eslint-config-typed";
import eslintPluginAstro from "eslint-plugin-astro";
import eslintPluginBetterTailwindcss from "eslint-plugin-better-tailwindcss";
import { defineConfig } from "eslint/config";

/**
 * @typedef {object} EslintConfigAstroOptions
 * @property {string} tsconfigRootDir The project root; pass `import.meta.dirname`.
 * @property {string} [tailwindEntryPoint] The Tailwind CSS entry point.
 *   Defaults to `src/css/tailwind.css`.
 * @property {string[]} [ignores] Extra paths to ignore, added to `dist/`,
 *   `.astro/`, `content/` and `public/`.
 */

/**
 * The shared eslint config for Astro + Tailwind sites, built on
 * @fshowalter/eslint-config-typed. Layer @fshowalter/eslint-config-react and
 * @fshowalter/eslint-config-vitest on top for React components and Vitest tests.
 * @param {EslintConfigAstroOptions} options
 */
export default function eslintConfigAstro({
  ignores = [],
  tailwindEntryPoint = "src/css/tailwind.css",
  tsconfigRootDir,
}) {
  return defineConfig(
    eslintConfigTyped({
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
    {
      extends: [tsEslint.configs.disableTypeChecked],
      ...tsEslint.configs.eslintRecommended,
      files: ["**/*.astro"],
    },
  );
}
