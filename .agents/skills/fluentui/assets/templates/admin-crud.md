# Admin CRUD template

This example creates items in a local list. A list fits the single visible attribute. For comparisons, consult the [collection guide](../authoring.md#collection-patterns) to choose Table or DataGrid.

```tsx
import * as React from 'react';
import {
  Button,
  Field,
  FluentProvider,
  Input,
  makeStyles,
  tokens,
  webLightTheme,
} from '@fluentui/react-components';

interface Item {
  id: string;
  name: string;
}

const useStyles = makeStyles({
  page: { display: 'flex', flexDirection: 'column', gap: tokens.spacingVerticalL },
  form: { display: 'flex', flexDirection: 'column', gap: tokens.spacingVerticalM, maxWidth: '360px' },
  list: { display: 'flex', flexDirection: 'column', gap: tokens.spacingVerticalS },
});

export const AdminCrud = () => {
  const styles = useStyles();
  const [items, setItems] = React.useState<Item[]>([]);
  const nextId = React.useRef(0);
  const [draft, setDraft] = React.useState('');

  const [error, setError] = React.useState<string>();
  const create = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (draft.trim() === '') {
      setError('Enter a name.');
      return;
    }
    const item = { id: String(++nextId.current), name: draft.trim() };
    setError(undefined);
    setItems(previous => [...previous, item]);
    setDraft('');
  };

  return (
    <FluentProvider theme={webLightTheme}>
      <section className={styles.page}>
        <h1>Items</h1>
        <form className={styles.form} onSubmit={create} noValidate>
          <Field required label="Name" validationMessage={error}>
            <Input value={draft} onChange={(_event, data) => {
              setDraft(data.value);
              setError(undefined);
            }} />
          </Field>
          <Button appearance="primary" type="submit">Create</Button>
        </form>
        {items.length === 0 && <p>No items yet.</p>}
        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item.id}>{item.name}</li>
          ))}
        </ul>
      </section>
    </FluentProvider>
  );
};
```

The counter belongs to this in-memory example. Use stable record IDs from the data source when persisting items. For asynchronous creation, communicate progress and preserve the input if the request fails. Keep one source of truth for the resulting list.
