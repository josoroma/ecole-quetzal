---
paths:
  - 'components/labs/**/*.tsx'
  - 'hooks/labs/**/*.ts'
  - 'lib/labs/**/*.ts'
---

# Labs

A lab is an interactive drawing a pupil handles: fraction bars, a clock, a circuit. Lessons place one with a `lab` block; `/laboratoire` lists them all.

## The contract

`lib/labs/schema.ts` defines every lab as a Zod object with an `id` and its settings. A lesson can only ask for what the schema allows, and a lab can only read what the schema gives. Change a schema and both sides must follow, so add optional fields rather than changing existing ones.

## Files of one lab

```
lib/labs/<id>/constants.ts     sizes, data, and <ID>_TEXT: every string as { fr, es }
lib/labs/<id>/types.ts         state and view-model types
lib/labs/<id>/utils.ts         initial<Name>(), build<Name>(spec, state, locale, update): the view-model, handlers bound
lib/labs/<id>/utils.test.ts    the maths and the rules, without React
hooks/labs/use-<id>-lab.ts     useState + useLocale + build<Name>; nothing else
components/labs/<id>-lab.tsx   export const <Name>Lab = ({ spec }: LabProps<'<id>'>) => …
```

Then add one line to the lab's host (`components/labs/<group>-lab-host.tsx`, groups in `lib/labs/constants.ts`) and at least one card to the group's gallery list in `lib/labs/gallery/<group>/constants.ts`. The gallery card is what marks the lab as built: until an id appears there, lessons show a "coming soon" card in its place.

`fraction-bars` is the reference lab. Read its six files first.

## What a lab looks like

The component returns a fragment that sits inside a `FigureFrame`:

1. `LabMission` — a challenge with a clear end ("Colorie 3/4"), a done state, and a button for the next one. Most labs have several challenges that get harder. A lab with nothing to achieve is a picture.
2. `LabStage` — the SVG. `viewBox` set, `className='h-auto w-full max-w-…'`, drawn with theme classes (`fill-maths`, `stroke-foreground/60`, the ink tokens). No hex colours.
3. Controls — `StepperField` for small whole numbers, `SliderField` for ranges, `ChoiceField` for modes, buttons inside the SVG for direct handling.
4. `StatRow` — the numbers that change, formatted with `lib/format`.
5. `Reading` — one or two sentences that say what the pupil is seeing. This is where the idea is put into words.

## Rules

- Direct handling first: the pupil touches the thing itself (a part of the bar, a hand of the clock, a switch) when that is possible. Sliders are the fallback.
- Every state change is visible at once and animated briefly (a CSS transition, `motion` with `SPRING`). Animation shows the change; it never delays it.
- Deterministic: challenges come from a list in `constants.ts` or from `seeded()`. No `Math.random()` in render.
- Works with a finger at 375px wide and with a keyboard. Interactive SVG shapes get `role='button'`, `tabIndex={0}`, `aria-label` and `onKeyDown={keyActivate(handler)}`.
- Text inside the SVG is short (numbers, one word). Sentences go in `LabMission` and `Reading`, from `<ID>_TEXT`, in both languages.
- The lab says when the pupil is right and, when they are wrong, what to look at. It never says only "faux".
- No sound, no timers that punish, no points. The mental-maths lab is the one exception with a clock, and the pupil starts it.
- A lab keeps its state in the hook. Only results worth keeping (a best score) go to the vault.
