import { ESLint } from "eslint";
import assert from "node:assert/strict";
import path from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

import frankFrontend from "../index.js";

const fixtureDir = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "fixture",
);

/**
 * Lints one fixture file with the frontend config and returns the rule ids it
 * reports.
 * @param {string} file Path relative to the fixture project.
 * @param {Partial<import("../index.js").FrankFrontendOptions>} [options]
 */
async function ruleIdsFor(file, options = {}) {
  const eslint = new ESLint({
    cwd: fixtureDir,
    overrideConfig: frankFrontend({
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

describe("frankFrontend", () => {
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

  describe("in TSX files", () => {
    it("applies the React rules when react is on", async () => {
      const ruleIds = await ruleIdsFor("src/List.tsx", { react: true });

      assert.ok(
        ruleIds.some((id) => id.startsWith("@eslint-react/")),
        ruleIds.join(", "),
      );
    });

    it("skips the React rules by default", async () => {
      const ruleIds = await ruleIdsFor("src/List.tsx");

      assert.ok(
        ruleIds.every((id) => !id.startsWith("@eslint-react/")),
        ruleIds.join(", "),
      );
    });
  });

  describe("in test files", () => {
    it("applies the Vitest rules when vitest is on", async () => {
      const ruleIds = await ruleIdsFor("src/math.test.ts", { vitest: true });

      assert.ok(ruleIds.includes("vitest/expect-expect"), ruleIds.join(", "));
    });

    it("skips the Vitest rules by default", async () => {
      const ruleIds = await ruleIdsFor("src/math.test.ts");

      assert.ok(!ruleIds.includes("vitest/expect-expect"), ruleIds.join(", "));
    });
  });

  describe("ignores", () => {
    it("ignores the site build and content folders", async () => {
      const eslint = new ESLint({
        cwd: fixtureDir,
        overrideConfig: frankFrontend({ tsconfigRootDir: fixtureDir }),
        overrideConfigFile: true,
      });

      for (const dir of ["dist", ".astro", "content", "public", "coverage"]) {
        assert.equal(await eslint.isPathIgnored(`${dir}/x.js`), true, dir);
      }
    });
  });
});
