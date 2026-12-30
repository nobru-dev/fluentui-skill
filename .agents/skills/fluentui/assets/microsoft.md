# Microsoft sources for Fluent UI React v9

## How to use the references

1. **Design.** Inspect the [Fluent 2 Web UI Kit in Figma](https://fluent2.microsoft.design/get-started/design) when access is available. Compare component anatomy, variants, layout, typography and interactive states against [Fluent 2 for web](https://fluent2.microsoft.design/components/web/react/) and [design tokens](https://fluent2.microsoft.design/design-tokens). The kit is linked here. It is not bundled or licensed by this skill.
2. **Code.** Check the package actually installed by the application. Its exports and TypeScript declarations govern the API. The [local index](../references/index.md) identifies the snapshot. Component pages describe extracted properties and slots and can omit inherited native attributes or generic props. Look up the official owner component for subcomponents such as DataGridHeaderCell.
3. **Guidance.** The [Storybook text index](https://storybooks.fluentui.dev/react/llms.txt) links to documentation for agents. Read the focused entry for the task. Some exports omit code fences or interactive content. Follow the Storybook and versioned MDX links if an example is missing. Live pages can move ahead of installed versions.
4. **Acceptance.** Apply [accessibility guidance](https://fluent2.microsoft.design/accessibility) and [the testing guide](https://github.com/microsoft/fluentui/blob/master/docs/workflows/testing.md). An example can compile while still having incorrect focus behavior or poor contrast. Keep separate records of checks run and checks still needed.

## Extension references

| Question | Official source |
| --- | --- |
| Which part of the control should change? | [Slots](https://storybooks.fluentui.dev/react/llms/concepts-developer-customizing-components-with-slots.txt) |
| Can the theme handle it? | [Theme in v9.75.3](https://github.com/microsoft/fluentui/blob/60f9a22bc6e4d8428bd107f470a8a0487612c14f/apps/public-docsite-v9/src/Concepts/Theming.mdx) and [live theme guidance](https://storybooks.fluentui.dev/react/llms/concepts-developer-theming.txt) |
| Can a supported styling override handle it? | [Styling components](https://github.com/microsoft/fluentui/blob/60f9a22bc6e4d8428bd107f470a8a0487612c14f/apps/public-docsite-v9/src/Concepts/StylingComponents.mdx), [advanced styling](https://github.com/microsoft/fluentui/blob/60f9a22bc6e4d8428bd107f470a8a0487612c14f/apps/public-docsite-v9/src/Concepts/AdvancedStylingTechniques.mdx) and [Griffel handbook](https://github.com/microsoft/fluentui/blob/master/docs/react-v9/contributing/rfcs/react-components/styles-handbook.md) |
| How should a new control behave? | [Building Custom Controls with code](https://github.com/microsoft/fluentui/blob/60f9a22bc6e4d8428bd107f470a8a0487612c14f/apps/public-docsite-v9/src/Concepts/BuildingCustomControls.mdx), [text companion](https://storybooks.fluentui.dev/react/llms/concepts-developer-building-custom-controls.txt) and [v9 patterns](https://github.com/microsoft/fluentui/blob/master/docs/architecture/component-patterns.md) |
| How are the parts named? | [Accessible labelling](https://storybooks.fluentui.dev/react/llms/concepts-developer-accessibility-component-labelling.txt) |
| How do I document an application library? | [Microsoft Storybook extractor](https://github.com/microsoft/fluentui/blob/master/tools/storybook-llms-extractor/README.md). It exports existing stories and metadata. Review the output before relying on it. |

## Component pages

This crosswalk uses the Components section of the live React Storybook text index. Use the closest family when a child has no separate page. These URLs reference Microsoft-hosted material. [Microsoft license for included Fluent source examples](MICROSOFT-LICENSE.md).

| Component or family | Examples | Text |
| --- | --- | --- |
| Accordion | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-accordion--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-accordion.txt) |
| Avatar | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-avatar--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-avatar.txt) |
| AvatarGroup | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-avatargroup--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-avatargroup.txt) |
| Badge / Badge | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-badge-badge--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-badge-badge.txt) |
| Badge / Counter Badge | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-badge-counter-badge--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-badge-counter-badge.txt) |
| Badge / PresenceBadge | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-badge-presencebadge--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-badge-presencebadge.txt) |
| Breadcrumb | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-breadcrumb--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-breadcrumb.txt) |
| Button / Button | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-button-button--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-button-button.txt) |
| Button / CompoundButton | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-button-compoundbutton--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-button-compoundbutton.txt) |
| Button / MenuButton | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-button-menubutton--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-button-menubutton.txt) |
| Button / SplitButton | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-button-splitbutton--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-button-splitbutton.txt) |
| Button / ToggleButton | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-button-togglebutton--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-button-togglebutton.txt) |
| Card / Card | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-card-card--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-card-card.txt) |
| Card / CardFooter | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-card-cardfooter--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-card-cardfooter.txt) |
| Card / CardHeader | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-card-cardheader--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-card-cardheader.txt) |
| Card / CardPreview | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-card-cardpreview--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-card-cardpreview.txt) |
| Carousel / Carousel | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-carousel-carousel--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-carousel-carousel.txt) |
| Carousel / CarouselNav | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-carousel-carouselnav--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-carousel-carouselnav.txt) |
| Checkbox | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-checkbox--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-checkbox.txt) |
| ColorPicker | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-colorpicker--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-colorpicker.txt) |
| Combobox | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-combobox--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-combobox.txt) |
| DataGrid | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-datagrid--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-datagrid.txt) |
| Dialog | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-dialog--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-dialog.txt) |
| Divider | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-divider--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-divider.txt) |
| Drawer | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-drawer--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-drawer.txt) |
| Dropdown | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-dropdown--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-dropdown.txt) |
| Field | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-field--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-field.txt) |
| FluentProvider | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-fluentprovider--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-fluentprovider.txt) |
| Image | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-image--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-image.txt) |
| InfoLabel | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-infolabel--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-infolabel.txt) |
| Input | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-input--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-input.txt) |
| Label | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-label--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-label.txt) |
| Link | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-link--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-link.txt) |
| List | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-list--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-list.txt) |
| Menu / Menu | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-menu-menu--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-menu-menu.txt) |
| Menu / MenuList | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-menu-menulist--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-menu-menulist.txt) |
| MessageBar | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-messagebar--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-messagebar.txt) |
| Nav | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-nav--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-nav.txt) |
| Overflow | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-overflow--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-overflow.txt) |
| Persona | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-persona--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-persona.txt) |
| Popover | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-popover--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-popover.txt) |
| Portal / Portal | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-portal-portal--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-portal-portal.txt) |
| Portal / toMountNodeProps | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-portal-tomountnodeprops--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-portal-tomountnodeprops.txt) |
| ProgressBar | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-progressbar--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-progressbar.txt) |
| RadioGroup | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-radiogroup--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-radiogroup.txt) |
| Rating | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-rating--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-rating.txt) |
| RatingDisplay | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-ratingdisplay--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-ratingdisplay.txt) |
| SearchBox | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-searchbox--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-searchbox.txt) |
| Select | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-select--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-select.txt) |
| Skeleton | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-skeleton--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-skeleton.txt) |
| Slider | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-slider--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-slider.txt) |
| SpinButton | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-spinbutton--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-spinbutton.txt) |
| Spinner | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-spinner--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-spinner.txt) |
| SwatchPicker | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-swatchpicker--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-swatchpicker.txt) |
| Switch | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-switch--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-switch.txt) |
| Table | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-table--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-table.txt) |
| TabList | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-tablist--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-tablist.txt) |
| Tag / InteractionTag | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-tag-interactiontag--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-tag-interactiontag.txt) |
| Tag / Tag | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-tag-tag--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-tag-tag.txt) |
| Tag / TagGroup | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-tag-taggroup--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-tag-taggroup.txt) |
| TagPicker | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-tagpicker--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-tagpicker.txt) |
| TeachingPopover | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-teachingpopover--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-teachingpopover.txt) |
| Text | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-text--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-text.txt) |
| Textarea | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-textarea--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-textarea.txt) |
| Toast | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-toast--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-toast.txt) |
| Toolbar | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-toolbar--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-toolbar.txt) |
| Tooltip | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-tooltip--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-tooltip.txt) |
| Tree | [Storybook](https://storybooks.fluentui.dev/react/?path=/docs/components-tree--docs) | [Agent reference](https://storybooks.fluentui.dev/react/llms/components-tree.txt) |
