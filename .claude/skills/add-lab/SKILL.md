---
name: add-lab
description: Build an interactive lab for the Quetzal course (settings schema, pure logic with tests, hook, SVG component), wire it into its host and list it in the gallery.
when_to_use: When asked to add or rebuild a lab, simulator, manipulative or interactive drawing, or when a lesson needs something to handle that no existing lab offers.
argument-hint: '<lab-id> [group]'
---

# Add a lab

Target: `$ARGUMENTS`

Read `CLAUDE.md`, `.claude/rules/labs.md` and `.claude/rules/architecture.md` first. Then read the reference lab, all six files: `lib/labs/fraction-bars/{constants,types,utils,utils.test}.ts`, `hooks/labs/use-fraction-bars-lab.ts`, `components/labs/fraction-bars-lab.tsx`.

## 1. Decide what the pupil does

One sentence: "The pupil drags the hands and reads the time." If the sentence is "the pupil watches", it is an animation, not a lab; make it a `visual` instead.

Decide the challenges: several, with a clear end, getting harder. Decide what the lab says when the pupil is wrong: it names what to look at.

## 2. Settings

Add `<Name>LabSchema` to `lib/labs/schema.ts` and to the `LabSpecSchema` union. Settings are what a lesson chooses: a mode, a range, the sentences or events to work on. Keep them few. If a lesson can pass settings that make no sense together, add the check to `labIssues` in `lib/content/utils.ts`.

Add the id to a group in `lib/labs/constants.ts`.

## 3. Logic first

`lib/labs/<id>/`:

- `constants.ts` — geometry, challenge lists, and every string the pupil reads as `<ID>_TEXT` (`{ fr, es }`).
- `types.ts` — the state and the view-model.
- `utils.ts` — `initial<Name>(spec)` and `build<Name>(spec, state, locale, update)`, which returns everything the component draws, handlers included. Pure functions only; random choices come from `seeded()`.
- `utils.test.ts` — the rules (what counts as right), the state transitions, and the geometry (every coordinate inside the `viewBox`).

## 4. Hook and component

`hooks/labs/use-<id>-lab.ts` holds the state and calls `build<Name>`. A timer or a pointer drag gets its own hook file.

`components/labs/<id>-lab.tsx` draws: `LabMission`, `LabStage` with the SVG, controls from `components/controls`, `StatRow`, `Reading`. No `useState`, no inline handlers, no calculations.

- SVG shapes that act as buttons get `role='button'`, `tabIndex={0}`, an `aria-label` and `onKeyDown={keyActivate(handler)}`.
- Whatever dragging does, a button or a stepper does too.
- Colours are theme classes written in full.
- Movement shows how the thing works; nothing essential depends on it.

## 5. Wire it

- One line in `components/labs/<group>-lab-host.tsx`.
- At least one card in `lib/labs/gallery/<group>/constants.ts`, one per mode when the lab has modes. The card is what marks the lab as built.

## 6. Check

```bash
npm run format
```

```bash
npm run check
```

Open `http://localhost:3210/laboratoire/<id>` and the Spanish page, and try it as a child would: on a 375px screen, with a finger, without reading the instructions first. Finish every challenge. Try the keyboard. Switch the theme.

## Done means

- `npm run check` passes and the lab's tests cover its rules.
- A ten-year-old can tell what to do within a few seconds.
- The lab works at 375px, with the keyboard, in both themes and both languages.
- Facts shown (dates, sizes, science) are right.
