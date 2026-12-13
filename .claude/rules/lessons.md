---
paths:
  - 'lib/content/**/*.ts'
  - 'lib/catalog/**/*.ts'
---

# Lessons

A lesson is data. `LessonView` draws it; nobody writes JSX for a lesson.

## Where a lesson lives

```
lib/content/<level>/<subject>/<slug>/constants.ts   export const CM2_MATHS_FRACTIONS: Lesson = {...}
lib/content/<level>/<subject>/partie-<n>/constants.ts   export const CM2_MATHEMATIQUES_PARTIE_1: Chapter[] (+ constants.test.ts)
lib/content/<level>/<subject>/constants.ts          export const CM2_MATHEMATIQUES: SubjectCourse = { chapters: [...parts] }
lib/catalog/constants.ts                            COURSES: every SubjectCourse, in menu order
```

- `<level>` is `cm2` or `6e`. `<subject>` is `mathematiques`, `francais`, `histoire-geo`, `sciences`, `anglais` or `methodologie`.
- The slug is French, kebab-case, and is the last segment of the URL in both editions. Do not rename a slug once pupils have progress stored under it.
- The constant is named `<LEVEL>_<SUBJECT>_<SLUG>` in upper snake case and typed `Lesson`. One lesson per file.
- `lib/content/cm2/mathematiques/fractions/constants.ts` is the reference lesson. Read it before writing another one.

## What a lesson contains (`lib/content/schema.ts`)

| Field        | Rule                                                                                       |
| ------------ | ------------------------------------------------------------------------------------------ |
| `title`      | What the pupil will do, not a label                                                        |
| `summary`    | One or two sentences, addressed to the pupil                                               |
| `minutes`    | 10 to 60: reading, labs and exercises together                                             |
| `objectives` | 2 to 5 statements starting with "Je sais…" / "Sé…"                                         |
| `programme`  | 1 to 4 ids from `lib/sources/constants.ts`: the official text the lesson follows           |
| `sections`   | 3 to 7. Each has a kebab-case `id`, a title and 1 to 10 blocks                             |
| `keyPoints`  | 3 to 6 sentences the pupil should be able to say again                                     |
| `terms`      | Up to 10 words with a definition a ten-year-old understands                                |
| `practice`   | 6 to 14 exercises with hints, easier first. Two tries each                                 |
| `quiz`       | 5 to 8 exercises, no hints, one try. Marked out of 20. Different questions from `practice` |
| `flashcards` | 4 to 8 question/answer pairs for spaced review. Short enough to answer aloud               |

Blocks: `text`, `list`, `callout` (tones `idee`, `attention`, `astuce`, `methode`, `exemple`, `culture`), `steps` (a worked example uncovered one step at a time), `table`, `visual`, `lab`, `check` (one question before reading on), `reading` (a text in French or English that can be read aloud, with a glossary).

`text` and `callout` bodies understand `**gras**`, `*italique*` and a blank line between paragraphs. Nothing else: no lists, links or headings inside a string.

Exercise kinds: `choice`, `multi`, `truefalse`, `input` (`number`, `text`, `exact`), `order` (`liste` or `ligne`), `match`, `classify`, `cloze`. Every exercise has an `explanation` that says why, shown after the answer whether it was right or wrong. In `practice`, give a `hint` that points at the method and never contains the answer.

## How a lesson teaches

- Start from a situation a child knows (sharing, a trip, a recipe, a game), then name the idea. Rule after example.
- One new idea per section. A section is text, then something to look at or handle, then a question.
- **Every lesson has at least one `lab`** (a lesson built around a text may have a `reading` instead), and most sections have a `visual`, a `lab` or `steps`. The pupils this course is built for learn by seeing and handling.
- Put a `check` after an idea that is easy to misread. Name the classic mistake in a `callout` with tone `attention`.
- `practice` mixes kinds and goes from recognising, to doing, to a short problem. The last one or two exercises are word problems.
- `quiz` covers every objective at least once.
- Wrong options in a `choice` are the mistakes pupils really make (adding denominators, confusing COD and attribut), not noise.
- A typed answer (`input`) accepts every correct spelling of the answer in `answers`. Number answers accept a comma or a point.
- Content follows the official programme named in `programme`. If a notion belongs to the next class, say so in a `callout` instead of teaching it.

## Both editions

Every reader-facing string is a `Txt`. Write `{ fr, es }` whenever the text is prose.

- In **French subjects taught in French** (français, the French sentences of any exercise), the material under study stays French in both editions: a plain string. The Spanish edition explains in Spanish and keeps French terms in italics with the Spanish word once: `el *numérateur* (numerador)`.
- **English** lessons keep the English as plain strings and explain in French or Spanish.
- Numbers use a decimal comma in both editions (`0,75`). Write them as text in the string; in data fields they are numbers.
- The two editions say the same thing. A fact, a number or an answer changed in one is changed in the other.

## Checks

`npm test` validates every course: the schema, answers that point to an existing option, cloze gaps that match in both languages, unique ids, lab settings, and that each `programme` id exists. A lesson that fails does not ship. While writing one subject, run its own test file:

```bash
npx vitest run lib/content/cm2/mathematiques
```

## Adding a lesson

1. Write `lib/content/<level>/<subject>/<slug>/constants.ts`.
2. Add it to a chapter in a part file, `lib/content/<level>/<subject>/partie-<n>/constants.ts`. Parts exist so several authors can write one subject without editing the same file; each has a ten-line test that calls `partIssues`.
3. A new part is spread into the subject's `chapters`; a new subject file is added to `COURSES` in `lib/catalog/constants.ts`.
4. `npm run check`, then open the lesson in both editions and do every exercise once.
