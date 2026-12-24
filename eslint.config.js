import eslintConfigTyped from "@fshowalter/eslint-config-typed";
import eslintPlugin from "eslint-plugin-eslint-plugin";
import { defineConfig } from "eslint/config";

// The repo lints itself with the base config, through the workspace link.
export default defineConfig(
  eslintConfigTyped({
    ignores: ["packages/*/test/fixture/", "packages/*/types/"],
    restrictParentImports: false,
    tsconfigRootDir: import.meta.dirname,
  }),
  {
    ...eslintPlugin.configs.recommended,
    files: ["packages/eslint-config-typed/plugin/**"],
  },
);
