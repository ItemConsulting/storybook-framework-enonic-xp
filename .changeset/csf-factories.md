---
"@itemconsulting/storybook-framework-enonic-xp": minor
---

Add `definePreview` and `defineMain`, for writing stories with CSF factories ("CSF 4").

When `.storybook/preview.ts` is a CSF factory, Storybook leaves out the preview annotations that
the framework adds from its preset. `definePreview` adds the `@storybook/server` renderer's and the
framework's annotations back, so stories are still rendered by XP and server errors still fail
them.

`defineMain` types `.storybook/main.ts`. It is imported from the new
`@itemconsulting/storybook-framework-enonic-xp/node` entry, since `main.ts` runs in Node.

```typescript
// .storybook/main.ts
import { defineMain } from "@itemconsulting/storybook-framework-enonic-xp/node";

export default defineMain({
  stories: ["../src/**/*.stories.ts"],
  framework: "@itemconsulting/storybook-framework-enonic-xp",
});

// .storybook/preview.ts
import { definePreview } from "@itemconsulting/storybook-framework-enonic-xp";
import addonA11y from "@storybook/addon-a11y";

export default definePreview({
  addons: [addonA11y()],
});

// article-header.stories.ts
import preview from "../../../../../../.storybook/preview";

const meta = preview.meta<XpArgs<FreemarkerParams>>({ title: "Part/Article Header", parameters: { server: { id } } });

export const articleHeader = meta.story({ args: { displayName: "Title" } });
```
