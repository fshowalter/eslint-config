/**
 * @typedef {object} EslintConfigReactOptions
 * @property {string[]} [files] The React files to lint. Defaults to `**\/*.tsx`.
 */
/**
 * The shared eslint config for React components, layered on @fshowalter/eslint-config-typed
 * (or @fshowalter/eslint-config-astro).
 * @param {EslintConfigReactOptions} [options]
 */
export default function eslintConfigReact({ files }?: EslintConfigReactOptions): import("eslint/config").ConfigObject[];
export type EslintConfigReactOptions = {
    /**
     * The React files to lint. Defaults to `**\/*.tsx`.
     */
    files?: string[] | undefined;
};
//# sourceMappingURL=index.d.ts.map