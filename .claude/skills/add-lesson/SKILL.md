---
name: add-lesson
description: Write a new lesson of the Quetzal course as a data file (sections, labs, practice, quiz, flashcards) in French and Spanish, and add it to its subject.
when_to_use: When asked to add a lesson, chapter or topic to a subject of CM2 or 6e, or to rebuild an existing lesson from scratch.
argument-hint: '<cm2|6e> <subject> <slug> "<title>"'
---

# Add a lesson

Target: `$ARGUMENTS`

Read `CLAUDE.md`, `.claude/rules/lessons.md`, `.claude/rules/writing.md` and `.claude/rules/sources.md` first. Then read `lib/content/cm2/mathematiques/fractions/constants.ts` from top to bottom: it is the reference lesson, and new lessons copy its structure, density and tone.

## 1. Place it in the programme

Find the official programme for the subject and level in `lib/sources/constants.ts` and open it. Note which class the notion belongs to: several notions moved between CM2 and 6e in the 2025 and 2026 texts. If the programme you need is not in `lib/sources`, add it as `sources.md` describes, after reading it.

Write two to five objectives a pupil can check ("Je sais comparer deux fractions"), in French and Spanish.

## 2. Plan the sections

Four to six sections. For each one decide what the pupil looks at or handles before deciding what the text says:

- a lab from `lib/labs/schema.ts`, with settings chosen for this lesson (the sentences of a `tagger`, the events of a `timeline`, the targets of a `number-line`);
- or a static drawing from `lib/visuals/schema.ts`, worked steps, a table, a text to read aloud;
- then one quick question (`check`).

If no existing lab fits the idea, use the nearest one and note the gap. A new lab is a separate job: `/add-lab`.

## 3. Write the file

`lib/content/<level>/<subject>/<slug>/constants.ts` exports one constant, `<LEVEL>_<SUBJECT>_<SLUG>`, typed `Lesson`.

- Text is `{ fr, es }`. A plain string means "the same in both editions": a French sentence under study, a number, an English word.
- Practice: 8 to 12 exercises of at least five kinds, with hints, easier first, ending on a short problem. Quiz: 6 to 8 exercises, different from practice, covering every objective. Flashcards: 5 to 8. Key points: 3 to 5. Terms: 3 to 8.
- Wrong options are the mistakes pupils really make.
- Ids are kebab-case and unique inside the lesson.

## 4. Add it to its subject

Add the lesson to a chapter of a part file, `lib/content/<level>/<subject>/partie-<n>/constants.ts`. A new part needs its ten-line test (copy `lib/content/cm2/mathematiques/partie-0/constants.test.ts`) and one line in the subject's `constants.ts`. A new subject file is added to `COURSES` in `lib/catalog/constants.ts`.

## 5. Check the answers yourself

The tests check structure. They cannot tell that an answer is wrong.

- Recompute every number, including the ones in hints and explanations.
- Check each grammar example against the rule the lesson states, and each conjugated form letter by letter.
- For history, geography and science, keep only what you are sure of. No invented dates, figures or quotations.

## 6. Check

```bash
npm run format
```

```bash
npm run check
```

Then open `http://localhost:3210/<level>/<subject>/<slug>` and `http://localhost:3210/es/<level>/<subject>/<slug>` and confirm:

- every lab responds and its challenges can be finished;
- practice and quiz run to the end, and the stars appear on the subject page;
- the page works at 375px with no sideways scroll, in light and dark themes, and the console is clean.

## 7. Review the copy

Run `/review-copy lib/content/<level>/<subject>/<slug>`.

## Done means

- `npm run check` passes.
- The lesson appears on the subject page, the home page, the work plan, the evaluations and the review cards of both editions without editing those pages.
- Both editions teach the same thing.
- Nothing names, quotes or follows a textbook or a commercial course.
