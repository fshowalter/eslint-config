// Moves every package to the next major: sets each committed version to
// (X+1).0.0, each dependency on a sibling package to (X+1).0.0, and each peer
// range on one to ^(X+1).0.0. Run it in the
// change that breaks consumers; the next release then publishes (X+1).0.0.

import console from "node:console";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

/**
 * JSON.parse, typed as unknown so callers have to say what they expect.
 * @param {string} text
 * @returns {unknown}
 */
function parseJson(text) {
  return JSON.parse(text);
}

const packagesDir = path.resolve(import.meta.dirname, "..", "packages");

const packages = readdirSync(packagesDir).map((name) => {
  const file = path.join(packagesDir, name, "package.json");
  const json =
    /** @type {{ name: string, version: string, dependencies?: Record<string, string>, peerDependencies?: Record<string, string> }} */ (
      parseJson(readFileSync(file, "utf8"))
    );
  return { file, json };
});

const next = Number(packages[0].json.version.split(".", 1)[0]) + 1;
const siblings = new Set(packages.map(({ json }) => json.name));

for (const { file, json } of packages) {
  json.version = `${next}.0.0`;
  // Sibling dependencies are exact (the release stamps the published version);
  // sibling peers are ranges.
  for (const [deps, range] of /** @type {const} */ ([
    [json.dependencies, `${next}.0.0`],
    [json.peerDependencies, `^${next}.0.0`],
  ])) {
    for (const name of Object.keys(deps ?? {})) {
      if (deps && siblings.has(name)) deps[name] = range;
    }
  }
  writeFileSync(file, `${JSON.stringify(json, undefined, 2)}\n`);
}

console.log(`Bumped ${packages.length} packages to ${next}.0.0.`);
