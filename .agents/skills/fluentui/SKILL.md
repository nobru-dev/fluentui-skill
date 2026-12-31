---
name: fluentui
description: Design, implement or review Microsoft Fluent UI React v9 interfaces using Fluent 2, the official React and Charts Storybooks, accessible composition, theming, version-specific package guidance and optional illustration lookup for empty, error and restricted states.
license: MIT
metadata:
  compatibility: Fluent UI React v9 (React peer range >=16.14.0 <20.0.0). Reference files are local Markdown. Live Microsoft references are optional.
  author: blendsdk
  maintainer: nobru-dev
---

# Fluent UI React v9

Match the requested deliverable. For a design question, explain the choice and trade-offs. For an implementation, inspect the host project’s versions, existing primitives and provider before choosing imports.

## Evidence and decisions

- **Design guidance.** Use the relevant [Fluent 2 guidance and official examples](assets/microsoft.md). Distinguish a documented recommendation from a sample value. A particular application’s shell, density, shortcuts, breakpoints, storage, permissions and business flows are local choices.
- **React API.** Search the [React Storybook inventory](assets/storybook/index.md) or [Charts inventory](assets/storybook/charts.md). Check the owning package, public entry point, peer range and installed declarations. The [root API index](assets/public-api.md) describes the pinned release. Check inherited props and slots too. A similarly named v8 control, Web Component, package folder or story does not establish a v9 export.
- **Composition.** Prefer a suitable official control. Use documented props and slots, then compose existing controls. When an interaction needs an extension, identify who owns keyboard handling, state, focus, layout and accessibility. Label custom patterns as such. Keep the existing `FluentProvider` and semantic theme tokens where possible.
- **Verification.** For changed behavior, test the relevant input methods, themes, widths and failure cases. Report the version and meaningful checks, distinguishing observed results from proposed tests. Never infer screen reader behavior from a type check. See the [authoring guide](assets/authoring.md).

## Coverage

Check `## Source & versions` in `references/index.md`. Cite the covered Fluent UI version and the reference files you used. For a missing topic, state “not covered by this skill version” and verify any separate or newer API before recommending it. Generated summaries and example apps illustrate usage. Where they conflict, use the installed public API for capabilities and Microsoft’s version-appropriate guidance for design intent. Each Storybook snapshot has a separate scan date. Consult only the relevant references.

## Reference routes

| Need | Start here |
| --- | --- |
| All categories and story links | [Catalog](assets/storybook/index.md) · [Core](assets/storybook/components.md) · [Compat](assets/storybook/compat-components.md) · [Preview](assets/storybook/preview-components.md) |
| Alpha, beta or a separate package | [Channel selection](assets/microsoft.md) · [Published tags](assets/storybook/channels.md) |
| Motion, focus or migration | [Motion and choreography](assets/storybook/motion.md) · [Utilities](assets/storybook/utilities.md) · [Migration shims](assets/storybook/migration-shims.md) |
| Match a component or category | [Component and category index](references/index.md). Open the relevant page under `references/components/` and inspect props, slots and stories. |
| Initial setup and provider | [Getting started](references/foundation/getting-started.md), [FluentProvider](references/foundation/fluent-provider.md) |
| Theme, dark mode, spacing and typography | [Theming](references/foundation/theming.md), [Griffel](references/foundation/styling-griffel.md), [Microsoft tokens](assets/microsoft.md) |
| Behavior, focus or novel controls | [Authoring](assets/authoring.md), [Component architecture](references/foundation/component-architecture.md), [Accessibility](references/foundation/accessibility.md) |
| Commands, placement, links and identity | [Action placement](assets/authoring.md#action-placement) · [Buttons](references/categories/buttons.md) |
| Empty states, 404, access denied, missing data or illustration search | Translate the intent into English. [Prefer original SVGs, trace eligible monochrome PNGs with Potrace and follow the active theme](assets/illustrations.md) · [Milano layer index](assets/milano.md) |
| Autosave, validation, warnings or critical decisions | [Choose Toast, MessageBar, Field or Dialog](assets/authoring.md#feedback-and-confirmation) · [Stackable toasts](assets/authoring.md#stackable-toasts) |
| Selecting values, navigation or loading | [Task and interaction choices](assets/authoring.md#interaction-choices) |
| Duplicate focus rings, input borders, mobile keyboards or clipped options | [Field focus and mobile pickers](assets/authoring.md#field-focus-and-mobile-pickers) |
| Forms and settings | [Form validation](references/recipes/forms/form-validation.md), [Settings](references/recipes/forms/settings-form.md) |
| Collections, lists, tables, grids or trees | [Collection patterns](assets/authoring.md#collection-patterns) for choosing and testing the interaction, then [DataGrid](references/components/data-grid.md) for the grid API. |
| Editing cells and rows | [Grid editing and focus](assets/authoring.md#editing-in-a-grid) |
| Charts and data visualization | [Chart selection, theme and verification](assets/charts.md) · [Charts examples](assets/storybook/charts.md) |
| Data, loading or navigation | [Data table](references/recipes/data/data-table.md), [Server state](references/recipes/state/server-state.md), [Tabs](references/recipes/navigation/tabs.md) |
| Confirmation or overlays | [Confirm dialog](references/recipes/modals/confirm-dialog.md), [Drawer](references/recipes/modals/drawer.md) |
| A complete screen | [Dashboard shell](references/recipes/layout/dashboard-shell.md), [responsive layout](references/recipes/layout/responsive-layout.md). Reuse the host application's shell where available. |

## Boundaries

- Keep product rules, authorization and data access outside generic visual primitives. Accept resolved values and callbacks. A reusable control can accept its value, available choices and callbacks from the host.
- Use synthetic data in stories and examples. Never send private designs, source files or customer data to a documentation service.
- When converting an external pattern, preserve its authorized purpose and behavior. Rebuild interactions with Fluent primitives and translate styling to theme tokens. Check source rights before reusing third-party code or assets.
- Avoid applying v8 or Web Component interfaces to React v9. If a project uses another base library, explain the integration boundary before introducing a second set of primitives.
