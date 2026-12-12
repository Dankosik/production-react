# State ownership and lifetime

When two values look alike, ask when they can **legitimately differ**. If they never do, one is probably derived. If they can, give each a clear update point. Consider navigation back, address changes, reopening, and server refresh.

| Value | Possible owner | Transition to check |
|---|---|---|
| Text still being typed | The field or form | Intermediate input survives until the user applies it |
| An applied, shareable filter | Validated route parameters | Direct links, Back, and Forward restore the intended result |
| The last confirmed result | The existing loader or cache keyed by resource, arguments, and access scope | Failures, refreshes, and context switches never relabel old rows as new |
| The selected row | An ID held by the nearest consumer of the current list | A rename appears immediately. A missing row has an explicit outcome |
| A change awaiting submission | The attempt owner that captured the target, version, and payload | Further edits cannot change the submitted body |

## Two forms, two different promises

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

`LiveFilter` requires its owner to accept the new field value synchronously. This works well for local filtering. Delayed navigation or normalization can cause lost input. In `SearchDraft` typing does not affect results until submission. The example `SearchPage` deliberately resets the **entire** form, including focus, when the applied query changes. Paging through the same search preserves the draft. Reapplying the same query will leave any extra whitespace in the field.

**When to choose differently.** If the field should retain focus after submission or the form contains unrelated input, keep the form key stable. Update the relevant field in the acceptance handler or through the navigation owner. Decide separately what happens to an unsaved draft on external navigation. Avoid copying every new response object into local text. To recover input after leaving, put the draft under an owner that outlives the screen and defines its access scope and cleanup.

## Distinguish acknowledgement from external navigation

Suppose the user submitted “coffee” and then typed “ beans”. A late acknowledgement of “coffee” should not silently discard the new input. Comparing consecutive query strings alone cannot distinguish that acknowledgement from a separate history transition. Check the router's events or navigation IDs. If needed, match the acknowledgement to the submitted snapshot and edit revision. A synchronous owner may need none of this machinery.

If the field must reset but its DOM node must survive, and updates arrive only through props, React permits a [conditional adjustment to the component's own state](https://react.dev/reference/react/useState#storing-information-from-previous-renders) when a previous value changes. The condition must become false on the next render. Keep commands and parent updates out of this branch. First consider direct calculation or an explicit event.

## Identity may already be available

- An entity has an ID. Reopening it may create a new session. Retrying a command may preserve its idempotency key. Add these distinctions when the scenario requires them. Remounting can provide sufficient isolation when no external consequences remain.
- A stable list `key` belongs to the record. Editable text, random numbers, positions in a sortable list, and `useId` are poor choices. When a target changes, reset the smallest subtree that must start over.
- When writing the URL, preserve unrelated parameters according to the route contract. Add a history entry when users should be able to return to the previous selection. Replacing the current entry may suit normalization. Keep sensitive data out of URLs and persistent storage unless explicitly appropriate.

[Sentry's pagination and draft reset bug](https://github.com/getsentry/sentry/pull/130601) · [Checking the URL and input together](https://github.com/getsentry/sentry/blob/139e84af8960da7e99ae4344ef211e17881e1c09/static/gsAdmin/views/invoiceComparison.spec.tsx#L151-L179) · [Controlled inputs](https://react.dev/reference/react-dom/components/input) · [Choosing state structure](https://react.dev/learn/choosing-the-state-structure)
