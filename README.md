<h1 align="center">
  <img src=".github/assets/fluentui-skill.png" width="100%" alt="Fluent UI Agent Skill for React v9. Project access dialog with a read-only owner and editable member roles.">
</h1>

<p align="center">
  <strong>Build and review Fluent UI React v9 interfaces with your coding agent.</strong><br>
  Your agent can check props, slots, and examples offline before it writes code.
</p>

<p align="center">
  <a href=".agents/skills/fluentui/assets/public-api.md"><img alt="199 component references" src="https://img.shields.io/badge/components-199-0969da?style=flat-square"></a>
  <a href=".agents/skills/fluentui/references/index.md#task--recipe"><img alt="19 recipes" src="https://img.shields.io/badge/recipes-19-5b5bd6?style=flat-square"></a>
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-257942?style=flat-square"></a>
</p>

<p align="center">
  <a href="#quick-start">Install</a> ·
  <a href="#build-the-dialog">Demo</a> ·
  <a href="#prompts-to-try">Prompts</a> ·
  <a href="#reference-library">References</a>
</p>

## Quick start

Run this in your React project and select your agent in the [Skills CLI](https://github.com/vercel-labs/skills).

```sh
npx skills add nobru-dev/fluentui-skill --skill fluentui
```

Start a fresh session in **Codex**, **Claude Code**, or **OpenCode**. Ask the agent to use
`fluentui` and compare your installed `@fluentui/react-components` version with the
[reference snapshot](.agents/skills/fluentui/references/index.md#source--versions).

The skill adds instructions and examples. Your app supplies React and Fluent UI.
Once installed, the agent can read the references offline without a documentation server.

<details>
<summary><strong>Install from a checkout or choose a custom directory</strong></summary>

With Node.js 20+ and npm, preview the destination before installing this fork.

```sh
git clone https://github.com/nobru-dev/fluentui-skill.git
cd fluentui-skill
npm ci --ignore-scripts
npm run build
node dist/bin.js skill install --target "$HOME/.agents/skills" --dry-run
node dist/bin.js skill install --target "$HOME/.agents/skills"
node dist/bin.js skill status --target "$HOME/.agents/skills"
```

Use `$HOME/.agents/skills` for [Codex](https://developers.openai.com/codex/skills/) or
`$HOME/.claude/skills` for [Claude Code](https://code.claude.com/docs/en/skills).
You can also point `--target` at a project's skills directory. To remove this installation,
run `node dist/bin.js skill uninstall` with the same target.

For other [Agent Skills](https://agentskills.io/specification) clients, copy or link the entire
[`fluentui` directory](.agents/skills/fluentui/). Keep the references and assets beside `SKILL.md`.

The npm command `npx -y fluentui-skill skill install` installs the
[upstream project](https://github.com/blendsdk/fluentui-mcp). This fork does not publish to npm.

</details>

## Build the dialog

Try the example in the banner. Paste this prompt into your agent.

> Use the fluentui skill to build a project access dialog. Show the owner as read-only.
> Let me change each teammate's role between Editor and Viewer. Give each selector a
> unique accessible name. Save only when something changed. Cancel and Escape should
> discard edits and return focus to the button that opened the dialog.

The [dialog recipe](.agents/skills/fluentui/references/recipes/modals/form-dialog.md) covers
focus and dismissal. [Persona](.agents/skills/fluentui/references/components/persona.md)
shows each teammate. A [Select](.agents/skills/fluentui/references/components/select.md)
named “Role for Nina Park” distinguishes Nina's control from Sam's in a screen reader.

<details>
<summary><strong>Copy the working React example</strong></summary>

Render `<ProjectAccess />` inside your [FluentProvider](.agents/skills/fluentui/references/foundation/fluent-provider.md).
This demo saves roles in memory. A page refresh resets them.

```tsx
import * as React from 'react'
import {
  Button, Dialog, DialogActions, DialogBody, DialogContent, DialogSurface,
  DialogTitle, DialogTrigger, Persona, Select, makeStyles, tokens,
} from '@fluentui/react-components'

const useStyles = makeStyles({
  row: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: tokens.spacingHorizontalS,
    paddingBlock: tokens.spacingVerticalM,
    '& + &': { borderTop: `1px solid ${tokens.colorNeutralStroke2}` },
  },
})

const members = [
  { name: 'Nina Park', email: 'nina@example.com', color: 'plum' },
  { name: 'Sam Lee', email: 'sam@example.com', color: 'teal' },
] as const

export function ProjectAccess() {
  const styles = useStyles()
  const [roles, saveRoles] = React.useState(['Editor', 'Viewer'])
  const [draft, setDraft] = React.useState(roles)
  const unchanged = draft.every((role, i) => role === roles[i])

  return (
    <Dialog onOpenChange={(_, data) => { if (data.open) setDraft(roles) }}>
      <DialogTrigger disableButtonEnhancement>
        <Button>Manage access</Button>
      </DialogTrigger>
      <DialogSurface>
        <DialogBody>
          <DialogTitle>Project access</DialogTitle>
          <DialogContent>
            <div className={styles.row}>
              <Persona name="Alex Chen" secondaryText="alex@example.com" size="large"
                avatar={{ color: 'brand' }} />
              <span>Owner</span>
            </div>
            {members.map(({ name, email, color }, i) => (
              <div className={styles.row} key={email}>
                <Persona name={name} secondaryText={email} size="large" avatar={{ color }} />
                <Select
                  aria-label={`Role for ${name}`}
                  value={draft[i]}
                  onChange={(_, data) => setDraft(previous =>
                    previous.map((role, j) => j === i ? data.value : role)
                  )}
                >
                  <option>Editor</option>
                  <option>Viewer</option>
                </Select>
              </div>
            ))}
          </DialogContent>
          <DialogActions>
            <DialogTrigger action="close" disableButtonEnhancement>
              <Button>Cancel</Button>
            </DialogTrigger>
            <DialogTrigger action="close" disableButtonEnhancement>
              <Button appearance="primary" disabled={unchanged} onClick={() => saveRoles(draft)}>
                Save changes
              </Button>
            </DialogTrigger>
          </DialogActions>
        </DialogBody>
      </DialogSurface>
    </Dialog>
  )
}
```

</details>

**Check it with the keyboard.** Change Nina's role, press Escape, then reopen the dialog.
Her role should still be Editor. Change it again, save, and reopen. It should now be Viewer.

## Prompts to try

| Task | Ask your agent |
| --- | --- |
| [Choose a control](.agents/skills/fluentui/assets/authoring.md) | “Use fluentui to compare Table and DataGrid for a read-only report with sortable columns. Explain the keyboard trade-off before writing code.” |
| [Compose a field](.agents/skills/fluentui/references/components/input.md) | “Build a currency field with Field and Input. Use the `contentBefore` slot for the symbol, name the currency in the label, and preserve partial input.” |
| [Review a form](.agents/skills/fluentui/references/recipes/forms/form-validation.md) | “Review this form against the installed v9 types. Find unsupported props, unlabeled inputs, and errors that keyboard users could miss. Show the smallest fix.” |
| [Test a theme](.agents/skills/fluentui/references/foundation/theming.md) | “Replace hard-coded colors in this panel with semantic tokens. Check focus, hover, and disabled states in light and dark themes.” |

## Reference library

The [skill entry point](.agents/skills/fluentui/SKILL.md) guides the agent through three choices.
Start with an existing control. Compose its public slots if needed. For custom interactions, explain what the new control must add.
When versions differ, check the public types in your app before using a prop.

| Start here | What you'll find |
| --- | --- |
| [Component index](.agents/skills/fluentui/references/index.md) · [Public API](.agents/skills/fluentui/assets/public-api.md) | Prop and slot names from the package declarations, grouped references, and Storybook examples. |
| [Official Storybook catalog](.agents/skills/fluentui/assets/storybook/index.md) · [Release channels](.agents/skills/fluentui/assets/storybook/channels.md) | Find examples and prop names across React components, compat, preview, motion, utilities and migration. Check alpha and beta tags separately from the docs category. |
| [Authoring guide](.agents/skills/fluentui/assets/authoring.md) · [Microsoft sources](.agents/skills/fluentui/assets/microsoft.md) | Control selection, Fluent 2 design references, and checks for new interactions. |
| [Setup](.agents/skills/fluentui/references/foundation/getting-started.md) · [Griffel](.agents/skills/fluentui/references/foundation/styling-griffel.md) · [Accessibility](.agents/skills/fluentui/references/quick-reference/accessibility-checklist.md) | Imports, theme-aware styling, labels, focus, and keyboard navigation. |
| [Charts](.agents/skills/fluentui/assets/charts.md) · [Separate Storybook](.agents/skills/fluentui/assets/storybook/charts.md) | Choose a visualization, verify the v9 package and review accessible alternatives. |
| [Recipes](.agents/skills/fluentui/references/recipes/) · [Templates](.agents/skills/fluentui/assets/templates/) | Starting points for [data tables](.agents/skills/fluentui/references/recipes/data/data-table.md), [settings](.agents/skills/fluentui/references/recipes/forms/settings-form.md), and [dashboards](.agents/skills/fluentui/references/recipes/layout/dashboard-shell.md). |

## Development

From a checkout, use Node.js 20+ and npm.

```sh
npm ci --ignore-scripts
npm run verify
```

Verification runs TypeScript, unit and release tests, version checks, and the skill checks.
Complete recipe modules get a strict type check. Some Storybook fragments need a host app.

<details>
<summary><strong>Regenerate references and inspect the checks</strong></summary>

Run `npm run skill:scan-storybook` to refresh `data/v9/storybook.json` and `data/v9/charts.json` from Microsoft's public [React](https://storybooks.fluentui.dev/react/) and [Charts](https://storybooks.fluentui.dev/charts/) Storybooks, the React package directory on GitHub and npm dist-tags. Use `npm run skill:scan-storybook -- --charts-only` to refresh only the standalone Charts catalog. This opt-in scan records metadata and example links. Review changes, then run `npm run skill:generate` and `npm run verify`. Offline generation and drift checks use the committed snapshot. The main API references below are independently pinned to their release.

The scraper extracts props, slots, and stories from Fluent UI source. A configured language model
adds explanatory text. The generator renders the reference pages and writes a manifest with
the schema hash, generator version, timestamp, and per-file hashes. The public API index comes
from the installed TypeScript declarations.

```sh
npm run scrape -- --version v9 --clone
npm run enhance -- --version v9 --full
npm run skill:generate
npm run gate:skill
```

Scraping with `--clone` needs network access. Enhancement requires a provider configured
in a local `.env` using [the example](.env.example). Installation and verification use the
committed data and need no model credentials.

| Command | Check |
| --- | --- |
| `npm run skill:check` | Regenerated references and the public API index match the checkout. |
| `npm run skill:validate` | Example imports and API usage pass static checks. |
| `npm run skill:check-recipe-types` | Complete recipe and authoring examples compile against the installed package. |
| `npm run skill:freshness` | The manifest matches the enhanced schema. |
| `npm run skill:secrets` | The generated content passes the credential scan. |

Edit routing in `SKILL.md` and authoring guidance in `assets/`. Regenerate the reference pages
after changing their source data. See the [architecture decisions](requirements/decisions/).

</details>

## Illustration lookup

The [state illustration guide](.agents/skills/fluentui/assets/illustrations.md) indexes layer names from
[Milano](https://www.figma.com/community/file/1105485675187256849/1-600-free-illustrations-vector-illustrations-set-svg-png)
by [Streamline](https://www.streamlinehq.com). Try
`node scripts/skill/illustration.mjs "zero wallet balance"`.
Only search metadata ships with the skill. The [free Figma Community file](https://help.figma.com/hc/en-us/articles/360042296374-Figma-Community-copyright-and-licensing) is offered under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit the artist and document any Potrace conversions or theme adaptations in your project README. Check attribution before release. Separately obtained [Streamline preview PNGs](https://support.streamlinehq.com/licenses/free-license) prohibit tracing. Verify the license for the actual source used.

## License

[MIT](LICENSE). Maintained by [nobru-dev](https://github.com/nobru-dev) as a fork of
[blendsdk/fluentui-mcp](https://github.com/blendsdk/fluentui-mcp).
