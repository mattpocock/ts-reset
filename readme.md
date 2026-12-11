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

## Working with coding agents

If your project already uses `ts-reset`, point your coding agent to the
declaration file that imports it. Note whether it imports the recommended
preset (`@total-typescript/ts-reset`), individual rules (such as
`@total-typescript/ts-reset/filter-boolean`), or both. These imports affect the
whole TypeScript project that includes the declaration file, so there's no need
to repeat them in application files.

For example, if `src/reset.d.ts` imports only the `filter-boolean` rule, you could
add this note to your project's `AGENTS.md`:

> `src/reset.d.ts` enables only the `filter-boolean` rule. The narrower type
> from `.filter(Boolean)` is already available in this TypeScript project. Don't
> add another `ts-reset` import or assume other rules are enabled. Run this
> project's usual type check after editing TypeScript.

## Official Docs

Check out our docs page on [Total TypeScript](https://totaltypescript.com/ts-reset)
