# Field associations

```tsx
import { useId } from "react";

type FieldProps = {
  readonly label: string;
  readonly value: string;
  readonly hint?: string;
  readonly error?: string | undefined;
  readonly onChange: (value: string) => void;
};

export function TextField({ label, value, hint, error, onChange }: FieldProps) {
  const id = useId();
  const description = [
    hint && id + "-hint",
    error && id + "-error",
  ].filter(Boolean).join(" ");

  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        value={value}
        aria-invalid={error ? true : undefined}
        aria-describedby={description || undefined}
        onChange={event => onChange(event.currentTarget.value)}
      />
      {hint && <p id={id + "-hint"}>{hint}</p>}
      {error && <p id={id + "-error"}>{error}</p>}
    </div>
  );
}
```

[Decision guide](../recovery.md)
