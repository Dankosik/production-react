# What belongs together

Follow one action from availability to outcome. If you have to jump between a group of selectors, a block of handlers, and distant JSX, bring the conditions, action, and view under one owner. Try it in the same file first. Moving code into a different folder does little when callers must still remember the order of operations.

## A job list

One command can stay inline. An external handler opens the editor. The row owns its label and layout. The screen owns the queue and job status.

```tsx
type Job = { readonly id: string; readonly name: string };
type RowProps = {
  readonly job: Job;
  readonly onEdit: (id: string) => void;
};

export function JobRow({ job, onEdit }: RowProps) {
  return (
    <li>
      {job.name}
      <button type="button" onClick={() => onEdit(job.id)}>
        Edit {job.name}
      </button>
    </li>
  );
}
```

Extracting `useJobActions(job, onEdit)` just to return the same call under a new name leaves the reader wondering whether it also checks permissions. The direct call already answers that question.

**Now pausing has rules of its own.** A user can pause a running job. The command stays visible during submission. The parent establishes permission and supplies `pending`. The button decides how that state affects its label and availability.

```tsx
type PauseProps = {
  readonly jobName: string;
  readonly pending: boolean;
  readonly onPause: () => void;
};

export function PauseButton({ jobName, pending, onPause }: PauseProps) {
  return (
    <button type="button" disabled={pending} onClick={() => onPause()}>
      {pending ? "Pausing" : "Pause"} {jobName}
    </button>
  );
}
```

Keep the branch in the row if this is the whole rule and it reads clearly there. A separate component becomes more useful when it owns a reason for unavailability, confirmation, or repeated behavior. Keep the decision to accept the command with the operation owner. Other controls can trigger it even if this button is disabled. After extraction, verify that keyboard behavior, refs, and forwarded handlers reach the actual element.

## Choose a boundary by the responsibility it takes on

| What changes | A useful boundary | When to keep it local |
|---|---|---|
| A path normalization rule | A pure function with explicit inputs | One obvious expression is already clear at the call site |
| A section has its own visibility rules, controls, and interactions | A component near the route | A child merely forwards props while the decisions remain scattered above it |
| A subscription starts, a request supersedes another, or observation stops | A hook that owns setup, replacement, and cleanup | The work is a pure transformation or an alias for a library method |
| Siblings edit the same selection | The closest common owner passes down a value and an action | A new context or store would introduce a lifecycle for one handoff |

Each call to a custom hook has its own local state. Calls can still read the same context, [external store](https://react.dev/reference/react/useSyncExternalStore), or cache. Lift a shared attempt to an owner with the right lifetime.

If a child's state must survive parent renders, keep its component type stable. Defining it at module scope works. A nested component definition creates a new type each render. A static fragment can stay inline.

Preserve public exports and build boundaries when reorganizing a module. Shared behavior does not imply a shared runtime dependency across applications. Imagine removing the abstraction. Which invariant would each caller have to remember again?

[Mattermost review of menu item boundaries](https://github.com/mattermost/mattermost/pull/29917#discussion_r1937635791) · [Merged code](https://github.com/mattermost/mattermost/blob/502506a5171b03381d49dcb52985d8d498cce8fc/webapp/channels/src/components/sidebar/sidebar_header/sidebar_team_menu.tsx#L232-L277) · [When a function is enough](https://github.com/mattermost/mattermost/blob/4255e31412918b85e37cd9ec4bbc0e844aca3cf7/webapp/channels/src/components/settings_sidebar/settings_sidebar.tsx#L29-L44) · [React custom hooks](https://react.dev/learn/reusing-logic-with-custom-hooks)
