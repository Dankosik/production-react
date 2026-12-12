# When can two values differ?

Derive one value from another when they always agree. If they can legitimately diverge, identify who changes and resets each.

- The form owns intermediate input. Validated URL parameters can own a shareable filter restored by direct links, Back and Forward.
- The loader or cache owns results by resource, arguments and access scope. Keep a selection by ID when it should reflect the latest row. Handle disappearance explicitly.
- The attempt owns the submitted target, version and payload. Later editing must leave that snapshot intact.

## When should the field reset?

```tsx
import { useState } from "react";

type SearchProps = {
  readonly applied: string;
  readonly onApply: (query: string) => void;
};

export function LiveFilter({ applied, onApply }: SearchProps) {
  return (
    <label>
      Search
      <input value={applied} onChange={event => onApply(event.currentTarget.value)} />
    </label>
  );
}

export function SearchDraft({ applied, onApply }: SearchProps) {
  const [draft, setDraft] = useState(applied);
  return (
    <form onSubmit={event => {
      event.preventDefault();
      onApply(draft.trim());
    }}>
      <label>
        Search
        <input value={draft} onChange={event => setDraft(event.currentTarget.value)} />
      </label>
      <button type="submit">Search</button>
    </form>
  );
}

export function SearchPage(props: SearchProps) {
  return <SearchDraft key={props.applied} {...props} />;
}
```

`LiveFilter` needs its owner to accept text synchronously. Delayed navigation or normalization can lose keystrokes. `SearchDraft` applies input on submit. `SearchPage` resets the entire form and focus when the applied query changes. Paging preserves the draft. Submitting the same query again leaves extra spaces in the field.

To keep focus or unrelated fields, keep the form key stable. Update the field on acceptance. Decide separately how external navigation affects edits. To recover drafts after leaving, choose a longer-lived owner with explicit access and cleanup rules.

## Did the user navigate or did the server acknowledge?

Submit “coffee”, then type “ beans”. A late acknowledgement of “coffee” must preserve newer input. Query strings alone cannot distinguish this from a history change. Use navigation events or match the submitted snapshot and edit revision when needed. A synchronous owner may need neither.

Prefer deriving a value or handling an event. If only props signal a reset and the DOM node must survive, React permits a [conditional update of the component's own state](https://react.dev/reference/react/useState#storing-information-from-previous-renders). The condition must become false on the next render. Keep commands and parent updates out of it.

## Which identity matters?

Reopening one entity can start a new session. Retrying one command may keep its idempotency key. Reset only the subtree that must start over. A remount may suffice when no external consequences remain.

Key sortable rows by stable record identity. Avoid editable text, random numbers, positions and `useId`. Preserve unrelated URL parameters as required. Add history for steps users should revisit and consider replacement for normalization. Keep sensitive data out of URLs and persistent storage unless explicitly appropriate.

[Sentry's draft reset](https://github.com/getsentry/sentry/pull/130601) · [URL and input test](https://github.com/getsentry/sentry/blob/139e84af8960da7e99ae4344ef211e17881e1c09/static/gsAdmin/views/invoiceComparison.spec.tsx#L151-L179) · [Controlled inputs](https://react.dev/reference/react-dom/components/input) · [State structure](https://react.dev/learn/choosing-the-state-structure)
