/** Refresh metadata only. Offline generation and verification never invoke this command. */
import { writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { extract, groupPages, releaseChannels, type Snapshot } from './storybook.js';

const base = 'https://storybooks.fluentui.dev/react/';
const packages = 'https://api.github.com/repos/microsoft/fluentui/contents/packages/react-components?ref=master';

/** Fetch public text only, without credentials or executing downloaded stories. */
async function download(url: string): Promise<string> {
  const result = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!result.ok) {
    // Some monorepo directories are unpublished. Verify that separately from a registry failure.
    const pkg = /\/-\/package\/@fluentui%2f([\w-]+)\/dist-tags$/.exec(url)?.[1];
    if (pkg && [401, 404].includes(result.status)) {
      const latest = await fetch('https://registry.npmjs.org/@fluentui/' + pkg + '/latest',
        { signal: AbortSignal.timeout(10000) });
      if (latest.status === 404) return '';
    }
    throw new Error(result.status + ' fetching ' + url);
  }
  return result.text();
}

/** Join both official indexes, all linked text pages and npm channels before replacing the snapshot. */
export async function scan(read = download): Promise<Snapshot> {
  const index = JSON.parse(await read(base + 'index.json'));
  const pages = groupPages(Object.values(index.entries), await read(base + 'llms.txt'));
  const snapshot: Snapshot = { date: new Date().toISOString().slice(0, 10), pages: [], packages: {} };
  const sources: { name: string }[] = JSON.parse(await read(packages));
  const names = new Set(sources.map(s => s.name).filter(name => /^react-|^component-selector/.test(name)));
  names.add('tokens');
  names.add('react-virtualizer');
  for (const page of pages) {
    const file = page.id.replace(/--docs$/, '.txt');
    const details = extract(await read(base + 'llms/' + file));
    snapshot.pages.push({ ...page, ...details });
    if (page.owner) names.add(page.owner);
  }
  for (const pkg of [...names].sort()) {
    if (!/^[a-z0-9-]+$/.test(pkg)) throw new Error('Invalid package name');
    const result = await read('https://registry.npmjs.org/-/package/@fluentui%2f' + pkg + '/dist-tags');
    if (result) snapshot.packages[pkg] = releaseChannels(JSON.parse(result));
    else if (pages.some(p => p.owner === pkg)) throw new Error('Unresolved Storybook package ' + pkg);
  }
  return snapshot;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const snapshot = await scan();
  writeFileSync('data/v9/storybook.json', JSON.stringify(snapshot, null, 2) + '\n');
  console.log('Refreshed', snapshot.pages.length, 'pages and', Object.keys(snapshot.packages).length, 'packages.');
}
