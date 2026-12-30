import { describe, expect, it } from 'vitest';
import { scan } from '../scan-storybook.js';
import { classify, extract, groupPages, releaseChannels } from '../storybook.js';

describe('React Storybook catalog', () => {
  it('distinguishes releases and sections from names and example text', () => {
    expect(classify('Components/Card/CardPreview')).toBe('Core');
    expect(classify('Components/ColorPicker/AlphaSlider')).toBe('Core');
    expect(classify('Compat Components/Calendar')).toBe('Compat');
    expect(classify('Preview Components/Calendar')).toBe('Preview');
    expect(classify('Motion/Components (preview)/Slide')).toBe('Preview');
    expect(classify('Alpha Components/Input')).toBe('Alpha');
    expect(classify('Components/Menu (beta)')).toBe('Beta');
    expect(classify('Concepts/Migration/from v8/Components/Button')).toBe('Concepts');
    expect(releaseChannels({ latest: '9.1.0', beta: '9.2.0-beta.1', nightly: '0.0.0-nightly.0' }))
      .toEqual({ latest: '9.1.0', beta: '9.2.0-beta.1' });
    expect(releaseChannels({ latest: '1.0.0-alpha.25' })).toEqual({ latest: '1.0.0-alpha.25' });
  });

  it('retains nested stories and both calendars without a name collision', () => {
    const docs = ['compat', 'preview'].map(group => ({
      id: group + '-components-calendar--docs', type: 'docs',
      title: group + ' Components/Calendar', name: 'Docs',
      importPath: '../../packages/react-components/react-calendar-' + group + '/stories/index.ts',
    }));
    const story = { ...docs[1], id: 'preview-components-calendar--keyboard', type: 'story', name: 'Keyboard' };
    const text = docs.map(d => '/llms/' + d.id.split('--')[0] + '.txt').join(' ');
    const pages = groupPages([story, ...docs], text);
    expect(pages).toHaveLength(2);
    expect(pages[1].owner).toBe('react-calendar-preview');
    expect(pages[1].stories).toEqual({ 'preview-components-calendar--keyboard': 'Keyboard' });
    expect(() => groupPages(docs, '')).toThrow();
    expect(() => groupPages([story], text)).toThrow();
    expect(() => groupPages([...docs, docs[0]], text)).toThrow();
  });

  it('indexes actual multiline imports and prop names without saving example code', () => {
    const text = [
      '## Props', '| `onChange` | callback |', '## Examples',
      'import { MenuGrid,\nMenuGridItem as Item } from "@fluentui/react-menu-grid-preview";',
      'import { MoreRegular } from "@fluentui/react-icons";',
      'import { MenuGrid } from "@fluentui/react-menu-grid-preview";',
    ].join('\n');
    expect(extract(text)).toEqual({
      props: ['onChange'], imports: { 'react-menu-grid-preview': ['MenuGrid', 'MenuGridItem'] },
    });
  });

  it('joins every page with its package and keeps child props separate', async () => {
    const slug = 'preview-components-menu-menugrid';
    const entry = { id: slug + '--docs', type: 'docs', title: 'Preview Components/Menu/MenuGrid',
      name: 'Docs', importPath: '../../react-components/react-menu-grid-preview/stories/index.ts' };
    const read = async (url: string) => {
      if (url.endsWith('index.json')) return JSON.stringify({ entries: { [entry.id]: entry } });
      if (url.endsWith('llms.txt')) return '/llms/' + slug + '.txt';
      if (url.endsWith(slug + '.txt')) return [
        '# MenuGrid', '## Props', '| `circular` | boolean |', '## Subcomponents',
        '### MenuGridItem', '| `disabled` | boolean |',
      ].join('\n');
      if (url.includes('api.github.com')) return '[]';
      if (url.includes('react-menu-grid-preview')) return '{"latest":"0.1.0","beta":"0.0.1-beta.1"}';
      throw new Error('Unresolved package');
    };
    const load = (url: string) => /%2f(tokens|react-virtualizer)\//.test(url) ? Promise.resolve('') : read(url);
    const snapshot = await scan(load);
    expect(snapshot.pages[0].props).toEqual(['circular']);
    expect(snapshot.pages[0].children).toEqual({ MenuGridItem: ['disabled'] });
    expect(snapshot.packages['react-menu-grid-preview'].beta).toBe('0.0.1-beta.1');
    await expect(scan(url => url.includes('dist-tags') ? Promise.resolve('') : load(url)))
      .rejects.toThrow('Unresolved Storybook package');
    expect(() => extract('Bad Gateway')).toThrow();
  });
});
