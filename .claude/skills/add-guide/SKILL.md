---
name: add-guide
description: Write a guide for the adults who accompany a pupil (organisation, how children learn, the French school system, entering 6e) in French and Spanish, with every rule and figure tied to a source that was read.
when_to_use: When asked to add or update parent materials, a guide for families or volunteers, or an explanation of French schooling rules.
argument-hint: '<slug> "<title>"'
---

# Add a guide

Target: `$ARGUMENTS`

Read `CLAUDE.md`, `.claude/rules/writing.md` (the part about adults) and `.claude/rules/sources.md` first, then one existing guide in `lib/guides/` and `lib/guides/schema.ts`.

## 1. Read before writing

A guide states rules, dates and research results that a family may act on. Open each page you intend to cite and read it. Prefer the primary source: the official text, the public body's own page, the study. Add each one to `lib/sources` with its `published` and `accessed` dates and a note saying what was read there.

Read public pages only. No sign-ins, no forms, and no personal or project details sent to any site.

If a rule cannot be confirmed, the guide says so and names who can answer (the school, the consulate, the education office, the public distance-teaching operator).

## 2. Write

`lib/guides/<slug>/constants.ts` exports `GUIDE_<SLUG>: Guide`, and `lib/guides/constants.ts` lists it in `GUIDES`.

- The reader may never have seen a French school and may read no French. French edition: "vous". Spanish edition: "usted", neutral Latin American Spanish. French school words stay in French and are explained once.
- Say what to do on Monday. Short sections, a table or steps where they help, six to twelve minutes of reading.
- State an equivalence with another country's grades only if a source supports it; otherwise describe by the child's age.
- No pressure, no guilt, no promise of results. Families with little money, time or French are the first readers.
- `reviewed` is the day the facts were checked. `actions` are two to seven things to do this week.
- Name no commercial provider. Public bodies are named when a source is cited.

## 3. Check

```bash
npm run format
```

```bash
npm run check
```

Open `/parents/<slug>` in both editions. Then run `/review-copy lib/guides/<slug>`.

## Done means

- Every rule, date, figure and research result has a source id, and every source was opened on its `accessed` date.
- The guide says it is information as of its `reviewed` date and not legal advice.
- Both editions say the same thing.
