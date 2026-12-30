# Selecting and authoring Fluent UI React controls

## Map the task before choosing the markup

Describe the user's action, content, input method, constrained width and failure states. Check the [reference index](../references/index.md), the [official source map](microsoft.md) and existing application components. If the request is for a map, return one row per need with the chosen controls, reason, missing behavior and a check that would disprove the choice.

| User need | Approach | Reason and acceptance check |
| --- | --- | --- |
| Choose one value in a short fixed list | Select or RadioGroup | Prefer a native select for a compact simple choice. Make a short set of mutually exclusive options visible when comparison matters. Verify label and keyboard selection. |
| Search a large option set | Combobox with Option, or TagPicker for removable selections | Define filtering, empty results and selection persistence. Verify typed text, selected value and announcement on clear. |
| Inspect a report or act on rows | Table for reading, DataGrid for interactive cell navigation | Decide who sorts, filters and pages. Check focus and selection by stable row ID across an update. Enable sorting on DataGrid, not DataGridHeaderCell. |
| Show several documents in one workspace | TabList with Tab, plus a labelled panel per active context | Tie IDs to the current record and keep drafts in application state. Switch with the keyboard and check that each draft survives. |
| Open a reversible side task or require a decision | Drawer or Dialog | Identify the focus destination, dismissal rules and return target. A DialogTrigger action is open or close. Button appearance controls visual emphasis. |
| Enter money or measurement | Field + Input with a unit slot | Preserve the input surface, label and validation. The owning form handles parsing, precision and submission. |
| Edit an interval on a timeline | Start with two labelled inputs and a preview | Add a custom interactive surface only when the inputs cannot meet the task. Keep a keyboard and non-drag path to the same result. |

## From the official design to a component

1. **Compare the nearest official control.** In the Web UI Kit check anatomy, type ramp, size, density, icon scale, alignment and state variants. Compare to the rendered Storybook play example. If the design file is unavailable, state the reference actually inspected.
2. **Choose the smallest extension.** Try public size, appearance and slot props. A slot lets you supply content or props for one part while preserving the component's behavior. Wrap controls only for recurring behavior or a meaningful contract. Do not reach into generated DOM classes.
3. **Specify a new interaction when necessary.** Define the root, labelled parts, value, controlled and uncontrolled behavior if relevant, event payload, disabled and read-only behavior, refs, focus order, keyboard commands and accessible feedback. Use native elements where possible. Match an appropriate WAI-ARIA pattern and document what remains custom.
4. **Use the theme.** Consume existing semantic tokens for foreground, surface, border, stroke, spacing, typography, radius and elevation. Use `makeStyles` and `mergeClasses` for Griffel composition. Preserve the caller's classes last. Test hover, pressed, focus-visible, selection, error and disabled combinations on the actual themed surface. Support forced colors and reduced motion.
5. **Know the responsibility boundary.** Styled v9 controls carry the default appearance. Composition hooks can reuse state when the markup changes. Base state hooks leave styling and rendering to the implementer. Verify the exact package exporting the hook. Encapsulate any approved unstable API and test upgrades. For a genuinely new control, record which official parts it reuses and how the remaining interaction is specified.

## Example of a missing control

A currency field can use the official [Field](../references/components/field.md) and [Input](../references/components/input.md) with no custom border, font or focus ring. Make the label identify the currency for screen readers. The caller supplies localized text, a display symbol and validation feedback. Preserve partial input while editing. The form owns exact decimal conversion, locale-specific paste and rounding policies.

```tsx
import { Field, Input } from '@fluentui/react-components'

type AmountFieldProps = {
  label: string
  currencySymbol: string
  value: string
  onValueChange: (text: string) => void
  error?: string
  disabled?: boolean
}

export function AmountField({
  label, currencySymbol, value, onValueChange, error, disabled,
}: AmountFieldProps) {
  return (
    <Field label={label} validationMessage={error}>
      <Input
        contentBefore={currencySymbol}
        inputMode="decimal"
        value={value}
        onChange={(_, data) => onValueChange(data.value)}
        disabled={disabled}
      />
    </Field>
  )
}
```

## Example of a new pattern

For a timeline interval editor, let the host supply the start, end, permitted bounds, formatted labels and validation result. Compose two official Fields, a labelled preview and reset Button. For a draggable range, specify how each handle is named, how the value is announced and how the keyboard changes it. Preserve handle identity at coincident values. Check the [multi-thumb slider pattern](https://www.w3.org/WAI/ARIA/apg/patterns/slider-multithumb/) before implementing that interaction. A user must also be able to enter the same interval through the fields alone. Do not silently clamp or reorder business values.

## Review before calling a prototype ready

- Put the reference and proposed control under the same provider, theme, density, viewport and font. Compare baselines, padding, focus ring, icon alignment, readable contrast and wrapping. Inspect enabled, focused, invalid, disabled, loading and empty states where relevant.
- Test keyboard-only use, dismissal and focus return, zoom, narrow layouts and the longest translated label. Check screen reader names, roles, errors and live feedback. Verify dark, light, forced colors and right-to-left when supported. A passing type check alone cannot confirm appearance or accessibility.
- For a reusable pattern, document inputs, events, accepted variants and examples in the project's existing catalog. Include the reference version and comparison evidence. If the project uses Storybook, add stories for the key states and test interactions. Keep static documentation private when the source catalog is private.
