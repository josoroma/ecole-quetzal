# Quetzal

**Le CM2 et la 6e à la maison, en français et en espagnol.**
**CM2 y 6e en casa, en francés y en español.**

Quetzal is a free, interactive course that follows the French national programmes for CM2 (the last year of primary school) and 6e (the first year of secondary school). It is made for children who study at home outside France, and for the adults beside them, who often speak Spanish and not French.

Site: <https://josoroma.github.io/ecole-quetzal/> (French) · <https://josoroma.github.io/ecole-quetzal/es/> (Spanish)

## What is in it

- **Lessons** in mathematics, French, history-geography and civics, science and technology, English, and "learning to learn", each built around something to look at or handle, then practice with hints, then a quiz out of 20.
- **Labs**: fraction bars, a place-value chart, column operations and long division step by step, a clock, a conjugator, a sentence labeller, time lines, maps, an electric circuit, the water cycle, the Solar System, a programmable robot and more.
- **Tools**: one-minute mental arithmetic, dictations read aloud by the device and corrected word by word, a writing workshop, home experiments with cheap materials, evaluations by chapter, spaced review cards, a 36-week work plan, and a progress page.
- **Guides for adults**: organising the year, how children learn, how the French school system works, which programmes apply this year, and what entering 6e involves. Every rule and figure is tied to a source that was opened and read, with the date.

Everything a pupil does is stored in the browser of their device. There is no account, no server and no tracking. A backup file can be downloaded from the progress page.

## Independence

Quetzal is an independent project. It is not affiliated with, endorsed by or derived from any school, distance-learning provider or ministry. Lessons are original and written from the public official programmes, which are listed with links on the sources page. It is not a school and gives no diploma: families remain responsible for their child's enrolment and for the rules of the country they live in.

## Run it

A recent Node (the deploy workflow uses Node 26).

```bash
npm install
```

```bash
npm run dev -- --port 3210
```

```bash
npm run check
```

`npm run build` writes a static site to `out/`. `.github/workflows/pages.yml` publishes it to GitHub Pages on every push to `main`.

## How it is built

Next.js App Router (static export), React, TypeScript, Tailwind CSS, shadcn components, Jotai, Motion, Zod and Vitest. A lesson is a data file validated by a schema; one renderer draws every lesson in both languages. A local ESLint plugin enforces the architecture: thin components, logic in hooks and pure functions, one kind of thing per file.

`CLAUDE.md` and `.claude/` hold the conventions, skills and agents used to write and review the course with Claude Code:

| Path              | What it is                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------------- |
| `.claude/rules/`  | Code style, architecture, lessons, labs, writing, sources                                                     |
| `.claude/skills/` | `/add-lesson`, `/add-lab`, `/add-guide`, `/review-copy`, `/refresh-facts`, `/check-conventions`, `/humanizer` |
| `.claude/agents/` | `lesson-author`, `lab-author`, `fact-checker`, `conventions-reviewer`, `copy-editor`                          |

## Contributing

Corrections are welcome, above all a wrong answer, a mistake in French or Spanish, or a fact that has changed. Open an issue with the page address and what is wrong.

## Licence

No licence has been chosen yet, so for now all rights are reserved by the authors. The `humanizer` skill in `.claude/skills/humanizer/` is third-party (blader/humanizer, MIT).
