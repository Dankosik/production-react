# Decisions in a job row

## Who decides whether a job can pause?

The row owns its label. The screen owns job status and opens the editor. A hook forwarding `onEdit(job.id)` would hide a simple call.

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

For pause, the parent supplies permission and pending state. The button decides how waiting affects its label and availability.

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

## Which number should the row display?

Show the first verified work number, falling back to the first verified home number. Compare `byKind` and `byPriority`. The third version relaxes verification for home numbers only.

```ts
type Contact = {
  readonly kind: "work" | "home";
  readonly number: string;
  readonly verified: boolean;
};

export function byKind(contacts: readonly Contact[]) {
  const work = contacts.find((c) => c.kind === "work" && c.verified);
  const home = contacts.find((c) => c.kind === "home" && c.verified);
  return work?.number ?? home?.number;
}

export function byPriority(contacts: readonly Contact[]) {
  for (const kind of ["work", "home"] as const) {
    const match = contacts.find((c) => c.kind === kind && c.verified);
    if (match) return match.number;
  }
  return undefined;
}

export function allowUnverifiedHome(contacts: readonly Contact[]) {
  const work = contacts.find((c) => c.kind === "work" && c.verified);
  const home = contacts.find((c) => c.kind === "home");
  return work?.number ?? home?.number;
}
```

Both original versions give work priority even when a home number appears first. If mobile gets the same rule, its position in the loop's list sets its priority. In `byKind`, the final line decides priority separately from the searches.

Now suppose only work numbers need verification. Compare the two searches in `allowUnverifiedHome`. The missing `verified` check on the second line shows the exception. In the loop the reader must evaluate `kind === "home" || c.verified` for each kind. Prefer the parallel searches here. A hypothetical third kind alone needn't prompt a rewrite.

[Decision guide](responsibility.md)
