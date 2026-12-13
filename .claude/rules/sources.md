---
paths:
  - 'lib/sources/**/*.ts'
  - 'lib/content/**/*.ts'
  - 'lib/guides/**/*.ts'
---

# Sources

The course follows the French national programmes and says which text each lesson follows. Parents can check every claim.

## The list

`lib/sources/constants.ts` holds every source once:

```ts
{
  id: 'maths-cycle3-2025',
  short: 'Maths cycle 3 (2025)',
  title: 'Programme de mathématiques pour le cycle 3',
  publisher: 'Ministère de l’Éducation nationale, BO n° 16 du 17 avril 2025, annexe 2',
  url: 'https://www.education.gouv.fr/…',
  published: '2025-04-16',
  accessed: '2026-12-12',
  group: 'programmes',
  note: { fr: '…', es: '…' },
}
```

- `group` is `programmes` (official programme texts), `cadre` (rules about schooling: enrolment, distance teaching, exams), `recherche` (studies on learning) or `donnees` (statistics).
- `accessed` is the day someone opened the page and read it. A source nobody opened is not added.
- `title` stays in the language of the document. `note` is bilingual and says what was read there or what the caveat is.

## Rules

- A lesson's `programme` field lists the ids of the official texts it follows. The lesson page shows them at the bottom.
- A guide for adults cites a source for every figure, rule and research finding, by id.
- Prefer the primary text: the programme published in the Bulletin officiel, the page of service-public.gouv.fr, the journal article. A news article or a parents' forum is not a source for a rule.
- A page that could not be opened is not cited, even when a search result shows its content. Say what is not confirmed instead.
- Never copy text from a commercial course, a textbook or a teaching guide. Lessons are written from the programme, in our own words and with our own examples. A short literary extract is used only when the work is in the public domain, with its author and date in `credit`.
- This course is independent. Do not name or imply a link with any school, distance-learning provider or ministry, and do not use their logos or product names.

## When the programmes change

French programmes are being replaced subject by subject. On 2026-12-12:

- Français and mathématiques: 2025 texts, in force in 6e since September 2025 and in CM2 since September 2026.
- EMC: 2024 text.
- Histoire-géographie, sciences et technologie, langues vivantes in CM2: the consolidated 2023 text until June 2027; new texts (2026) apply from September 2027. The same new texts reach 6e in September 2027.

`COURSE_REVIEWED` in `lib/course/constants.ts` is the day this was last checked. `/refresh-facts` re-reads the calendar and lists the lessons to revise.
