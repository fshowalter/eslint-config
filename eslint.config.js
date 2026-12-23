import frank from "eslint-config-frank";

export default frank({
  ignores: ["test/fixture/", "types/"],
  restrictParentImports: false,
  tsconfigRootDir: import.meta.dirname,
});
