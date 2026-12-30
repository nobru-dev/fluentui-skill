# Fluent UI React Charts v9

## Sources and package

Use the [Charts Storybook](https://storybooks.fluentui.dev/charts/) and [offline inventory](storybook/charts.md) to find a chart and a relevant story. The catalog lists docs and examples, including helpers. Check the [public exports](https://github.com/microsoft/fluentui/blob/master/packages/charts/react-charts/library/src/index.ts) and installed types before using an example name as an import.

For new v9 code, [Microsoft’s migration guide](https://github.com/microsoft/fluentui/blob/master/apps/public-docsite-v9/src/Concepts/Migration/FromV8/Components/Charts.mdx) uses `@fluentui/react-charts` under the app’s `FluentProvider`. Check that separate dependency and its peers. The older `@fluentui/react-charting` package targets v8. The [contributor guide](https://microsoft.github.io/fluentui-charting-contrib/) includes useful concepts, [accessibility considerations](https://github.com/microsoft/fluentui-charting-contrib/blob/main/docs/Accessibility.md) and [interaction tests](https://github.com/microsoft/fluentui-charting-contrib/tree/main/docs/Test%20Plans). Verify the generation of each example. Even the [v9 migration sample](https://github.com/microsoft/fluentui-charting-contrib/blob/main/tools/v9-migration/package.json) includes a legacy bridge.

## Choose by the question

These are starting points for design, not prescribed layouts. A few exact values may be clearer as text or a table.

| Question | Candidates | Check |
| --- | --- | --- |
| How do categories compare? | HorizontalBarChart, VerticalBarChart, GroupedVerticalBarChart | Keep a common scale, visible units and legible category labels. |
| How does a value change over time? | LineChart, AreaChart, Sparkline | Preserve chronological order and distinguish missing data from zero. Pair a sparkline with a value and period. |
| What makes up a whole? | VerticalStackedBarChart, DonutChart | Make the denominator explicit. Prefer bars when comparing similar values. |
| How are two measurements related? | ScatterChart, HeatMapChart | Label axes, ranges and any color scale. Provide equivalent values without relying on color. |
| How do quantities move between stages? | FunnelChart, SankeyChart | Use a funnel for successive stages and a flow diagram for transfers between categories. Check that the data represents those relationships. |

## Composition and review

- **Theme.** Start with chart defaults and the available `DataVizPalette` and `getColorFromToken` APIs. Keep series identity consistent between marks, legends, callouts and equivalent text. Verify contrast in the active theme, dark mode and forced colors.
- **Meaning.** Give the view an accessible name and describe the important comparison. Offer exact values in accessible text or a table when needed. Keep that equivalent in sync with the current filters and data. Verify the actual semantics of any table helper. Provide a path to important information without hover.
- **Interaction.** Test keyboard, pointer, touch and zoom. Check announced names and values, legend selection, focus, callout dismissal and reflow in a narrow container. Verify with assistive technology before reporting coverage.
- **Data and cost.** The host supplies calculations, units, locale, time zone and missing-value policy. Distinguish loading, empty, partial and failed results. Check bundle impact and rendering with representative data before adopting additional chart types. Avoid rendering meaningful data behind a decorative-only or inaccessible interaction.
