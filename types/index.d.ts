/**
 * @typedef {object} FrankFrontendOptions
 * @property {string} tsconfigRootDir The project root; pass `import.meta.dirname`.
 * @property {string} [tailwindEntryPoint] The Tailwind CSS entry point.
 *   Defaults to `src/css/tailwind.css`.
 * @property {string[]} [ignores] Extra paths to ignore, added to `dist/`,
 *   `.astro/`, `content/` and `public/`.
 */
/**
 * The shared eslint config for Astro + Tailwind sites, built on
 * eslint-config-frank. Layer eslint-config-frank-react and
 * eslint-config-frank-vitest on top for React components and Vitest tests.
 * @param {FrankFrontendOptions} options
 */
export default function frankFrontend({ ignores, tailwindEntryPoint, tsconfigRootDir, }: FrankFrontendOptions): import("eslint/config").ConfigObject[];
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
     * Extra paths to ignore, added to `dist/`,
     * `.astro/`, `content/` and `public/`.
     */
    ignores?: string[] | undefined;
};
//# sourceMappingURL=index.d.ts.map