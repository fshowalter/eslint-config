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
export default function frankFrontend({ ignores, react, tailwindEntryPoint, tsconfigRootDir, vitest, }: FrankFrontendOptions): import("eslint/config").ConfigObject[];
export type FrankFrontendOptions = {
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
     * Lint `*.tsx` files as React. Defaults to false.
     */
    react?: boolean | undefined;
    /**
     * Lint test files with the Vitest rules.
     * Defaults to false.
     */
    vitest?: boolean | undefined;
    /**
     * Extra paths to ignore, added to `dist/`,
     * `.astro/`, `content/` and `public/`.
     */
    ignores?: string[] | undefined;
};
//# sourceMappingURL=index.d.ts.map