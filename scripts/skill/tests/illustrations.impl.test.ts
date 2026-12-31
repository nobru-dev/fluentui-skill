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
    ['access denied', 'Security Shield'],
    ['not allowed', 'Security Shield'],
    ['no users found', 'Empty State No User Found 2'],
    ['no search results', 'Emptystate No Search Results Found'],
    ['no notifications', 'Emptystates No Notifications'],
    ['offline', 'Emptystate Connectivity No Connection'],
    ['team brainstorming', 'Team Brainstorming 1'],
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
    expect(lookup('117:629')).toContain('Emptystate Empty Wallet');
  });
});
