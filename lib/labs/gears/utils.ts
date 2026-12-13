import { pickedValue } from '@/lib/controls/utils'
import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  ARROW_GAP,
  ARROW_RADIUS,
  DRIVER_PERIOD,
  GEAR_COUNT_VALUES,
  GEAR_LETTERS,
  GEAR_MODULE,
  GEAR_TONES,
  GEARS_CENTER_Y,
  GEARS_HEIGHT,
  GEARS_MISSIONS,
  GEARS_TEXT,
  GEARS_WIDTH,
  HUB_RADIUS,
  LETTER_GAP,
  MAX_TEETH,
  MIN_TEETH,
  START_TEETH,
  TEETH_STEP,
  TOOTH,
} from '@/lib/labs/gears/constants'
import type {
  GearCount,
  GearLayout,
  GearPoint,
  GearsMission,
  GearsState,
  GearsView,
} from '@/lib/labs/gears/types'
import type { LabSpecOf } from '@/lib/labs/types'

const TURN = 2 * Math.PI

const round = (value: number) => Math.round(value * 100) / 100

const polar = (radius: number, angle: number): GearPoint => ({
  x: radius * Math.cos(angle),
  y: radius * Math.sin(angle),
})

const spot = ({ x, y }: GearPoint) => `${round(x)} ${round(y)}`

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

/** The three circles of a wheel: where it rolls, the tips and the roots of its teeth. */
export const gearRadii = (teeth: number, module: number) => {
  const pitch = (module * teeth) / 2
  return {
    pitch,
    outer: pitch + TOOTH.addendum * module,
    root: pitch - TOOTH.dedendum * module,
  }
}

/**
 * The outline of a wheel around its centre, four corners per tooth: root, tip,
 * tip, root. `phase` is the angle of the middle of the first tooth.
 */
export const gearOutline = (
  teeth: number,
  module: number,
  phase: number,
): GearPoint[] => {
  const { outer, root } = gearRadii(teeth, module)
  const spacing = Math.PI * module
  const tipAngle = (TOOTH.tipHalf * spacing) / outer
  const rootAngle = (TOOTH.rootHalf * spacing) / root
  return Array.from({ length: teeth }, (_unused, index) => {
    const middle = phase + (index * TURN) / teeth
    return [
      polar(root, middle - rootAngle),
      polar(outer, middle - tipAngle),
      polar(outer, middle + tipAngle),
      polar(root, middle + rootAngle),
    ]
  }).flat()
}

/** The outline as an SVG path: straight flanks, round tips and round roots. */
export const gearPath = (points: GearPoint[], outer: number, root: number) => {
  const tip = round(outer)
  const foot = round(root)
  const parts = points.map((point, index) => {
    const corner = index % 4
    if (index === 0) return `M${spot(point)}`
    if (corner === 2) return `A${tip} ${tip} 0 0 1 ${spot(point)}`
    if (corner === 0) return `A${foot} ${foot} 0 0 1 ${spot(point)}`
    return `L${spot(point)}`
  })
  return `${parts.join('')}A${foot} ${foot} 0 0 1 ${spot(points[0])}Z`
}

/** The first tooth alone, drawn in another ink so the pupil can count turns. */
export const markPath = (points: GearPoint[], outer: number) => {
  const tip = round(outer)
  return `M${spot(points[0])}L${spot(points[1])}A${tip} ${tip} 0 0 1 ${spot(points[2])}L${spot(points[3])}Z`
}

/**
 * The phase of a wheel placed to the right of another so that they mesh: where
 * the left wheel shows the middle of a tooth, the right one shows the middle
 * of a gap, and the other way round.
 */
export const meshPhase = (
  leftTeeth: number,
  leftPhase: number,
  teeth: number,
) => {
  const leftStep = TURN / leftTeeth
  const offset = (((-leftPhase / leftStep) % 1) + 1) % 1
  return Math.PI - (0.5 - offset) * (TURN / teeth)
}

/** The wheels in a row, centred in the drawing, each touching the next. */
export const layoutGears = (
  teeth: number[],
  count: GearCount,
): GearLayout[] => {
  const used = teeth.slice(0, count)
  const radii = used.map((size) => gearRadii(size, GEAR_MODULE[count]))
  const offsets = radii.reduce<number[]>(
    (list, radius, index) =>
      index === 0
        ? [0]
        : [...list, list[index - 1] + radii[index - 1].pitch + radius.pitch],
    [],
  )
  const phases = used.reduce<number[]>(
    (list, size, index) =>
      index === 0
        ? [0]
        : [...list, meshPhase(used[index - 1], list[index - 1], size)],
    [],
  )
  const span = radii[0].outer + offsets[count - 1] + radii[count - 1].outer
  const left = (GEARS_WIDTH - span) / 2 + radii[0].outer
  return used.map((size, index) => ({
    teeth: size,
    role: index === 0 ? 'driver' : index === count - 1 ? 'output' : 'idler',
    cx: left + offsets[index],
    cy: GEARS_CENTER_Y,
    pitch: radii[index].pitch,
    outer: radii[index].outer,
    root: radii[index].root,
    phase: phases[index],
    isClockwise: index % 2 === 0,
    period: (DRIVER_PERIOD * size) / used[0],
  }))
}

/** How far a wheel has turned after `seconds`, in radians, clockwise on screen. */
export const gearAngle = (gear: GearLayout, seconds: number) =>
  ((gear.isClockwise ? 1 : -1) * TURN * seconds) / gear.period

/** The outline of a placed wheel in the drawing, after `seconds` of turning. */
export const gearPolygon = (
  gear: GearLayout,
  count: GearCount,
  seconds: number,
): GearPoint[] =>
  gearOutline(
    gear.teeth,
    GEAR_MODULE[count],
    gear.phase + gearAngle(gear, seconds),
  ).map((point) => ({ x: gear.cx + point.x, y: gear.cy + point.y }))

/** A curved arrow over the top of a wheel centred on (0, y): its arc and its head. */
export const turnArrow = (y: number, isClockwise: boolean) => {
  const from = polar(ARROW_RADIUS, (-150 * Math.PI) / 180)
  const to = polar(ARROW_RADIUS, (-30 * Math.PI) / 180)
  const end = isClockwise ? to : from
  const along = { x: isClockwise ? 0.5 : -0.5, y: 0.866 }
  const tip = { x: end.x + along.x * 6, y: y + end.y + along.y * 6 }
  const left = { x: end.x - along.y * 4.5, y: y + end.y + along.x * 4.5 }
  const right = { x: end.x + along.y * 4.5, y: y + end.y - along.x * 4.5 }
  return {
    arc: `M${round(from.x)} ${round(y + from.y)}A${ARROW_RADIUS} ${ARROW_RADIUS} 0 0 1 ${round(to.x)} ${round(y + to.y)}`,
    head: [tip, left, right].map(spot).join(' '),
  }
}

/** Turns per minute of a wheel. */
export const turnsPerMinute = (gear: GearLayout) => 60 / gear.period

/** How fast the output turns next to the driving wheel: "× 2", "÷ 3", "× 1,5". */
export const factorText = (first: number, last: number, locale: Locale) => {
  if (first % last === 0) return `× ${first / last}`
  if (last % first === 0) return `÷ ${last / first}`
  return `× ${formatNumber(round(first / last), locale)}`
}

/** With three wheels the last one turns like the first; with two, the other way. */
export const turnsSameWay = (count: GearCount) => count === 3

export const missionMet = (
  mission: GearsMission,
  teeth: number[],
  count: GearCount,
) => {
  const isSpeedRight =
    mission.ratio === null ||
    teeth[0] * mission.ratio[1] === teeth[count - 1] * mission.ratio[0]
  const isWayRight =
    mission.sameWay === null || mission.sameWay === turnsSameWay(count)
  return isSpeedRight && isWayRight
}

/** What to look at when the challenge is not met: the arrows first, then the teeth. */
export const missionHint = (
  mission: GearsMission,
  teeth: number[],
  count: GearCount,
): 'hintSame' | 'hintOpposite' | 'hintFaster' | 'hintSlower' | null => {
  if (mission.sameWay !== null && mission.sameWay !== turnsSameWay(count))
    return mission.sameWay ? 'hintSame' : 'hintOpposite'
  if (mission.ratio === null) return null
  const gap = teeth[0] * mission.ratio[1] - teeth[count - 1] * mission.ratio[0]
  return gap < 0 ? 'hintFaster' : gap > 0 ? 'hintSlower' : null
}

export const changeTeeth = (
  state: GearsState,
  index: number,
  change: number,
): GearsState => ({
  ...state,
  isTouched: true,
  teeth: state.teeth.map((size, position) =>
    position === index
      ? Math.min(MAX_TEETH, Math.max(MIN_TEETH, size + change))
      : size,
  ),
})

export const initialGears = (): GearsState => ({
  mission: 0,
  count: 2,
  teeth: [START_TEETH, START_TEETH, START_TEETH],
  isTouched: false,
})

const nextMission = (state: GearsState): GearsState => ({
  ...initialGears(),
  mission: state.mission + 1,
})

/**
 * Everything the gear lab draws, for one state and one language, with the
 * handlers bound to `update`.
 */
export const buildGears = (
  _spec: LabSpecOf<'gears'>,
  state: GearsState,
  locale: Locale,
  update: (change: (current: GearsState) => GearsState) => void,
): GearsView => {
  const text = (key: keyof typeof GEARS_TEXT) => tx(GEARS_TEXT[key], locale)
  const mission = GEARS_MISSIONS[state.mission % GEARS_MISSIONS.length]
  const layout = layoutGears(state.teeth, state.count)
  const driver = layout[0]
  const output = layout[state.count - 1]
  const outputLetter = GEAR_LETTERS[state.count - 1]
  const isDone = missionMet(mission, state.teeth, state.count)
  const hint = missionHint(mission, state.teeth, state.count)
  const isFaster = driver.teeth > output.teeth
  const names = {
    letter: outputLetter,
    out: output.teeth,
    in: driver.teeth,
    factor: formatNumber(
      round(
        isFaster ? driver.teeth / output.teeth : output.teeth / driver.teeth,
      ),
      locale,
    ),
  }
  const doneParts = [
    mission.ratio === null
      ? ''
      : fill(text(isFaster ? 'doneFaster' : 'doneSlower'), names),
    mission.sameWay === null
      ? ''
      : text(mission.sameWay ? 'doneSame' : 'doneOpposite'),
  ]

  return {
    viewBox: `0 0 ${GEARS_WIDTH} ${GEARS_HEIGHT}`,
    label: fill(text('drawing'), {
      count: state.count,
      teeth: layout.map((gear) => gear.teeth).join(', '),
    }),
    trainKey: `${state.count}-${state.teeth.join('-')}`,
    gears: layout.map((gear, index) => {
      const points = gearOutline(
        gear.teeth,
        GEAR_MODULE[state.count],
        gear.phase,
      )
      const arrow = turnArrow(-gear.outer - ARROW_GAP, gear.isClockwise)
      return {
        ...gear,
        id: GEAR_LETTERS[index],
        letter: GEAR_LETTERS[index],
        tone: GEAR_TONES[gear.role],
        transform: `translate(${round(gear.cx)} ${round(gear.cy)})`,
        path: gearPath(points, gear.outer, gear.root),
        mark: markPath(points, gear.outer),
        hub: HUB_RADIUS,
        spin: {
          animationDuration: `${round(gear.period)}s`,
          animationDirection: gear.isClockwise ? 'normal' : 'reverse',
        },
        arrow: arrow.arc,
        arrowHead: arrow.head,
        letterY: round(gear.outer + LETTER_GAP),
      }
    }),
    count: {
      label: text('count'),
      options: [
        { value: '2', label: text('two') },
        { value: '3', label: text('three') },
      ],
      value: String(state.count),
      onChange: (next: string[]) =>
        update((current) => ({
          ...current,
          isTouched: true,
          count:
            pickedValue(
              next,
              current.count === 3 ? '3' : '2',
              GEAR_COUNT_VALUES,
            ) === '3'
              ? 3
              : 2,
        })),
    },
    steppers: layout.map((gear, index) => ({
      id: GEAR_LETTERS[index],
      label: fill(text('teethOf'), {
        letter: GEAR_LETTERS[index],
        role: text(gear.role),
      }),
      display: String(gear.teeth),
      canDecrease: gear.teeth > MIN_TEETH,
      canIncrease: gear.teeth < MAX_TEETH,
      onDecrease: () =>
        update((current) => changeTeeth(current, index, -TEETH_STEP)),
      onIncrease: () =>
        update((current) => changeTeeth(current, index, TEETH_STEP)),
    })),
    mission: {
      text:
        state.isTouched && hint
          ? `${tx(mission.text, locale)} ${fill(text(hint), names)}`
          : tx(mission.text, locale),
      doneText: doneParts.filter(Boolean).join(' '),
      isDone,
      nextLabel: text(isDone ? 'next' : 'skip'),
      onNext: () => update(nextMission),
    },
    stats: [
      {
        id: 'driver',
        label: fill(text('turnsOf'), { letter: GEAR_LETTERS[0] }),
        value: formatNumber(round(turnsPerMinute(driver)), locale),
      },
      {
        id: 'output',
        label: fill(text('turnsOf'), { letter: outputLetter }),
        value: formatNumber(
          Math.round(turnsPerMinute(output) * 10) / 10,
          locale,
        ),
        tone: 'accent',
      },
      {
        id: 'speed',
        label: text('speed'),
        value: factorText(driver.teeth, output.teeth, locale),
        hint: text('versusDriver'),
      },
      {
        id: 'way',
        label: text('way'),
        value: text(turnsSameWay(state.count) ? 'same' : 'opposite'),
        hint: text('versusDriver'),
      },
    ],
    reading: text(state.count === 3 ? 'readThree' : 'readTwo'),
  }
}
