// `@storybook/server` ships no types for its entry-preview, which `define-preview.ts` imports.
//
// Build-time only: this file is not copied to `dist`, and `define-preview.ts` does not export the
// annotations, so no published declaration refers to it. An ambient declaration rather than a
// `@ts-expect-error` on the import, so the build still passes if a later release adds the types.

declare module "@storybook/server/entry-preview" {
  import type { ServerRenderer } from "@storybook/server";
  import type { ProjectAnnotations } from "storybook/internal/types";

  const annotations: ProjectAnnotations<ServerRenderer>;
  export = annotations;
}
