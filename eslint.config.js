import frank, { defineConfig } from "@fshowalter/eslint-config-typed";
import eslintPlugin from "eslint-plugin-eslint-plugin";

// The repo lints itself with the base config, through the workspace link.
export default defineConfig(
  frank({
    ignores: ["packages/*/test/fixture/", "packages/*/types/"],
    restrictParentImports: false,
    tsconfigRootDir: import.meta.dirname,
  }),
  {
    ...eslintPlugin.configs.recommended,
    files: ["packages/eslint-config-typed/plugin/**"],
  },
);
