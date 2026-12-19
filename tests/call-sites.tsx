import type { Recovery } from "./generated/caller-contract-2";
import { LoadFailure } from "./generated/caller-contract";

const retry = { kind: "retry" as const, run() {}, href: "/help" };
// @ts-expect-error a help link must include its destination
const missing: Recovery = { kind: "help" };
// @ts-expect-error an action cannot also be a link
const mixed: Recovery = retry;
// @ts-expect-error reject mixed actions passed through spread, too
const spread: Recovery = { ...retry };
// @ts-expect-error the simple API accepts a retry callback, not a link
const invalidCall = <LoadFailure text="Unavailable" href="/help" />;

const flag = { open: false } satisfies { open: boolean };
// @ts-expect-error contextual typing can retain the literal false
flag.open = true;

const link: Recovery = { kind: "help", href: "/help" };
const retryOnly: Recovery = { kind: "retry", run() {} };
const validCall = <LoadFailure text="Unavailable" onRetry={retryOnly.run} />;
void [missing, mixed, spread, invalidCall, link, validCall];
