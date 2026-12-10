import type { StorybookConfig } from "./types.js";

export type { FrameworkOptions, StorybookConfig } from "./types.js";

/**
 * Write `.storybook/main.ts` with type checking for this framework's configuration:
 *
 * ```typescript
 * import { defineMain } from "@itemconsulting/storybook-framework-enonic-xp/node";
 *
 * export default defineMain({
 *   framework: "@itemconsulting/storybook-framework-enonic-xp",
 *   stories: ["../src/**\/*.stories.ts"],
 * });
 * ```
 *
 * It returns the config as it is. It is exported from `/node` rather than the package root, because
 * the root exports `definePreview`, which loads browser code, and `main.ts` runs in Node.
 */
export function defineMain(config: StorybookConfig): StorybookConfig {
  return config;
}
