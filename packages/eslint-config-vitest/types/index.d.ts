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
export default function eslintConfigVitest({ files, }?: EslintConfigVitestOptions): import("eslint/config").ConfigObject[];
export type EslintConfigVitestOptions = {
    /**
     * The test files to lint. Defaults to
     * `src/**\/?(*.)+(spec|test).[jt]s?(x)`.
     */
    files?: string[] | undefined;
};
//# sourceMappingURL=index.d.ts.map