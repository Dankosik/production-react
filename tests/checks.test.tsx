import "@testing-library/jest-dom/vitest";
import { useState, StrictMode, useSyncExternalStore } from "react";
import { afterEach, it, expect, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, MutationObserver } from "@tanstack/react-query";
import { readTitle, toPatch } from "./generated/type-design";
import {
  withSlot,
  withCallback,
  Frame,
  LoadFailure,
} from "./generated/component-api";
import { JobRow } from "./generated/component-boundaries";
import { PauseButton } from "./generated/component-boundaries-2";
import {
  allowUnverifiedHome,
  byKind,
  byPriority,
} from "./generated/component-boundaries-3";
import { ByData, ByError, Refreshable } from "./generated/tsx";
import { LiveFilter, SearchPage } from "./generated/state-ownership";
import { Inbox } from "./generated/render-effects";
import { TextField } from "./generated/recovery-focus";
import { rename } from "./generated/async-actions";
afterEach(cleanup);

it("keeps omission, clearing, and replacement distinct on the wire", () => {
  for (const [input, body] of [
    [{}, "{}"],
    [{ title: null }, '{"title":null}'],
    [{ title: " A " }, '{"title":"A"}'],
    [Object.create({ title: "outside" }), "{}"],
  ] as const) {
    const change = readTitle(input);
    expect(change && JSON.stringify(toPatch(change))).toBe(body);
  }
  for (const x of [
    [],
    null,
    0,
    { title: 7 },
    { title: "" },
    { title: "  " },
    { title: undefined },
  ])
    expect(readTitle(x)).toBeUndefined();
});

it("a manually constructed change can bypass the title decoder", () => {
  expect(toPatch({ kind: "set", title: " " })).toEqual({ title: " " });
});
it("slot and callback parity, then different help actions", async () => {
  for (const make of [withSlot, withCallback]) {
    const user = userEvent.setup(),
      command = vi.fn(),
      sub = vi.fn();
    const view = render(make());
    expect(screen.queryByRole("button")).toBeNull();
    view.rerender(
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sub();
        }}
      >
        {make(command)}
      </form>,
    );
    await user.tab();
    expect(screen.getByRole("button", { name: "Retry" })).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(command).toHaveBeenCalledOnce();
    expect(sub).not.toHaveBeenCalled();
    expect(command.mock.calls).toEqual([[]]);
    const alert = screen.getByRole("alert");
    expect(alert).toHaveTextContent(/^Load failed$/);
    expect(alert).not.toContainElement(screen.getByRole("button"));
    view.unmount();
  }
  const view = render(
    <Frame text="Load failed" action={<a href="/help">Help</a>} />,
  );
  expect(screen.getByRole("link")).toHaveAttribute("href", "/help");
  expect(screen.getByRole("alert")).not.toContainElement(
    screen.getByRole("link"),
  );
  view.rerender(<LoadFailure text="Load failed" />);
  expect(screen.queryByRole("link")).toBeNull();
});
it("edit passes ID, pause pending prevents click", async () => {
  const user = userEvent.setup(),
    command = vi.fn(),
    pause = vi.fn();
  const view = render(
    <ul>
      <JobRow job={{ id: "5", name: "Job" }} onEdit={command} />
    </ul>,
  );
  await user.click(screen.getByRole("button", { name: "Edit Job" }));
  expect(command).toHaveBeenCalledWith("5");
  view.rerender(<PauseButton pending jobName="Job" onPause={pause} />);
  await user.click(screen.getByRole("button", { name: "Pausing Job" }));
  expect(pause).not.toHaveBeenCalled();
  view.rerender(<PauseButton pending={false} jobName="Job" onPause={pause} />);
  await user.click(screen.getByRole("button", { name: "Pause Job" }));
  expect(pause.mock.calls).toEqual([[]]);
});
it("keeps phone priority separate from the home verification exception", () => {
  const home = { kind: "home", number: "1", verified: false } as const;
  const work = { kind: "work", number: "2", verified: false } as const;
  const verifiedHome = { ...home, number: "3", verified: true };
  const verifiedWork = { ...work, number: "4", verified: true };
  const secondWork = { ...verifiedWork, number: "5" };
  for (const pick of [byKind, byPriority, allowUnverifiedHome]) {
    expect(pick([])).toBeUndefined();
    expect(pick([work])).toBeUndefined();
    expect(pick([verifiedHome, work])).toBe(verifiedHome.number);
    expect(pick([home, verifiedHome, work, verifiedWork, secondWork])).toBe(
      verifiedWork.number,
    );
  }
  const fallback = [work, home, verifiedHome];
  expect(byKind(fallback)).toBe(verifiedHome.number);
  expect(byPriority(fallback)).toBe(verifiedHome.number);
  expect(allowUnverifiedHome(fallback)).toBe(home.number);
});
const rows = [
  { id: "a", name: "A" },
  { id: "b", name: "B" },
];
it("same DOM across all initial cases and different failure policy", () => {
  for (const inputProps of [
    { rows: undefined },
    { rows: undefined, error: "error" },
    { rows: [] },
    { rows },
  ] as const) {
    const view = render(<ByData {...inputProps} />);
    const dom = view.container.innerHTML;
    view.rerender(<ByError {...inputProps} />);
    expect(view.container.innerHTML).toBe(dom);
    view.unmount();
  }
  const view = render(<Refreshable rows={rows} />);
  const firstLink = screen.getByRole("link", { name: "A" });
  firstLink.focus();
  view.rerender(<Refreshable rows={rows} error="offline" />);
  expect(screen.getByRole("status")).toHaveTextContent("offline");
  expect(firstLink).toHaveFocus();
  view.rerender(<Refreshable rows={[...rows].reverse()} />);
  expect(screen.getByRole("link", { name: "A" })).toBe(firstLink);
  expect(firstLink).toHaveFocus();
  view.rerender(<ByError rows={undefined} error="revoked" />);
  expect(screen.queryByRole("link")).toBeNull();
});
it("same markup after remount loses focus", () => {
  const view = render(<Refreshable key="1" rows={rows} />);
  const before = view.container.innerHTML;
  screen.getByRole("link", { name: "A" }).focus();
  view.rerender(<Refreshable key="2" rows={rows} />);
  expect(view.container.innerHTML).toBe(before);
  expect(screen.getByRole("link", { name: "A" })).not.toHaveFocus();
});
it("URL and malformed UTF-16 limits", () => {
  const view = render(<ByData rows={[{ id: "..", name: "Back" }]} />);
  expect(
    new URL(
      screen.getByRole("link").getAttribute("href")!,
      "https://example.test/",
    ).pathname,
  ).toBe("/");
  expect(() => encodeURIComponent("\uD800")).toThrow(URIError);
  view.unmount();
});
it("draft resubmission, same key, late acknowledgement and live control", async () => {
  const user = userEvent.setup(),
    apply = vi.fn();
  const view = render(<SearchPage applied="tea" onApply={apply} />);
  const box = screen.getByRole("textbox");
  await user.type(box, "  {Enter}");
  expect(apply).toHaveBeenCalledWith("tea");
  view.rerender(<SearchPage applied="tea" onApply={apply} />);
  expect(box).toHaveValue("tea  ");
  expect(box).toHaveFocus();
  await user.clear(box);
  await user.type(box, "coffee{Enter} beans");
  expect(box).toHaveValue("coffee beans");
  view.rerender(<SearchPage applied="coffee" onApply={apply} />);
  expect(screen.getByRole("textbox")).toHaveValue("coffee");
  expect(box).not.toBeInTheDocument();
  view.rerender(<LiveFilter applied="t" onApply={apply} />);
  await user.type(screen.getByRole("textbox"), "ea");
  expect(screen.getByRole("textbox")).toHaveValue("t");
  function Local() {
    const [x, set] = useState("t");
    return <LiveFilter applied={x} onApply={set} />;
  }
  view.rerender(<Local />);
  await user.type(screen.getByRole("textbox"), "ea");
  expect(screen.getByRole("textbox")).toHaveValue("tea");
});
it("inbox under repeated setup and replacement", async () => {
  const log: string[] = [],
    watch = (id: string) => {
      log.push("+" + id);
      return () => {
        log.push("-" + id);
      };
    },
    command = vi.fn();
  const ui = (id: string, n: number) => (
    <StrictMode>
      <Inbox folderId={id} unread={n} watch={watch} onMarkRead={command} />
    </StrictMode>
  );
  const view = render(ui("a", 0));
  expect(screen.getByRole("button")).toBeDisabled();
  view.rerender(ui("a", 1));
  view.rerender(ui("b", 2));
  expect(command).not.toHaveBeenCalled();
  await userEvent.setup().click(screen.getByRole("button"));
  expect(command).toHaveBeenCalledWith("b");
  expect(log.at(-1)).toBe("+b");
  view.unmount();
  expect(log).toContain("+a");
  expect(log).toContain("-a");
  expect(log.lastIndexOf("-a")).toBeLessThan(log.indexOf("+b"));
  for (const id of ["a", "b"])
    expect(log.filter((event) => event === "+" + id)).toHaveLength(
      log.filter((event) => event === "-" + id).length,
    );
});
it("moves the same folder to the new account's subscription", () => {
  const live = new Set<string>();
  const markRead = vi.fn();
  const watch = (account: string) => (folder: string) => {
    const key = account + "/" + folder;
    live.add(key);
    return () => {
      live.delete(key);
    };
  };
  const ui = (account: string) => (
    <StrictMode>
      <Inbox
        folderId="inbox"
        unread={1}
        watch={watch(account)}
        onMarkRead={markRead}
      />
    </StrictMode>
  );
  const view = render(ui("A"));
  expect([...live]).toEqual(["A/inbox"]);
  view.rerender(ui("B"));
  expect([...live]).toEqual(["B/inbox"]);
  view.unmount();
  expect([...live]).toEqual([]);
});
it("shared external snapshot, distinct local state", async () => {
  let n = 0;
  const subscribers = new Set<() => void>();
  const sub = (f: () => void) => {
    subscribers.add(f);
    return () => {
      subscribers.delete(f);
    };
  };
  function usePair() {
    const [x, set] = useState(0);
    const y = useSyncExternalStore(sub, () => n);
    return { x, y, set };
  }
  function Pair() {
    const a = usePair(),
      b = usePair();
    return (
      <button
        onClick={() => {
          a.set(1);
          n++;
          subscribers.forEach((f) => f());
        }}
      >
        {[a.x, b.x, a.y, b.y].join()}
      </button>
    );
  }
  render(<Pair />);
  await userEvent.setup().click(screen.getByRole("button"));
  expect(screen.getByRole("button")).toHaveTextContent("1,0,1,1");
});
it("two text fields expose initial invalidity and distinct descriptions", () => {
  render(
    <>
      <TextField label="X" value="" error="First" onChange={() => {}} />
      <TextField label="Y" value="" error="Second" onChange={() => {}} />
    </>,
  );
  const x = screen.getByRole("textbox", { name: "X" }),
    y = screen.getByRole("textbox", { name: "Y" });
  expect(x).toBeInvalid();
  expect(y).toBeInvalid();
  expect(x).toHaveAccessibleDescription("First");
  expect(y).toHaveAccessibleDescription("Second");
});
function deferred<T>() {
  let resolve!: (x: T) => void, reject!: (e: Error) => void;
  const promise = new Promise<T>((a, b) => {
    resolve = a;
    reject = b;
  });
  return { promise, resolve, reject };
}
it("rename exercises active outcomes, scope, same id, pending and completed replacement", async () => {
  type Result = "saved" | "conflict" | "unconfirmed";
  for (const phase of ["active", "open", "pending", "finished", "revoked"])
    for (const outcome of ["saved", "conflict", "reject"] as const) {
      const a = deferred<Result>(),
        b = deferred<Result>(),
        finish = vi.fn(),
        markStale = vi.fn();
      const first = { session: "1", request: "1", title: "A", recordId: "r" },
        second = { ...first, session: "2", request: "2", title: "B" };
      let active = first;
      const owner = {
        save: (x: typeof first) => (x === first ? a.promise : b.promise),
        canRefresh: () => phase !== "revoked",
        markStale,
        isActive: (x: typeof first) => active.request === x.request,
        finish,
      };
      const firstCompletion = rename(first, owner);
      if (phase !== "active") active = second;
      const secondCompletion = ["pending", "finished"].includes(phase)
        ? rename(second, owner)
        : undefined;
      if (phase === "finished") {
        b.resolve("conflict");
        await secondCompletion;
      }
      if (outcome === "reject") a.reject(Error("offline"));
      else a.resolve(outcome);
      await firstCompletion;
      expect(markStale.mock.calls).toEqual(
        outcome === "saved" && phase !== "revoked" ? [["r"]] : [],
      );
      expect(finish.mock.calls).toEqual(
        phase === "active"
          ? [[outcome === "reject" ? "unconfirmed" : outcome]]
          : phase === "finished"
            ? [["conflict"]]
            : [],
      );
      if (phase === "pending") {
        b.resolve("saved");
        await secondCompletion;
        expect(finish.mock.calls).toEqual([["saved"]]);
      }
    }
});
it("TanStack observer switches and unmounts", async () => {
  const client = new QueryClient(),
    a = deferred<string>(),
    b = deferred<string>(),
    c = deferred<string>(),
    seen: string[] = [];
  const observer = new MutationObserver(client, {
    mutationFn: (x: string) =>
      x === "a" ? a.promise : x === "b" ? b.promise : c.promise,
    onSuccess: (x: string) => {
      seen.push("base " + x);
    },
  });
  const stop = observer.subscribe(() => {}),
    call = (x: string) =>
      observer.mutate(x, {
        onSuccess: () => {
          seen.push("call " + x);
        },
      });
  const firstCompletion = call("a"),
    secondCompletion = call("b");
  b.resolve("b");
  await secondCompletion;
  a.resolve("a");
  await firstCompletion;
  const thirdCompletion = call("c");
  stop();
  c.resolve("c");
  await thirdCompletion;
  expect(seen).toEqual(["base b", "call b", "base a", "base c"]);
  client.clear();
});
it("post-write rejection changes mutation status", async () => {
  const client = new QueryClient(),
    after = vi.fn();
  const observer = new MutationObserver(client, {
    mutationFn: async () => {
      after();
      return "saved";
    },
    onSuccess: async () => {
      throw Error("refresh");
    },
  });
  await expect(observer.mutate()).rejects.toThrow("refresh");
  expect(after).toHaveBeenCalledOnce();
  expect(observer.getCurrentResult().status).toBe("error");
  client.clear();
});
