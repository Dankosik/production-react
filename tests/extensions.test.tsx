import "@testing-library/jest-dom/vitest";
import { useState } from "react";
import { it, expect, afterEach, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  QueryClient,
  QueryObserver,
  keepPreviousData,
  skipToken,
} from "@tanstack/react-query";
import { ByData, ByError, Refreshable } from "./generated/view-state";
import { Frame } from "./generated/caller-contract";
import type { Recovery } from "./generated/caller-contract-2";
afterEach(cleanup);
const rows = [{ id: "a", name: "A" }];
type P = { rows: typeof rows | undefined; error?: string };
function SoftError({ rows, error }: P) {
  if (error !== undefined && rows === undefined)
    return <p role="alert">{error}</p>;
  if (rows === undefined) return <p>Loading…</p>;
  return (
    <>
      {error !== undefined && <p role="status">{error}</p>}
      <ByError rows={rows} />
    </>
  );
}
function SoftData({ rows, error }: P) {
  if (rows === undefined)
    return (
      <ByData rows={undefined} {...(error === undefined ? {} : { error })} />
    );
  return (
    <>
      {error !== undefined && <p role="status">{error}</p>}
      <ByData rows={rows} />
    </>
  );
}
function HardError({ rows, error }: P) {
  if (error !== undefined) return <p role="alert">{error}</p>;
  if (rows === undefined) return <p>Loading…</p>;
  return <ByError rows={rows} />;
}
function HardData({ rows, error }: P) {
  if (rows === undefined)
    return (
      <ByData rows={undefined} {...(error === undefined ? {} : { error })} />
    );
  if (error !== undefined) return <p role="alert">{error}</p>;
  return <ByData rows={rows} />;
}
it("same priority outcomes across extended variants", () => {
  for (const Variant of [
    SoftError,
    SoftData,
    Refreshable,
    HardError,
    HardData,
  ]) {
    const view = render(<Variant rows={rows} />);
    const link = screen.getByRole("link");
    link.focus();
    view.rerender(<Variant rows={rows} error="oops" />);
    if (Variant === HardError || Variant === HardData) {
      expect(screen.queryByRole("link")).toBeNull();
      expect(screen.getByRole("alert")).toHaveTextContent("oops");
    } else {
      expect(screen.getByRole("link")).toBe(link);
      expect(link).toHaveFocus();
      expect(screen.getByRole("status")).toHaveTextContent("oops");
    }
    view.unmount();
  }
});
it("central retry and help choice, slot and fixed caller", async () => {
  function Shared({ recovery }: { recovery: Recovery }) {
    return (
      <Frame
        text="Error"
        action={
          recovery.kind === "help" ? (
            <a href={recovery.href}>Help</a>
          ) : (
            <button type="button" onClick={() => recovery.run()}>
              Retry
            </button>
          )
        }
      />
    );
  }
  const view = render(<Shared recovery={{ kind: "help", href: "/help" }} />);
  expect(screen.getByRole("link")).toHaveAttribute("href", "/help");
  const command = vi.fn();
  view.rerender(<Shared recovery={{ kind: "retry", run: command }} />);
  await userEvent.setup().click(screen.getByRole("button"));
  expect(command.mock.calls).toEqual([[]]);
});
it("resolved action with validation data resets uncontrolled field", async () => {
  const user = userEvent.setup();
  function Editor() {
    const [errorMessage, set] = useState("");
    return (
      <form
        action={async () => {
          set("Invalid");
        }}
      >
        <input name="name" />
        <button>Send</button>
        <span>{errorMessage}</span>
      </form>
    );
  }
  render(<Editor />);
  const input = screen.getByRole("textbox");
  await user.type(input, "abc");
  await user.click(screen.getByRole("button"));
  await screen.findByText("Invalid");
  await waitFor(() => expect(input).toHaveValue(""));
});
it.each(["controlled", "default"])(
  "retains the invalid value with a %s input",
  async (mode) => {
    const user = userEvent.setup();
    function Editor() {
      const [value, setValue] = useState("");
      const [result, setResult] = useState<{ name: string } | null>(null);
      return (
        <form
          action={async (form) => {
            setResult({ name: String(form.get("name")) });
          }}
        >
          {mode === "controlled" ? (
            <input
              name="name"
              value={value}
              onChange={(event) => setValue(event.currentTarget.value)}
            />
          ) : (
            <input name="name" defaultValue={result?.name ?? ""} />
          )}
          <button>Send</button>
          {result && <span>Invalid</span>}
        </form>
      );
    }
    render(<Editor />);
    await user.type(screen.getByRole("textbox"), "abc");
    await user.click(screen.getByRole("button"));
    await screen.findByText("Invalid");
    expect(screen.getByRole("textbox")).toHaveValue("abc");
  },
);
it("two batch updates vs separate clicks", async () => {
  function Gate() {
    const [busy, set] = useState(false);
    function accept() {
      if (!busy) {
        command();
        set(true);
      }
    }
    return (
      <button
        disabled={busy}
        onClick={() => {
          accept();
          accept();
        }}
      >
        Start
      </button>
    );
  }
  const command = vi.fn();
  render(<Gate />);
  await userEvent.setup().dblClick(screen.getByRole("button"));
  expect(command).toHaveBeenCalledTimes(2);
});
it("placeholder data can remain on a skipped query", () => {
  const client = new QueryClient();
  client.setQueryData(["window", 1], ["A"]);
  const observer = new QueryObserver<string[]>(client, {
    queryKey: ["window", 1],
    queryFn: skipToken,
    placeholderData: keepPreviousData,
  });
  const stop = observer.subscribe(() => {});
  observer.setOptions({
    queryKey: ["window", 2],
    queryFn: skipToken,
    placeholderData: keepPreviousData,
  });
  expect(observer.getCurrentResult().data).toEqual(["A"]);
  expect(observer.getCurrentResult().isPlaceholderData).toBe(true);
  stop();
  client.clear();
});
it("timer count is global to the fake clock", () => {
  vi.useFakeTimers();
  try {
    const owner = setTimeout(() => {}, 25),
      other = setTimeout(() => {}, 30);
    clearTimeout(owner);
    expect(vi.getTimerCount()).toBe(1);
    clearTimeout(other);
    expect(vi.getTimerCount()).toBe(0);
  } finally {
    vi.useRealTimers();
  }
});
