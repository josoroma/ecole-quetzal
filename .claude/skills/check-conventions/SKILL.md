---
name: check-conventions
description: Run the project's checks (Prettier, ESLint with the local conventions plugin, TypeScript, Vitest) and fix what they report without disabling rules.
when_to_use: Before calling any change done, when the checks fail, or when asked to lint, format, type-check or verify the code.
argument-hint: '[path]'
---

# Check conventions

Scope: `$ARGUMENTS` (default: the whole project).

```bash
npm run format
```

```bash
npm run check
```

`npm run check` runs Prettier, ESLint, `tsc --noEmit` and Vitest in that order and stops at the first failure. To see everything at once, run `npm run lint`, `npm run typecheck` and `npm test` separately.

## Fixing

Fix the code, not the rule. Never add `eslint-disable`, `@ts-ignore`, `any` or a non-null `!` to get past a check. The usual fixes:

| Report                                        | Fix                                                                                         |
| --------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `conventions/component-shape`                 | Move state, handlers and calculations to a hook or `utils.ts`; keep only `.map()` inline    |
| `conventions/hook-shape`                      | One hook per file, nothing else at module level; helpers go to `utils.ts`                   |
| `conventions/module-shape` (constants, utils) | `constants.ts` holds only `export const UPPER_SNAKE`; `utils.ts` only arrow functions       |
| A hook imported from a library in a component | Wrap it in a file under `hooks/`                                                            |
| `../../` import                               | Use the `@/` alias                                                                          |
| Default export                                | Named export; only Next's special files export default, as a named const on the last line   |
| A type error on a lesson file                 | The data does not fit `LessonSchema`: read the message path, it names the block or exercise |
| A failing part test                           | `partIssues` lists what is wrong: a dangling answer id, a repeated id, an unknown source id |

Then read the change for what the tools miss:

- text in one language only;
- a class name built at run time;
- `Math.random()`, `Date.now()` or `new Date()` on a render path;
- `lib/catalog` imported by a `'use client'` file;
- a layout that scrolls sideways at 375px;
- a clickable SVG shape with no keyboard handler or label.

Report what failed and what you changed. If a rule looks wrong for the case, describe the conflict and leave the decision to the user.
