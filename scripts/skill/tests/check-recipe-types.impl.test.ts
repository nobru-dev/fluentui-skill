import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

const script = fileURLToPath(new URL('../check-recipe-types.ts', import.meta.url));

/** Run the gate against a temporary skill with one recipe and one reference. */
function checkRecipe(markdown: string) {
  const skill = mkdtempSync(join(tmpdir(), 'recipe-types-test-'));
  try {
    const recipes = join(skill, 'references', 'recipes');
    mkdirSync(recipes, { recursive: true });
    writeFileSync(join(recipes, 'example.md'), markdown);
    writeFileSync(
      join(skill, 'references', 'component.md'),
      "```tsx\nimport * as React from 'react';\n<Missing />;\n```\n",
    );
    return spawnSync(process.execPath, ['--import', 'tsx', script, '--skill-dir', skill], {
      encoding: 'utf8',
      // Loading the Fluent declaration graph competes with the scraper integration suites.
      timeout: 90_000,
    });
  } finally {
    rmSync(skill, { recursive: true, force: true });
  }
}

describe('strict recipe type check', () => {
  it('compiles named files together and skips illustrative fragments', () => {
    const result = checkRecipe([
      '# Recipe',
      '```ts file=label.ts',
      "export const label: string = 'Ready';",
      '```',
      '```tsx file=Panel.tsx',
      "import { Button } from '@fluentui/react-components';",
      "import { label } from './label';",
      'export const Panel = () => <Button>{label}</Button>;',
      "throw new Error('Example code must never run');",
      '```',
      '```tsx fragment',
      "import * as React from 'react';",
      '<Missing />;',
      '```',
      '```tsx',
      '<Missing />;',
      '```',
      '',
    ].join('\n'));

    expect(result.stderr).toBe('');
    expect(result.error).toBeUndefined();
    expect(result.status).toBe(0);
    expect(result.stdout).toContain('2 recipe and design example modules');
  }, 95_000);

  it('fails on an invalid Fluent prop and a strict TypeScript error with Markdown line numbers', () => {
    const result = checkRecipe([
      '# Recipe',
      '```tsx',
      "import { Button } from '@fluentui/react-components';",
      'export const Panel = () => <Button appearance="accented" />;',
      '```',
      '```ts',
      "import type { ReactNode } from 'react';",
      'export const label: string = undefined;',
      'export const node: ReactNode = label;',
      '```',
      '',
    ].join('\n'));

    expect(result.error).toBeUndefined();
    expect(result.status).toBe(1);
    expect(result.stderr).toMatch(/references\/recipes\/example\.md:4:\d+ TS2322: .*accented/);
    expect(result.stderr).toMatch(/references\/recipes\/example\.md:8:\d+ TS2322: .*undefined/);
  }, 95_000);
});
