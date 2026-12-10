type DateTimeLike = {
  getDayOfMonth(): number;
};

type RegionLike = {
  name: string;
  components: unknown[];
};

type SimpleRegion = {
  name?: string;
  components?: (SimplePartComponent | SimpleLayoutComponent)[];
};

type SimplePartComponent = {
  descriptor: string;
  path: string;
  type?: "part";
  config?: unknown;
};

type SimpleLayoutComponent = {
  descriptor: string;
  path: string;
  type?: "layout";
  config?: unknown;
  regions?: Record<string, SimpleRegion>;
};

/** Java date/time values are passed to the server as strings. */
export type RemoveJavaTypes<TFreemarkerParams> = {
  [Key in keyof TFreemarkerParams]: TFreemarkerParams[Key] extends DateTimeLike | undefined
    ? string
    : TFreemarkerParams[Key];
};

/** A `Region` is described by its components, which the server renders. */
export type SimplifyRegion<TFreemarkerParams> = {
  [Key in keyof TFreemarkerParams]: TFreemarkerParams[Key] extends RegionLike | undefined
    ? SimpleRegion
    : TFreemarkerParams[Key];
};

/**
 * Adapts the model a template gets in XP to the args a story can send: Java dates become strings,
 * and regions take a simplified component list. Use it with the types from `@storybook/server`:
 *
 * ```typescript
 * import type { Meta, StoryObj } from "@storybook/server";
 * import type { XpArgs } from "@itemconsulting/storybook-framework-enonic-xp";
 *
 * export const articleHeader: StoryObj<XpArgs<FreemarkerParams>> = { args: { ... } };
 * ```
 */
export type XpArgs<TFreemarkerParams> = RemoveJavaTypes<SimplifyRegion<TFreemarkerParams>>;
