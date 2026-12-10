import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import test from "node:test";
import { defineMain } from "../dist/node.js";

test("returns the config as it is", () => {
  const config = {
    framework: "@itemconsulting/storybook-framework-enonic-xp",
    stories: ["../src/**/*.stories.ts"],
  };

  assert.equal(defineMain(config), config);
});

test("is exported from the /node entry", async () => {
  const { exports } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf-8"));
  const entry = await import(new URL(`.${exports["./node"].default.slice(1)}`, new URL("../", import.meta.url)));

  assert.equal(entry.defineMain, defineMain);
});

test("does not load the browser code that the package root does", () => {
  const source = readFileSync(new URL("../dist/node.js", import.meta.url), "utf-8");

  // Neither an import nor a re-export (`export { x } from "..."`) of anything but types.
  assert.doesNotMatch(source, /^(import|export) (?!type\b)[^;]*\bfrom\s/m);
  assert.doesNotMatch(source, /^import\s+["']/m);
});
