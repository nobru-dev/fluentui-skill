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

## Action placement

Check the [Button layout guidance](https://storybooks.fluentui.dev/react/llms/components-button-button.txt) and [Fluent 2 hierarchy](https://fluent2.microsoft.design/components/web/react/core/button/usage). Decide which task owns each action before choosing its placement.

- For single-page forms and focused tasks, align the group to the start of the container. For dialogs and panels that lead through steps, align to the end. In a left-to-right interface, these are left and right respectively.
- Within either group, put the main action first in reading and keyboard order. Place the secondary action next. Mirror for right-to-left text. When stacked, place the main action above the other actions. Keep DOM and visual order consistent.
- Use at most one primary button for the active task. Equally important options can all be neutral. Use a secondary button for a normal alternative and subtle or transparent buttons for minor or repeated commands. Give initial focus to a safe choice in destructive confirmations.
- Agree on product conventions for page-level commands, section actions and row commands. For example, a list may have a create action in its heading and an edit action at the end of each row. A page heading location is a product choice independent of the order inside the action group.

| Interaction | Component and checks |
| --- | --- |
| Perform one command | [Button](https://storybooks.fluentui.dev/react/?path=/docs/components-button-button--docs). Use a clear verb, add the object where needed. Reserve submit for actual form submission. |
| Explain one command | [CompoundButton](https://storybooks.fluentui.dev/react/?path=/docs/components-button-compoundbutton--docs). Keep both lines concise. Both contribute to its name. |
| Offer alternatives with equal priority | [MenuButton](https://storybooks.fluentui.dev/react/?path=/docs/components-button-menubutton--docs) with Menu and MenuTrigger. Opening the menu never executes a choice. |
| Run a default command or open related alternatives | [SplitButton](https://storybooks.fluentui.dev/react/?path=/docs/components-button-splitbutton--docs). Name both targets. Omit the default command from the menu. Check both hit areas, especially at small sizes. |
| Toggle a persistent action | [ToggleButton](https://storybooks.fluentui.dev/react/?path=/docs/components-button-togglebutton--docs). Keep a stable name and expose pressed state. Use form controls for input values. |
| Move to another location | [Link](https://storybooks.fluentui.dev/react/?path=/docs/components-link--docs) with an href. Use inline underlining in prose. A clear navigation region or recognizable link icon can supply context. Wizard Back and Next may be commands. |
| Resolve or explain a status | [MessageBar](https://storybooks.fluentui.dev/react/?path=/docs/components-messagebar--docs). Put a contextual Link in MessageBarBody and related commands in MessageBarActions. Provide an accessible dismiss control in containerAction. Let the component reflow. |
| Identify a person | [Persona](https://storybooks.fluentui.dev/react/?path=/docs/components-persona--docs). Place a name, contact and relevant metadata in the text slots. Use a separate control for a row action. Account status and live presence have different meanings. |

The [message bar guidance](https://fluent2.microsoft.design/components/web/react/core/messagebar/usage) calls for a recovery or prevention path on errors and warnings. Actions on success or information are optional. Keep notices short, group related messages with MessageBarGroup and avoid entry animation on load. Use the app's live announcement setup. Dismissing feedback must preserve access to a required fix. Keep durable instructions with their fields. [Personas](https://fluent2.microsoft.design/components/web/react/core/persona/usage) are static by default. Check long names, accessible labels, truncation and keyboard access to any related actions.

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
