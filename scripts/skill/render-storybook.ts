/** Render the frozen Storybook inventory without fetching resources or installing optional packages. */
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { classify, type Snapshot } from './storybook.js';

const base = 'https://storybooks.fluentui.dev/react/';
const snapshot: Snapshot = JSON.parse(readFileSync('data/v9/storybook.json', 'utf8'));
const charts: Snapshot = JSON.parse(readFileSync('data/v9/charts.json', 'utf8'));
const chartBase = 'https://storybooks.fluentui.dev/charts/';
const target = '.agents/skills/fluentui/assets/storybook';
const check = process.argv.includes('--check');
const files = new Map<string, string>();
const code = (s: string) => '`' + s + '`';
const label = (s: string) => s.replace(/[\[\]<>|`\\\r\n]/g, ' ');
const count = (pages: Snapshot['pages']) => pages.reduce((n, p) => n + Object.keys(p.stories).length, 0);
const groups = new Map<string, Snapshot['pages']>();
/** Each Storybook owns its own IDs and versioned packages. */
function validate(catalog: Snapshot) {
  const seen = new Set<string>();
  for (const page of catalog.pages) {
    for (const id of [page.id, ...Object.keys(page.stories)]) {
      if (seen.has(id) || !/^[a-z0-9-]+$/.test(id)) throw new Error('Invalid Storybook id ' + id);
      seen.add(id);
    }
    if (page.owner && !catalog.packages[page.owner]) throw new Error('Missing version for ' + page.owner);
  }
}

validate(snapshot);
validate(charts);
for (const page of snapshot.pages) {
  const group = page.title.split('/')[0];
  if (!groups.has(group)) groups.set(group, []);
  groups.get(group)!.push(page);
}
const index = [
  '# React Storybook inventory', '',
  'Scanned ' + snapshot.date + ' · [Storybook index](' + base + 'index.json) · [Text index](' + base + 'llms.txt)',
  '', 'Search the relevant file for a component, subcomponent, package or example. The source package owns the story. The imports list records symbols shown across examples, including supporting controls and types. Confirm imports and prop combinations against your installed declarations.',
  '', '[Release channels](channels.md) · [Selection guide](../microsoft.md) · [Main package API](../public-api.md)', '',
  '| Area | Docs | Stories |', '| --- | ---: | ---: |',
];

for (const [group, pages] of groups) {
  const file = group.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.md';
  if (files.has(file) || ['index.md', 'channels.md', 'charts.md'].includes(file)) throw new Error('Duplicate section ' + file);
  index.push('| [' + label(group) + '](' + file + ') | ' + pages.length + ' | ' + count(pages) + ' |');
  const lines = ['# ' + label(group), '', '[Index](index.md) · [Package channels](channels.md)', ''];
  appendPages(lines, pages, base);
  files.set(file, lines.join('\n'));
}
const chartLines = [
  '# Fluent UI Charts v9', '', '[Index](index.md) · [Guidance](../charts.md) · [Storybook](' + chartBase + ')',
  '', 'Scanned ' + charts.date + ' · ' + code('@fluentui/react-charts') + ' ' + charts.packages['react-charts'].latest +
    ' · ' + charts.pages.length + ' docs · ' + count(charts.pages) + ' stories',
  '', 'Imports and props are extracted from published examples. Verify them against the installed Charts package.', '',
];
appendPages(chartLines, charts.pages, chartBase);
files.set('charts.md', chartLines.join('\n'));

/** Render links relative to the Storybook that provided the page. */
function appendPages(lines: string[], pages: Snapshot['pages'], base: string) {
  for (const page of pages) {
    const slug = page.id.replace(/--docs$/, '');
    const family = classify(page.title);
    lines.push('## ' + label(page.title.replace(/^[^/]+\//, '')), '',
      '[' + family + ' docs](' + base + '?path=/docs/' + page.id + ') · [Text](' + base + 'llms/' + slug + '.txt)' +
      (page.owner ? ' · Source ' + code('@fluentui/' + page.owner) : ''), '');
    for (const [pkg, names] of Object.entries(page.imports)) {
      lines.push('- Examples from ' + code('@fluentui/' + pkg) + ' — ' + names.map(code).join(', '));
    }
    if (page.props.length) lines.push('- Props — ' + page.props.map(code).join(', '));
    for (const [child, props] of Object.entries(page.children ?? {})) {
      lines.push('- ' + code(child) + (props.length ? ' — ' + props.map(code).join(', ') : ''));
    }
    const stories = Object.entries(page.stories).map(([id, name]) => '[' + label(name) + '](' + base + '?path=/story/' + id + ')');
    if (stories.length) lines.push('- Stories — ' + stories.join(' · '));
    if (lines.at(-1)) lines.push('');
  }
}

index.push('| Total | ' + snapshot.pages.length + ' | ' + count(snapshot.pages) + ' |', '',
  '[Separate Charts Storybook](charts.md) · ' + charts.pages.length + ' docs · ' + count(charts.pages) + ' stories', '',
  'Motion includes preview components and choreography. Migration shims and conversion guides apply to their respective legacy versions.', '');
files.set('index.md', index.join('\n'));
const channels = ['# Published package channels', '',
  'Snapshot ' + snapshot.date + ' · [React package sources](https://github.com/microsoft/fluentui/tree/master/packages/react-components) · [Component guide](../microsoft.md)',
  '', 'Each link opens public npm dist-tags. A dash means no tag of that name. Tags can refer to older releases. A suffix such as -preview or -compat describes the package independently of its version and tags. A prerelease can also be latest. The inventory includes support packages and is not an installation list.', '',
  '| Package | latest | alpha | beta | preview |', '| --- | --- | --- | --- | --- |'];
for (const [name, tags] of Object.entries(snapshot.packages)) {
  const values = ['latest', 'alpha', 'beta', 'preview'].map(tag => tags[tag] ?? '—');
  channels.push('| [@fluentui/' + name + '](https://registry.npmjs.org/-/package/@fluentui%2f' + name + '/dist-tags) | ' + values.join(' | ') + ' |');
}
files.set('channels.md', channels.join('\n') + '\n');
if (!check) mkdirSync(target, { recursive: true });
for (const name of readdirSync(target)) {
  if (!files.has(name)) throw new Error('Review obsolete section ' + name);
}
for (const [file, text] of files) {
  const path = target + '/' + file;
  if (!check) writeFileSync(path, text);
  else if (readFileSync(path, 'utf8') !== text) throw new Error('Storybook drift in ' + path);
}
for (const [name, catalog] of [['React', snapshot], ['Charts', charts]] as const) {
  console.log(name, 'Storybook inventory checked', catalog.pages.length, 'pages and', count(catalog.pages), 'examples.');
}
