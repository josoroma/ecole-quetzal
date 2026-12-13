# Code style

Prettier and ESLint enforce this file. Run `npm run format` instead of formatting by hand.

## Formatting

- 2-space indentation, single quotes (JSX attributes too), trailing commas, no semicolons, 80 columns.
- Tailwind classes are sorted by `prettier-plugin-tailwindcss`. Do not reorder them manually.

## Imports

- Always import through the `@/` alias: `@/app/...`, `@/components/...`, `@/hooks/...`, `@/lib/...`.
- A relative import may go up one level at most. `../../` is a lint error. In practice use `@/` everywhere so a file can move without edits.
- Type-only imports use `import type`.
- Order: external packages, blank line, `@/` imports. Within a group, alphabetical by path.

```ts
import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import type { LabSpecOf } from '@/lib/labs/types'
```

## Exports

- Named exports only.
- `export default` is allowed only in Next's special files: `page.tsx`, `layout.tsx`, `global-not-found.tsx` and the other files Next loads by name.
- In those files, declare a named const arrow function and export it on the last line:

```tsx
const HomePage = () => <HomeView lessons={allLessonRefs()} locale='fr' />

export default HomePage
```

- No barrel files (`index.ts` re-exports). Import from the file that defines the thing.

## TypeScript

- `strict` is on. No `any`, no non-null `!` on values that can really be missing; narrow instead.
- Prefer `type` aliases. Use unions of string literals instead of enums.
- Derive types from data or from a Zod schema where it avoids repetition: `LabSpecOf<'clock'>`, `Extract<Block, { kind: 'steps' }>`.
- Comments explain why, in English, and are short. Do not narrate what the code already says.
