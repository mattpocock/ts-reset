import { doNotExecute, Equal, Expect } from "./utils";

doNotExecute(() => {
  const result = JSON.parse("{}");

  type tests = [Expect<Equal<typeof result, unknown>>];
});

doNotExecute(() => {
  // Make tests fail when someone tries to PR JSON.parse<T>

  // @ts-expect-error
  const result = JSON.parse<string>("{}");
});

doNotExecute(() => {
  // ES2026 source-aware reviver (3-argument form) must also return unknown (#247)
  const result = JSON.parse(
    "{}",
    (_key: string, value: any, _ctx: { source: string }) => value,
  );

  type tests = [Expect<Equal<typeof result, unknown>>];
});
