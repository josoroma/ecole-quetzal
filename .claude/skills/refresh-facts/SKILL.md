---
name: refresh-facts
description: Re-check the official programmes, schooling rules, exam dates and research the course cites against their sources, and update what changed with new access dates.
when_to_use: When asked to update, verify or audit the facts, programmes, sources or citations of the course, when a programme or a rule is known to have changed, or before a new school year.
argument-hint: '[programmes | guides | all]'
---

# Refresh facts

Scope: `$ARGUMENTS` (default: all).

Read `.claude/rules/sources.md` first.

## 1. Inventory

List every entry of `lib/sources` (`constants.ts` and the files in its subfolders) and what depends on it: the lessons whose `programme` names it, the guides whose `sources` name it, and sentences with a date phrase ("à la rentrée 2027", "au 12 décembre 2026").

Sort by how fast the fact goes stale:

1. The calendar of programme changes: which text applies to which class in which school year.
2. Enrolment and exam rules (entering 6e from home teaching, national assessments, the brevet).
3. Rules about schooling from abroad and in the host country.
4. Weekly hours and assessment scales.
5. Research on learning (rarely changes; confirm the link still works).

## 2. Verify

Open each source URL and read it. Read public pages only: no sign-ins, no forms, no accounts, and send no personal or project details to any site.

For each fact record one of:

- **Unchanged** — update `accessed`.
- **Changed** — update the value everywhere it appears, plus `published` and `accessed`. Check the surrounding sentence in both languages.
- **Source gone or unreadable** — find the primary source's new address. If none can be read, remove the claim or say in the text that it could not be confirmed and who can answer.
- **Contradicted** — two reliable sources disagree. Keep the primary one and note the conflict in `note`.

Do not add a URL you did not open. Do not state a rule from memory.

## 3. Update

- A programme change can move a notion from one class to another. List the lessons the change touches and say for each whether it moves, changes or stays. Moving a lesson is a separate, visible change; do not do it silently.
- Update guides in both languages, their `reviewed` date, and `COURSE_REVIEWED` in `lib/course/constants.ts` when the whole course was reviewed.
- If a change alters what a family should do (a new exam rule, a new deadline), rewrite the section instead of patching a date.

## 4. Report

Finish with a table for the user: fact, old value, new value, source, date read. List separately what could not be verified and what was removed. Then run:

```bash
npm run check
```
