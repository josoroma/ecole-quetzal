---
paths:
  - 'app/**/*.{ts,tsx}'
  - 'components/**/*.{ts,tsx}'
  - 'hooks/**/*.ts'
  - 'lib/**/*.ts'
---

# Architecture

The local ESLint plugin (`eslint/conventions.mjs`) enforces everything marked **lint**.

## Files

**lint** — Files and folders are kebab-case. Inside `app/**` a file is a Next special file. Everything else lives in `components/`, `hooks/` or `lib/<area>/`, and a `lib/<area>/` folder holds only these module files:

| File           | Holds                     | Shape (**lint**)                                                                                      |
| -------------- | ------------------------- | ----------------------------------------------------------------------------------------------------- |
| `constants.ts` | Data and configuration    | Only `export const UPPER_SNAKE = <value>`; no functions                                               |
| `types.ts`     | Types and component props | Only `export type` / `export interface`                                                               |
| `utils.ts`     | Pure functions            | Only `export const camelCase = (...) => ...`                                                          |
| `schema.ts`    | Zod schemas               | `export const <Name>Schema = z.object({...})` and `export type <Name> = z.infer<typeof <Name>Schema>` |
| `atoms.ts`     | Jotai atoms               | Only `export const <name>Atom = ...`                                                                  |

- Components live in `components/<area>/`. **lint** — kebab-case file, PascalCase export, one component per file, file name matches the export (`fraction-bars-lab.tsx` exports `FractionBarsLab`).
- Hooks live in `hooks/` (lab hooks in `hooks/labs/`). **lint** — file `use-thing.ts` exports exactly `useThing`, and nothing else sits at module level.
- Tests sit next to the file they test: `utils.test.ts`.

## The two editions

French is the default edition, served at `/` from the route group `app/(fr)`. Spanish is served at `/es/` from `app/es`. Each has its own root layout (`lang` differs). The slugs are French in both.

- A page file is thin: it reads data on the server and renders one shared component with `locale='fr'` or `locale='es'`. The two page files of a route differ only in that prop.
- Text that differs by edition is a `Txt`: `string | { fr: string; es: string }`. A plain string means "the same in both": a French sentence under study, a number, an English word. Read it with `tx(text, locale)` from `lib/i18n/utils`, which also applies French typography.
- Server components take `locale` as a prop. Client components read it with `useLocale()`.
- Strings of the shared kit are in `UI` (`lib/i18n/constants.ts`). A feature keeps its own strings in its `lib/<area>/constants.ts` as a record of `{ fr, es }`.
- Internal links go through `localizePath(path, locale)`.

## Components

**lint** — a component file contains imports, an optional `'use client'`, and one export:

```tsx
export const SubjectBadge = ({ subject, locale }: SubjectBadgeProps) => (
  <span className={SUBJECT_STYLES[subject].text}>
    {tx(SUBJECTS[subject].short, locale)}
  </span>
)
```

- Const arrow function, props destructured in the signature, props type imported from a `types.ts` (no inline `{ ... }` type literal).
- No state, effects, handlers, calculations, type declarations or constants in the file.
- The body may bind the result of a hook or a named helper, then return JSX. Nothing else:

```tsx
export const FractionBarsLab = ({ spec }: LabProps<'fraction-bars'>) => {
  const lab = useFractionBarsLab(spec)

  return <LabStage>…</LabStage>
}
```

- The only inline function allowed is the callback of `.map()` in JSX. Handlers arrive already bound from the hook: the hook returns `onNext`, or items that each carry their own `onPick`. A `.filter()` belongs in `utils.ts`.
- Hooks are imported only from a `hooks/` folder. Calling `useState`, `useAtom` or any library hook directly in a component is a lint error; wrap it in a hook file.
- Not `async`. Pages may be `async` to await `params`; components are not.
- Add `'use client'` only to a component that calls a hook or passes event handlers.

## Hooks

- One hook per file; it owns state, effects and handlers and returns a view-model the component can render without thinking.
- Pure computation goes to `utils.ts` and the hook calls it. The usual shape is `buildThing(spec, state, locale, setState)` in `utils.ts`, tested without React, and a three-line hook around it.

## Server and client

- The site is a static export for GitHub Pages: nothing runs on a server when a reader visits. No server actions, `revalidate`, cookies or request-time handlers.
- Dynamic routes export `generateStaticParams` and `dynamicParams = false`, and `await params` (it is a Promise in this Next version).
- `lib/catalog` (every course's data) is imported by server code only. A client component receives the lesson, the exercises or a list of `LessonRef` as props. Importing `lib/catalog` from a `'use client'` file ships the whole course to every page.
- Server components cannot pass functions to client components. Pass data.
- Per-pupil state lives in one Jotai atom, `vaultAtom` (`lib/progress/atoms.ts`, `localStorage` key `quetzal:vault:v1`), read and written through hooks. Nothing leaves the device.
- Rendering must be deterministic: no `Math.random()`, `Date.now()` or `new Date()` during render. Use `seeded()` from `lib/random/utils` for shuffles, `useToday()` for the date in render, and `readToday()` inside event handlers.

## Shared kit

Reuse before writing new UI.

- Lesson frame: `LessonView` draws a whole lesson from data. Pieces: `LessonSection`, `RichText`, `Callout`, `KeyPoints`, `FigureFrame`, `StepsBlock`, `TableBlock`, `ReadingBlock`, `TermList`, `Stars`, `PageHero`, `Reveal`.
- Exercises: `ExerciseRun` (a series with a result) and `ExerciseCard` (one question). All eight kinds are graded by `lib/exercises/utils.ts`.
- Visuals: `VisualView` draws the fourteen static drawings of `lib/visuals/schema.ts`.
- Labs: `LabHost` draws any lab of `lib/labs/schema.ts`. See `labs.md`.
- Controls for labs: `LabStage`, `LabMission`, `ControlGrid`, `SliderField`, `StepperField`, `ChoiceField`, `SelectField`, `StatRow`, `Reading`.
- Speech: `useSpeech(language)` reads text aloud with the device's voices.
- Formatting: `formatNumber`, `formatGrade`, `formatPercent`, `formatDate`, `formatMinutes` in `lib/format/utils`. Never `toFixed` or `toLocaleString` in a component.
- The quetzal: `<Mascot mood tone />`.

Do not edit `components/ui/**` to restyle it; those files are vendored from shadcn. Compose them instead.

## Styling

- Tailwind v4 utilities with the theme tokens in `app/globals.css`. Subject colours: `maths`, `francais`, `histoire`, `sciences`, `anglais`, `methodo`. Feedback: `good`, `bad`, `warn`, `signal`. Drawing inks: `sky`, `water`, `sun`, `leaf`, `soil`, `fire`, `stone`, `snow`, `night`, `ruby`, `jade`. No hex colours, no inline `style` except for computed geometry.
- A class name built at run time is invisible to Tailwind. Keep full class strings in a constants file (`SUBJECT_STYLES`, `ITEM_STYLES`).
- Layouts must work at 375px. Wide content scrolls inside its own container (`overflow-x-auto`); the page never scrolls sideways. Touch targets are at least 40px.
- Motion uses `motion/react` with the presets in `lib/motion/constants`, or the CSS loops in `globals.css` (`anim-float`, `anim-sway`, `anim-spin-slow`, `anim-pulse-soft`, `anim-dash`, `anim-blink`, `anim-rise`, `anim-fall`). Animation shows how something works or rewards an answer; content stays readable with reduced motion and before JavaScript loads.
- An element that acts as a button without being one (an SVG shape) gets `role='button'`, `tabIndex={0}`, an `aria-label`, and `onKeyDown={keyActivate(handler)}` from `lib/controls/utils`.
