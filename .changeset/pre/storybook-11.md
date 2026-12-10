---
"@itemconsulting/storybook-framework-enonic-xp": minor
---

Requires Storybook 11. The framework now depends on `@storybook/server` and
`@storybook/builder-vite` 11, and its `storybook` and `@storybook/addon-vitest` peer dependencies
are raised from `^10` to `^11`.

Upgrade Storybook in your project before updating the framework:

```sh
npx storybook@11 upgrade
```

The `init` command installs Storybook 11 for new projects.
