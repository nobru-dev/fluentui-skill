/** Parse the public React Storybook into a small, offline lookup without copying example bodies. */
type Entry = { id: string; type: string; title: string; name: string; importPath: string };
type Names = Record<string, string[]>;
type Details = { props: string[]; imports: Names; children?: Names };
type Page = { id: string; title: string; owner?: string; stories: Record<string, string> };
export type Channels = Record<string, string>;
export type Snapshot = { date: string; pages: (Page & Details)[]; packages: Record<string, Channels> };

/** Only explicit sections and maturity labels are meaningful. CardPreview is a stable component. */
export function classify(title: string): string {
  const group = title.split('/')[0];
  const channel = /^(compat|alpha|beta|preview)(?: components)?$/i.exec(group)?.[1]
    ?? /\((compat|alpha|beta|preview)\)/i.exec(title)?.[1];
  return channel ? channel[0].toUpperCase() + channel.slice(1).toLowerCase()
    : group === 'Components' ? 'Core' : group;
}

/** Retain named channels separately. Old dist-tags frequently point behind latest. */
export function releaseChannels(tags: Channels): Channels {
  const result: Channels = {};
  for (const key of ['latest', 'alpha', 'beta', 'preview']) {
    const value = tags[key];
    if (!value) continue;
    if (!/^\d+\.\d+\.\d+[-+.\w]*$/.test(value)) throw new Error('Invalid registry version');
    result[key] = value;
  }
  if (!result.latest) throw new Error('Missing latest version');
  return result;
}

/** Require every text page, documentation entry and example to be accounted for exactly once. */
export function groupPages(entries: Entry[], text: string): Page[] {
  const texts = new Set([...text.matchAll(/\/llms\/([a-z0-9-]+)\.txt/g)].map(m => m[1]));
  const pages = new Map<string, Page>();
  const ids = new Set<string>();
  for (const entry of entries) {
    if (ids.has(entry.id) || !/^[a-z0-9-]+$/.test(entry.id)) throw new Error('Invalid or repeated id ' + entry.id);
    ids.add(entry.id);
    if (entry.type === 'story') continue;
    const slug = entry.id.replace(/--docs$/, '');
    if (entry.type !== 'docs' || !texts.delete(slug) || pages.has(entry.title)) {
      throw new Error('Unmatched docs entry ' + entry.id);
    }
    const owner = /\/(?:react-components|charts)\/(react-[\w-]+)\//.exec(entry.importPath)?.[1];
    pages.set(entry.title, { id: entry.id, title: entry.title, owner, stories: {} });
  }
  if (texts.size || !pages.size) throw new Error('Storybook and text index disagree');
  for (const entry of entries) {
    if (entry.type !== 'story') continue;
    const page = pages.get(entry.title);
    if (!page) throw new Error('Orphan story ' + entry.id);
    page.stories[entry.id] = entry.name;
  }
  return [...pages.values()];
}

/** Keep actual named imports apart from source package names and child props apart from parent props. */
export function extract(text: string): Details {
  if (!text.trim() || /^(bad gateway|not found|internal server error|service unavailable)$/i.test(text.trim()) || /<!doctype html/i.test(text.slice(0, 150))) throw new Error('Missing text documentation');
  const imports: Names = {};
  for (const match of text.matchAll(/\bimport\s*\{([^{}]+)\}\s*from\s*['"]@fluentui\/(react-[\w-]+(?:\/unstable)?)['"]/g)) {
    const pkg = match[2];
    if (pkg === 'react-icons') continue;
    for (const specifier of match[1].split(',')) {
      const name = specifier.trim().split(/\s+as\s+/)[0];
      if (!/^[A-Za-z]\w*$/.test(name) || /^(makeStyles|mergeClasses|tokens|shorthands|JSXElement)$/.test(name)) continue;
      const list = imports[pkg] ??= [];
      if (!list.includes(name)) list.push(name);
    }
  }
  const props = (section: string) => [...new Set([...section.matchAll(/^\| `([\w-]+)` \|/gm)].map(m => m[1]))];
  const sections = text.split(/^## /m);
  const children: Names = {};
  const sub = sections.find(s => s.startsWith('Subcomponents\n'));
  for (const block of sub?.split(/^### /m).slice(1) ?? []) {
    const name = block.split('\n')[0].trim();
    if (/^[A-Z]\w*$/.test(name)) children[name] = props(block);
  }
  return {
    props: props(sections.find(s => s.startsWith('Props\n')) ?? ''), imports,
    ...(Object.keys(children).length ? { children } : {}),
  };
}
