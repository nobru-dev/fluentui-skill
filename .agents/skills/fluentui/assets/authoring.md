# Selecting and authoring Fluent UI React controls

## Map the task before choosing the markup

Describe the user's action, content, input method, constrained width and failure states. Check the [reference index](../references/index.md), the [official source map](microsoft.md) and existing application components. Use the [source map](microsoft.md#source-boundaries) to distinguish documented behavior from implementation suggestions.

| User need | Approach | Reason and acceptance check |
| --- | --- | --- |
| Choose one value in a short fixed list | Dropdown, Select or RadioGroup | Use Dropdown for a Fluent popup with controlled appearance, Select where native browser behavior fits, or RadioGroup for visible choices. Verify label and keyboard selection. |
| Search a large option set | Combobox with Option, or TagPicker for removable selections | Define filtering, empty results and selection persistence. Verify typed text, selected value and announcement on clear. |
| Display a collection | [Choose by task](#collection-patterns) | Identify what one item represents, what people compare and which actions require a keyboard model. |
| Report a result or request a decision | [Feedback and confirmation](#feedback-and-confirmation) | Identify what needs correction, whether the message may expire and when the person must decide. |
| Show several documents in one workspace | TabList with Tab, plus a labelled panel per active context | Tie IDs to the current record and keep drafts in application state. Switch with the keyboard and check that each draft survives. |
| Open a reversible side task or require a decision | Drawer or Dialog | Identify the focus destination, dismissal rules and return target. A DialogTrigger action is open or close. Button appearance controls visual emphasis. |
| Enter money or measurement | Field + Input with `contentBefore` or `contentAfter` | Preserve the input surface, label and validation. The owning form handles parsing, precision and submission. |
| Edit an interval on a timeline | Start with two labelled inputs and a preview | Add a custom interactive surface only when the inputs cannot meet the task. Keep a keyboard and non-drag path to the same result. |

## Interaction choices

- **Labels and errors.** A Field-aware control such as `Input` can be a direct child of [Field](../references/components/field.md). For native or custom inputs, forward the Field render function props to the focusable element. Check the accessible name, required and invalid states, and associations with hints and validation messages.
- **Choices.** [RadioGroup](../references/components/radio-group.md) keeps mutually exclusive choices visible. [Select](https://fluent2.microsoft.design/components/web/react/core/select/usage/) provides native single selection and platform pickers. [Dropdown](https://fluent2.microsoft.design/components/web/react/core/dropdown/usage/) supports formatted options and multiple selection. Give complex `Option` content a `text` value for typeahead. Choose [Combobox](https://fluent2.microsoft.design/components/web/react/core/combobox/usage/) for text input and filtering. Implement the filtering and decide whether free text is valid. Track input text separately from selected keys. Use [TagPicker](../references/components/tag-picker.md) when people need to inspect or remove individual selections.
- **Destinations.** Use labelled links for navigation and [Nav](https://fluent2.microsoft.design/components/web/react/core/nav/usage/) for app sections. Reflect the current route, label icon-only commands, and preserve access to children when space is tight. [Breadcrumb](../references/components/breadcrumb.md) expresses hierarchy. Session history, overflow menus and collapsed rails are application concerns. Use [TabList](https://fluent2.microsoft.design/components/web/react/core/tablist/usage/) for related views in one context, associate tabs and panels, and test overflow and arrow keys. Preserve a reachable selected item at high zoom.
- **Surfaces.** [InlineDrawer](../references/components/inline-drawer.md) shares space with content. [OverlayDrawer](../references/components/overlay-drawer.md) covers it. Choose modality according to whether the underlying surface must stay interactive. For a multi-step task, first consider changing content within the drawer. If a second surface is necessary, test the focus scope, dismissal order and return target. A stack manager is application code.
- **Progress.** [Keep layout and focus stable during loading](#loading-without-layout-shifts). Choose feedback according to what is busy, what users can still do and whether progress is measurable.
- **Motion.** Check [the motion catalog](storybook/motion.md) before adding transitions to controls with their own motion. Keep selection, hover and keyboard focus distinct. Respect reduced motion and test an interrupted transition. Avoid moving focus or replaying an entrance animation on an ordinary data refresh.

## Loading without layout shifts

Keep the initiating control, surrounding layout and scroll position stable while work is pending. Reserve space for the pending state at the current breakpoint. Keep the application shell, section headings and navigation usable whenever their actions remain valid.

- **A command is pending.** Keep the same [Button](../references/components/button.md), visible label and accessible name. Put a small decorative [Spinner](https://fluent2.microsoft.design/components/web/react/core/spinner/usage/) inside the button, replacing its icon or using an icon space reserved in both states. Keep the label baseline, padding and button dimensions stable. For an icon-only button, swap the glyph within the same footprint and retain its accessible name. In React v9.75.3, compose the Spinner as a `span` with `aria-hidden` and omit its label inside the button. Use `disabledFocusable` when the pending command should remain focusable. Guard the shared submit or action handler from the start of the request so pointer, keyboard and form submission paths cannot start a duplicate. Clear the guard on settlement.
- **A region is loading or refreshing.** For the initial load, use [Skeleton](https://fluent2.microsoft.design/components/web/react/core/skeleton/usage/) when the content structure is known. Match the loaded layout's containers, gaps and predictable heights, and keep that space through the swap. For a refresh, retain previous content only while it remains authorized and belongs to the current context. Indicate that it is refreshing and make actions against stale data unavailable for pointer and keyboard. If the context or access changes, remove stale data immediately and retain the geometry with placeholders. Resolve loading to content, an empty state or recoverable error.
- **A region must wait.** Center an indeterminate Spinner within the affected region, using a contextual overlay when its controls must be unavailable. Keep unaffected regions interactive and unavailable controls out of keyboard reach. If focused content becomes unavailable, move focus to a usable control or a stable heading. Restore focus to a logical target when ready if the user has remained in the task. Use a labelled determinate [ProgressBar](https://fluent2.microsoft.design/components/web/react/core/progressbar/usage/) when progress is measurable. Keep a reachable Cancel action beside progress when cancellation is supported. Report the outcome and prevent late responses from replacing the current view. Use a [Toast](https://fluent2.microsoft.design/components/web/react/core/toast/usage/) for non-blocking background progress or a temporary result. Keep blocking progress and required recovery near the task.
- **Make feedback accessible and avoid flashes.** Use one task-specific status, such as “Saving changes,” in a persistent polite live region outside any subtree marked `aria-busy`. Mark the affected content region busy while it updates and clear it when the region settles. Announce meaningful completion or failure once without moving focus to the announcement. Delay revealing transient indicators for fast responses, and clear the pending display timer on settlement or cancellation. Submission protection begins immediately. Keep status understandable with reduced motion, including when animation is absent.

**Verify the transition.** At desktop and narrow mobile widths, compare the button, its label and neighboring elements before, during and after loading. Check responsive wrapping, long translations, zoom, light and dark themes, forced colors and reduced motion. Exercise fast and slow success, empty results, failures and cancellation where supported. Check focus, scroll position, repeat activation and screen reader announcements. Investigate provider initialization and stylesheet order separately when a visual shift occurs before loading feedback appears.

## Field focus and mobile pickers

**Trace focus before styling it.** Tab into the control and inspect the focused element, the surrounding field and the active option. Repeat by touch. In v9.75.3, [Input](https://github.com/microsoft/fluentui/blob/60f9a22bc6e4d8428bd107f470a8a0487612c14f/packages/react-components/react-input/library/src/components/Input/useInputStyles.styles.ts), Combobox, Dropdown and [TagPickerControl](https://github.com/microsoft/fluentui/blob/60f9a22bc6e4d8428bd107f470a8a0487612c14f/packages/react-components/react-tag-picker/library/src/components/TagPickerControl/useTagPickerControlStyles.styles.ts) show focus across the field with `:focus-within`. An application-wide `:focus-visible` rule can add a second rectangle around just the input or button slot. Narrow that rule at its source. Keep visible keyboard focus on the field and on independently actionable controls such as a clear button. Never suppress outlines globally. A transparent outline may supply the focus indicator in forced colors.

**Check the field on its actual surface.** Start with the [supported appearance](https://fluent2.microsoft.design/components/web/react/core/input/usage/) and provider theme. In the outline variant, compare the neutral perimeter (`colorNeutralStroke1`), stronger lower edge (`colorNeutralStrokeAccessible`) and focus line (`colorCompoundBrandStroke`). These roles describe this release. Inspect the installed styles before overriding them. Prefer a scoped style or theme change for a local contrast problem. A stroke token can also color an expand icon. Check the icon, invalid state, hover, pressed, disabled and keyboard focus in light, dark and forced colors. For required visual cues, check [non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) against adjacent colors (at least 3:1). Keep an explicit label and an associated validation message.

**Choose where the list renders.** Microsoft recommends `inlinePopup={true}` when possible for [Combobox](https://fluent2.microsoft.design/components/web/react/core/combobox/usage/) and [Dropdown](https://fluent2.microsoft.design/components/web/react/core/dropdown/usage/). Adjacent DOM order helps iOS VoiceOver users swipe from the trigger to the options. [TagPicker](../references/components/tag-picker.md) exposes `inline`. Native Select uses the platform picker. Check the actual prop for each component.

**Diagnose a cut-off list.** Inspect the rendered listbox and its ancestors for clipping, scroll boundaries and stacking contexts. A higher stacking order cannot undo overflow clipping. If an inline list is clipped, first check the supported positioning and sizing options and whether the clipping ancestor can safely change while open. Preserve intentional scrolling. When a portal is needed, verify its mount point, modal focus scope, reading order and dismissal. Keep the active option, committed selection and DOM focus distinct.

**Verify on a short screen.** Open near each viewport edge with the software keyboard visible. Scroll to and tap the first and last choices, filter, clear, and dismiss without committing. Check that the trigger stays reachable and the active option stays in view. Repeat with arrows, Enter, Escape and Tab. In a dialog or drawer, check that Escape dismisses the open list first. Test swipe navigation with VoiceOver on iOS and TalkBack on Android where supported. Record emulated viewport checks separately from device and screen reader results.

## Icons

Start with the [Fluent System Icons catalog](https://github.com/microsoft/fluentui-system-icons) to find a recognizable system symbol. In React v9, use the installed [`@fluentui/react-icons`](https://www.npmjs.com/package/@fluentui/react-icons) exports. The catalog repository also contains assets and platform libraries, so check the package target before choosing an import. For React apps managing raw SVGs, Microsoft also documents [`@fluentui/svg-icons`](https://github.com/microsoft/fluentui-system-icons/tree/main/packages/svg-icons).

- Prefer a clear symbol that names the object or idea. Keep the command label on its Button or Link. Mark an icon decorative when visible text already gives the control its accessible name. Give an icon-only command a clear accessible name on the control.
- Use regular icons for wayfinding and available actions. Pair a filled variant with its regular counterpart when a selected state needs emphasis. Keep variant size and alignment stable across states.
- Let the icon reinforce meaning. Keep color tied to the design and state, preserve contrast, and pair color with a visible status or label.
- Check direction-sensitive symbols in right-to-left layouts. Choose mirrored or direction-specific variants when the installed icon and app behavior require them.
- Avoid emoji and similarly styled duplicates in one interface. Do not add a second icon dependency when the existing Fluent icon package meets the need.

## Collection patterns

Choose from the task people perform on the records. Record count affects loading and rendering strategy. A search box, external filters or a single Edit command can accompany any flat collection.

| Main task | Start with | Example |
| --- | --- | --- |
| Scan independent items and open or act on one | [List](../references/components/list.md) or a semantic list with Fluent controls for a simple reading sequence | Settings destinations, an activity feed or a people directory in a narrow panel |
| Compare the same attributes across rows | [Table](../references/components/table.md) with labelled headers | A comparison of product dimensions |
| Sort by columns, move between cells or select rows for a defined operation | [DataGrid](../references/components/data-grid.md) | A file browser with sortable names and sizes |
| Traverse a parent and child hierarchy | [Tree](../references/components/tree.md) | Nested categories or folders |

The [Fluent list guidance](https://fluent2.microsoft.design/components/web/react/core/list/usage/) distinguishes independent items from related columns. Follow the [DataGrid examples](https://storybooks.fluentui.dev/react/?path=/docs/components-datagrid--docs) when their interaction fits. For a substantially different table interaction, compose Table with `useTableFeatures` and specify the keyboard model. Use a tree when the hierarchy itself is navigable.

### Applying the pattern

- **Scope and identity.** Define one record per row, with a stable `getRowId`. Associate commands with their context and name repeated controls with the item they affect. For people, consider [Persona](../references/components/persona.md). Express status with text as well as color.
- **Interaction.** Give DataGrid an accessible name and column headers. For sorting, check the comparator and the announced direction. If only some columns are sortable, confirm the installed header API supports the distinction. Choose single or multiple selection to suit the task. Define what happens to selection on sort, filter and page changes.
- **Available width.** If comparison is essential, retain the table and support scrolling within a labelled region. For independent tasks a list can work, provided it preserves the information and commands people need. Check zoom, keyboard and touch. A breakpoint or a particular compact layout belongs to the host.
- **Focus.** Check Tab and Shift+Tab across the grid, arrows within it and the intended action on Enter. A [DataGridCell](../references/components/data-grid-cell.md) can focus the cell (`cell`), a single focusable child directly (`none`), or a group of controls (`group`). In group mode test Enter to move inside and Escape to return to the cell. Keep a visible focus indicator.

### Editing in a grid

This is an application composition. [DataGrid](https://storybooks.fluentui.dev/react/?path=/docs/components-datagrid--docs) supplies grid behavior. The host owns editing, validation and persistence. For an existing v8 DetailsList, check [Microsoft’s migration guide](https://github.com/microsoft/fluentui/blob/master/apps/public-docsite-v9/src/Concepts/Migration/FromV8/Components/DetailsList.mdx) before mapping props or keyboard behavior. The [EditableDetailsList example](https://github.com/microsoft/FluentUIEditableDetailsList/blob/main/package.json) wraps v8 controls. Use its interaction ideas only where appropriate and verify package generations before considering a dependency.

- Choose cell editing for a simple independent value. A row form can handle related fields. Consider a separate form or drawer for complex validation or when comparison and editing compete for space.
- Identify the record and column in an editor's accessible name. Keep drafts keyed by stable IDs. Define commit and cancel, retain input on failure, and restore focus after editing. Check arrows inside text and option controls, Escape in nested popups, sorting during editing and a touch path that requires no double click.
- For a bulk operation, clarify which items will change, retain information about failed items and explain how to recover. Use a confirmation only if the consequences warrant interruption.

## Action placement

Check the [Button layout guidance](https://storybooks.fluentui.dev/react/llms/components-button-button.txt) and [Fluent 2 hierarchy](https://fluent2.microsoft.design/components/web/react/core/button/usage). Decide which task owns each action before choosing its placement.

- The React Button guidance recommends aligning the group to the start of a single-page form or focused task, and to the end of a dialog or panel used in a sequence. In a left-to-right interface, these are left and right respectively.
- Within either group, put the main action first in reading and keyboard order. The [drawer footer guidance](https://fluent2.microsoft.design/components/web/react/core/drawer/usage/) also puts it before secondary commands. Place the secondary action next. Mirror for right-to-left text. When stacked, place the main action above the other actions. Keep DOM and visual order consistent.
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
| A timely, non-blocking update is useful and its result remains available | [Toast](../references/components/toast.md) | Announce briefly without moving focus. If the changed value already confirms the action, consider omitting a separate toast. |
| A form, section or page needs attention, such as a failed save | [MessageBar](../references/components/message-bar.md) | Keep the notice near the affected content until resolved or dismissed. Preserve the draft and offer a recovery or prevention action. Keep required fixes reachable after dismissal. |
| One value needs correction | [Field](../references/components/field.md) | Keep the label and hint associated with the control. Set `validationState` and a specific `validationMessage` explaining how to fix the value. After submission guide the user to the issue, for example by focusing the first invalid control. |
| A decision is required before proceeding, such as discarding unsaved work | [Dialog](../references/components/dialog.md) | Name the consequence and the action. Provide a safe cancel option, focus it for destructive choices and restore focus on close. Reserve `modalType="alert"` for urgent risk of loss. Test Escape and backdrop behavior in the installed version. Dismissal must never confirm. |

Follow [Field guidance](https://fluent2.microsoft.design/components/web/react/core/field/usage/) for inline errors. A [MessageBar](https://fluent2.microsoft.design/components/web/react/core/messagebar/usage/) can summarize multiple errors and lead to the first issue. Group related bars with `MessageBarGroup`, put the most critical first and skip entrance motion on load. Keep [dialog](https://fluent2.microsoft.design/components/web/react/core/dialog/usage/) actions available while correcting errors. See [action placement](#action-placement).

In the [v9 DialogSurface implementation](https://github.com/microsoft/fluentui/blob/60f9a22bc6e4d8428bd107f470a8a0487612c14f/packages/react-components/react-dialog/library/src/components/DialogSurface/useDialogSurface.ts), an alert ignores backdrop clicks and Escape requests a close. A controlled host resolves that request. For destructive choices, consider a labelled close button in the title or a required confirmation field as the first focusable control. Verify focus after opening and returning, including when the original trigger is removed. See the [confirmation examples](../references/recipes/modals/confirm-dialog.md).

### Stackable toasts

[Fluent 2 toast guidance](https://fluent2.microsoft.design/components/web/react/core/toast/usage/) recommends consistent placement, up to four visible toasts, 16 px spacing and newest at the edge. It suggests seven seconds for timed confirmations with no further action. The [v9.75.3 implementation](https://github.com/microsoft/fluentui/blob/60f9a22bc6e4d8428bd107f470a8a0487612c14f/packages/react-components/react-toast/library/src/state/vanilla/createToaster.ts) defaults to a 3000 ms timeout. Set the intended timing explicitly when it matters. Keep required actions available after dismissal.

- **Host.** Use [Toaster](../references/components/toaster.md) with a matching `useToastController(toasterId)` under the themed provider. Use Fluent's queue and live announcements. Configure `limit`, position and offsets for the available space. Check the result at narrow widths and high zoom.
- **Interaction.** For dismissible notices use a labelled close button with [ToastTrigger](../references/components/toast-trigger.md) in the [ToastTitle](../references/components/toast-title.md) action slot. Consider `pauseOnHover` and `pauseOnWindowBlur`. Use polite announcements for routine updates. If actions need a focus shortcut, choose and document a conflict-free binding. Verify keyboard dismissal, focus return and live announcements.
- **Repeated updates.** For frequent changes, an inline saved state or a single toast updated with `toastId` and `updateToast` can reduce noise. Acknowledge success after the corresponding operation completes. Avoid stale confirmations. On failure preserve the value and keep corrective feedback close to the task. Review [Toast examples](https://storybooks.fluentui.dev/react/?path=/docs/components-toast--docs) for the installed API.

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
