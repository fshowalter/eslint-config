#!/usr/bin/env node
// Runs this package's copy of eslint, so projects need no direct eslint
// dependency. eslint lints "." when given no files and finds the project's
// eslint.config.js on its own, so every argument is forwarded as-is.
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import process from "node:process";

const require = createRequire(import.meta.url);
const pkgPath = require.resolve("eslint/package.json");
const pkg = /** @type {unknown} */ (JSON.parse(readFileSync(pkgPath, "utf8")));
const { bin } = /** @type {{ bin: Record<string, string> | string }} */ (pkg);
const cli = path.join(
  path.dirname(pkgPath),
  typeof bin === "string" ? bin : bin.eslint,
);

const child = spawn(process.execPath, [cli, ...process.argv.slice(2)], {
  stdio: "inherit",
});

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
  } else {
    process.exit(code ?? 1);
  }
});
