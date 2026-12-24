import frank from "@fshowalter/eslint-config";
import { ESLint } from "eslint";
import assert from "node:assert/strict";
import path from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

import frankVitest from "../index.js";

const fixtureDir = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "fixture",
);

/**
 * Lints one fixture file with the base config, optionally layered with this
 * one, and returns the rule ids it reports.
 * @param {string} file Path relative to the fixture project.
 * @param {import("eslint").Linter.Config[]} [extra] Configs to add on top.
 */
async function ruleIdsFor(file, extra = []) {
  const eslint = new ESLint({
    cwd: fixtureDir,
    overrideConfig: [...frank({ tsconfigRootDir: fixtureDir }), ...extra],
    overrideConfigFile: true,
  });
  const [result] = await eslint.lintFiles([file]);

  return (result?.messages ?? []).map(
    (message) => message.ruleId ?? message.message,
  );
}

describe("frankVitest", () => {
  describe("in test files", () => {
    it("applies its rules when layered on the base", async () => {
      const ruleIds = await ruleIdsFor("src/math.test.ts", frankVitest());

      assert.ok(ruleIds.includes("vitest/expect-expect"), ruleIds.join(", "));
    });

    it("is not applied by the base alone", async () => {
      const ruleIds = await ruleIdsFor("src/math.test.ts");

      assert.ok(
        ruleIds.every((id) => !((id) => id === "vitest/expect-expect")(id)),
        ruleIds.join(", "),
      );
    });

    it("can be pointed at other files", async () => {
      const ruleIds = await ruleIdsFor(
        "src/math.test.ts",
        frankVitest({ files: ["nothing/**"] }),
      );

      assert.ok(
        ruleIds.every((id) => !((id) => id === "vitest/expect-expect")(id)),
        ruleIds.join(", "),
      );
    });
  });
});
