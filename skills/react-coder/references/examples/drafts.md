# When should the field reset?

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

`LiveFilter` requires synchronous acceptance; delayed navigation or normalization loses keystrokes. `SearchDraft` applies input on submit. `SearchPage` resets the entire form and focus when `applied` changes: paging preserves the draft, while resubmitting the same trimmed query leaves extra spaces in the field.

[Decision guide](../drafts.md)
