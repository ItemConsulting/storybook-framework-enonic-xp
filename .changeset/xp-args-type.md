---
"@itemconsulting/storybook-framework-enonic-xp": minor
---

Stories import `Meta`, `StoryObj` and `Preview` from `@storybook/server`, and type their args with
the new `XpArgs` utility type.

The package no longer re-exports the types of `@storybook/server`, and its own `StoryObj` is
replaced by `XpArgs`, which turns the model a template gets in XP into args a story can send: Java
dates become strings, and regions take a simplified component list.

```diff
-import type { Meta, StoryObj } from "@itemconsulting/storybook-framework-enonic-xp";
+import type { Meta, StoryObj } from "@storybook/server";
+import type { XpArgs } from "@itemconsulting/storybook-framework-enonic-xp";

-export const articleHeader: StoryObj<FreemarkerParams> = {
+export const articleHeader: StoryObj<XpArgs<FreemarkerParams>> = {
```

Install `@storybook/server` in your project (`npm i -D @storybook/server`) if it isn't already;
the `init` command now installs it.
