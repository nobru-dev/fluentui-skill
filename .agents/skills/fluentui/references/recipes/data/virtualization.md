# Virtualization

> **Group**: data

## Goal

Render very large data collections (thousands to hundreds of thousands of rows) in a Fluent UI v9 React app without mounting a DOM node per item, by wiring the Fluent virtualizer (useStaticVirtualizerMeasure + VirtualizerScrollView) around ordinary Fluent UI row content such as Card, Avatar, Text and Badge.

## When to Use

Use this recipe when a scrollable collection is large enough that mounting every item hurts scroll performance, memory or initial render time (roughly 1,000+ rows): activity feeds, inboxes, log viewers, contact pickers, product grids. It is also the right choice when rows have a uniform height and you want real Fluent UI components inside each row instead of a hand-rolled grid.

## When Not to Use

Avoid virtualization for small lists (a few hundred rows or less) that fit in one or two viewports: it adds complexity and it breaks browser Ctrl+F / find-in-page, printing and full-document screen-reader traversal, because offscreen rows are not in the DOM. For tabular data that needs sorting, selection and column resizing, prefer DataGrid with paging over a hand-built virtualized table. For shrinking toolbars use Overflow/OverflowItem; for paging through a small set of slides use Carousel. If row heights vary a lot and cannot be normalized, use the dynamic measuring variant (useDynamicVirtualizerMeasure + VirtualizerScrollViewDynamic) or a non-virtualized list with pagination.

Keep the DOM small while scrolling through tens of thousands of rows, and still use normal Fluent UI components for each row.

In Fluent UI React 9.75.3, `VirtualizerScrollView` is available from `@fluentui/react-components/unstable`. Its integrated scroll container measures the viewport, calculates the buffer and renders the visible rows with spacer elements. The bundled API is deprecated in favor of `@fluentui-contrib/react-virtualizer`.

## Set up a fixed-height virtual list

1. **Pick a row height in pixels.** Set `itemSize` to that height and `numItems` to the total number of virtual rows.
2. **Give the scroll view a bounded height.** Set the height, keyboard focus and accessible name on its `container` slot. The slot is the scrolling element and already has axis-specific overflow styles. In a flex layout, give the scroller a bounded parent and set `minHeight: 0` as needed.
3. **Render each row exactly `itemSize` tall.** Use `boxSizing: 'border-box'` and `flexShrink: 0`. Include borders and padding in the height and avoid vertical margins.
4. **Update `numItems` when the data changes.** Appending to the array and increasing the count makes the additional rows scrollable.

```tsx
<VirtualizerScrollView
  numItems={items.length}
  itemSize={ROW_HEIGHT}
  container={{ role: 'list', 'aria-label': 'Items', tabIndex: 0, style: { height: 480 } }}
>
  {(index) => renderRow(items[index], index)}
</VirtualizerScrollView>
```

`useStaticVirtualizerMeasure` is useful when composing the lower-level `Virtualizer` with your own scrolling element. Its `scrollRef` is a callback ref you attach to that element. If you also need a DOM reference, merge the callback with a ref from `useRef`; `scrollViewRef` takes the object ref. `VirtualizerScrollView` already handles measurement internally.

## Composing Fluent components inside a virtual row

Rows are ordinary React nodes, so anything from the library works — as long as the row's outer element owns the fixed height:

- **People rows:** `<Avatar name={c.name} size={32} />` plus two `<Text>` lines (`weight="semibold"` + `size={200}`) inside a `min-width: 0` flex column so `truncate` works.
- **Status:** `<Badge appearance="tint" color={...} />` for a compact trailing indicator.
- **Cards in a grid:** virtualize *rows of tiles*, not tiles. Chunk the data (`products.slice(rowIndex * COLUMNS, ...)`) and set `numItems={Math.ceil(products.length / COLUMNS)}`. A CSS grid row with `gridTemplateColumns: repeat(3, minmax(0, 1fr))` keeps every virtual item the same height.
- **Sticky headers, dividers and toolbars:** render persistent controls outside the scroll container so they remain mounted as rows enter and leave the window.

## Keyboard scrolling and jumping to a row

Create a `React.useRef<ScrollToInterface | null>(null)`, pass it as `imperativeRef` and call `virtualizerRef.current?.scrollTo(index)` after checking that the index is in range. Offscreen rows have no DOM element for `scrollIntoView()` to target.

## Infinite scroll

Use a persistent "Load more" control or listen for scroll events through the `container` slot and append a page to the array. Increasing `numItems` keeps the current scroll offset and mounts the new rows on demand.

## Variable heights and horizontal lists

Use `VirtualizerScrollViewDynamic` for variable row sizes. Pass the minimum size as `itemSize` and provide `getItemSize` when sizes are known; otherwise the component can measure the rendered rows. For a fixed-size horizontal list, set `axis="horizontal"`, give the container a bounded width and use the item's width as `itemSize`.

## Examples

### Virtualized contact list (uniform rows)

10,000 contacts rendered with Avatar, Text and Badge inside fixed-height virtualized rows, with proper list semantics and a keyboard-focusable scroll region.

```tsx
import * as React from 'react';
import {
  Avatar,
  Badge,
  FluentProvider,
  Text,
  tokens,
  webLightTheme,
} from '@fluentui/react-components';
import { VirtualizerScrollView } from '@fluentui/react-components/unstable';

type ContactStatus = 'active' | 'away' | 'offline';

interface Contact {
  id: string;
  name: string;
  email: string;
  status: ContactStatus;
}

/** Every virtual row must render exactly this tall. */
const ROW_HEIGHT = 56;

const STATUS_COLOR: Record<ContactStatus, 'success' | 'warning' | 'subtle'> = {
  active: 'success',
  away: 'warning',
  offline: 'subtle',
};

function createContacts(count: number): Contact[] {
  const statuses: ContactStatus[] = ['active', 'away', 'offline'];
  return Array.from({ length: count }, (_, index) => ({
    id: `contact-${index}`,
    name: `Contact ${index + 1}`,
    email: `contact${index + 1}@contoso.com`,
    status: statuses[index % statuses.length],
  }));
}

export const VirtualizedContactList: React.FC = () => {
  const contacts = React.useMemo(() => createContacts(10000), []);

  return (
    <FluentProvider theme={webLightTheme}>
      <VirtualizerScrollView
        numItems={contacts.length}
        itemSize={ROW_HEIGHT}
        container={{
          tabIndex: 0,
          role: 'list',
          'aria-label': 'Contacts',
          style: {
            height: '480px',
            border: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke1}`,
            borderRadius: tokens.borderRadiusMedium,
            backgroundColor: tokens.colorNeutralBackground1,
          },
        }}
      >
        {(index: number) => {
          const contact = contacts[index];
          return (
            <div
              key={contact.id}
              role="listitem"
              aria-setsize={contacts.length}
              aria-posinset={index + 1}
              style={{
                boxSizing: 'border-box',
                flexShrink: 0,
                height: ROW_HEIGHT,
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '0 12px',
                borderBottom: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
              }}
            >
              <Avatar name={contact.name} size={32} />
              <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0 }}>
                <Text weight="semibold" truncate>
                  {contact.name}
                </Text>
                <Text size={200} truncate>
                  {contact.email}
                </Text>
              </div>
              <Badge appearance="tint" color={STATUS_COLOR[contact.status]}>
                {contact.status}
              </Badge>
            </div>
          );
        }}
      </VirtualizerScrollView>
    </FluentProvider>
  );
};
```

### Virtualized 3-column card grid with incremental loading

Chunks a product array into grid rows, virtualizes the rows (numItems counts rows, not tiles), composes Card/CardPreview/CardHeader per tile, and appends pages of data by growing numItems.

```tsx
import * as React from 'react';
import {
  Badge,
  Button,
  Card,
  CardHeader,
  CardPreview,
  FluentProvider,
  Image,
  Text,
  tokens,
  webLightTheme,
} from '@fluentui/react-components';
import { VirtualizerScrollView } from '@fluentui/react-components/unstable';

interface Product {
  id: string;
  name: string;
  category: string;
  price: string;
  imageUrl: string;
}

const COLUMNS = 3;
const TILE_HEIGHT = 220;
const GRID_GAP = 16;
/** One virtual item === one grid row: the tiles plus the gap below them. */
const ROW_HEIGHT = TILE_HEIGHT + GRID_GAP;
const PAGE_SIZE = 300;

const CATEGORIES = ['Furniture', 'Lighting', 'Textiles', 'Decor'];

function createProducts(start: number, count: number): Product[] {
  return Array.from({ length: count }, (_, offset) => {
    const index = start + offset;
    return {
      id: `product-${index}`,
      name: `Product ${index + 1}`,
      category: CATEGORIES[index % CATEGORIES.length],
      price: `$${((index % 90) + 10).toFixed(2)}`,
      imageUrl: `https://picsum.photos/seed/product-${index}/320/160`,
    };
  });
}

export const VirtualizedProductGrid: React.FC = () => {
  const [products, setProducts] = React.useState<Product[]>(() => createProducts(0, PAGE_SIZE));

  // numItems counts ROWS. Growing the product array is all the virtualizer needs.
  const rowCount = Math.ceil(products.length / COLUMNS);

  const loadMore = () =>
    setProducts(previous => [...previous, ...createProducts(previous.length, PAGE_SIZE)]);

  return (
    <FluentProvider theme={webLightTheme}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text weight="semibold">
            {products.length} products / {rowCount} virtual rows
          </Text>
          <Button appearance="primary" onClick={loadMore}>
            Load {PAGE_SIZE} more
          </Button>
        </div>

        <VirtualizerScrollView
          numItems={rowCount}
          itemSize={ROW_HEIGHT}
          container={{
            tabIndex: 0,
            role: 'list',
            'aria-label': 'Products',
            style: {
              height: '560px',
              padding: '0 12px',
              border: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke1}`,
              borderRadius: tokens.borderRadiusMedium,
            },
          }}
        >
          {(rowIndex: number) => {
            const firstIndex = rowIndex * COLUMNS;
            const row = products.slice(firstIndex, firstIndex + COLUMNS);
            return (
              <div
                key={rowIndex}
                role="listitem"
                aria-setsize={rowCount}
                aria-posinset={rowIndex + 1}
                style={{
                  boxSizing: 'border-box',
                  flexShrink: 0,
                  height: ROW_HEIGHT,
                  paddingBottom: GRID_GAP,
                  display: 'grid',
                  gridTemplateColumns: `repeat(${COLUMNS}, minmax(0, 1fr))`,
                  gap: GRID_GAP,
                }}
              >
                {row.map(product => (
                  <Card
                    key={product.id}
                    appearance="outline"
                    size="small"
                    style={{ height: '100%', overflow: 'hidden' }}
                  >
                    <CardPreview>
                      <Image
                        src={product.imageUrl}
                        alt={product.name}
                        fit="cover"
                        block
                        style={{ height: '120px', width: '100%' }}
                      />
                    </CardPreview>
                    <CardHeader
                      header={
                        <Text weight="semibold" truncate>
                          {product.name}
                        </Text>
                      }
                      description={<Text size={200}>{product.price}</Text>}
                      action={
                        <Badge appearance="tint" color="brand">
                          {product.category}
                        </Badge>
                      }
                    />
                  </Card>
                ))}
              </div>
            );
          }}
        </VirtualizerScrollView>
      </div>
    </FluentProvider>
  );
};
```

### Jump to a row in a 50,000-row log viewer

Combines Field, Input and Button with the scroll view's imperativeRef to jump to an index even when its row is outside the rendered window.

```tsx
import * as React from 'react';
import {
  Button,
  Divider,
  Field,
  FluentProvider,
  Input,
  Text,
  tokens,
  webLightTheme,
} from '@fluentui/react-components';
import {
  VirtualizerScrollView,
  type ScrollToInterface,
} from '@fluentui/react-components/unstable';

const ROW_HEIGHT = 40;
const ITEM_COUNT = 50000;

function formatRow(index: number): string {
  const day = String((index % 28) + 1).padStart(2, '0');
  const level = index % 5 === 0 ? 'warn' : 'info';
  return `[2024-05-${day}] event #${index} - level=${level} - virtualization keeps this list cheap`;
}

export const VirtualizedJumpList: React.FC = () => {
  const virtualizerRef = React.useRef<ScrollToInterface | null>(null);

  const [target, setTarget] = React.useState<string>('25000');

  const scrollToIndex = (index: number) => {
    const clamped = Math.min(Math.max(index, 0), ITEM_COUNT - 1);
    virtualizerRef.current?.scrollTo(clamped);
  };

  const handleJump = () => {
    const index = Number.parseInt(target, 10);
    scrollToIndex(Number.isNaN(index) ? 0 : index);
  };

  return (
    <FluentProvider theme={webLightTheme}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '720px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px' }}>
          <Field label="Jump to row" hint={`0 - ${ITEM_COUNT - 1}`}>
            <Input
              type="number"
              value={target}
              onChange={(_event, data) => setTarget(data.value)}
              style={{ width: 160 }}
            />
          </Field>
          <Button appearance="primary" onClick={handleJump}>
            Scroll to row
          </Button>
          <Button appearance="secondary" onClick={() => scrollToIndex(0)}>
            Back to top
          </Button>
        </div>

        <Divider />

        <VirtualizerScrollView
          numItems={ITEM_COUNT}
          itemSize={ROW_HEIGHT}
          imperativeRef={virtualizerRef}
          container={{
            tabIndex: 0,
            role: 'list',
            'aria-label': 'Event log',
            style: {
              height: '360px',
              border: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke1}`,
              borderRadius: tokens.borderRadiusMedium,
              backgroundColor: tokens.colorNeutralBackground1,
            },
          }}
        >
          {(index: number) => (
            <div
              key={index}
              role="listitem"
              aria-setsize={ITEM_COUNT}
              aria-posinset={index + 1}
              style={{
                boxSizing: 'border-box',
                flexShrink: 0,
                height: ROW_HEIGHT,
                display: 'flex',
                alignItems: 'center',
                padding: '0 12px',
                borderBottom: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
              }}
            >
              <Text font="monospace" size={300} truncate>
                {formatRow(index)}
              </Text>
            </div>
          )}
        </VirtualizerScrollView>
      </div>
    </FluentProvider>
  );
};
```

## Pitfalls

- Unbounded viewport. Set a definite height on the container slot, or constrain the parent and allow the scroller to shrink with minHeight: 0 in a flex layout.
- Rendered row height does not equal `itemSize`. Vertical margins, `box-sizing: content-box`, wrapping text, or a border added outside the height make rows taller than the virtualizer thinks, producing jumps, blank gaps and a scrollbar that does not match the content. Use `boxSizing: 'border-box'`, `height: itemSize`, spacing in `padding` (never `margin`), and `<Text truncate>` / `whiteSpace: 'nowrap'` for single-line content.
- A second scroll wrapper around VirtualizerScrollView. Style the container slot so its own element scrolls. With the lower-level Virtualizer, attach the measure hook's scrollRef callback to the element that actually scrolls.
- Using the array index as the React key while supporting insert, remove or sort. Rows get recycled and keep stale content/DOM state; key rows by the item's stable id (`key={contact.id}`) so reconciliation matches data, not position.
- Trying to query an offscreen row. It has no DOM element. Use the imperativeRef scrollTo method to reach it.
- Holding component state inside virtualized rows (open Menu, Popover, Tooltip, uncontrolled Input, expanded detail). The row is unmounted when scrolled out of the window plus buffer, losing that state. Lift row-level state into the parent keyed by item id, and prefer lightweight inline content over per-row overlays.
- Virtualizing inside another virtualizer, or nesting an extra `overflow: auto` wrapper in the row. Nested scrollers break measurement and produce two competing scroll positions; keep exactly one scrolling element per virtualized list and never place a virtualized list inside a virtual row.
- An itemSize that no longer matches the rendered row height. Update them together when changing density or layout. Use VirtualizerScrollViewDynamic for genuinely variable heights.

## Accessibility

Virtualization removes offscreen items from the DOM, so assistive technology only sees the rendered window. Compensate explicitly:

- Tell AT the true collection size. Put `role="list"` on the `container` slot, which directly contains the rendered rows, and give every row `role="listitem"` plus `aria-setsize={totalItems}` and `aria-posinset={index + 1}`. For a table/grid role use `aria-rowcount` / `aria-rowindex` instead. The list examples above pair `aria-setsize` with `aria-posinset` so a screen reader announces "row 250 of 50,000" even though only ~15 rows exist.
- Make the scroll region keyboard reachable. A scrollable `div` must be focusable; add `tabIndex={0}` to the scrolling element so keyboard-only users can scroll with arrow keys/Page Down, and give the list an accessible name with `aria-label` or `aria-labelledby` so it is announced when focused.
- Preserve focus. Rows are unmounted when they leave the rendered window plus buffer, so any element that can hold DOM focus (Button, Link, Input) inside a row will lose focus once scrolled far away. Prefer keeping per-row interaction out of the virtualized row (use a persistent toolbar operating on the active item), or drive interaction from a single focusable container using a roving active index so the focused index always stays inside the rendered window.
- Keep persistent section headers outside the scroller so they remain visible when rows unmount. Announce group changes in text.
- Announce loading, not scrolling. When appending pages (infinite scroll or "Load more"), change the button/label text (`Loaded 300 of 10,000`) rather than relying on scroll position, so non-visual users know more content exists.
- Respect reduced motion and animation expectations: virtualization is instant repositioning, so avoid entrance animations per row that could look like content jumping when the buffer re-renders.

## Components used

- [Avatar](../../components/avatar.md)
- [Badge](../../components/badge.md)
- [Button](../../components/button.md)
- [Card](../../components/card.md)
- [CardHeader](../../components/card-header.md)
- [CardPreview](../../components/card-preview.md)
- [Divider](../../components/divider.md)
- [Field](../../components/field.md)
- [FluentProvider](../../components/fluent-provider.md)
- [Image](../../components/image.md)
- [Input](../../components/input.md)
- [Text](../../components/text.md)

<!-- Generated by scripts/skill/generate.ts — do not edit by hand. -->
