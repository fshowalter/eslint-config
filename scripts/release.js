// Lockstep releases: every package in packages/ shares one version, and a
// release publishes all of them.
//
//   node scripts/release.js plan             decide whether to release, and which version
//   node scripts/release.js publish VERSION  stamp VERSION and publish each package
//
// The committed versions are X.0.0 for the current major (so the workspace link
// satisfies the layers' ^X.0.0 peer on the base); the released version comes
// from the latest v* tag and is never committed. `npm run bump-major` moves the
// committed major, which is the only way to publish a new major.

import { execFileSync } from "node:child_process";
import console from "node:console";
import {
  appendFileSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";
import process from "node:process";

/**
 * JSON.parse, typed as unknown so callers have to say what they expect.
 * @param {string} text
 * @returns {unknown}
 */
function parseJson(text) {
  return JSON.parse(text);
}

/** The base, which the layers peer-depend on, so it publishes first. */
const BASE = "eslint-config-typed";

/** package.json fields whose changes reach consumers. */
const SHIPPED_FIELDS = [
  "dependencies",
  "peerDependencies",
  "exports",
  "bin",
  "files",
  "type",
  "main",
  "engines",
];

const root = path.resolve(import.meta.dirname, "..");

/**
 * @typedef {object} PackageJson
 * @property {string} name
 * @property {string} version
 * @property {string[]} files
 * @property {Record<string, string>} [dependencies]
 */

/**
 * @typedef {object} Workspace
 * @property {string} dir The folder, relative to the repo root.
 * @property {PackageJson} json
 */

/**
 * Decides whether to release, and which version.
 * @param {{ bump?: string, force?: boolean }} [options] `bump` is "patch"
 *   (the default) or "minor"; majors come from `npm run bump-major`.
 */
export function plan({ bump = "patch", force = false } = {}) {
  const packages = workspaces();
  const majors = new Set(
    packages.map(({ json }) => json.version.split(".", 1)[0]),
  );
  if (majors.size !== 1) {
    throw new Error(
      `The packages disagree on the major version: ${[...majors].join(", ")}`,
    );
  }
  const committedMajor = Number([...majors][0]);

  // Sibling dependencies are exact X.0.0 in the repo (so the workspace link
  // satisfies them) and stamped with the released version at publish.
  const siblings = new Set(packages.map(({ json }) => json.name));
  for (const { json } of packages) {
    for (const [name, range] of Object.entries(json.dependencies ?? {})) {
      if (siblings.has(name) && range !== `${committedMajor}.0.0`) {
        throw new Error(
          `${json.name} depends on ${name}@${range}; expected ${committedMajor}.0.0. Sibling dependencies change only through npm run bump-major.`,
        );
      }
    }
  }

  const last = lastTag();
  const [major, minor, patch] = (last ?? "v0.0.0")
    .slice(1)
    .split(".")
    .map(Number);

  /** @type {string[]} */
  const reasons = [];
  if (!last) reasons.push("no previous release");
  if (force) reasons.push("forced");
  if (last) {
    for (const { dir, json } of packages) {
      const shippedPaths = json.files.map((file) => `${dir}/${file}`);
      const changed = git(
        "diff",
        "--name-only",
        last,
        "HEAD",
        "--",
        ...shippedPaths,
      );
      if (changed) reasons.push(`${json.name}: shipped files changed`);
      if (shippedFieldsAt(last, dir) !== shippedFields({ ...json })) {
        reasons.push(`${json.name}: shipped package.json fields changed`);
      }
    }
  }

  let version;
  if (committedMajor > major) {
    version = `${committedMajor}.0.0`;
  } else if (committedMajor < major) {
    throw new Error(
      `The committed major (${committedMajor}) is behind ${last}.`,
    );
  } else if (
    last &&
    /^BREAKING[ -]CHANGE:/m.test(git("log", "--format=%B", `${last}..HEAD`))
  ) {
    throw new Error(
      `A commit since ${last} has a BREAKING CHANGE line, but the major is still ${committedMajor}. Run \`npm run bump-major\` in that change.`,
    );
  } else if (bump === "minor") {
    version = `${major}.${minor + 1}.0`;
  } else if (bump === "patch") {
    version = `${major}.${minor}.${patch + 1}`;
  } else {
    throw new Error(
      `Unknown bump "${bump}": use patch or minor (majors come from npm run bump-major).`,
    );
  }

  return { last, publish: reasons.length > 0, reasons, version };
}

/**
 * Stamps the version into every package, and into sibling dependencies (not
 * committed), and publishes them,
 * base first. Versions already on npm are skipped, so a rerun finishes a
 * partial release.
 * @param {string} version
 */
export function publish(version) {
  const packages = workspaces();
  const siblings = new Set(packages.map(({ json }) => json.name));
  for (const { dir, json } of packages) {
    // A sibling dependency is pinned to the version published alongside it.
    const dependencies = json.dependencies && {
      ...json.dependencies,
      ...Object.fromEntries(
        Object.keys(json.dependencies)
          .filter((name) => siblings.has(name))
          .map((name) => [name, version]),
      ),
    };
    writeFileSync(
      path.join(root, dir, "package.json"),
      `${JSON.stringify({ ...json, dependencies, version }, undefined, 2)}\n`,
    );
  }
  for (const { dir, json } of packages) {
    const spec = `${json.name}@${version}`;
    if (isPublished(spec)) {
      console.log(`${spec} is already on npm; skipping.`);
      continue;
    }
    execFileSync("npm", ["publish", "--workspace", dir], {
      cwd: root,
      stdio: "inherit",
    });
  }
}

/**
 * The packages, base first.
 * @returns {Workspace[]}
 */
export function workspaces() {
  return readdirSync(path.join(root, "packages"))
    .toSorted((a, b) => (a === BASE ? -1 : b === BASE ? 1 : a.localeCompare(b)))
    .map((name) => {
      const dir = `packages/${name}`;
      const json = /** @type {PackageJson} */ (
        parseJson(readFileSync(path.join(root, dir, "package.json"), "utf8"))
      );
      return { dir, json };
    });
}

/**
 * Runs git in the repo root and returns its trimmed output.
 * @param {string[]} args
 */
function git(...args) {
  return execFileSync("git", args, {
    cwd: root,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  }).trim();
}

/**
 * Whether a package version is already on npm.
 * @param {string} spec name@version
 */
function isPublished(spec) {
  try {
    const output = execFileSync("npm", ["view", spec, "version"], {
      cwd: root,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });
    return output.trim() !== "";
  } catch {
    return false;
  }
}

/**
 * The latest v* tag reachable from HEAD, if any.
 * @returns {string | undefined}
 */
function lastTag() {
  try {
    return git("describe", "--tags", "--abbrev=0", "--match", "v*");
  } catch {
    return undefined;
  }
}

/**
 * @param {Record<string, unknown>} json
 */
function shippedFields(json) {
  return JSON.stringify(SHIPPED_FIELDS.map((field) => json[field] ?? null));
}

/**
 * The shipped package.json fields of a package at a ref, as comparable JSON.
 * @param {string} ref
 * @param {string} dir
 */
function shippedFieldsAt(ref, dir) {
  try {
    return shippedFields(
      /** @type {Record<string, unknown>} */ (
        parseJson(git("show", `${ref}:${dir}/package.json`))
      ),
    );
  } catch {
    return "missing";
  }
}

const [command, argument] = process.argv.slice(2);
if (command === "plan") {
  const result = plan({
    bump: process.env.BUMP || "patch",
    force: process.env.FORCE === "true",
  });
  console.log(JSON.stringify(result, undefined, 2));
  if (process.env.GITHUB_OUTPUT) {
    appendFileSync(
      process.env.GITHUB_OUTPUT,
      `publish=${result.publish}\nversion=${result.version}\n`,
    );
  }
} else if (command === "publish" && argument) {
  publish(argument);
} else if (command) {
  throw new Error(`Usage: node scripts/release.js plan | publish VERSION`);
}
