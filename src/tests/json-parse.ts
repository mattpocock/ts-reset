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
  const result = JSON.parse("{}", (_key, value) => value);

  type tests = [Expect<Equal<typeof result, unknown>>];
});

doNotExecute(() => {
  const result = JSON.parse(
    "{}",
    (_key, value, context) => context.source ?? value,
  );

  type tests = [Expect<Equal<typeof result, unknown>>];
});
