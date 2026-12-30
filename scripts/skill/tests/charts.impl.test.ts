import { describe, expect, it } from 'vitest';
import { scan } from '../scan-storybook.js';

const base = 'https://storybooks.fluentui.dev/charts/';
const page = { id: 'charts-linechart--docs', type: 'docs', title: 'Charts/LineChart', name: 'Docs',
  importPath: '../../packages/charts/react-charts/stories/src/LineChart/index.stories.tsx' };
const intro = { ...page, title: 'Introduction', id: 'introduction--docs', importPath: './src/Introduction.mdx' };
const example = { ...page, type: 'story', id: 'charts-linechart--basic', name: 'Basic' };
const sources: Record<string, string> = {
  [base + 'index.json']: JSON.stringify({ entries: [intro, example, page] }),
  [base + 'llms.txt']: '/llms/introduction.txt /llms/charts-linechart.txt',
  [base + 'llms/introduction.txt']: '# Getting started',
  [base + 'llms/charts-linechart.txt']: 'import { LineChart } from "@fluentui/react-charts";',
  'https://registry.npmjs.org/-/package/@fluentui%2freact-charts/dist-tags': '{"latest":"9.3.30"}',
};

describe('Charts Storybook', () => {
  it('resolves the standalone package without consulting the main React catalog', async () => {
    const result = await scan(async url => sources[url], 'charts');
    expect(result.pages.map(p => p.title)).toEqual(['Introduction', 'Charts/LineChart']);
    expect(result.pages[1]).toMatchObject({
      owner: 'react-charts', imports: { 'react-charts': ['LineChart'] },
      stories: { 'charts-linechart--basic': 'Basic' },
    });
    expect(result.packages).toEqual({ 'react-charts': { latest: '9.3.30' } });
  });

  it('rejects a broken external catalog instead of shipping a partial index', async () => {
    await expect(scan(async url => url.endsWith('llms.txt') ? '/llms/introduction.txt' : sources[url], 'charts'))
      .rejects.toThrow('Unmatched docs entry');
  });
});
