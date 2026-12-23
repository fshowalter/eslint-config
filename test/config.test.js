import { ESLint } from "eslint";
import assert from "node:assert/strict";
import path from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

import frankAstroAndTailwind from "../index.js";

const fixtureDir = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "fixture",
);

/**
 * Lints one fixture file with the Astro and Tailwind config and returns the rule ids it
 * reports.
 * @param {string} file Path relative to the fixture project.
 * @param {Partial<import("../index.js").FrankAstroAndTailwindOptions>} [options]
 */
async function ruleIdsFor(file, options = {}) {
  const eslint = new ESLint({
    cwd: fixtureDir,
    overrideConfig: frankAstroAndTailwind({
      tailwindEntryPoint: path.join(fixtureDir, "src", "css", "tailwind.css"),
      tsconfigRootDir: fixtureDir,
      ...options,
    }),
    overrideConfigFile: true,
  });
  const [result] = await eslint.lintFiles([file]);

  return (result?.messages ?? []).map(
    (message) => message.ruleId ?? message.message,
  );
}

describe("frankAstroAndTailwind", () => {
  describe("in Astro files", () => {
    it("flags unknown Tailwind classes", async () => {
      const ruleIds = await ruleIdsFor("src/page.astro");

      assert.ok(
        ruleIds.includes("better-tailwindcss/no-unknown-classes"),
        ruleIds.join(", "),
      );
    });

    // Regression: the type-checked rules used to crash on the virtual files
    // eslint-plugin-astro extracts from <script> blocks.
    it("lints <script> blocks without crashing", async () => {
      await assert.doesNotReject(ruleIdsFor("src/script.astro"));
    });

    it("accepts known Tailwind classes", async () => {
      const ruleIds = await ruleIdsFor("src/clean.astro");

      assert.deepEqual(ruleIds, []);
    });
  });

  describe("ignores", () => {
    it("ignores the site build and content folders", async () => {
      const eslint = new ESLint({
        cwd: fixtureDir,
        overrideConfig: frankAstroAndTailwind({ tsconfigRootDir: fixtureDir }),
        overrideConfigFile: true,
      });

      for (const dir of ["dist", ".astro", "content", "public", "coverage"]) {
        assert.equal(await eslint.isPathIgnored(`${dir}/x.js`), true, dir);
      }
    });
  });
});
