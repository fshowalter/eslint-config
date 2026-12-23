import frank from "@fshowalter/eslint-config";

export default frank({
  ignores: ["test/fixture/", "types/"],
  restrictParentImports: false,
  tsconfigRootDir: import.meta.dirname,
});
