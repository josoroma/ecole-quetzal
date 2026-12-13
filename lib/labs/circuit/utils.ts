import { pickedValue } from '@/lib/controls/utils'
import type { StatItem } from '@/lib/controls/types'
import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  BRANCH_NODES,
  BULB_OUT,
  BULB_SPOTS,
  CIRCUIT_LAYOUTS,
  CIRCUIT_TEXT,
  CIRCUIT_VIEW_BOX,
  FLOWS,
  GAP_SPOT,
  PAIR_MISSIONS,
  PLUG_SPOT,
  SIMPLE_MISSIONS,
  SWITCH_SPOT,
  TEST_OBJECTS,
  WIRES,
} from '@/lib/labs/circuit/constants'
import type {
  BoardGap,
  BoardLabel,
  BoardPath,
  BoardPoint,
  BulbGlow,
  BulbView,
  CircuitGuess,
  CircuitLayout,
  CircuitState,
  CircuitTextKey,
  CircuitUpdate,
  CircuitView,
  PairGoal,
  SimpleGoal,
  TestObject,
  TestObjectId,
} from '@/lib/labs/circuit/types'
import type { LabSpecOf } from '@/lib/labs/types'

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

const capitalise = (text: string) =>
  text.charAt(0).toUpperCase() + text.slice(1)

const paths = (list: string[]): BoardPath[] =>
  list.map((d, index) => ({ key: `${index}-${d}`, d }))

/** The single loop is closed when neither the switch nor the red wire opens it. */
export const isLoopClosed = (
  state: Pick<CircuitState, 'isClosed' | 'isPlugged'>,
) => state.isClosed && state.isPlugged

/** How many places open the single loop. */
export const loopOpenings = (
  state: Pick<CircuitState, 'isClosed' | 'isPlugged'>,
) => Number(!state.isClosed) + Number(!state.isPlugged)

/**
 * How each of the two bulbs shines. In series one unscrewed bulb opens the
 * only loop, and two bulbs together shine less than one alone. In parallel
 * each bulb has its own loop.
 */
export const bulbGlows = (
  layout: CircuitLayout,
  isOut: readonly boolean[],
): BulbGlow[] =>
  layout === 'serie'
    ? isOut.map(() => (isOut.some(Boolean) ? 'off' : 'dim'))
    : isOut.map((out) => (out ? 'off' : 'full'))

/** Loops in which the current runs on the two-bulb board. */
export const closedLoops = (
  layout: CircuitLayout,
  isOut: readonly boolean[],
) =>
  layout === 'serie'
    ? Number(!isOut.some(Boolean))
    : isOut.filter((out) => !out).length

/** The lit stretch of the one-bulb board; it runs the other way when the battery is turned round. */
export const simpleFlows = (isLit: boolean, isFlipped: boolean) =>
  isLit ? [isFlipped ? FLOWS.loopBack : FLOWS.loop] : []

/** The lit stretches of the two-bulb board. */
export const pairFlows = (layout: CircuitLayout, isOut: readonly boolean[]) => {
  if (layout === 'serie') return isOut.some(Boolean) ? [] : [FLOWS.loop]
  const branches = [
    ...(isOut[0] ? [] : [FLOWS.branchTop]),
    ...(isOut[1] ? [] : [FLOWS.branchLow]),
  ]
  return branches.length === 0
    ? []
    : [FLOWS.trunkIn, ...branches, FLOWS.trunkOut]
}

export const isSimpleGoalMet = (
  goal: SimpleGoal,
  state: Pick<CircuitState, 'isClosed' | 'isPlugged' | 'isFlipped'>,
) => {
  const isLit = isLoopClosed(state)
  if (goal === 'lit') return isLit
  if (goal === 'off-closed') return !isLit && state.isClosed
  return isLit && state.isFlipped
}

export const isPairGoalMet = (
  goal: PairGoal,
  layout: CircuitLayout,
  isOut: readonly boolean[],
) =>
  (goal.layout === undefined || goal.layout === layout) &&
  bulbGlows(layout, isOut).filter((glow) => glow !== 'off').length ===
    goal.lit &&
  isOut.filter(Boolean).length === goal.out

/** Where to look when the one-bulb challenge is not met yet. */
export const simpleHint = (
  goal: SimpleGoal,
  state: Pick<CircuitState, 'isClosed' | 'isPlugged'>,
): CircuitTextKey | null => {
  if (goal === 'off-closed') return state.isClosed ? null : 'hintReclose'
  if (!state.isClosed) return 'hintSwitch'
  return state.isPlugged ? null : 'hintPlug'
}

/** Where to look when the two-bulb challenge is not met yet. */
export const pairHint = (
  goal: PairGoal,
  layout: CircuitLayout,
  isOut: readonly boolean[],
): CircuitTextKey | null => {
  const out = isOut.filter(Boolean).length
  if (out === 2) return 'hintBothOut'
  if (goal.layout !== undefined)
    return goal.layout === layout ? null : 'hintOtherLayout'
  if (out !== 1) return null
  if (goal.lit === 1 && layout === 'serie') return 'hintSerieDark'
  return goal.lit === 0 && layout === 'derivation' ? 'hintDerivationLit' : null
}

export const guessOf = (object: TestObject): CircuitGuess =>
  object.isConductor ? 'conducteur' : 'isolant'

/** The board as a challenge begins. Objects already classed are kept. */
export const circuitAt = (
  mission: number,
  found: TestObjectId[],
): CircuitState => {
  const simple = SIMPLE_MISSIONS[mission % SIMPLE_MISSIONS.length]
  return {
    mission,
    isClosed: simple.start.isClosed,
    isPlugged: simple.start.isPlugged,
    isFlipped: false,
    guess: null,
    found,
    layout: PAIR_MISSIONS[mission % PAIR_MISSIONS.length].start,
    isOut: [false, false],
    hasMoved: false,
  }
}

export const initialCircuit = (): CircuitState => circuitAt(0, [])

/** A right guess adds the object to the classed ones, once. */
export const guessObject = (
  state: CircuitState,
  guess: CircuitGuess,
): CircuitState => {
  const object = TEST_OBJECTS[state.mission % TEST_OBJECTS.length]
  const isNew = guess === guessOf(object) && !state.found.includes(object.id)
  return {
    ...state,
    guess,
    found: isNew ? [...state.found, object.id] : state.found,
    hasMoved: true,
  }
}

export const toggleBulb = (
  state: CircuitState,
  index: number,
): CircuitState => ({
  ...state,
  isOut: state.isOut.map((out, at) => (at === index ? !out : out)),
  hasMoved: true,
})

const bulbView = (
  id: string,
  spot: BoardPoint,
  glow: BulbGlow,
  isOut: boolean,
  name: string,
  label: string,
  onToggle?: () => void,
): BulbView => ({
  id,
  x: spot.x,
  y: spot.y,
  glow,
  lift: isOut ? BULB_OUT.lift : 0,
  tilt: isOut ? BULB_OUT.tilt : 0,
  name,
  label,
  onToggle,
})

const boardLabel = (
  key: string,
  x: number,
  y: number,
  text: string,
  anchor: BoardLabel['anchor'] = 'middle',
): BoardLabel => ({ key, x, y, text, anchor })

/** Where the two clips end: on the object once it is in the gap, short of it before. */
export const gapView = (object: TestObject, isPlaced: boolean): BoardGap => ({
  object: object.id,
  y: isPlaced ? GAP_SPOT.y : GAP_SPOT.y - GAP_SPOT.lift,
  leftTip: isPlaced
    ? GAP_SPOT.middle - object.halfWidth
    : GAP_SPOT.left + GAP_SPOT.stub,
  rightTip: isPlaced
    ? GAP_SPOT.middle + object.halfWidth
    : GAP_SPOT.right - GAP_SPOT.stub,
})

const buildSimple = (
  state: CircuitState,
  locale: Locale,
  update: CircuitUpdate,
): CircuitView => {
  const text = (key: CircuitTextKey) => tx(CIRCUIT_TEXT[key], locale)
  const mission = SIMPLE_MISSIONS[state.mission % SIMPLE_MISSIONS.length]
  const isLit = isLoopClosed(state)
  const isDone = isSimpleGoalMet(mission.goal, state)
  const hint =
    state.hasMoved && !isDone ? simpleHint(mission.goal, state) : null
  const stats: StatItem[] = [
    {
      id: 'loop',
      label: text('loop'),
      value: text(isLit ? 'loopClosed' : 'loopOpen'),
      tone: isLit ? 'good' : 'default',
    },
    {
      id: 'openings',
      label: text('openings'),
      value: formatNumber(loopOpenings(state), locale),
    },
    {
      id: 'current',
      label: text('current'),
      value: text(isLit ? 'currentOn' : 'currentOff'),
    },
    {
      id: 'bulb',
      label: text('bulbStat'),
      value: text(isLit ? 'bulbOn' : 'bulbOff'),
      tone: isLit ? 'accent' : 'default',
    },
  ]
  return {
    board: {
      viewBox: CIRCUIT_VIEW_BOX,
      wires: paths(WIRES.simple),
      flows: paths(simpleFlows(isLit, state.isFlipped)),
      nodes: [],
      labels: [
        boardLabel('battery', 60, 211, text('battery')),
        boardLabel('bulb', 216, 46, text('bulb'), 'start'),
        boardLabel('switch', 180, 212, text('switchName')),
      ],
      battery: {
        isFlipped: state.isFlipped,
        label: text('flipBattery'),
        onFlip: () =>
          update((current) => ({
            ...current,
            isFlipped: !current.isFlipped,
            hasMoved: true,
          })),
      },
      bulbs: [
        bulbView(
          'a',
          BULB_SPOTS.single[0],
          isLit ? 'full' : 'off',
          false,
          '',
          text('bulb'),
        ),
      ],
      toggle: {
        tip: state.isClosed ? SWITCH_SPOT.contact : SWITCH_SPOT.open,
        label: text(state.isClosed ? 'openSwitch' : 'closeSwitch'),
        onToggle: () =>
          update((current) => ({
            ...current,
            isClosed: !current.isClosed,
            hasMoved: true,
          })),
      },
      plug: {
        tip: state.isPlugged ? PLUG_SPOT.plugged : PLUG_SPOT.loose,
        label: text(state.isPlugged ? 'unplug' : 'plugIn'),
        onToggle: () =>
          update((current) => ({
            ...current,
            isPlugged: !current.isPlugged,
            hasMoved: true,
          })),
      },
      gap: null,
    },
    guesses: [],
    tray: [],
    bins: [],
    layouts: null,
    mission: {
      text: hint
        ? `${tx(mission.text, locale)} ${text(hint)}`
        : tx(mission.text, locale),
      doneText: tx(mission.done, locale),
      isDone,
      nextLabel: text(isDone ? 'next' : 'skip'),
      onNext: () =>
        update((current) => circuitAt(current.mission + 1, current.found)),
    },
    stats,
    reading: text('readSimple'),
  }
}

const buildConductors = (
  state: CircuitState,
  locale: Locale,
  update: CircuitUpdate,
): CircuitView => {
  const text = (key: CircuitTextKey) => tx(CIRCUIT_TEXT[key], locale)
  const at = state.mission % TEST_OBJECTS.length
  const object = TEST_OBJECTS[at]
  const answer = guessOf(object)
  const isPlaced = state.guess !== null
  const isLit = isPlaced && object.isConductor
  const isDone = state.guess === answer
  const names = { name: tx(object.name, locale) }
  const classed = (wanted: boolean) =>
    TEST_OBJECTS.filter(
      (item) => item.isConductor === wanted && state.found.includes(item.id),
    )
      .map((item) => tx(item.short, locale))
      .join(', ') || text('none')
  return {
    board: {
      viewBox: CIRCUIT_VIEW_BOX,
      wires: paths(WIRES.conducteurs),
      flows: paths(simpleFlows(isLit, false)),
      nodes: [],
      labels: [
        boardLabel('battery', 60, 211, text('battery')),
        boardLabel('bulb', 216, 46, text('bulb'), 'start'),
      ],
      battery: { isFlipped: false, label: text('battery') },
      bulbs: [
        bulbView(
          'a',
          BULB_SPOTS.single[0],
          isLit ? 'full' : 'off',
          false,
          '',
          text('bulb'),
        ),
      ],
      toggle: null,
      plug: null,
      gap: gapView(object, isPlaced),
    },
    guesses: (['conducteur', 'isolant'] as const).map((guess) => ({
      guess,
      label: text(guess),
      state:
        state.guess !== guess ? 'idle' : guess === answer ? 'right' : 'wrong',
      onPick: () => update((current) => guessObject(current, guess)),
    })),
    tray: TEST_OBJECTS.map((item, index) => ({
      id: item.id,
      label: tx(item.short, locale),
      tone:
        index === at
          ? 'current'
          : state.found.includes(item.id)
            ? 'found'
            : 'idle',
      onPick: () => update((current) => circuitAt(index, current.found)),
    })),
    bins: [
      { id: 'conducteur', label: text('conductors'), names: classed(true) },
      { id: 'isolant', label: text('insulators'), names: classed(false) },
    ],
    layouts: null,
    mission: {
      text:
        state.guess === null
          ? capitalise(fill(text('ask'), names))
          : fill(text(object.isConductor ? 'wrongLit' : 'wrongDark'), names),
      doneText: tx(object.why, locale),
      isDone,
      nextLabel: text(isDone ? 'next' : 'skip'),
      onNext: () =>
        update((current) => circuitAt(current.mission + 1, current.found)),
    },
    stats: [
      {
        id: 'material',
        label: text('material'),
        value: tx(object.material, locale),
      },
      {
        id: 'bulb',
        label: text('bulbStat'),
        value: text(isLit ? 'bulbOn' : 'bulbOff'),
        hint: isPlaced ? undefined : text('notTested'),
        tone: isLit ? 'accent' : 'default',
      },
      {
        id: 'sorted',
        label: text('sorted'),
        value: `${state.found.length}/${TEST_OBJECTS.length}`,
      },
    ],
    reading: text('readConductors'),
  }
}

const buildPair = (
  state: CircuitState,
  locale: Locale,
  update: CircuitUpdate,
): CircuitView => {
  const text = (key: CircuitTextKey) => tx(CIRCUIT_TEXT[key], locale)
  const mission = PAIR_MISSIONS[state.mission % PAIR_MISSIONS.length]
  const glows = bulbGlows(state.layout, state.isOut)
  const isDone = isPairGoalMet(mission.goal, state.layout, state.isOut)
  const hint =
    state.hasMoved && !isDone
      ? pairHint(mission.goal, state.layout, state.isOut)
      : null
  const glowText = (index: number) =>
    state.isOut[index]
      ? text('bulbOut')
      : text(
          glows[index] === 'full'
            ? 'bulbFull'
            : glows[index] === 'dim'
              ? 'bulbDim'
              : 'bulbOff',
        )
  return {
    board: {
      viewBox: CIRCUIT_VIEW_BOX,
      wires: paths(WIRES[state.layout]),
      flows: paths(pairFlows(state.layout, state.isOut)),
      nodes: state.layout === 'derivation' ? BRANCH_NODES : [],
      labels: [boardLabel('battery', 60, 211, text('battery'))],
      battery: { isFlipped: false, label: text('battery') },
      bulbs: BULB_SPOTS[state.layout].map((spot, index) =>
        bulbView(
          `${state.layout}-${index}`,
          spot,
          glows[index],
          state.isOut[index],
          String(index + 1),
          fill(text(state.isOut[index] ? 'screw' : 'unscrew'), {
            n: index + 1,
          }),
          () => update((current) => toggleBulb(current, index)),
        ),
      ),
      toggle: null,
      plug: null,
      gap: null,
    },
    guesses: [],
    tray: [],
    bins: [],
    layouts: {
      label: text('layout'),
      options: CIRCUIT_LAYOUTS.map((value) => ({ value, label: text(value) })),
      value: state.layout,
      onChange: (next: string[]) =>
        update((current) => ({
          ...current,
          layout: pickedValue(next, current.layout, CIRCUIT_LAYOUTS),
          hasMoved: true,
        })),
    },
    mission: {
      text: hint
        ? `${tx(mission.text, locale)} ${text(hint)}`
        : tx(mission.text, locale),
      doneText: tx(mission.done, locale),
      isDone,
      nextLabel: text(isDone ? 'next' : 'skip'),
      onNext: () =>
        update((current) => circuitAt(current.mission + 1, current.found)),
    },
    stats: [
      {
        id: 'layout',
        label: text('layout'),
        value: text(
          state.layout === 'serie' ? 'serieShort' : 'derivationShort',
        ),
        tone: 'accent',
      },
      {
        id: 'bulb-1',
        label: fill(text('bulbNumber'), { n: 1 }),
        value: glowText(0),
      },
      {
        id: 'bulb-2',
        label: fill(text('bulbNumber'), { n: 2 }),
        value: glowText(1),
      },
      {
        id: 'loops',
        label: text('loops'),
        value: formatNumber(closedLoops(state.layout, state.isOut), locale),
      },
    ],
    reading: text('readPair'),
  }
}

/**
 * Everything the circuit lab draws, for one mode, one state and one language,
 * with the handlers bound to `update`.
 */
export const buildCircuit = (
  spec: LabSpecOf<'circuit'>,
  state: CircuitState,
  locale: Locale,
  update: CircuitUpdate,
): CircuitView => {
  if (spec.mode === 'conducteurs') return buildConductors(state, locale, update)
  if (spec.mode === 'serie-derivation') return buildPair(state, locale, update)
  return buildSimple(state, locale, update)
}
