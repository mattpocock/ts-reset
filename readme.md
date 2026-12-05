![TS Reset - Improved TypeScript's Built-in Typings](https://raw.githubusercontent.com/mattpocock/ts-reset/main/og-image.png)

**Without `ts-reset`**:

- 🚨 `.json` (in `fetch`) and `JSON.parse` both return `any`
- 🤦 `.filter(Boolean)` doesn't behave how you expect
- 😡 `array.includes` often breaks on readonly arrays

`ts-reset` smooths over these hard edges, just like a CSS reset does in the browser.

**With `ts-reset`**:

- 👍 `.json` (in `fetch`) and `JSON.parse` both return `unknown`
- ✅ `.filter(Boolean)` behaves EXACTLY how you expect
- 🥹 `array.includes` is widened to be more ergonomic
- 🚀 And several more changes!

## Map rules

Both rules are included in `@total-typescript/ts-reset` and can also be imported individually:

- `@total-typescript/ts-reset/map-constructor`: An empty `new Map()` defaults to `Map<unknown, unknown>` instead of `Map<any, any>`. Explicit type arguments and inference from entries still work.
- `@total-typescript/ts-reset/map-has`: `Map.has()` and `ReadonlyMap.has()` also accept the widened type of a literal key. For example, a `Map<"ready" | "done", number>` can check a `string` without a cast. This does not widen the keys accepted by `Map.get()`.

## Official Docs

Check out our docs page on [Total TypeScript](https://totaltypescript.com/ts-reset)
