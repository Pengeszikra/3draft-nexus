import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import project, { name, version, tagline, status } from "3draft-nexus";

test("public exports match the package and release date format", () => {
  const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(name, pkg.name);
  assert.equal(version, pkg.version);
  assert.match(version, /^\d{2}\.([1-9]|1[0-2])\.([1-9]|[12]\d|3[01])\d{3}$/);
  assert.equal(status, "foundation");
  assert.deepEqual(project, { name, version, tagline, status });
  assert.ok(Object.isFrozen(project));
});

test("the exported logo has four blood-red pictograms", () => {
  const svg = readFileSync(new URL(import.meta.resolve("3draft-nexus/logo.svg")), "utf8");
  assert.equal(svg.match(/stroke="#CC0000"/g)?.length, 4);
});
