import { pickedValue } from '@/lib/controls/utils'
import type { StatItem } from '@/lib/controls/types'
import type { ItemState } from '@/lib/exercises/types'
import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  CHIP_ORDER,
  ORBITS_CENTRE,
  ORBITS_VIEW_BOX,
  PLANETS,
  PLANET_RANKS,
  RING_INNER,
  RING_OUTER,
  RING_TILT,
  SIZE_LABEL_GAP,
  SIZE_SPOTS,
  SIZES_HEIGHT,
  SIZES_VIEW_BOX,
  SOLAR_MISSIONS,
  SOLAR_SPEEDS,
  SOLAR_SYSTEM_TEXT,
  SOLAR_VIEWS,
  SPEED_RATES,
  SIZE_UNIT,
  SUN_DEPTH,
  SUN_RADIUS,
  SUN_WIDTH,
} from '@/lib/labs/solar-system/constants'
import type {
  OrbitsView,
  Planet,
  PlanetChip,
  PickResult,
  PlanetId,
  PlanetSpot,
  SizeSpot,
  SizesView,
  SkyPoint,
  SolarChoice,
  SolarSpeed,
  SolarSystemState,
  SolarSystemTextKey,
  SolarSystemUpdate,
  SolarSystemView,
  SolarView,
} from '@/lib/labs/solar-system/types'
import type { LabSpecOf } from '@/lib/labs/types'

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

const round = (value: number) => Math.round(value * 100) / 100

export const planetById = (id: PlanetId): Planet =>
  PLANETS.find((planet) => planet.id === id) ?? PLANETS[0]

/** Place from the Sun, starting at 1. */
export const planetRank = (id: PlanetId) =>
  PLANETS.findIndex((planet) => planet.id === id) + 1

/** Earth years that go by when `seconds` pass at a given speed. */
export const advanceYears = (
  years: number,
  seconds: number,
  rate: number,
): number => years + seconds * rate

/**
 * How fast time runs. Without a choice from the pupil, a device that asks for
 * less motion stays still.
 */
export const effectiveRate = (
  speed: SolarSpeed,
  hasChosenSpeed: boolean,
  isReducedMotion: boolean,
): number => (isReducedMotion && !hasChosenSpeed ? 0 : SPEED_RATES[speed])

/** Angle of a planet on its orbit, in degrees from 0 to 360, counter-clockwise from the right. */
export const planetAngle = (planet: Planet, years: number): number => {
  const turns = years / planet.period
  return (((planet.start + turns * 360) % 360) + 360) % 360
}

/** Where a planet is on the orbit drawing. */
export const planetPoint = (planet: Planet, years: number): SkyPoint => {
  const angle = (planetAngle(planet, years) * Math.PI) / 180
  return {
    x: round(ORBITS_CENTRE + planet.orbit * Math.cos(angle)),
    y: round(ORBITS_CENTRE - planet.orbit * Math.sin(angle)),
  }
}

/** The counter, in whole Earth years: "1 an", "3 ans". */
export const yearsLabel = (years: number, locale: Locale) => {
  const whole = Math.floor(years)
  const isOne = locale === 'fr' ? whole < 2 : whole === 1
  return fill(tx(SOLAR_SYSTEM_TEXT[isOne ? 'yearOne' : 'yearMany'], locale), {
    n: formatNumber(whole, locale),
  })
}

/** Radius of a planet in the size view: the Earth is `SIZE_UNIT`. */
export const sizeRadius = (planet: Planet) => round(planet.diameter * SIZE_UNIT)

/** The visible edge of the Sun at the left of the size view, at the same scale. */
export const sunEdgePath = () => {
  const radius = (SUN_WIDTH * SIZE_UNIT) / 2
  const centreX = SUN_DEPTH - radius
  const half = Math.sqrt(radius * radius - centreX * centreX)
  const middle = SIZES_HEIGHT / 2
  const top = round(middle - half)
  const bottom = round(middle + half)
  return `M 0 ${top} A ${round(radius)} ${round(radius)} 0 0 1 0 ${bottom} Z`
}

/** Saturn's rings as two halves: the far one goes behind the planet, the near one in front. */
export const ringPaths = (spot: SkyPoint, radius: number) => {
  const outer = round(radius * RING_OUTER)
  const inner = round(radius * RING_INNER)
  const outerHeight = round(outer * RING_TILT)
  const innerHeight = round(inner * RING_TILT)
  const { x, y } = spot
  const half = (side: 1 | -1) => {
    const sweep = side === 1 ? 0 : 1
    return [
      `M ${round(x - outer)} ${y}`,
      `A ${outer} ${outerHeight} 0 0 ${sweep} ${round(x + outer)} ${y}`,
      `L ${round(x + inner)} ${y}`,
      `A ${inner} ${innerHeight} 0 0 ${1 - sweep} ${round(x - inner)} ${y}`,
      'Z',
    ].join(' ')
  }
  return { back: half(1), front: half(-1) }
}

/** What the pupil has right so far, and the next move in the list of challenges. */
export const missionAt = (index: number) =>
  SOLAR_MISSIONS[index % SOLAR_MISSIONS.length]

/** A name touched during a challenge: kept when it is right, flagged when it is not. */
export const pickPlanet = (
  mission: number,
  picked: readonly PlanetId[],
  id: PlanetId,
): PickResult => {
  const goal = missionAt(mission)
  if (picked.length >= goal.targets.length || picked.includes(id))
    return { picked: [...picked], wrong: null }
  const isRight = goal.isOrdered
    ? goal.targets[picked.length] === id
    : goal.targets.includes(id)
  return isRight
    ? { picked: [...picked, id], wrong: null }
    : { picked: [...picked], wrong: id }
}

export const isMissionDone = (
  mission: number,
  picked: readonly PlanetId[],
): boolean => picked.length === missionAt(mission).targets.length

export const initialSolarSystem = (): SolarSystemState => ({
  mission: 0,
  view: 'orbites',
  speed: 'normal',
  hasChosenSpeed: false,
  years: 0,
  selected: null,
  picked: [],
  wrong: null,
})

/** The next challenge: the pupil's view, speed and clock stay as they are. */
export const solarAt = (
  state: SolarSystemState,
  mission: number,
): SolarSystemState => ({
  ...state,
  mission: mission % SOLAR_MISSIONS.length,
  picked: [],
  wrong: null,
})

const chipState = (state: SolarSystemState, id: PlanetId): ItemState =>
  state.picked.includes(id) ? 'right' : state.wrong === id ? 'wrong' : 'idle'

const spotOf = (
  planet: Planet,
  point: SkyPoint,
  radius: number,
  state: SolarSystemState,
  locale: Locale,
  update: SolarSystemUpdate,
): PlanetSpot => ({
  id: planet.id,
  name: tx(planet.name, locale),
  x: point.x,
  y: point.y,
  radius,
  hit: Math.max(radius + 4, 14),
  tone: planet.tone,
  isSelected: state.selected === planet.id,
  onSelect: () => update((current) => ({ ...current, selected: planet.id })),
})

export const buildOrbits = (
  state: SolarSystemState,
  locale: Locale,
  update: SolarSystemUpdate,
): OrbitsView => {
  const planets = PLANETS.map((planet) =>
    spotOf(
      planet,
      planetPoint(planet, state.years),
      planet.radius,
      state,
      locale,
      update,
    ),
  ).reverse()
  const chosen = planets.find((spot) => spot.isSelected)
  return {
    viewBox: ORBITS_VIEW_BOX,
    centre: ORBITS_CENTRE,
    sunRadius: SUN_RADIUS,
    rings: PLANETS.map((planet) => ({
      id: planet.id,
      radius: planet.orbit,
      isSelected: state.selected === planet.id,
    })),
    planets,
    tag: chosen
      ? {
          text: chosen.name,
          x: Math.min(Math.max(chosen.x, 30), 330),
          y: Math.max(chosen.y - chosen.radius - 7, 12),
        }
      : null,
    clock: yearsLabel(state.years, locale),
  }
}

export const buildSizes = (
  state: SolarSystemState,
  locale: Locale,
  update: SolarSystemUpdate,
): SizesView => ({
  viewBox: SIZES_VIEW_BOX,
  sun: sunEdgePath(),
  planets: PLANETS.map((planet): SizeSpot => {
    const radius = sizeRadius(planet)
    const point = SIZE_SPOTS[planet.id]
    return {
      ...spotOf(planet, point, radius, state, locale, update),
      labelY: round(point.y + radius + SIZE_LABEL_GAP),
      rings: planet.id === 'saturne' ? ringPaths(point, radius) : null,
    }
  }),
})

const buildStats = (state: SolarSystemState, locale: Locale): StatItem[] => {
  const text = (key: SolarSystemTextKey) => tx(SOLAR_SYSTEM_TEXT[key], locale)
  if (state.selected === null)
    return [
      { id: 'planet', label: text('planet'), value: '—', hint: text('touch') },
    ]
  const planet = planetById(state.selected)
  const kindText =
    planet.kind === 'rocheuse'
      ? text('rocheuse')
      : planet.kind === 'gazeuse'
        ? text('gazeuse')
        : text('ice')
  const kindHint = text(planet.kind === 'rocheuse' ? 'rockyHint' : 'gasHint')
  const moons =
    planet.moons === null
      ? text('moonsMany')
      : planet.moons === 0
        ? text('moonsNone')
        : formatNumber(planet.moons, locale)
  const common: StatItem[] = [
    {
      id: 'planet',
      label: text('planet'),
      value: tx(planet.name, locale),
      tone: 'accent',
    },
    {
      id: 'rank',
      label: text('rank'),
      value: PLANET_RANKS[locale][planetRank(planet.id) - 1],
    },
    { id: 'kind', label: text('kind'), value: kindText, hint: kindHint },
  ]
  return state.view === 'tailles'
    ? [
        ...common,
        {
          id: 'width',
          label: text('width'),
          value: formatNumber(planet.width, locale),
        },
      ]
    : [
        ...common,
        {
          id: 'year',
          label: text('year'),
          value: tx(planet.year, locale),
          hint: text('yearHint'),
        },
        {
          id: 'moons',
          label: text('moons'),
          value: moons,
          hint: planet.moons === null ? text('moonsManyHint') : undefined,
        },
      ]
}

const choice = <Value extends string>(
  label: string,
  values: readonly Value[],
  current: Value,
  name: (value: Value) => string,
  onPick: (value: Value) => void,
): SolarChoice => ({
  label,
  options: values.map((value) => ({ value, label: name(value) })),
  value: current,
  onChange: (next: string[]) => onPick(pickedValue(next, current, values)),
})

/** Everything the solar-system lab draws, for one state and one language. */
export const buildSolarSystem = (
  _spec: LabSpecOf<'solar-system'>,
  state: SolarSystemState,
  locale: Locale,
  update: SolarSystemUpdate,
): SolarSystemView => {
  const text = (key: SolarSystemTextKey) => tx(SOLAR_SYSTEM_TEXT[key], locale)
  const mission = missionAt(state.mission)
  const isDone = isMissionDone(state.mission, state.picked)
  const wrongPlanet = state.wrong === null ? null : planetById(state.wrong)
  const hint = wrongPlanet
    ? fill(tx(mission.hint, locale), {
        name: tx(wrongPlanet.full, locale),
        year: tx(wrongPlanet.year, locale),
      })
    : ''
  const chips: PlanetChip[] = CHIP_ORDER.map((id) => ({
    id,
    label: tx(planetById(id).name, locale),
    badge: mission.isOrdered
      ? String(state.picked.indexOf(id) + 1).replace(/^0$/, '')
      : '',
    state: chipState(state, id),
    onPick: () =>
      update((current) => ({
        ...current,
        selected: id,
        ...pickPlanet(current.mission, current.picked, id),
      })),
  }))
  return {
    view: state.view,
    orbits: buildOrbits(state, locale, update),
    sizes: buildSizes(state, locale, update),
    views: choice<SolarView>(
      text('view'),
      SOLAR_VIEWS,
      state.view,
      (value) => text(value),
      (view) => update((current) => ({ ...current, view })),
    ),
    speeds:
      state.view === 'orbites'
        ? choice<SolarSpeed>(
            text('speed'),
            SOLAR_SPEEDS,
            state.speed,
            (value) => text(value),
            (speed) =>
              update((current) => ({
                ...current,
                speed,
                hasChosenSpeed: true,
              })),
          )
        : null,
    chipsLabel: text('names'),
    chips,
    mission: {
      text: hint
        ? `${tx(mission.text, locale)} ${hint}`
        : tx(mission.text, locale),
      doneText: tx(mission.done, locale),
      isDone,
      nextLabel: text(isDone ? 'next' : 'skip'),
      onNext: () => update((current) => solarAt(current, current.mission + 1)),
    },
    stats: buildStats(state, locale),
    reading: text(state.view === 'orbites' ? 'readOrbits' : 'readSizes'),
  }
}
