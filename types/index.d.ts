/**
 * @typedef {object} FrankReactOptions
 * @property {string[]} [files] The React files to lint. Defaults to `**\/*.tsx`.
 */
/**
 * The shared eslint config for React components, layered on @fshowalter/eslint-config
 * (or @fshowalter/eslint-config-astro-and-tailwind).
 * @param {FrankReactOptions} [options]
 */
export default function frankReact({ files }?: FrankReactOptions): import("eslint/config").ConfigObject[];
export type FrankReactOptions = {
    /**
     * The React files to lint. Defaults to `**\/*.tsx`.
     */
    files?: string[] | undefined;
};
//# sourceMappingURL=index.d.ts.map