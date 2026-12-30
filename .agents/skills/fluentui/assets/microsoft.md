# Microsoft sources for Fluent UI React v9

## How to use the references

1. **Design.** Inspect the [Fluent 2 Web UI Kit in Figma](https://fluent2.microsoft.design/get-started/design) when access is available. Compare component anatomy, variants, layout, typography and interactive states against [Fluent 2 for web](https://fluent2.microsoft.design/components/web/react/) and [design tokens](https://fluent2.microsoft.design/design-tokens). The kit is linked here. It is not bundled or licensed by this skill.
2. **Code.** Check the package actually installed by the application. Its exports and TypeScript declarations govern the API. The [local index](../references/index.md) identifies the snapshot. Component pages describe extracted properties and slots and can omit inherited native attributes or generic props. Look up the official owner component for subcomponents such as DataGridHeaderCell.
3. **Guidance.** The [Storybook text index](https://storybooks.fluentui.dev/react/llms.txt) links to documentation for agents. Read the focused entry for the task. Some exports omit code fences or interactive content. Follow the Storybook and versioned MDX links if an example is missing. Live pages can move ahead of installed versions.
4. **Acceptance.** Apply [accessibility guidance](https://fluent2.microsoft.design/accessibility) and [the testing guide](https://github.com/microsoft/fluentui/blob/master/docs/workflows/testing.md). An example can compile while still having incorrect focus behavior or poor contrast. Keep separate records of checks run and checks still needed.

## Source boundaries

The design site covers multiple platforms and can use different maturity labels. Check the React v9 Storybook and the actual package for React-specific behavior. Use example code to understand composition. A story’s keyboard shortcut, color, pixel width or arrangement of panels is an example unless the usage guidance specifies it. A product may add stricter conventions. Explain the scope of those choices when advising another team.

For charts, use the separate [v9 Charts Storybook](https://storybooks.fluentui.dev/charts/), [offline catalog](storybook/charts.md) and [chart guidance](charts.md). The [Charts migration guide](https://github.com/microsoft/fluentui/blob/master/apps/public-docsite-v9/src/Concepts/Migration/FromV8/Components/Charts.mdx) distinguishes native v9 controls from a v8 bridge.

## Extension references

| Question | Official source |
| --- | --- |
| Which part of the control should change? | [Slots](https://storybooks.fluentui.dev/react/llms/concepts-developer-customizing-components-with-slots.txt) |
| Can the theme handle it? | [Theme in v9.75.3](https://github.com/microsoft/fluentui/blob/60f9a22bc6e4d8428bd107f470a8a0487612c14f/apps/public-docsite-v9/src/Concepts/Theming.mdx) and [live theme guidance](https://storybooks.fluentui.dev/react/llms/concepts-developer-theming.txt) |
| Can a supported styling override handle it? | [Styling components](https://github.com/microsoft/fluentui/blob/60f9a22bc6e4d8428bd107f470a8a0487612c14f/apps/public-docsite-v9/src/Concepts/StylingComponents.mdx), [advanced styling](https://github.com/microsoft/fluentui/blob/60f9a22bc6e4d8428bd107f470a8a0487612c14f/apps/public-docsite-v9/src/Concepts/AdvancedStylingTechniques.mdx) and [Griffel handbook](https://github.com/microsoft/fluentui/blob/master/docs/react-v9/contributing/rfcs/react-components/styles-handbook.md) |
| How should a new control behave? | [Building Custom Controls with code](https://github.com/microsoft/fluentui/blob/60f9a22bc6e4d8428bd107f470a8a0487612c14f/apps/public-docsite-v9/src/Concepts/BuildingCustomControls.mdx), [text companion](https://storybooks.fluentui.dev/react/llms/concepts-developer-building-custom-controls.txt) and [v9 patterns](https://github.com/microsoft/fluentui/blob/master/docs/architecture/component-patterns.md) |
| How are the parts named? | [Accessible labelling](https://storybooks.fluentui.dev/react/llms/concepts-developer-accessibility-component-labelling.txt) |
| How do I document an application library? | [Microsoft Storybook extractor](https://github.com/microsoft/fluentui/blob/master/tools/storybook-llms-extractor/README.md). It exports existing stories and metadata. Review the output before relying on it. |

## Component and release selection

Use the [complete React Storybook inventory](storybook/index.md) to find the task across sections. Resolve a component by **family, package and symbol**. For example, both calendars export `Calendar`. Search for the specific story before choosing the package. [Microsoft license for included source examples](MICROSOFT-LICENSE.md).

| Need | Check | Decision |
| --- | --- | --- |
| Regular controls and children | [Components](storybook/components.md) and [public API](public-api.md) | Prefer public exports of `@fluentui/react-components` where they meet the task. A name like `CardPreview` or `AlphaSlider` describes a control. Check the section to determine its status. |
| Compatibility | [Compat](storybook/compat-components.md) | `DatePicker` includes the compat calendar. Use the standalone calendar for an embedded date grid and `TimePicker` for time entry. Check local date parsing, keyboard dismissal, bounds, empty input and exact minutes. |
| Early access | [Preview](storybook/preview-components.md) | Compare Calendar composition and controlled navigation to the compat API. MenuGrid needs keyboard navigation across row actions. RangeSlider needs a label and value for each thumb and a non-drag path. Verify that each package supports the intended deployment. |
| Motion | [Motion](storybook/motion.md) | Check the examples for the actual import. The [motion package introduction](https://storybooks.fluentui.dev/react/?path=/docs/motion-components-preview-introduction--docs) describes beta APIs in a preview package. Check reduced motion, reversal and focus. |
| Alpha, beta or a previous release | [Package channels](storybook/channels.md) | Read the project's installed version first. Compare the channel with latest and inspect declarations for the version in question. Older tags can predate today's API. A prerelease dependency does not make every consuming control experimental. |
| Migration or utilities | [Shims](storybook/migration-shims.md), [Utilities](storybook/utilities.md), [Concepts](storybook/concepts.md) and [Theme](storybook/theme.md) | Keep the source and target React generations clear. Check positioning, focus and theme in the target application. |

For a package outside the main API, verify the public entry point, peer dependencies and the maintainer's release notes. The [React source tree](https://github.com/microsoft/fluentui/tree/master/packages/react-components) can include unpublished projects. A directory or an old tag alone does not establish availability. Check current data with `npm view <package> dist-tags --json` and `npm view <package>@<version> peerDependencies --json` when needed.

For a prototype that benefits from a prerelease, isolate the import, pin the tested version and explain the fallback. Respect package warnings about production use. Check the target build, theme, keyboard and assistive technology before recommending adoption. Avoid assuming that `/unstable` or a hook ending in `_unstable` is equivalent to an official standalone preview package.
