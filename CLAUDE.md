# Quetzal

Free interactive course that follows the French national programmes for CM2 and 6e. It is written for children who study at home outside France and for the adults beside them, many of whom speak Spanish and not French.

The course is independent. It belongs to no school, distance-learning provider or ministry, uses none of their names or branding, and never copies their materials: every lesson is written from the public official programmes.

Next.js App Router static site. French is the default edition, served at the root URLs. A Spanish edition of every page lives under `/es/`, with the same slugs and ids. Code identifiers, comments and these harness files are in English.

@AGENTS.md

## Commands

| Command                      | What it does                                                                 |
| ---------------------------- | ---------------------------------------------------------------------------- |
| `npm run dev -- --port 3210` | Dev server (also `.claude/launch.json`, configuration `quetzal-dev`)         |
| `npm run check`              | Prettier check, ESLint, `tsc --noEmit`, Vitest. Must pass before work ends   |
| `npm run format`             | Prettier write                                                               |
| `npm run lint`               | ESLint, including the local `conventions` rules                              |
| `npm run typecheck`          | `tsc --noEmit`                                                               |
| `npm test`                   | Vitest (`lib/**/*.test.ts`)                                                  |
| `npm run build`              | Static export to `out/`                                                      |
| `npm start`                  | Serves `out/` the way GitHub Pages does (`-p 3230`, `--base /ecole-quetzal`) |

## Deploy

The site is a static export (`output: 'export'` in `next.config.ts`). `.github/workflows/pages.yml` builds it, runs `npm run check` and publishes `out/` to GitHub Pages on every push to `main` and on demand from the Actions tab. The workflow sets `PAGES_BASE_PATH=/ecole-quetzal`; locally it is empty and the site lives at the root.

To try the Pages build before pushing:

```bash
PAGES_BASE_PATH=/ecole-quetzal npm run build && npm start -- --base /ecole-quetzal
```

## Layout

```
app/
  globals.css             theme tokens: subject colours, drawing inks, animation loops
  global-not-found.tsx    the bilingual 404; the two editions have separate root layouts
  (fr)/                   the French edition, a route group served at / (the default)
    layout.tsx, page.tsx  root layout (lang fr) and home page
    [niveau]/[matiere]/[lecon]/   level, subject and lesson pages, built from lib/catalog
    calcul-mental/ dictees/ redactions/ experiences/ laboratoire/
    evaluations/ revisions/ plan/ progres/ parents/ sources/
  es/                     the Spanish edition at /es/: the same routes, `locale='es'`
components/
  ui/                     vendored shadcn (base-luma). Do not restyle
  layout/                 shell, sidebar, mobile bar, footer, language switch, profile chip
  lesson/                 LessonView and the blocks a lesson is made of
  exercises/              ExerciseRun, ExerciseCard and one body per exercise kind
  visuals/                the static drawings (VisualView)
  labs/                   one component per lab, one host per lab group, LabHost
  controls/               LabStage, LabMission, SliderField, StepperField, StatRow, Reading…
  course/ home/ guides/ sources/ laboratory/ and one folder per tool
hooks/                    shared hooks; hooks/labs/ holds one hook per lab
lib/
  course/                 levels, subjects, colours, navigation
  i18n/                   Locale, Txt, tx(), UI strings of the shared kit, localizePath
  content/                the lesson schema, validation (courseIssues, partIssues) and every lesson:
    <level>/<subject>/<slug>/constants.ts      one lesson
    <level>/<subject>/partie-<n>/constants.ts  chapters of lessons, with a test
    <level>/<subject>/constants.ts             the subject: intro + parts
  catalog/                COURSES and the accessors pages use. Server code only
  exercises/              the eight exercise kinds: schema, grading, view-models
  visuals/                schema and geometry of the static drawings
  labs/                   schema of every lab's settings, groups, gallery, and one folder per lab
  progress/               the pupil's vault (profiles, stars, cards, marks) in localStorage
  guides/                 pages for the adults, one folder per guide
  sources/                every page the course cites, with the day it was read
  mental/ dictations/ writing/ experiments/ evaluations/ revisions/ plan/ dashboard/ laboratory/
eslint/conventions.mjs    the local lint plugin that enforces the architecture
scripts/serve-static.mjs  serves out/ under a base path
```

## Rules

The conventions live in `.claude/rules/`. ESLint enforces most of them, so `npm run lint` is the authority when a rule and the code disagree.

- @.claude/rules/code-style.md
- @.claude/rules/architecture.md
- @.claude/rules/lessons.md
- @.claude/rules/labs.md
- @.claude/rules/writing.md
- @.claude/rules/sources.md

## Skills and agents

| Skill                | Use it to                                                        |
| -------------------- | ---------------------------------------------------------------- |
| `/add-lesson`        | Write a new lesson as data and add it to its subject             |
| `/add-lab`           | Build an interactive lab and list it in the gallery              |
| `/add-guide`         | Write a guide for the adults, with its sources                   |
| `/refresh-facts`     | Re-check the programmes and rules the course cites               |
| `/review-copy`       | Edit French and Spanish text against the writing rule            |
| `/check-conventions` | Run the checks and fix what they report                          |
| `/humanizer`         | Edit English text: these harness files, commit messages, PR text |

| Agent                  | Role                                                           |
| ---------------------- | -------------------------------------------------------------- |
| `lesson-author`        | Writes the lessons of one part of a subject, in both languages |
| `lab-author`           | Builds the labs of one group                                   |
| `fact-checker`         | Checks answers, facts and citations; read-only on code         |
| `conventions-reviewer` | Reviews a change against the rules; read-only                  |
| `copy-editor`          | Edits French and Spanish copy without touching facts or code   |

Several `lesson-author` or `lab-author` agents can run at once because each owns its own files: a part of a subject, or a group of labs. Shared files (`lib/content/schema.ts`, `lib/labs/schema.ts`, `lib/i18n`, `lib/progress`, the kit components) change in a separate step, by one author.

## Things that are easy to get wrong

- Independence. Never name, quote, paraphrase closely or follow the structure of a commercial course, a textbook or a teacher's guide. Never write a real pupil's or parent's name. Example names in lessons are invented.
- Both editions say the same thing. A lesson is one data file with `{ fr, es }` text, so a fact changed in French is changed in Spanish in the same edit. In French, English and other language subjects, the material under study is a plain string and only the explanation is translated.
- The site is a static export. Server actions, `revalidate`, cookies and request-time route handlers do not work. Dynamic routes need `generateStaticParams` and `dynamicParams = false`, and `params` is a Promise.
- Components hold no logic. If you are about to write `useState`, a handler or a calculation in a `.tsx` file, it belongs in a hook or in `utils.ts`. The only inline function allowed is a `.map()` callback.
- Only server code imports `lib/catalog`. A client component gets the slice it needs as props; importing the catalogue in a `'use client'` file ships every lesson to every page.
- Rendering is deterministic. No `Math.random()`, `Date.now()` or `new Date()` on a render path: `seeded()` for shuffles, `useToday()` in render, `readToday()` in handlers.
- Every answer in an exercise is right, and the test proves the structure, not the truth. `courseIssues` catches a dangling option id; it cannot catch 7 × 8 = 54. Recompute numbers and reread grammar examples.
- A lab is built once its gallery card exists (`lib/labs/gallery/<group>/constants.ts`). Until then lessons show a "coming soon" card where the lab would be.
- Tailwind cannot see a class name built at run time. Keep full class strings in a constants file.
- French typography is applied by `tx()`: type plain spaces before `: ; ! ?` and plain apostrophes. Numbers shown to the pupil go through `lib/format`.
- What a pupil does is stored in the browser only (`quetzal:vault:v1`). There is no account and no server. A change to `lib/progress/schema.ts` must still read vaults saved by the previous version.
- Facts about programmes, exams and enrolment carry a source id from `lib/sources`, and a source is a page that was opened and read on the `accessed` date. Guides for adults say what was true on their `reviewed` date and who decides; they are not legal advice.
- `/humanizer` is third-party (blader/humanizer, MIT): the `skills` CLI copied it into `.claude/skills/humanizer/` and `skills-lock.json` pins it. Leave its files unedited and update it with `npx skills update humanizer`. On course copy use `/review-copy`, which applies this project's writing rule for French and Spanish.
