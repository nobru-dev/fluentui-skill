import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { extractProps } from '../../../scripts/scraper/extractors/props-extractor.js';
import { V9Adapter } from '../../../scripts/scraper/adapters/v9-adapter.js';
import { extractPropsFromApiMd } from '../../../scripts/scraper/extractors/api-extractor-fallback.js';
import type { DiscoveredPackage } from '../../../scripts/scraper/types.js';

let directory: string;
let report: string;

beforeEach(() => {
  directory = mkdtempSync(join(tmpdir(), 'fluent-api-report-'));
  const reportsDirectory = join(directory, 'library', 'etc');
  mkdirSync(reportsDirectory, { recursive: true });
  report = join(reportsDirectory, 'react-table.api.md');
  writeFileSync(report, [
    '## API Report',
    'export type DataGridHeaderCellProps = { markdownIsNotCode?: string };',
    '```ts',
    "export type DataGridHeaderCellProps = Omit<TableHeaderCellProps, 'sortable'> & Pick<DataGridCellProps, 'focusMode'>;",
    'export type DataGridBodyProps = {',
    '    items: unknown[];',
    '};',
    'export interface TableHeaderCellProps extends BaseProps {',
    "    sortDirection?: 'ascending' | 'descending';",
    '    sortable?: boolean;',
    '}',
    'interface BaseProps {',
    '    onClick?: (event: { x: number; y: number }) => void;',
    '}',
    'export type DataGridCellProps = {',
    "    focusMode?: 'cell' | 'group';",
    '    unrelatedCellProp?: boolean;',
    '};',
    'export type EmptyProps = string;',
    'export type DataGridHeaderCellBaseProps = DataGridHeaderCellProps;',
    '```',
  ].join('\n'));
});

afterEach(() => {
  rmSync(directory, { recursive: true, force: true });
});

describe('API report fallback', () => {
  it('uses only the named component declaration and its inherited properties', () => {
    const pkg: DiscoveredPackage = {
      type: 'component',
      isStableExport: true,
      isPreviewExport: false,
      source: 'fluentui',
      path: directory,
      dirName: 'react-table',
      packageName: '@fluentui/react-table',
      packageVersion: '1.0.0',
    };
    const component = new V9Adapter().extractComponentByName(pkg, 'DataGridHeaderCell');
    expect(component?.props.map(({ name, type, required, source }) => ({ name, type, required, source }))).toEqual([
      { name: 'onClick', type: '(event: { x: number; y: number }) => void', required: false, source: 'BaseProps' },
      { name: 'sortDirection', type: "'ascending' | 'descending'", required: false, source: 'TableHeaderCellProps' },
      { name: 'focusMode', type: "'cell' | 'group'", required: false, source: 'DataGridCellProps' },
    ]);
  });

  it('keeps the unscoped API and parses the sibling block after a simple alias', () => {
    const props = extractPropsFromApiMd(report);
    expect(props).toContainEqual(expect.objectContaining({ name: 'items', type: 'unknown[]', required: true }));
    expect(extractPropsFromApiMd(report, 'DataGridHeaderCellBase').map(({ name }) => name))
      .toEqual(['onClick', 'sortDirection', 'focusMode']);
    expect(extractPropsFromApiMd(report, 'Empty')).toEqual([]);
    expect(props.some(({ name }) => name === 'markdownIsNotCode')).toBe(false);
  });
});

it('keeps private base props out of the public control declaration', () => {
  const path = join(directory, 'Card.types.ts');
  writeFileSync(path, [
    'export type CardProps = { selected?: boolean };',
    'export type CardBaseProps = CardProps & { restrict?: boolean };',
  ].join('\n'));
  expect(extractProps(path, 'Card').map((prop) => prop.name)).toEqual(['selected']);
});
