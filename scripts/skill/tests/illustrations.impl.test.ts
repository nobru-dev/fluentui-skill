import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const skill = '.agents/skills/fluentui';
const lookup = (query: string) => execFileSync(process.execPath,
  ['scripts/skill/illustration.mjs', query], { encoding: 'utf8' });

describe('Milano illustration guide', () => {
  it.each([
    ['empty wallet', 'Emptystate Empty Wallet'],
    ['zero wallet balance', 'Emptystate Empty Wallet'],
    ['empty collections portfolio', 'Emptystates Empty Folder'],
    ['no transactions', 'Emptystates No Transactions'],
    ['page not found', 'Page Not Found 1'],
    ['access denied', 'security-shield · All Vector Illustrations · Vector · 146:818'],
    ['not allowed', 'security-shield · All Vector Illustrations · Vector'],
    ['no users found', 'empty-state-no-user-found · All Vector Illustrations · Vector'],
    ['no search results', 'Emptystate No Search Results Found'],
    ['no notifications', 'Emptystates No Notifications'],
    ['offline', 'Emptystate Connectivity No Connection'],
    ['team brainstorming', 'Team Brainstorming 1'],
    ['security shield', 'security-shield · All Vector Illustrations · Vector'],
    ['no membership', 'PNG · 117:1036'],
    ['empty cart', 'emptystates-empty-cart · All Vector Illustrations · Vector'],
    ['designer working 1', 'Vector · 146:333'],
    ['designer working 3', 'Vector · 112:133'],
    ['117:450', 'Security Shield · Crime · PNG · 117:450'],
  ])('looks up %s', (query, expected) => {
    expect(lookup(query).split('\n')[0]).toContain(expected);
  });

  it('does not guess a subject from an empty or unknown request', () => {
    for (const query of ['', 'quasar', 'balance unavailable', 'unrecognized subject']) {
      expect(lookup(query)).toMatch(/^No match/);
    }
  });

  it('keeps duplicate names addressable without packaging artwork', () => {
    const rows = readFileSync(skill + '/assets/milano.md', 'utf8').trim().split('\n').filter(line => /^\| \d+:/.test(line))
      .map(row => row.slice(2, -2).split(' | '));
    expect(new Set(rows.map(([id]) => id)).size).toBe(rows.length);
    expect(rows.filter(([,format]) => format === 'PNG')).toHaveLength(1680);
    expect(rows.filter(([,format]) => format === 'Vector')).toHaveLength(100);
    expect(rows.every(([id, , page, name]) => /^\d+:\d+$/.test(id) && page && name)).toBe(true);
    const pngNodes = new Set(rows.filter(([, format]) => format === 'PNG').map(([id]) => id));
    const pairs = rows.filter(([, format]) => format === 'Vector').map(row => row[5]);
    expect(pairs.every(id => pngNodes.has(id))).toBe(true);
    expect(new Set(pairs).size).toBe(99);
    expect(lookup('117:629')).toContain('Emptystate Empty Wallet');
  });
});
