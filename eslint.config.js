import eslintPlugin from "eslint-plugin-eslint-plugin";
import { defineConfig } from "eslint/config";

import frank from "./index.js";

export default defineConfig(
  frank({
    ignores: ["test/fixture/", "test/tmp-*/", "types/"],
    restrictParentImports: false,
    tsconfigRootDir: import.meta.dirname,
  }),
  {
    ...eslintPlugin.configs.recommended,
    files: ["plugin/**"],
  },
);
