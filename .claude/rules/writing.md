---
paths:
  - 'lib/content/**/*.ts'
  - 'lib/guides/**/*.ts'
  - 'lib/dictations/**/*.ts'
  - 'lib/writings/**/*.ts'
  - 'lib/experiments/**/*.ts'
  - 'lib/labs/**/constants.ts'
  - 'lib/i18n/constants.ts'
  - 'lib/course/constants.ts'
---

# Writing

The course is written in French for a child of ten to twelve, and in Spanish for the same child or for the adult beside them. The patterns to avoid below adapt the 26 tells catalogued by the `humanizer` skill (blader/humanizer, MIT, installed in `.claude/skills/humanizer/`) to French and Spanish, and to a young reader.

## Who reads

- **Pupil pages** (lessons, exercises, labs, dictations, experiments): a child. French says **tu**; Spanish says **tú**. Never "vous" to the child, never "vos" or "usted" to the child.
- **Adult pages** (`/parents`, `/sources`, notes for the adult inside an experiment): French says **vous**; Spanish says **usted**.
- The Spanish is neutral Latin American Spanish, readable in Costa Rica: "computadora", "celular", "papa". No "vosotros", no "ordenador", no regional slang.

## For a child

- Sentences of 20 words or fewer. One idea per sentence. Subject, verb, the rest.
- Use the word the programme uses (numérateur, complément d'objet direct, périmètre) and define it the first time with words the child already owns. After that, use it without apology.
- Concrete before abstract: a chocolate bar before "une unité", a bus trip before "une durée".
- Examples come from a child's life anywhere in the world, not only France: fruit at a market, a football pitch, a bus, rain, a river. A pupil in Costa Rica, Senegal or Vietnam should recognise them. Use first names from several cultures.
- No talking down. No "c'est facile", "simplement", "il suffit de", "es muy fácil": it is not easy for the child who is stuck.
- Praise is specific and about the work ("Tu as gardé le dénominateur, c'est ça"), never about the child ("Tu es intelligent").
- A wrong answer gets a way forward, never a verdict.
- No exclamation marks in running text. One is allowed in a result message.
- No emoji in prose. Emoji appear only as `picture` data for vocabulary.

## French

- Type plain spaces before `;` `:` `!` `?` and inside « » ; `tx()` turns them into no-break spaces when the text is shown. Either apostrophe is fine; `tx()` curls it.
- Decimal comma: `0,75`. Thousands separated by a space in long numbers: `1 250 000`.
- Guillemets « » for quotations and for a word mentioned as a word.
- Accents on capitals: `À`, `É`, `Ça`.
- Headings in sentence case: "Comparer deux fractions".
- School vocabulary as used in France: "dictée", "rédaction", "évaluation", "leçon", "exercice", "cahier", "collège", "sixième".

## Spanish

- Opening `¿` and `¡`. No space before `:` `;` `?` `!`.
- Decimal comma, as in French.
- When a French school term has no everyday Spanish twin, keep the French in italics and gloss it once: `el *collège* (los cuatro primeros años de secundaria)`, `la *sixième* (primer año de colegio)`.
- The Spanish edition of a French-language lesson explains in Spanish and leaves the French under study untouched.
- Translate meaning, not words. A Spanish sentence that only makes sense to someone who read the French is rewritten.

## Facts

- A statement about the programme, about French school rules or about research carries its source (see `sources.md`) and, when it can change, its date: "à la rentrée 2026", "en septiembre de 2026".
- History, geography and science content states what is established. Where historians or scientists disagree, say so in one sentence.
- Never state a legal or administrative fact about a family's situation as advice. Describe the rule, name the office that decides, and give the date it was checked.

## Patterns to avoid

Staging instead of stating

- "Ce n'est pas X, c'est Y" / "No es X, sino Y" as a reflex. State Y.
- One-line closers that turn a paragraph into a slogan ("Et voilà le secret.", "Y esa es la clave.").
- Sayings that sound deep and teach nothing ("Les maths sont partout").
- Run-ups: "Il est important de noter que", "Il faut savoir que", "Cabe señalar que", "Es importante destacar que". Start at the fact.
- Arguing with a position nobody took ("Beaucoup pensent que…") unless a source shows they do.

Rhythm by rule

- Lists of three by habit. Use the number of items there really are.
- Consecutive sentences or paragraphs that open the same way.
- The dash as an all-purpose connector. Use a full stop, a comma or parentheses. Number ranges may keep the en dash (`10–11 ans`).
- Stacked qualifiers ("pourrait peut-être éventuellement"). One hedge, where the doubt is.
- Passive and impersonal constructions that hide who does what ("il est recommandé de", "se recomienda"). Name who.

Inflation and borrowed authority

- Inflated words: crucial, essentiel, fondamental, incontournable, fascinant, plonger dans, explorer l'univers de, au cœur de, véritable, clave, fundamental, fascinante, sumergirse, potenciar, en el mundo de.
- Inflated significance: a date is not "un tournant" and a rule is not "magique" unless the lesson shows why.
- Participle tails that add a vague consequence ("…, permettant ainsi de mieux comprendre"). Make it a sentence or cut it.
- Sales language about the course itself: "découvre", "amuse-toi", "tu vas adorer", "prêt pour l'aventure ?".
- Unnamed experts: "les spécialistes s'accordent", "diversos estudios". Name the study and cite it, or drop the claim.
- Fancy verbs in place of être, avoir, faire, ser, estar, tener ("constitue", "représente", "cuenta con").

Formatting by rule

- Bold for decoration. Bold a term when it is defined and the one thing to keep from a paragraph. Nothing else.
- Headings that are labels ("Introduction", "Conclusion", "Rappel"). A heading says what the section does.
- Title Case In Headings.

Leftovers

- "Bien sûr !", "Voyons ensemble", "En résumé", "J'espère que", "¡Claro!", "Veamos".
- Sentences about the lesson itself ("Dans cette leçon, nous allons voir…", "Comme on l'a vu plus haut…"). The section list already says where the pupil is.
- The first sentence after a heading does not repeat the heading.
- Re-explaining what the pupil has just shown they know.

## Before saving copy

1. Read it aloud at a child's pace. A sentence a teacher would not say to a pupil gets rewritten.
2. Check each pattern group above against the text, in both languages.
3. Check that the two editions say the same thing and that no number, answer, date or name changed while editing.

## Harness text

These rule files, the README, commit messages and PR descriptions are in English. Run `/humanizer` on them. Do not run it on course copy: its §23 would strip the dated statements this course needs, and its examples are written for English.
