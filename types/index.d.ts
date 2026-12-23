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
export default function frankVitest({ files, }?: FrankVitestOptions): import("eslint/config").ConfigObject[];
export type FrankVitestOptions = {
    /**
     * The test files to lint. Defaults to
     * `src/**\/?(*.)+(spec|test).[jt]s?(x)`.
     */
    files?: string[] | undefined;
};
//# sourceMappingURL=index.d.ts.map