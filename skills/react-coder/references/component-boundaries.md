# Who decides whether a job can pause?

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

[Decision guide](responsibility.md)
