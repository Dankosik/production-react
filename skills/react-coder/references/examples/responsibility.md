# Decisions in a job row

## Who decides whether a job can pause?

The row owns its label; the screen owns job status and opens the editor. A hook forwarding `onEdit(job.id)` would only hide a direct call.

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

For pause, the parent supplies permission and pending state; the button owns how waiting affects its label and availability.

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

Show the first verified work number, falling back to the first verified home number. Compare `byKind` and `byPriority`; the third version relaxes verification for home numbers only.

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

When every kind shares one rule, `byPriority` encodes priority in the list order. Once only work numbers require verification, `allowUnverifiedHome` makes the exception immediately visible on the second line instead of hiding `kind === "home" || c.verified` inside a loop.

[Decision guide](../responsibility.md)
