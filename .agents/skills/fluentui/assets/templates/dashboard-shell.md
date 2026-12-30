# Dashboard shell template

This small application uses real links in a Nav and stacks navigation above content at narrow widths. The example assumes the host passes the current path and handles each destination. Adapt the layout to measured content and reuse an existing provider when embedding it.

For a fuller treatment, including responsive collapse, see
`references/recipes/layout/dashboard-shell.md` and
`references/recipes/layout/responsive-layout.md`.

```tsx
import * as React from 'react';
import {
  Nav,
  NavItem,
  FluentProvider,
  makeStyles,
  tokens,
  webLightTheme,
} from '@fluentui/react-components';

const useStyles = makeStyles({
  shell: {
    display: 'grid',
    gridTemplateColumns: 'max-content minmax(0, 1fr)',
    '@media (max-width: 40rem)': { gridTemplateColumns: 'minmax(0, 1fr)' },
  },
  sidebar: {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacingVerticalS,
    padding: tokens.spacingHorizontalL,
    backgroundColor: tokens.colorNeutralBackground2,
    borderInlineEndWidth: tokens.strokeWidthThin,
    borderInlineEndStyle: 'solid',
    borderInlineEndColor: tokens.colorNeutralStroke2,
  },
  content: {
    padding: tokens.spacingHorizontalXXL,
    minWidth: 0,
  },
});

export const DashboardShell = ({ path, children }: { path: string; children?: React.ReactNode }) => {
  const styles = useStyles();
  return (
    <FluentProvider theme={webLightTheme}>
      <div className={styles.shell}>
        <nav className={styles.sidebar} aria-label="Primary">
          <Nav selectedValue={path}>
            <NavItem href="/" value="/">Overview</NavItem>
            <NavItem href="/reports" value="/reports">Reports</NavItem>
            <NavItem href="/library" value="/library">Library</NavItem>
          </Nav>
        </nav>
        <main className={styles.content}>{children}</main>
      </div>
    </FluentProvider>
  );
};
```

For a larger set of destinations, consider NavDrawer with an accessible trigger and a return-focus path. Use tabs for panels within one context. Verify that route changes, direct links and browser history update the current item.
