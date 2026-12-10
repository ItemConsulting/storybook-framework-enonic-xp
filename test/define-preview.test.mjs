import { strict as assert } from "node:assert";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { definePreview } from "../dist/index.js";
import { fetchStoryHtml, renderToCanvas } from "../dist/preview.js";

test("composes the server renderer's annotations", () => {
  const { composed } = definePreview({});

  assert.equal(composed.parameters.renderer, "server");
  assert.equal(typeof composed.render, "function");
});

test("uses the framework's renderToCanvas and fetchStoryHtml instead of the renderer's", () => {
  const { composed } = definePreview({});

  assert.equal(composed.renderToCanvas, renderToCanvas);
  assert.equal(composed.parameters.server.fetchStoryHtml, fetchStoryHtml);
});

test("applies addons after the framework, and the project's own annotations last", () => {
  const addonFetch = async () => "addon";
  const projectFetch = async () => "project";

  const withAddon = definePreview({
    addons: [{ parameters: { server: { fetchStoryHtml: addonFetch } } }],
  });
  assert.equal(withAddon.composed.parameters.server.fetchStoryHtml, addonFetch);

  const withProject = definePreview({
    addons: [{ parameters: { server: { fetchStoryHtml: addonFetch } } }],
    parameters: { server: { fetchStoryHtml: projectFetch } },
  });
  assert.equal(withProject.composed.parameters.server.fetchStoryHtml, projectFetch);
});

test("merges the project's server parameters with the framework's defaults", () => {
  const { composed } = definePreview({
    parameters: { server: { url: "http://localhost:8081/api/no.item.storybook:preview" } },
  });

  assert.equal(composed.parameters.server.url, "http://localhost:8081/api/no.item.storybook:preview");
  assert.equal(composed.parameters.server.fetchStoryHtml, fetchStoryHtml);
});

test("keeps the project's decorators", () => {
  const decorator = (story) => story();
  const { composed } = definePreview({ decorators: [decorator] });

  assert.ok(composed.decorators.includes(decorator));
});

test("defines stories through preview.meta().story()", () => {
  const preview = definePreview({});
  const meta = preview.meta({ title: "Part/Article Header", parameters: { server: { id: "cms/parts/a/a.ftlh" } } });
  const story = meta.story({ args: { displayName: "Title" } });

  assert.equal(story._tag, "Story");
  assert.equal(story.meta, meta);
  assert.deepEqual(story.input.args, { displayName: "Title" });
});

test("type-checks meta() and story() on a preview without addons", () => {
  const tsc = fileURLToPath(new URL("../node_modules/typescript/bin/tsc", import.meta.url));
  const result = spawnSync(process.execPath, [tsc, "-p", fileURLToPath(new URL("./types", import.meta.url))], {
    encoding: "utf-8",
  });

  assert.equal(result.status, 0, result.stdout + result.stderr);
});
