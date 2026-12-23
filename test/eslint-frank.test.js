import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { copyFileSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import path from "node:path";
import process from "node:process";
import { after, before, describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const testDir = path.dirname(fileURLToPath(import.meta.url));
const fixtureDir = path.join(testDir, "fixture");
const bin = path.join(testDir, "..", "bin", "eslint-frank.js");

/**
 * Runs the CLI in a project folder (the fixture by default) and returns its
 * exit status and combined output.
 * @param {string[]} args
 * @param {string} [cwd]
 */
function run(args, cwd = fixtureDir) {
  const result = spawnSync(process.execPath, [bin, ...args], {
    cwd,
    encoding: "utf8",
  });

  return { output: result.stdout + result.stderr, status: result.status };
}

describe("eslint-frank", () => {
  describe("given a file with no violations", () => {
    it("exits 0", () => {
      const { output, status } = run(["src/good.ts"]);

      assert.equal(status, 0, output);
    });
  });

  describe("given a file with violations", () => {
    it("exits non-zero", () => {
      const { status } = run(["src/mixed-import.ts"]);

      assert.notEqual(status, 0);
    });

    it("reports the rule that failed", () => {
      const { output } = run(["src/mixed-import.ts"]);

      assert.match(output, /separate-type-imports\/separate-type-imports/);
    });
  });

  describe("with --fix", () => {
    /** @type {string} */
    let tmpDir;
    /** @type {string} */
    let target;

    // --fix rewrites files, so it works on a copy in its own project folder.
    // A temp folder inside the fixture would join the TypeScript program of
    // the config tests, which run in parallel, and crash them when deleted.
    // The copy sits beside the fixture, so its eslint.config.js import path
    // still resolves.
    before(() => {
      tmpDir = mkdtempSync(path.join(testDir, "tmp-"));
      for (const file of ["eslint.config.js", "tsconfig.json"]) {
        copyFileSync(path.join(fixtureDir, file), path.join(tmpDir, file));
      }
      target = path.join(tmpDir, "mixed-import.ts");
      copyFileSync(path.join(fixtureDir, "src", "mixed-import.ts"), target);
      copyFileSync(
        path.join(fixtureDir, "src", "lib.ts"),
        path.join(tmpDir, "lib.ts"),
      );
    });

    after(() => {
      rmSync(tmpDir, { force: true, recursive: true });
    });

    it("exits 0 once the violations are fixed", () => {
      const { output, status } = run(["mixed-import.ts", "--fix"], tmpDir);

      assert.equal(status, 0, output);
    });

    it("splits the mixed import", () => {
      const fixed = readFileSync(target, "utf8");

      assert.match(fixed, /^import type \{ Name \} from "\.\/lib\.js";$/m);
      assert.match(fixed, /^import \{ greet \} from "\.\/lib\.js";$/m);
    });
  });

  describe("given no file arguments", () => {
    it("lints the whole project", () => {
      const { output } = run([]);

      assert.match(output, /mixed-import\.ts/);
      assert.match(output, /parent-import\.ts/);
    });
  });
});
