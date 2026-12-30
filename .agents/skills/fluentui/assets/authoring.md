# Selecting and authoring Fluent UI React controls

## Map the task before choosing the markup

Describe the user's action, content, input method, constrained width and failure states. Check the [reference index](../references/index.md), the [official source map](microsoft.md) and existing application components. If the request is for a map, return one row per need with the chosen controls, reason, missing behavior and a check that would disprove the choice.

| User need | Approach | Reason and acceptance check |
| --- | --- | --- |
| Choose one value in a short fixed list | Dropdown, Select or RadioGroup | Use Dropdown for a Fluent popup with controlled appearance, Select where native browser behavior fits, or RadioGroup for visible choices. Verify label and keyboard selection. |
| Search a large option set | Combobox with Option, or TagPicker for removable selections | Define filtering, empty results and selection persistence. Verify typed text, selected value and announcement on clear. |
| Display a collection | [Choose by task](#collection-patterns) | Identify what one item represents, what people compare and which actions require a keyboard model. |
| Report a result or request a decision | [Feedback and confirmation](#feedback-and-confirmation) | Identify what needs correction, whether the message may expire and when the person must decide. |
| Show several documents in one workspace | TabList with Tab, plus a labelled panel per active context | Tie IDs to the current record and keep drafts in application state. Switch with the keyboard and check that each draft survives. |
| Open a reversible side task or require a decision | Drawer or Dialog | Identify the focus destination, dismissal rules and return target. A DialogTrigger action is open or close. Button appearance controls visual emphasis. |
| Enter money or measurement | Field + Input with a unit slot | Preserve the input surface, label and validation. The owning form handles parsing, precision and submission. |
| Edit an interval on a timeline | Start with two labelled inputs and a preview | Add a custom interactive surface only when the inputs cannot meet the task. Keep a keyboard and non-drag path to the same result. |

## Collection patterns

Choose from the task people perform on the records. Record count affects loading and rendering strategy. A search box, external filters or a single Edit command can accompany any flat collection.

| Main task | Start with | Example |
| --- | --- | --- |
| Scan independent items and open or act on one | [List](../references/components/list.md) or a semantic list with Fluent controls for a simple reading sequence | Settings destinations, an activity feed or a people directory in a narrow panel |
| Compare the same attributes across rows | [Table](../references/components/table.md) with labelled headers | A team summary with filters above it |
| Sort by columns, move between cells or select rows for a defined operation | [DataGrid](../references/components/data-grid.md) | An account directory with interactive name and status headers |
| Traverse a parent and child hierarchy | [Tree](../references/components/tree.md) | Nested categories or folders |

The [Fluent list guidance](https://fluent2.microsoft.design/components/web/react/core/list/usage/) distinguishes independent items from related columns. Follow the [DataGrid examples](https://storybooks.fluentui.dev/react/?path=/docs/components-datagrid--docs) when their interaction fits. For a substantially different table interaction, compose Table with `useTableFeatures` and specify the keyboard model. A relationship such as a person's assignments to several locations can fit in a cell. It requires a tree only when people navigate branches.

### Applying the pattern

- **Structure.** Put the page command in the header and search, filters and collection commands together above the results. Use a visible results heading, a count where helpful and a way to clear filters. Keep a repeated action at the row end with an accessible name identifying the record. Follow [action placement](#action-placement).
- **Record identity.** Decide what one row represents. Use a stable key and `getRowId` for a grid. A people directory can use [Persona](../references/components/persona.md) for name and email, one assignments cell with each location and role pair on its own line, and a [Badge](../references/components/badge.md) with text for account status. Keep account status distinct from membership state. Scope the rows, filter choices, totals and commands to authorized data before display. When filtering related attributes, match both on the same relationship.
- **Interaction.** Give DataGrid a header row and an accessible name. Use `sortable` on DataGrid and a meaningful comparator only for sortable columns. Verify the announced direction. Enable multiple selection only when a bulk operation exists. Define how selection behaves when the filter, page or authorization scope changes. Keep the visual density in spacing between blocks and preserve control sizing and typography.
- **Available width.** Test the actual panel with navigation open, closed and at high zoom. When one-record tasks fit a narrow list, render one representation at a time. Keep filters, order, identity, status and permitted actions, with an equivalent sort command. If side-by-side comparison is essential, keep the tabular structure and support scrolling inside the labelled region.
- **Loading and recovery.** For deferred rows, reserve matching space with Skeleton. For an asynchronous command, keep its label and size stable, show progress locally and prevent repeat submission. Distinguish initial emptiness, no matches, failure and denied access. Offer clear filters or retry when applicable.
- **Verification.** Exercise light and dark themes, keyboard and touch. In a cell-navigation grid check Tab and Shift+Tab across its boundaries, arrows within it, Enter on the intended command and focus return after editing. A cell with a single focusable control can use `focusMode="none"` so that control receives focus directly. Check that one visible focus indicator remains. Verify with a screen reader before claiming assistive technology coverage.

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
| Act on a persistent notice | [MessageBar](https://storybooks.fluentui.dev/react/?path=/docs/components-messagebar--docs). Put contextual links in MessageBarBody and recovery commands in [MessageBarActions](../references/components/message-bar-actions.md). Give the dismiss button in `containerAction` an accessible name. Let actions wrap on narrow screens. |
| Identify a person | [Persona](https://storybooks.fluentui.dev/react/?path=/docs/components-persona--docs). Place a name, contact and relevant metadata in the text slots. Use a separate control for a row action. Account status and live presence have different meanings. |

[Personas](https://fluent2.microsoft.design/components/web/react/core/persona/usage) are static by default. Check long names, accessible labels, truncation and keyboard access to any related actions.

## Feedback and confirmation

Choose one primary surface for each message. Separate a decision **before** an action from the result **after** it completes. Avoid repeating the same announcement across surfaces.

| Situation | Control | Behavior |
| --- | --- | --- |
| A save or other task succeeded and its result remains available | [Toast](../references/components/toast.md) | Confirm briefly without moving focus or shifting the layout. Keep the result discoverable after dismissal. |
| A form, section or page needs attention, such as a failed save | [MessageBar](../references/components/message-bar.md) | Keep the notice near the affected content until resolved or dismissed. Preserve the draft and offer a recovery or prevention action. Keep required fixes reachable after dismissal. |
| One value needs correction | [Field](../references/components/field.md) | Keep the label and hint associated with the control. Set `validationState` and a specific `validationMessage` explaining how to fix the value. On failed submission focus the first invalid control. |
| A decision is required before proceeding, such as discarding unsaved work | [Dialog](../references/components/dialog.md) | Name the consequence and the action. Provide a safe cancel option, focus it for destructive choices and restore focus on close. Reserve `modalType="alert"` for urgent risk of loss. Test Escape and backdrop behavior in the installed version. Dismissal must never confirm. |

Follow [Field guidance](https://fluent2.microsoft.design/components/web/react/core/field/usage/) for inline errors. A [MessageBar](https://fluent2.microsoft.design/components/web/react/core/messagebar/usage/) can summarize multiple errors and lead to the first issue. Group related bars with `MessageBarGroup`, put the most critical first and skip entrance motion on load. Keep [dialog](https://fluent2.microsoft.design/components/web/react/core/dialog/usage/) actions available while correcting errors. See [action placement](#action-placement).

### Stackable toasts

Use one [Toaster](../references/components/toaster.md) inside the app's FluentProvider and a matching `useToastController(toasterId)`. Compose `Toast` and [ToastTitle](../references/components/toast-title.md) with a labelled close button inside [ToastTrigger](../references/components/toast-trigger.md) in the title's `action` slot. Use Fluent's queue, motion, focus and live announcements. A Sonner-style stack needs no second notification library.

- **Placement.** [Fluent 2](https://fluent2.microsoft.design/components/web/react/core/toast/usage/) recommends at most four visible toasts, 16 px apart, newest at the edge. The Core pattern uses `limit={3}` at `bottom-end` on desktop and `limit={2}` at `top-end` below the header on narrow screens. Adapt offsets to the shell and safe areas. Keep cards readable and individually dismissible.
- **Timing and focus.** For routine confirmations set `intent: 'success'` and `politeness: 'polite'` on dispatch. Set `timeout={7000}`, `pauseOnHover` and `pauseOnWindowBlur` on the host. Verify focus pauses expiry. The Core assigns Ctrl+M through `shortcuts.focus` to reach the newest toast. Check for shortcut conflicts, Delete to dismiss one, Escape to clear the focused stack and focus return.
- **Autosave.** Dispatch only after persistence succeeds for the latest user choice. Skip initialization, system changes, unchanged selections and stale responses. Track one live `toastId` per topic and scope. Call `updateToast` for repeated changes and release IDs on dismissal or unmount. Theme and color can coexist. Reset replaces both with one confirmation. Clear pending and visible notices on account or workspace changes.
- **Failure and review.** Remove misleading success notices. Retry the failed write once per explicit request without repeating side effects. Test rapid changes, reset, failure and retry, expiry, keyboard and touch, reduced motion, light and dark themes and narrow layouts. Check announcements with a screen reader. See the [Toast Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-toast--docs).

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
