import type { SliderValue, StatItem } from '@/lib/controls/types'
import { firstValue } from '@/lib/controls/utils'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  MATTER_BAND,
  MATTER_BOIL,
  MATTER_BOIL_LIQUID,
  MATTER_CHANGE_TEXT,
  MATTER_COUNT,
  MATTER_FREEZE,
  MATTER_GAS,
  MATTER_LATTICE,
  MATTER_LIQUID,
  MATTER_MARKS,
  MATTER_MAX,
  MATTER_MELT_SOLID,
  MATTER_MIN,
  MATTER_MISSIONS,
  MATTER_PUDDLE_COLUMNS,
  MATTER_THERMO,
  MATTER_THRESHOLDS,
  MATTER_VIEW_HEIGHT,
  MATTER_VIEW_WIDTH,
  MATTER_ZONE_STYLES,
  MATTER_ZONE_TEXT,
  MATTER_ZONES,
  STATES_OF_MATTER_TEXT,
} from '@/lib/labs/states-of-matter/constants'
import type {
  MatterChange,
  MatterPhase,
  MatterPoint,
  MatterZone,
  ParticleView,
  StatesOfMatterState,
  StatesOfMatterView,
} from '@/lib/labs/states-of-matter/types'
import type { LabSpecOf } from '@/lib/labs/types'
import { seeded } from '@/lib/random/utils'

const NO_BREAK_SPACE = String.fromCharCode(160)

const round = (value: number) => Math.round(value * 100) / 100

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

/** Keeps a number and its unit on one line: "100 °C". */
const degrees = (text: string) =>
  text.replace(/(\d) °C/g, `$1${NO_BREAK_SPACE}°C`)

export const clampTemperature = (value: number) =>
  Math.min(MATTER_MAX, Math.max(MATTER_MIN, Math.round(value)))

/** "−10 °C", with a true minus sign. */
export const temperatureText = (temperature: number) =>
  `${temperature < 0 ? '−' : ''}${Math.abs(temperature)}${NO_BREAK_SPACE}°C`

/** Water at sea-level pressure: ice below 0 °C, vapour above 100 °C, both phases at the two limits. */
export const zoneOf = (temperature: number): MatterZone => {
  if (temperature < MATTER_FREEZE) return 'solid'
  if (temperature === MATTER_FREEZE) return 'melting'
  if (temperature < MATTER_BOIL) return 'liquid'
  return temperature === MATTER_BOIL ? 'boiling' : 'gas'
}

/** The changes of state met on the way from one temperature to another, in order. */
export const crossings = (from: number, to: number): MatterChange[] => {
  if (to > from)
    return MATTER_THRESHOLDS.filter(({ at }) => from <= at && at <= to).map(
      ({ heating }) => heating,
    )
  if (to < from)
    return [...MATTER_THRESHOLDS]
      .reverse()
      .filter(({ at }) => to <= at && at <= from)
      .map(({ cooling }) => cooling)
  return []
}

/** The step of agitation a temperature belongs to, from 0 at the coldest. */
export const bandOf = (temperature: number) =>
  Math.floor((temperature - MATTER_MIN) / MATTER_BAND)

/** Evaporation: a few particles leave the liquid at any temperature, more when it is warm. */
export const escapedCount = (temperature: number) =>
  zoneOf(temperature) === 'liquid'
    ? Math.min(3, 1 + Math.floor(temperature / 34))
    : 0

export const phaseOf = (index: number, temperature: number): MatterPhase => {
  const zone = zoneOf(temperature)
  if (zone === 'solid') return 'solid'
  if (zone === 'melting') return index < MATTER_MELT_SOLID ? 'solid' : 'liquid'
  if (zone === 'liquid')
    return index >= MATTER_COUNT - escapedCount(temperature) ? 'gas' : 'liquid'
  if (zone === 'boiling') return index < MATTER_BOIL_LIQUID ? 'liquid' : 'gas'
  return 'gas'
}

/** How far a particle strays from its place, and how long one loop lasts. */
export const agitationOf = (phase: MatterPhase, temperature: number) => {
  const band = bandOf(temperature)
  if (phase === 'solid') return { reach: round(0.8 + band * 0.5), seconds: 0.6 }
  if (phase === 'liquid')
    return { reach: round(1.6 + band * 0.2), seconds: round(2.8 - band * 0.1) }
  return { reach: round(6.5 + band * 0.25), seconds: round(2.4 - band * 0.08) }
}

const latticeSpot = (index: number): MatterPoint => ({
  x:
    MATTER_LATTICE.left +
    (index % MATTER_LATTICE.columns) * MATTER_LATTICE.step,
  y:
    MATTER_LATTICE.floor -
    Math.floor(index / MATTER_LATTICE.columns) * MATTER_LATTICE.step,
})

const liquidSpot = (slot: number, index: number, band: number): MatterPoint => {
  const random = seeded(index * 97 + band * 13 + 1)
  return {
    x: round(
      MATTER_LIQUID.left +
        (slot % MATTER_LIQUID.columns) * MATTER_LIQUID.stepX +
        (random() - 0.5) * 5,
    ),
    y: round(
      MATTER_LIQUID.floor -
        Math.floor(slot / MATTER_LIQUID.columns) * MATTER_LIQUID.stepY +
        1 -
        random() * 4,
    ),
  }
}

const puddleSlot = (rank: number) =>
  Math.floor(rank / MATTER_PUDDLE_COLUMNS.length) * MATTER_LIQUID.columns +
  MATTER_PUDDLE_COLUMNS[rank % MATTER_PUDDLE_COLUMNS.length]

const gasSpot = (index: number, band: number): MatterPoint => {
  const random = seeded(index * 97 + band * 13 + 2)
  const cellWidth = MATTER_GAS.width / MATTER_GAS.columns
  const cellHeight = MATTER_GAS.height / MATTER_GAS.rows
  return {
    x: round(
      MATTER_GAS.x + ((index % MATTER_GAS.columns) + random()) * cellWidth,
    ),
    y: round(
      MATTER_GAS.y +
        MATTER_GAS.height -
        (Math.floor(index / MATTER_GAS.columns) + random()) * cellHeight,
    ),
  }
}

/**
 * Where a particle rests: a pure function of its index and the temperature,
 * so the drawing is the same on every render.
 */
export const particleSpot = (
  index: number,
  temperature: number,
): MatterPoint => {
  const phase = phaseOf(index, temperature)
  const band = bandOf(temperature)
  if (phase === 'solid') return latticeSpot(index)
  if (phase === 'gas') return gasSpot(index, band)
  return zoneOf(temperature) === 'melting'
    ? liquidSpot(puddleSlot(index - MATTER_MELT_SOLID), index, band)
    : liquidSpot(index, index, band)
}

/** The loop a particle runs around its place: a vibration, a slide or a flight. */
export const particleWiggle = (index: number, temperature: number) => {
  const { reach } = agitationOf(phaseOf(index, temperature), temperature)
  const angle = seeded(index + 1)() * Math.PI * 2
  const turns = [0, 2.1, 4.2]
  return {
    x: [0, ...turns.map((turn) => round(reach * Math.cos(angle + turn))), 0],
    y: [0, ...turns.map((turn) => round(reach * Math.sin(angle + turn))), 0],
  }
}

export const particles = (temperature: number): ParticleView[] =>
  Array.from({ length: MATTER_COUNT }, (_unused, index) => ({
    key: `p${index}`,
    ...particleSpot(index, temperature),
    wiggle: particleWiggle(index, temperature),
    loop: {
      duration: agitationOf(phaseOf(index, temperature), temperature).seconds,
      repeat: Infinity,
      ease: 'easeInOut' as const,
    },
  }))

/** Height of a temperature on the thermometer. */
export const thermometerY = (temperature: number) =>
  round(
    MATTER_THERMO.bottom -
      ((temperature - MATTER_MIN) / (MATTER_MAX - MATTER_MIN)) *
        (MATTER_THERMO.bottom - MATTER_THERMO.top),
  )

export const missionOf = (state: StatesOfMatterState) =>
  MATTER_MISSIONS[state.mission % MATTER_MISSIONS.length]

export const isMissionDone = (state: StatesOfMatterState) =>
  zoneOf(state.temperature) === missionOf(state).goal

/** True when the pupil went past the goal or set off the wrong way. */
export const isOffTrack = (state: StatesOfMatterState) => {
  const mission = missionOf(state)
  const goal = MATTER_ZONES.indexOf(mission.goal)
  const now = MATTER_ZONES.indexOf(zoneOf(state.temperature))
  const heading = Math.sign(goal - MATTER_ZONES.indexOf(zoneOf(mission.start)))
  return (
    now !== goal &&
    (Math.sign(goal - now) !== heading ||
      (state.temperature - mission.start) * heading < 0)
  )
}

export const initialStatesOfMatter = (): StatesOfMatterState => ({
  mission: 0,
  temperature: MATTER_MISSIONS[0].start,
  changes: [],
})

/** Moves the temperature and remembers the changes of state crossed on the way. */
export const warm = (
  state: StatesOfMatterState,
  value: number,
): StatesOfMatterState => {
  const temperature = clampTemperature(value)
  const crossed = crossings(state.temperature, temperature)
  return {
    ...state,
    temperature,
    changes: crossed.length > 0 ? crossed : state.changes,
  }
}

const nextMission = (state: StatesOfMatterState): StatesOfMatterState => ({
  mission: state.mission + 1,
  temperature:
    MATTER_MISSIONS[(state.mission + 1) % MATTER_MISSIONS.length].start,
  changes: [],
})

/**
 * Everything the states-of-matter lab draws for one state and one language,
 * with the handlers bound to `update`.
 */
export const buildStatesOfMatter = (
  spec: LabSpecOf<'states-of-matter'>,
  state: StatesOfMatterState,
  locale: Locale,
  update: (
    change: (current: StatesOfMatterState) => StatesOfMatterState,
  ) => void,
): StatesOfMatterView => {
  const read = (text: { fr: string; es: string }) => degrees(tx(text, locale))
  const text = (key: keyof typeof STATES_OF_MATTER_TEXT) =>
    read(STATES_OF_MATTER_TEXT[key])
  const { temperature, changes } = state
  const zone = zoneOf(temperature)
  const mission = missionOf(state)
  const isDone = isMissionDone(state)
  const goal = MATTER_ZONES.indexOf(mission.goal)
  const hint = `${text(MATTER_ZONES.indexOf(zone) < goal ? 'tooCold' : 'tooHot')} ${read(MATTER_ZONE_TEXT[mission.goal].aim)}`
  const changeNames = changes.map((change) =>
    read(MATTER_CHANGE_TEXT[change].name),
  )
  const lastChange = changes[changes.length - 1]
  const changeLabel =
    changes.length > 1
      ? fill(text('changeTwo'), {
          first: changeNames[0],
          second: changeNames[1],
        })
      : lastChange
        ? fill(text('changeOne'), {
            name: changeNames[0],
            path: read(MATTER_CHANGE_TEXT[lastChange].path),
          })
        : ''
  const display = temperatureText(temperature)
  const stats: StatItem[] = [
    {
      id: 'temperature',
      label: text('temperature'),
      value: display,
      tone: 'accent',
    },
    {
      id: 'state',
      label: text('state'),
      value: read(MATTER_ZONE_TEXT[zone].name),
      hint: read(MATTER_ZONE_TEXT[zone].range),
    },
    {
      id: 'change',
      label: text('change'),
      value: lastChange ? changeNames.join(', ') : text('none'),
      hint: lastChange
        ? read(MATTER_CHANGE_TEXT[lastChange].path)
        : text('noneHint'),
    },
    {
      id: 'particles',
      label: text('particles'),
      value: String(MATTER_COUNT),
      hint: text('sameCount'),
    },
  ]

  return {
    viewBox: `0 0 ${MATTER_VIEW_WIDTH} ${MATTER_VIEW_HEIGHT}`,
    stateLabel: read(MATTER_ZONE_TEXT[zone].name),
    jarTone: MATTER_ZONE_STYLES[zone].jar,
    plateTone: MATTER_ZONE_STYLES[zone].plate,
    isBoiling: zone === 'boiling',
    particles: particles(temperature),
    change: lastChange ? { key: changes.join('-'), label: changeLabel } : null,
    thermometer: {
      display,
      fill: round(
        (MATTER_THERMO.bulb - thermometerY(temperature)) /
          (MATTER_THERMO.bulb - MATTER_THERMO.top),
      ),
      marks: MATTER_MARKS.map((value) => ({
        key: `m${value}`,
        y: thermometerY(value),
        label: MATTER_THRESHOLDS.some(({ at }) => at === value)
          ? ''
          : `${value < 0 ? '−' : ''}${Math.abs(value)}`,
      })),
      presets: MATTER_THRESHOLDS.map(({ at }) => ({
        key: `t${at}`,
        y: thermometerY(at),
        label: temperatureText(at),
        ariaLabel: fill(text('preset'), { value: temperatureText(at) }),
        isActive: temperature === at,
        onPick: () => update((current) => warm(current, at)),
      })),
    },
    slider: {
      label: text('temperature'),
      display,
      value: temperature,
      min: MATTER_MIN,
      max: MATTER_MAX,
      step: 1,
      onChange: (value: SliderValue) => {
        const picked = firstValue(value)
        update((current) => warm(current, picked))
      },
    },
    stepper: {
      label: text('fine'),
      display,
      canDecrease: temperature > MATTER_MIN,
      canIncrease: temperature < MATTER_MAX,
      onDecrease: () =>
        update((current) => warm(current, current.temperature - 1)),
      onIncrease: () =>
        update((current) => warm(current, current.temperature + 1)),
    },
    mission: {
      text: isOffTrack(state) ? hint : read(mission.text),
      doneText: read(mission.done),
      isDone,
      nextLabel: text(isDone ? 'next' : 'skip'),
      onNext: () => update(nextMission),
    },
    stats,
    reading: `${read(MATTER_ZONE_TEXT[zone].reading)} ${fill(text('conservation'), { count: MATTER_COUNT })}`,
  }
}
