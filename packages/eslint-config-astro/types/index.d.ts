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
export default function eslintConfigAstro({ ignores, tailwindEntryPoint, tsconfigRootDir, }: EslintConfigAstroOptions): import("eslint/config").ConfigObject[];
export type EslintConfigAstroOptions = {
    /**
     * The project root; pass `import.meta.dirname`.
     */
    tsconfigRootDir: string;
    /**
     * The Tailwind CSS entry point.
     * Defaults to `src/css/tailwind.css`.
     */
    tailwindEntryPoint?: string | undefined;
    /**
     * Extra paths to ignore, added to `dist/`,
     * `.astro/`, `content/` and `public/`.
     */
    ignores?: string[] | undefined;
};
//# sourceMappingURL=index.d.ts.map