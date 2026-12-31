import { readFileSync } from 'node:fs';

const index = new URL('../../.agents/skills/fluentui/assets/milano.md', import.meta.url);
const input = process.argv.slice(2).join(' ').trim();
const normalize = text => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
  .replace(/[^a-z0-9]+/g, ' ').trim();
const query = normalize(input);
const terms = query.split(' ');
const matches = [];

for (const row of readFileSync(index, 'utf8').trimEnd().split('\n').filter(line => /^\| \d+:/.test(line))) {
  const [node, format, page, name, queries] = row.slice(2, -2).split(' | ');
  const title = normalize(name);
  const words = title.split(' ');
  // A node lookup pins one variant. Prefer original curves for equivalent matches.
  const exact = input === node || queries.split(', ').some(alias => normalize(alias) === query);
  if (!query || (!exact && !terms.every(term => words.includes(term)))) continue;
  const rank = exact || title === query ? 0 : 1 + words.length;
  matches.push({ rank, original: format === 'Vector', label: [name, page, format, node].join(' · ') });
}

matches.sort((a, b) => a.rank - b.rank || Number(b.original) - Number(a.original) || a.label.localeCompare(b.label, 'en', { numeric: true }));
if (!matches.length) console.log('No match. Try the English subject or look up another term in the source.');
for (const match of matches.slice(0, 5)) console.log(match.label);
