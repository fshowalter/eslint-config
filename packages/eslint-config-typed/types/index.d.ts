/**
 * @typedef {object} EslintConfigTypedOptions
 * @property {string} tsconfigRootDir The project root; pass `import.meta.dirname`.
 * @property {string[]} [ignores] Extra paths to ignore, added to `coverage/`.
 * @property {boolean} [restrictParentImports] Ban `../` imports. Defaults to true.
 */
/**
 * The shared base eslint config.
 * @param {EslintConfigTypedOptions} options
 */
export default function eslintConfigTyped({ ignores, restrictParentImports, tsconfigRootDir, }: EslintConfigTypedOptions): import("eslint/config").ConfigObject[];
export { default as tsEslint } from "typescript-eslint";
export type EslintConfigTypedOptions = {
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