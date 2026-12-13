---
name: review-copy
description: Edit the French and Spanish text of a lesson, a lab, a tool or a guide so it reads as written by a teacher for a child (or by a person for a parent), removing the stock patterns of machine-written text without changing any fact, answer or citation.
when_to_use: When asked to review, edit, polish, humanize or proofread course text, or after writing or changing a lesson's or guide's text.
argument-hint: '<path>'
---

# Review copy

Target: `$ARGUMENTS`

The rule is `.claude/rules/writing.md`. Its pattern list adapts the `humanizer` skill (blader/humanizer, MIT) to French and Spanish written for children and their parents. That skill is installed in `.claude/skills/humanizer/`, and its catalogue is the longer reference. This project's rule wins where they differ:

- A lesson for a ten-year-old repeats on purpose, uses short sentences and addresses the pupil directly. Do not "vary" a rule the pupil must memorise word for word.
- Dated statements stay ("au 12 décembre 2026"): `sources.md` requires them.
- Number ranges keep their en dash.

## What to edit

Reader-facing strings only: `{ fr, es }` text in `constants.ts` files under `lib/content`, `lib/labs`, `lib/guides` and the tool folders, and `UI` in `lib/i18n/constants.ts`.

Do not touch code, ids, class names, URLs, source records, numbers, dates, exercise answers, or French and English sentences that are the material under study (a dictation, a sentence to analyse, a dialogue).

## Process

1. **Snapshot the facts.** List every number, date, name, rule and answer in the target. This is the list you check against at the end.
2. **Mark the tells** in each language, from the rule: staged contrasts ("ce n'est pas… c'est"), slogans, run-ups ("il est important de noter que"), habitual triads, repeated openings, dash connectors, stacked hedges, inflated words, false enthusiasm, sentences about the lesson itself, re-explaining what was just said.
3. **Rewrite the sentence, not the word.** Removing a tell usually means stating the fact it was dressing up.
4. **Check the voice.** To a pupil: "tu" in French, "tú" in Spanish, concrete, warm, no baby talk. To adults: "vous" and "usted". Spanish is neutral Latin American and a real translation, not French word order with Spanish words.
5. **Check the level.** A word a ten-year-old does not know is either explained or replaced. One idea per sentence in definitions and instructions.
6. **Check the French.** Agreements, accents, hyphens, elisions. Plain spaces before `: ; ! ?` and plain apostrophes are right in the source: `tx()` sets the typography.
7. **Compare with the snapshot.** Every fact and answer is still there, unchanged. Both languages still say the same thing.
8. **Read it aloud** once in each language. Anything a teacher would not say to a child gets another pass.

## Limits

- Do not make the text chattier, and do not add jokes, opinions or anecdotes that were not there.
- Do not shorten an explanation a beginner needs. Cut filler, keep steps.
- Do not translate the material under study.

```bash
npm run format
```

```bash
npm run check
```

Report what changed by pattern group, with two or three before/after examples in each language, and confirm the fact snapshot matched.
