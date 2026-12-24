import { ESLint } from "eslint";
import assert from "node:assert/strict";
import path from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

import eslintConfigTyped from "../index.js";

const fixtureDir = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "fixture",
);

/**
 * Lints one fixture file with the shared config and returns the rule ids it
 * reports.
 * @param {string} file Path relative to the fixture project.
 * @param {Partial<import("../index.js").EslintConfigTypedOptions>} [options]
 */
async function ruleIdsFor(file, options = {}) {
  const eslint = new ESLint({
    cwd: fixtureDir,
    overrideConfig: eslintConfigTyped({
      tsconfigRootDir: fixtureDir,
      ...options,
    }),
    overrideConfigFile: true,
  });
  const [result] = await eslint.lintFiles([file]);

  return (result?.messages ?? []).map((message) => message.ruleId);
}

/**
 * Returns the rules the shared config applies to a file name.
 * @param {string} file
 */
async function rulesFor(file) {
  const eslint = new ESLint({
    cwd: fixtureDir,
    overrideConfig: eslintConfigTyped({ tsconfigRootDir: fixtureDir }),
    overrideConfigFile: true,
  });
  const config = /** @type {{ rules: Record<string, unknown> }} */ (
    await eslint.calculateConfigForFile(file)
  );

  return Object.keys(config.rules);
}

describe("eslintConfigTyped", () => {
  describe("in TypeScript files", () => {
    it("flags mixed type and value imports", async () => {
      const ruleIds = await ruleIdsFor("src/mixed-import.ts");

      assert.ok(
        ruleIds.includes("separate-type-imports/separate-type-imports"),
        ruleIds.join(", "),
      );
    });

    it("accepts separated type and value imports", async () => {
      const ruleIds = await ruleIdsFor("src/good.ts");

      assert.deepEqual(ruleIds, []);
    });

    it("flags floating promises", async () => {
      const ruleIds = await ruleIdsFor("src/floating.ts");

      assert.ok(
        ruleIds.includes("@typescript-eslint/no-floating-promises"),
        ruleIds.join(", "),
      );
    });
  });

  describe("in JavaScript files", () => {
    it("does not apply the TypeScript-syntax rules", async () => {
      const rules = await rulesFor("src/node-test.test.js");

      assert.ok(!rules.includes("separate-type-imports/separate-type-imports"));
      assert.ok(!rules.includes("@typescript-eslint/array-type"));
    });

    it("allows un-awaited node:test describe and it", async () => {
      const ruleIds = await ruleIdsFor("src/node-test.test.js");

      assert.deepEqual(ruleIds, []);
    });
  });

  describe("parent imports", () => {
    it("are flagged by default", async () => {
      const ruleIds = await ruleIdsFor("src/nested/parent-import.ts");

      assert.ok(ruleIds.includes("no-restricted-imports"), ruleIds.join(", "));
    });

    // A separate copy of the fixture: with CI=true, typescript-eslint infers
    // single-run mode, and linting the same file twice in one process then
    // crashes TypeScript 6.0.3 (normalizeSlashes(undefined) in
    // getLocalModuleSpecifier). See typescript-eslint/typescript-eslint#12749.
    it("are allowed with restrictParentImports: false", async () => {
      const ruleIds = await ruleIdsFor("src/nested/parent-import-allowed.ts", {
        restrictParentImports: false,
      });

      assert.ok(!ruleIds.includes("no-restricted-imports"), ruleIds.join(", "));
    });
  });

  describe("ignores", () => {
    it("always ignores coverage/", async () => {
      const eslint = new ESLint({
        cwd: fixtureDir,
        overrideConfig: eslintConfigTyped({ tsconfigRootDir: fixtureDir }),
        overrideConfigFile: true,
      });

      assert.equal(await eslint.isPathIgnored("coverage/index.js"), true);
    });

    it("adds extra ignores", async () => {
      const eslint = new ESLint({
        cwd: fixtureDir,
        overrideConfig: eslintConfigTyped({
          ignores: ["dist/"],
          tsconfigRootDir: fixtureDir,
        }),
        overrideConfigFile: true,
      });

      assert.equal(await eslint.isPathIgnored("dist/index.js"), true);
    });
  });
});
