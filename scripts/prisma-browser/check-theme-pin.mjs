/**
 * Guard for the copied OpenAPI plugin template.
 *
 * scripts/prisma-browser/api-page.mustache is a copy of the plugin's default
 * API page template, so it is correct only for the version it was taken from:
 * on a plugin bump it keeps rendering the old page and silently drops whatever
 * upstream changed.
 *
 * This fails the build when the pinned version moves without the copy being
 * re-diffed, so the freeze cannot happen quietly. It runs as part of `yarn
 * gen-pb`, which is wired into `start` and every `build:*` target.
 *
 * When bumping the plugin: diff the upstream template against the copy, carry
 * over any upstream change, then update its EJECTED_FROM entry below.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// The version api-page.mustache was copied from.
const EJECTED_FROM = {
  "docusaurus-plugin-openapi-docs": "0.0.0-1542",
};

const PACKAGES = Object.keys(EJECTED_FROM);

const EJECTS = [
  // Copy of the plugin's default API page template (lib/index.js).
  "scripts/prisma-browser/api-page.mustache",
];

const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../.."
);
const pkg = JSON.parse(
  fs.readFileSync(path.join(repoRoot, "package.json"), "utf8")
);
const deps = { ...pkg.dependencies, ...pkg.devDependencies };

const problems = [];

for (const name of PACKAGES) {
  const pinned = deps[name];
  if (!pinned) {
    problems.push(`${name} is not declared in package.json.`);
    continue;
  }
  if (/^[\^~]/.test(pinned)) {
    problems.push(
      `${name} is "${pinned}": it must stay exactly pinned (no ^ or ~) while ` +
        `api-page.mustache is a copy, or a patch release can change the ` +
        `upstream template without the copy being re-diffed.`
    );
    continue;
  }
  if (pinned !== EJECTED_FROM[name]) {
    problems.push(
      `${name} is pinned to ${pinned}, but the copied plugin files were ` +
        `taken from ${EJECTED_FROM[name]}.\n` +
        `  Re-diff these against ${name}@${pinned} and carry over any upstream ` +
        `change:\n${EJECTS.map((f) => `    ${f}`).join("\n")}\n` +
        `  Then set EJECTED_FROM["${name}"] = "${pinned}" in ` +
        `scripts/prisma-browser/check-theme-pin.mjs.`
    );
  }
}

for (const file of EJECTS) {
  if (!fs.existsSync(path.join(repoRoot, file))) {
    problems.push(
      `${file} is missing. If it was removed on purpose, remove it from ` +
        `EJECTS (and remove anything that still points to it, such as a ` +
        `"template" option in docusaurus.config.ts). If every eject was ` +
        `replaced by a wrapper, remove this guard and its "check-theme-pin" ` +
        `script entry.`
    );
  }
}

if (problems.length > 0) {
  console.error(
    `[check-theme-pin] The copied OpenAPI plugin files are out of sync ` +
      `with the pinned plugin version:\n\n${problems
        .map((p) => `- ${p}`)
        .join("\n")}\n`
  );
  process.exit(1);
}

console.log(
  `[check-theme-pin] OK: ${PACKAGES.map((name) => `${name}@${EJECTED_FROM[name]}`).join(", ")}, ` +
    `matching the ${EJECTS.length} copied plugin file(s).`
);
