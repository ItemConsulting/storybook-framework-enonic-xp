// Type-checked (not run) by test/define-preview.test.mjs against the built `dist`.
import type { XpArgs } from "../../dist/index.js";
import { definePreview } from "../../dist/index.js";

type FreemarkerParams = { displayName: string; publishedDate?: string };

// Without an `addons` key: this must not be typed `Preview<never>`.
const preview = definePreview({ parameters: { layout: "centered" } });

const meta = preview.meta<XpArgs<FreemarkerParams>>({
  title: "Part/Article Header",
  parameters: { server: { id: "site/parts/article-header/article-header.ftlh" } },
});

export const articleHeader = meta.story({ args: { displayName: "Title" } });

// @ts-expect-error: `displayName` is required.
export const missingArg = meta.story({ args: { publishedDate: "2023-05-23T10:41:37.212Z" } });

// With an empty `addons` list.
export const withAddons = definePreview({ addons: [] }).meta<XpArgs<FreemarkerParams>>({ title: "x" });

// What the README tells an explicit vitest.setup.ts to pass to `beforeAll`.
export const beforeAllHook: () => unknown = preview.composed.beforeAll;
