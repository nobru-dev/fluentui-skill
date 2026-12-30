# Confirm Dialog

> **Group**: modals

## Goal

Build an accessible, reusable confirm dialog with Fluent UI v9's Dialog family: a controlled modal that asks a single proceed/go-back question, with variants for routine confirmation, irreversible (alert) confirmation with typed confirmation, and async confirmation with pending and error states, while focus is trapped inside the modal and returned to the trigger on close.

## When to Use

Use this recipe whenever an action needs explicit acknowledgement before it runs: deleting or overwriting data, discarding unsaved changes, leaving a page with unsaved work, publishing to end users, or any server call the user should confirm. It also covers the three common strengths: a plain two-button confirmation, a destructive confirmation guarded by modalType='alert' and a typed confirmation input, and an async confirmation that stays open while the work is in flight.

## When Not to Use

Avoid a confirm dialog when the action is cheap and reversible - just do it and offer a Toast with an undo action instead. Do not use it for multi-field or multi-step input; use a Dialog composed with form controls or a Drawer for a full editing experience. Do not use it for non-blocking information or passive errors; use MessageBar or Toast. Do not use it to host content anchored to a trigger (help text, extra options); use Popover or Menu. And do not use window.confirm or a hand-rolled portal: you lose the dialog role, focus trap, focus restore, Escape handling and theming that Dialog already provides.

A confirm dialog interrupts a task with exactly one decision: **proceed** or **go back**. With Fluent UI v9 you compose it from the `Dialog` family rather than `window.confirm` or a hand-rolled overlay, so you inherit the dialog role, focus trap, focus restore, Escape/backdrop handling and theming.

## 1. Anatomy

`Dialog` is the behavior root; `DialogTrigger` and `DialogSurface` are its two children. Inside the surface, `DialogBody` lays out three regions:

| Element | Responsibility |
| --- | --- |
| `Dialog` | Open state, `modalType`, focus trap and restore, portal rendering. |
| `DialogTrigger` | The control that opens (or closes) the dialog. Wrap the initiating `Button`. |
| `DialogSurface` | Backdrop plus the element that carries `role="dialog"`. |
| `DialogTitle` | The question. Provides the dialog's accessible name. |
| `DialogContent` | Consequence text, typed-confirmation inputs and in-dialog error UI. |
| `DialogActions` | The buttons; `position` and `fluid` adapt the row for narrow screens. |

```tsx
import * as React from 'react';
import { Dismiss20Regular } from '@fluentui/react-icons';
import {
  Button, Dialog, DialogActions, DialogBody, DialogContent,
  DialogSurface, DialogTitle, DialogTrigger,
} from '@fluentui/react-components';

export function DeleteDialog({ onDelete }: { onDelete: () => void }) {
  const [open, setOpen] = React.useState(false);
  const close = () => setOpen(false);
  const handleDelete = () => {
    close();
    onDelete();
  };
  return (
    <Dialog open={open} onOpenChange={(_, data) => setOpen(data.open)}>
      <DialogTrigger disableButtonEnhancement>
        <Button>Delete repository</Button>
      </DialogTrigger>
      <DialogSurface>
        <DialogBody>
          <DialogTitle action={<Button aria-label="Close" appearance="subtle" icon={<Dismiss20Regular />} onClick={close} />}>
            Delete this repository?
          </DialogTitle>
          <DialogContent>All branches and history will be removed.</DialogContent>
          <DialogActions>
            <Button appearance="primary" onClick={handleDelete}>
              Delete
            </Button>
            <Button appearance="secondary" onClick={close}>
              Cancel
            </Button>
          </DialogActions>
        </DialogBody>
      </DialogSurface>
    </Dialog>
  );
}
```

## 2. Own the open state

Use controlled open state when the host needs to coordinate pending work or reset a draft. Handle requests from the trigger, Escape and backdrop in onOpenChange. Route explicit button handlers through the same close and reset logic.

An uncontrolled dialog can use defaultOpen when its built-in opening and dismissal behavior is sufficient.

## 3. Pick the confirmation strength

| Strength | When to use | What to add |
| --- | --- | --- |
| Two buttons, default `modalType="modal"` | A decision worth interrupting the task. Escape and backdrop click mean cancel. | `DialogTitle` plus one sentence of `DialogContent`. |
| `modalType="alert"` | Urgent risk of loss. Backdrop clicks are ignored. Escape requests dismissal. | Same layout, with an explicit verb on the confirm button. |
| Typed confirmation | Hard-to-reverse data loss (delete a project, drop a database). | `Field` + `Input` and a match check in the confirm handler. |
| Async confirmation | The decision triggers a server call. | `Spinner` in the confirm button, `disabledFocusable` on both buttons, `MessageBar` for failures. |

## 4. Wire the decision

For a synchronous action, request close and run the action. If the trigger disappears, return focus to the next logical destination after the UI updates.

**Async action:** keep the dialog open. Set a pending flag, make both buttons `disabledFocusable` (the button stays focusable, so focus is not dropped mid-flight), and close only after the promise resolves. On rejection, keep the dialog open and render the failure inside `DialogContent`, usually with `MessageBar intent="error"`. While the request is in flight, ignore close requests in `onOpenChange` so the user always sees the outcome.

## 5. Make the dialog reusable

Keep the decision in the parent (`onConfirm` prop) and the presentation in a small component that takes `title`, `body`, `confirmText` and `confirmAppearance`. The same `ConfirmDialog` then serves discard, publish and leave-page flows with only copy changes.

State that lives inside the dialog (typed confirmation, error text) is lost when the dialog unmounts on close: either reset it deliberately in your close handler, or pass `unmountOnClose={false}` when stateful children must survive.

## 6. Accessibility checklist

- `DialogSurface` renders `role="dialog"` (or `role="alertdialog"` with `modalType="alert"`) and `aria-modal="true"`; `DialogTitle` supplies the accessible name, so always render one.
- Focus moves into the dialog on open, is trapped while open, and returns to the trigger on close. Add `inertTrapFocus` so the rest of the page is `inert` and assistive technology cannot navigate out of the modal.
- Keep the primary action first in the action group. The first focusable element receives focus on open. For destructive actions, start on a safe target such as a labelled title close button or the confirmation input.
- Label buttons with the verb ('Delete permanently', 'Discard draft'), never 'OK' or 'Yes'.
- Report failures with `MessageBar intent="error"` inside the dialog (use `politeness="assertive"` when the message must interrupt); a Toast can be hidden behind the modal.

## Examples

### Reusable ConfirmDialog with trigger, Cancel and Confirm

This controlled example puts a safe close button in the title and keeps the primary action first in the footer. Both Escape and backdrop clicks cancel. Only the confirm button invokes onConfirm.

```tsx
import * as React from 'react';
import { Dismiss20Regular } from '@fluentui/react-icons';
import {
  Button,
  Dialog,
  DialogActions,
  DialogBody,
  DialogContent,
  DialogSurface,
  DialogTitle,
  DialogTrigger,
} from '@fluentui/react-components';

type ConfirmAppearance = 'primary' | 'secondary' | 'outline' | 'subtle' | 'transparent';

export interface ConfirmDialogProps {
  /** Label of the button that opens the dialog. */
  triggerText: string;
  /** The question, e.g. 'Discard this draft?'. Becomes the accessible name. */
  title: string;
  /** One or two sentences: what happens, and whether it can be undone. */
  body: React.ReactNode;
  /** A verb, not 'OK'. e.g. 'Discard', 'Delete', 'Publish'. */
  confirmText?: string;
  cancelText?: string;
  /** Visual weight of the confirm button. */
  confirmAppearance?: ConfirmAppearance;
  confirmDisabled?: boolean;
  onConfirm: () => void;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  triggerText,
  title,
  body,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  confirmAppearance = 'primary',
  confirmDisabled = false,
  onConfirm,
}) => {
  const [open, setOpen] = React.useState(false);

  // Fires for trigger click, Escape and backdrop click.
  const handleOpenChange = React.useCallback((_event: unknown, data: { open: boolean }) => {
    setOpen(data.open);
  }, []);

  const handleConfirm = React.useCallback(() => {
    // Arrange an alternative focus destination if the trigger is removed.
    setOpen(false);
    onConfirm();
  }, [onConfirm]);

  return (
    <Dialog open={open} onOpenChange={handleOpenChange} inertTrapFocus>
      <DialogTrigger disableButtonEnhancement>
        <Button>{triggerText}</Button>
      </DialogTrigger>
      <DialogSurface>
        <DialogBody>
          <DialogTitle
            action={
              <Button
                appearance="subtle"
                aria-label="Close"
                icon={<Dismiss20Regular />}
                onClick={() => setOpen(false)}
              />
            }
          >
            {title}
          </DialogTitle>
          <DialogContent>{body}</DialogContent>
          <DialogActions>
            <Button
              appearance={confirmAppearance}
              disabled={confirmDisabled}
              onClick={handleConfirm}
            >
              {confirmText}
            </Button>
            <Button appearance="secondary" onClick={() => setOpen(false)}>
              {cancelText}
            </Button>
          </DialogActions>
        </DialogBody>
      </DialogSurface>
    </Dialog>
  );
};

/** Usage: the decision itself lives in the calling component. */
export const DiscardDraftExample: React.FC = () => (
  <ConfirmDialog
    triggerText="Discard draft"
    title="Discard this draft?"
    body="Your unsaved changes will be lost. This can't be undone."
    confirmText="Discard"
    cancelText="Keep editing"
    onConfirm={() => {
      // e.g. clear the editor state and navigate away
    }}
  />
);
```

### Destructive confirmation with typed name (alert dialog)

An alert dialog asks the user to type a name before permanent deletion. Escape cancels, backdrop clicks leave it open, and a mismatch is reported on the Field.

```tsx
import * as React from 'react';
import {
  Button,
  Dialog,
  DialogActions,
  DialogBody,
  DialogContent,
  DialogSurface,
  DialogTitle,
  DialogTrigger,
  Field,
  Input,
  Text,
} from '@fluentui/react-components';

export interface DeleteRepositoryDialogProps {
  repositoryName: string;
  onDelete: (repositoryName: string) => void;
}

export const DeleteRepositoryDialog: React.FC<DeleteRepositoryDialogProps> = ({
  repositoryName,
  onDelete,
}) => {
  const [open, setOpen] = React.useState(false);
  const [typedName, setTypedName] = React.useState('');
  const [touched, setTouched] = React.useState(false);

  const isMatch = typedName.trim() === repositoryName;
  const showError = touched && !isMatch;

  const close = React.useCallback(() => {
    setOpen(false);
    // Reset per-decision state so the dialog is reusable.
    setTypedName('');
    setTouched(false);
  }, []);

  const handleOpenChange = React.useCallback(
    (_event: unknown, data: { open: boolean }) => {
      if (data.open) {
        setOpen(true);
      } else {
        close();
      }
    },
    [close],
  );

  const handleDelete = React.useCallback(() => {
    if (!isMatch) {
      // Keep the dialog open and explain what is missing.
      setTouched(true);
      return;
    }
    close();
    onDelete(repositoryName);
  }, [close, isMatch, onDelete, repositoryName]);

  return (
    // An alert ignores backdrop clicks. Escape goes through handleOpenChange.
    <Dialog open={open} onOpenChange={handleOpenChange} modalType="alert" inertTrapFocus>
      <DialogTrigger disableButtonEnhancement>
        <Button>Delete repository</Button>
      </DialogTrigger>
      <DialogSurface>
        <DialogBody>
          <DialogTitle>Delete '{repositoryName}'?</DialogTitle>
          <DialogContent>
            <Text block>
              All branches, tags and history will be permanently removed. This action cannot be
              undone.
            </Text>
            <Field
              label={`Type '${repositoryName}' to confirm`}
              required
              validationState={showError ? 'error' : 'none'}
              validationMessage={showError ? 'The name you typed does not match.' : undefined}
            >
              <Input
                value={typedName}
                placeholder={repositoryName}
                onChange={(_ev, data) => {
                  setTypedName(data.value);
                  setTouched(true);
                }}
              />
            </Field>
          </DialogContent>
          <DialogActions>
            <Button appearance="primary" onClick={handleDelete}>
              Delete permanently
            </Button>
            <Button appearance="secondary" onClick={close}>
              Cancel
            </Button>
          </DialogActions>
        </DialogBody>
      </DialogSurface>
    </Dialog>
  );
};
```

### Async confirm with pending and error states

Publishing keeps the dialog open while the request is in flight: close requests are ignored, both buttons become disabledFocusable so focus is not lost, a Spinner replaces the button icon, and failures render in a MessageBar inside the dialog.

```tsx
import * as React from 'react';
import {
  Button,
  Dialog,
  DialogActions,
  DialogBody,
  DialogContent,
  DialogSurface,
  DialogTitle,
  DialogTrigger,
  MessageBar,
  MessageBarBody,
  MessageBarTitle,
  Spinner,
} from '@fluentui/react-components';

type Status = 'idle' | 'pending' | 'error';

/** Replace with the real API call. */
const publishRelease = async (): Promise<void> => {
  await new Promise<void>((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.5) {
        resolve();
      } else {
        reject(new Error('The release service is unavailable. Please try again.'));
      }
    }, 1200);
  });
};

export const PublishReleaseDialog: React.FC = () => {
  const [open, setOpen] = React.useState(false);
  const [status, setStatus] = React.useState<Status>('idle');
  const [errorMessage, setErrorMessage] = React.useState<string | undefined>(undefined);
  const isPending = status === 'pending';

  const reset = React.useCallback(() => {
    setStatus('idle');
    setErrorMessage(undefined);
  }, []);

  const handleOpenChange = React.useCallback(
    (_event: unknown, data: { open: boolean }) => {
      // Ignore close requests (Escape, backdrop) while the request is in flight
      // so the user always sees the outcome.
      if (!data.open && isPending) {
        return;
      }
      setOpen(data.open);
      if (!data.open) {
        reset();
      }
    },
    [isPending, reset],
  );

  const handleConfirm = React.useCallback(async () => {
    setStatus('pending');
    setErrorMessage(undefined);
    try {
      await publishRelease();
      setOpen(false);
      reset();
    } catch {
      // Keep the dialog open so the failure is impossible to miss.
      setStatus('error');
      setErrorMessage('Check the release status before trying again.');
    }
  }, [reset]);

  const closeAndReset = React.useCallback(() => {
    setOpen(false);
    reset();
  }, [reset]);

  return (
    // unmountOnClose={false} keeps the dialog subtree (and any stateful children) alive.
    <Dialog open={open} onOpenChange={handleOpenChange} unmountOnClose={false} inertTrapFocus>
      <DialogTrigger disableButtonEnhancement>
        <Button appearance="primary">Publish release</Button>
      </DialogTrigger>
      <DialogSurface>
        <DialogBody>
          <DialogTitle>Publish version 2.4.0?</DialogTitle>
          <DialogContent>
            Publishing makes this version available to every customer immediately.{' '}
            {status === 'error' && (
              <MessageBar intent="error" politeness="assertive">
                <MessageBarBody>
                  <MessageBarTitle>Publish failed</MessageBarTitle>
                  {errorMessage}
                </MessageBarBody>
              </MessageBar>
            )}
          </DialogContent>
          <DialogActions>
            {/* disabledFocusable keeps the buttons focusable while unusable. */}
            <Button
              appearance="primary"
              disabledFocusable={isPending}
              icon={isPending ? <Spinner size="tiny" /> : undefined}
              onClick={() => void handleConfirm()}
            >
              {isPending ? 'Publishing...' : 'Publish'}
            </Button>
            <Button appearance="secondary" disabledFocusable={isPending} onClick={closeAndReset}>
              Cancel
            </Button>
          </DialogActions>
        </DialogBody>
      </DialogSurface>
    </Dialog>
  );
};
```

## Pitfalls

- Running the action before closing the dialog (or closing before an async action resolves). A synchronous action should close the dialog first so focus returns to the trigger before layout changes; an async action should keep the dialog open, disable the actions with disabledFocusable, and close only on success. Closing early hides failures and invites double submits.
- Using window.confirm, a Popover, or a hand-rolled Portal for confirmation. You lose role="dialog", aria-modal, the focus trap, focus restore, Escape handling, and Fluent theming. Compose Dialog + DialogTrigger + DialogSurface instead.
- Reserve alert dialogs for urgent decisions. Backdrop clicks never dismiss an alert. In this version Escape requests a close, and a controlled host decides how to handle that request.
- Vague button labels such as 'OK', 'Yes' or 'Submit'. Name the action with its verb ('Delete permanently', 'Discard draft') so the consequence is clear from the button alone, especially for screen reader users navigating by control.
- DialogTrigger enhances its single child. Use disableButtonEnhancement for a Fluent Button that already provides button semantics. Test activation by keyboard and pointer.
- Losing in-dialog state (typed confirmation, error text) on close. Dialog content unmounts by default when it closes - reset that state deliberately in onOpenChange, or pass unmountOnClose={false} when stateful children must survive.
- Validating a typed confirmation by merely disabling the primary button. The user gets a dead button with no explanation; keep the button enabled, validate in the confirm handler, and surface the mismatch through Field validationState/validationMessage while keeping the dialog open.

## Accessibility

Give the dialog an accessible title and name actions by outcome. Verify that focus starts on a safe target, stays within a modal and returns to the trigger or its logical successor. Escape can request cancellation even for an alert. A backdrop click dismisses a standard modal by default. Keep typed confirmation errors in Field and report submission failures inside the dialog. Test pending feedback and recovery with keyboard and assistive technology.

## Components used

- [Dialog](../../components/dialog.md)
- [DialogTrigger](../../components/dialog-trigger.md)
- [DialogSurface](../../components/dialog-surface.md)
- [DialogBody](../../components/dialog-body.md)
- [DialogTitle](../../components/dialog-title.md)
- [DialogContent](../../components/dialog-content.md)
- [DialogActions](../../components/dialog-actions.md)
- [Button](../../components/button.md)
- [Field](../../components/field.md)
- [Input](../../components/input.md)
- [Text](../../components/text.md)
- [MessageBar](../../components/message-bar.md)
- [MessageBarBody](../../components/message-bar-body.md)
- [MessageBarTitle](../../components/message-bar-title.md)
- [Spinner](../../components/spinner.md)

<!-- Generated by scripts/skill/generate.ts — do not edit by hand. -->
