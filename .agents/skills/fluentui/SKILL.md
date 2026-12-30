---
name: fluentui
description: Map, design, prototype, implement or review Microsoft Fluent UI React v9 interfaces. Use the official React Storybook, including compat, preview, alpha and beta packages, to select controls, compose accessible patterns and adapt designs to Fluent 2.
license: MIT
metadata:
  compatibility: Fluent UI React v9 (React peer range >=16.14.0 <20.0.0). Reference files are local Markdown. Live Microsoft references are optional.
  author: blendsdk
  maintainer: nobru-dev
---

# Fluent UI React v9

Start with the requested deliverable. A component map or design review can be completed without installing packages or editing the application.

1. Identify the user's task, the states and the interaction model. Check the project's design system, existing components, theme and installed package versions. Compare with the snapshot in [the local index](references/index.md).
2. For each need, search the [full Storybook inventory](assets/storybook/index.md) and local index for an official **control**, then a **composition** of documented controls and slots. When neither covers the interaction, design an **extension**. Explain the choice and name any unsupported behavior. Use [the authoring guide](assets/authoring.md) for a new component, port, prototype or review.
3. Check the [public prop and slot index](assets/public-api.md) generated from the installed package, then read the relevant local pages. Use [the Microsoft source map](assets/microsoft.md) to cross-check the Fluent 2 Web UI Kit, official Storybook examples, guidance for assistive technology and the text index. When online references differ from installed types, follow the installed public API. Identify the relevant version gap. An omitted item in the local index is a reason to check the actual exports.
4. Prefer `@fluentui/react-components` and the application's existing `FluentProvider`. Keep one owner for focus, overlays and keyboard handling. Use supported props, slots, semantic tokens and the project's styling conventions. Consider separate compat, preview, alpha and beta packages when they fit the task. Follow the [channel guide](assets/microsoft.md) to verify the exact package and distinguish its release from the examples. Flag unstable APIs and state which behavior needs verification before shipping.
5. Match verification to the scope. A design should specify anatomy, states and acceptance checks. For code, compile in the target app, test interaction and compare with the official control in the supported themes. State what was checked and what is still unverified.

## Coverage

Check `## Source & versions` in `references/index.md`. Cite the covered Fluent UI version and the reference files you used. The Storybook snapshot has its own scan date. Check the installed package before treating a story as an available API. For missing APIs, say “not covered by this skill version” and distinguish a documented extension from an official component.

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
| Autosave, validation, warnings or critical decisions | [Choose Toast, MessageBar, Field or Dialog](assets/authoring.md#feedback-and-confirmation) · [Stackable toasts](assets/authoring.md#stackable-toasts) |
| Forms and settings | [Form validation](references/recipes/forms/form-validation.md), [Settings](references/recipes/forms/settings-form.md) |
| Collections, lists, tables, grids or trees | [Collection patterns](assets/authoring.md#collection-patterns) for choosing and testing the interaction, then [DataGrid](references/components/data-grid.md) for the grid API. |
| Data, loading or navigation | [Data table](references/recipes/data/data-table.md), [Server state](references/recipes/state/server-state.md), [Tabs](references/recipes/navigation/tabs.md) |
| Confirmation or overlays | [Confirm dialog](references/recipes/modals/confirm-dialog.md), [Drawer](references/recipes/modals/drawer.md) |
| A complete screen | [Dashboard shell](references/recipes/layout/dashboard-shell.md), [responsive layout](references/recipes/layout/responsive-layout.md). Reuse the host application's shell where available. |

## Boundaries

- Keep product rules, authorization and data access outside generic visual primitives. Accept resolved values and callbacks. A user's preference must not grant access or change a business rule.
- Use synthetic data in stories and examples. Never send private designs, source files or customer data to a documentation service.
- When converting an external pattern, preserve its authorized purpose and behavior. Rebuild interactions with Fluent primitives and translate styling to theme tokens. Check source rights before reusing third-party code or assets.
- Avoid applying v8 or Web Component interfaces to React v9. If a project uses another base library, explain the integration boundary before introducing a second set of primitives.
