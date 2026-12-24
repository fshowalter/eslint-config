/**
 * @typedef {object} FrankOptions
 * @property {string} tsconfigRootDir The project root; pass `import.meta.dirname`.
 * @property {string[]} [ignores] Extra paths to ignore, added to `coverage/`.
 * @property {boolean} [restrictParentImports] Ban `../` imports. Defaults to true.
 */
/**
 * The shared base eslint config.
 * @param {FrankOptions} options
 */
export default function frank({ ignores, restrictParentImports, tsconfigRootDir, }: FrankOptions): import("eslint/config").ConfigObject[];
export { defineConfig } from "eslint/config";
export { default as tsEslint } from "typescript-eslint";
export type FrankOptions = {
    /**
     * The project root; pass `import.meta.dirname`.
     */
    tsconfigRootDir: string;
    /**
     * Extra paths to ignore, added to `coverage/`.
     */
    ignores?: string[] | undefined;
    /**
     * Ban `../` imports. Defaults to true.
     */
    restrictParentImports?: boolean | undefined;
};
//# sourceMappingURL=index.d.ts.map