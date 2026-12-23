import pkg from "../package.json" with { type: "json" };
import separateTypeImports from "./separate-type-imports.js";

/** @type {import("eslint").ESLint.Plugin} */
const plugin = {
  meta: {
    name: pkg.name,
    namespace: "separate-type-imports",
    version: pkg.version,
  },
  rules: {
    "separate-type-imports": separateTypeImports,
  },
};

export default plugin;
