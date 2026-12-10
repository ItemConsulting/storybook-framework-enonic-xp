import type { ServerRenderer } from "@storybook/server";
// Typed in `server-entry-preview.d.ts`, since `@storybook/server` ships no types for it.
import * as serverAnnotations from "@storybook/server/entry-preview";
import {
  definePreviewAddon,
  definePreview as definePreviewBase,
  type InferTypes,
  type Preview,
  type PreviewAddonEntry,
} from "storybook/internal/csf";
import type { ProjectAnnotations, Renderer } from "storybook/internal/types";
import * as frameworkAnnotations from "./preview.js";

/**
 * Write `.storybook/preview.ts` with CSF factories ("CSF 4"):
 *
 * ```typescript
 * import { definePreview } from "@itemconsulting/storybook-framework-enonic-xp";
 * import addonA11y from "@storybook/addon-a11y";
 *
 * export default definePreview({
 *   addons: [addonA11y()],
 * });
 * ```
 *
 * When `preview.ts` is a CSF factory, Storybook takes the whole project's annotations from it and
 * leaves out those the framework and addons would otherwise add from their presets. So this adds
 * them back: first the `@storybook/server` renderer's, then this framework's (see `preview.ts`), whose
 * `renderToCanvas` and `fetchStoryHtml` replace the renderer's, then the `addons` you list, and last
 * your own annotations, which take precedence over all of them. Storybook's core annotations
 * (actions, backgrounds, viewport and so on) are added by Storybook itself.
 *
 * `Addons` defaults to `[]`: without it, a preview with no `addons` key would be typed
 * `Preview<never>`, and no `meta()` or `story()` call on it would type-check.
 */
export function definePreview<Addons extends PreviewAddonEntry[] = []>(
  input: ProjectAnnotations<ServerRenderer> & { addons?: Addons },
): Preview<ServerRenderer & InferTypes<Addons>> {
  return definePreviewBase<ServerRenderer, Addons>({
    ...input,
    addons: [
      definePreviewAddon(serverAnnotations as ProjectAnnotations<Renderer>),
      definePreviewAddon(frameworkAnnotations as ProjectAnnotations<Renderer>),
      ...(input.addons ?? []),
    ] as Addons,
  });
}
