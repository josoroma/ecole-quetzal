import type { StatItem } from '@/lib/controls/types'
import { firstValue, pickedValue } from '@/lib/controls/utils'
import { formatMinutes, formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  AXIS_OVERSHOOT,
  AXIS_TILT,
  DAY_EARTH,
  DAY_LABEL_Y,
  DAY_RATES,
  DAY_RAYS_GAP,
  DAY_RAYS_START,
  DAY_RAYS_Y,
  DAY_SUN,
  DAY_SUN_LABEL,
  DAY_VIEW_BOX,
  DECEMBER_SOLSTICE_DAY,
  EARTH_SUN_MISSIONS,
  EARTH_SUN_SPEEDS,
  EARTH_SUN_TEXT,
  EQUINOX_DAY,
  INSET,
  INSET_RAYS_GAP,
  INSET_RAYS_START,
  INSET_RAYS_Y,
  MAX_STEP_SECONDS,
  MERIDIAN_COUNT,
  MONTH_DAYS,
  MONTH_LABEL_OFFSET,
  MONTH_NAMES,
  MONTH_SHORT,
  NORTH_SEASONS,
  ORBIT,
  ORBIT_EARTH_RADIUS,
  ORBIT_SUN_RADIUS,
  PLACES,
  SEASON_RATES,
  SEASONS_VIEW_BOX,
  SUNRISE_HOUR,
  SUNSET_HOUR,
  TURN_ARC,
  YEAR_DAYS,
} from '@/lib/labs/earth-sun/constants'
import type {
  DayMarker,
  DayView,
  EarthSunChoice,
  EarthSunGoal,
  EarthSunMission,
  EarthSunMode,
  EarthSunSpeed,
  EarthSunState,
  EarthSunTextKey,
  EarthSunUpdate,
  EarthSunView,
  Hemisphere,
  Place,
  PlaceId,
  SeasonId,
  SeasonsView,
  SkyPoint,
} from '@/lib/labs/earth-sun/types'
import type { LabSpecOf } from '@/lib/labs/types'

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

const round = (value: number) => Math.round(value * 100) / 100

const radians = (degrees: number) => (degrees * Math.PI) / 180

const wrap = (value: number, size: number) => ((value % size) + size) % size

/** The challenges of one mode. */
export const missionsOf = (mode: EarthSunMode): EarthSunMission[] =>
  EARTH_SUN_MISSIONS.filter((mission) => mission.mode === mode)

export const missionAt = (mode: EarthSunMode, index: number) => {
  const list = missionsOf(mode)
  return list[index % list.length]
}

export const placeById = (id: PlaceId): Place =>
  PLACES.find((place) => place.id === id) ?? PLACES[0]

/** Distance in hours between two times of day, from 0 to 12. */
export const hourGap = (a: number, b: number) =>
  Math.abs(wrap(a - b + 12, 24) - 12)

/** It is day between sunrise and sunset, on a day when both last 12 hours. */
export const isDaytime = (hour: number) => {
  const time = wrap(hour, 24)
  return time >= SUNRISE_HOUR && time < SUNSET_HOUR
}

/** "14 h 30". */
export const clockLabel = (hour: number) => {
  const total = Math.round(wrap(hour, 24) * 60) % 1440
  const minutes = String(total % 60).padStart(2, '0')
  return `${Math.floor(total / 60)} h ${minutes}`
}

/**
 * Where a place sits on the rim of the Earth seen from above the North Pole,
 * in degrees counter-clockwise from the right. At noon it faces the Sun, at
 * the left; the Earth turns counter-clockwise.
 */
export const markerAngle = (hour: number) => wrap(180 + (hour - 12) * 15, 360)

export const pointOnCircle = (
  centre: SkyPoint,
  radius: number,
  degrees: number,
): SkyPoint => ({
  x: round(centre.x + radius * Math.cos(radians(degrees))),
  y: round(centre.y - radius * Math.sin(radians(degrees))),
})

/**
 * The half of a disc that looks away from the Sun, as a path. `sunAngle` is
 * the direction of the Sun from the disc in drawing coordinates, in radians.
 */
export const nightPath = (
  centre: SkyPoint,
  radius: number,
  sunAngle: number,
) => {
  const at = (angle: number) =>
    `${round(centre.x + radius * Math.cos(angle))} ${round(centre.y + radius * Math.sin(angle))}`
  return `M ${at(sunAngle + Math.PI / 2)} A ${radius} ${radius} 0 0 1 ${at(sunAngle - Math.PI / 2)} Z`
}

/** An arc round a centre, counter-clockwise, with a small triangle at its end. */
export const turnArrow = (
  centre: SkyPoint,
  radius: number,
  from: number,
  to: number,
) => {
  const start = pointOnCircle(centre, radius, from)
  const end = pointOnCircle(centre, radius, to)
  const angle = radians(to)
  const tangent = { x: -Math.sin(angle), y: -Math.cos(angle) }
  const outward = { x: Math.cos(angle), y: -Math.sin(angle) }
  const tip = {
    x: round(end.x + tangent.x * 7),
    y: round(end.y + tangent.y * 7),
  }
  const side = (sign: 1 | -1) =>
    `${round(end.x + sign * outward.x * 4)},${round(end.y + sign * outward.y * 4)}`
  return {
    arc: `M ${start.x} ${start.y} A ${radius} ${radius} 0 0 0 ${end.x} ${end.y}`,
    head: `${side(1)} ${tip.x},${tip.y} ${side(-1)}`,
  }
}

/** Horizontal rays that stop short of a disc. */
export const raysTo = (
  disc: SkyPoint & { radius: number },
  ys: readonly number[],
  start: number,
  gap: number,
) =>
  ys.map((y) => ({
    y,
    x1: start,
    x2: round(
      disc.x -
        Math.sqrt(Math.max(disc.radius ** 2 - (y - disc.y) ** 2, 0)) -
        gap,
    ),
  }))

/** Day of the year for a position on the orbit: 0 is the 15th of January. */
export const dayAt = (month: number) => {
  const position = wrap(month, 12)
  const index = Math.floor(position)
  const next = index === 11 ? MONTH_DAYS[0] + YEAR_DAYS : MONTH_DAYS[index + 1]
  return MONTH_DAYS[index] + (next - MONTH_DAYS[index]) * (position - index)
}

/** The month a position on the orbit belongs to, from 0 (January). */
export const monthIndex = (month: number) => wrap(Math.round(month), 12)

/** Latitude of the Sun at noon, in degrees: +23.4 in June, -23.4 in December. */
export const declination = (day: number) =>
  AXIS_TILT * Math.sin((2 * Math.PI * (day - EQUINOX_DAY)) / YEAR_DAYS)

/** Where the Earth is on its orbit, in degrees counter-clockwise from the right as seen from above. */
export const orbitAngle = (day: number) =>
  wrap(((day - DECEMBER_SOLSTICE_DAY) / YEAR_DAYS) * 360, 360)

/** Hours between sunrise and sunset at a latitude, for a given latitude of the Sun. */
export const dayLength = (latitude: number, sunLatitude: number) => {
  const x = -Math.tan(radians(latitude)) * Math.tan(radians(sunLatitude))
  return (24 * Math.acos(Math.min(1, Math.max(-1, x)))) / Math.PI
}

/** Height of the Sun above the horizon at noon, in degrees. */
export const noonHeight = (latitude: number, sunLatitude: number) =>
  90 - Math.abs(latitude - sunLatitude)

/** Meteorological seasons: the south has the season of the north six months away. */
export const seasonOf = (month: number, hemisphere: Hemisphere): SeasonId =>
  NORTH_SEASONS[wrap(month + (hemisphere === 'nord' ? 0 : 6), 12)]

export const isGoalMet = (goal: EarthSunGoal, state: EarthSunState) => {
  const sunLatitude = declination(dayAt(state.month))
  const index = monthIndex(state.month)
  switch (goal.kind) {
    case 'hour':
      return hourGap(state.hour, goal.at) <= goal.within
    case 'night':
      return !isDaytime(state.hour)
    case 'turn':
      return state.turned >= goal.hours
    case 'declination':
      return sunLatitude >= goal.min
    case 'season':
      return seasonOf(index, goal.hemisphere) === goal.season
    case 'equinox':
      return Math.abs(sunLatitude) <= goal.within
    case 'visit':
      return goal.months.every((month) => state.visited.includes(month))
  }
}

/** Records the months seen, and keeps the challenge done once it was met. */
export const settle = (state: EarthSunState): EarthSunState => {
  const index = monthIndex(state.month)
  const visited = state.visited.includes(index)
    ? state.visited
    : [...state.visited, index]
  const next = { ...state, visited }
  const goal = missionAt(state.mode, state.mission).goal
  return next.isSolved || !isGoalMet(goal, next)
    ? next
    : { ...next, isSolved: true }
}

export const initialEarthSun = (
  spec: LabSpecOf<'earth-sun'>,
): EarthSunState => {
  const start = missionAt(spec.view, 0).start
  return settle({
    mode: spec.view,
    mission: 0,
    hour: spec.view === 'jour-nuit' ? start : 12,
    month: spec.view === 'saisons' ? start : 5,
    speed: 'pause',
    hasChosenSpeed: false,
    turned: 0,
    visited: [],
    hasMoved: false,
    isSolved: false,
  })
}

/** The next challenge: the speed stays, the Earth goes back to where the challenge starts. */
export const earthSunAt = (
  state: EarthSunState,
  mission: number,
): EarthSunState => {
  const list = missionsOf(state.mode)
  const index = mission % list.length
  const start = list[index].start
  return settle({
    ...state,
    mission: index,
    hour: state.mode === 'jour-nuit' ? start : state.hour,
    month: state.mode === 'saisons' ? start : state.month,
    turned: 0,
    visited: [],
    hasMoved: false,
    isSolved: false,
  })
}

/** How fast time runs; a device that asks for less motion stays still until the pupil chooses. */
export const effectiveRate = (
  mode: EarthSunMode,
  speed: EarthSunSpeed,
  hasChosenSpeed: boolean,
  isReducedMotion: boolean,
) =>
  isReducedMotion && !hasChosenSpeed
    ? 0
    : (mode === 'jour-nuit' ? DAY_RATES : SEASON_RATES)[speed]

/** Lets `seconds` go by at `rate`: hours of the day, or months of the year. */
export const advanceEarthSun = (
  state: EarthSunState,
  seconds: number,
  rate: number,
): EarthSunState => {
  const step = rate * Math.min(seconds, MAX_STEP_SECONDS)
  return settle(
    state.mode === 'jour-nuit'
      ? {
          ...state,
          hour: wrap(state.hour + step, 24),
          turned: state.turned + step,
        }
      : { ...state, month: wrap(state.month + step, 12) },
  )
}

/** The pupil sets the hour: the turn counts the shortest way from the old hour. */
export const setHour = (state: EarthSunState, hour: number): EarthSunState =>
  settle({
    ...state,
    hour: wrap(hour, 24),
    turned: state.turned + hourGap(state.hour, hour),
    hasMoved: true,
  })

export const setMonth = (state: EarthSunState, month: number): EarthSunState =>
  settle({ ...state, month: wrap(month, 12), hasMoved: true })

export const setSpeed = (
  state: EarthSunState,
  speed: EarthSunSpeed,
): EarthSunState => ({ ...state, speed, hasChosenSpeed: true })

export const buildDay = (state: EarthSunState, locale: Locale): DayView => {
  const text = (key: EarthSunTextKey) => tx(EARTH_SUN_TEXT[key], locale)
  const earth = DAY_EARTH
  const marker = (id: string, label: string, hour: number): DayMarker => {
    const angle = markerAngle(hour)
    const rim = pointOnCircle(earth, earth.radius, angle)
    const inside = pointOnCircle(earth, earth.radius - 24, angle)
    return {
      id,
      label,
      ...rim,
      isDay: isDaytime(hour),
      labelX: inside.x,
      labelY: inside.y,
    }
  }
  return {
    viewBox: DAY_VIEW_BOX,
    sun: DAY_SUN,
    earth,
    night: nightPath(earth, earth.radius, Math.PI),
    rays: raysTo(earth, DAY_RAYS_Y, DAY_RAYS_START, DAY_RAYS_GAP),
    meridians: Array.from({ length: MERIDIAN_COUNT }, (_, index) =>
      pointOnCircle(
        earth,
        earth.radius,
        markerAngle(state.hour) + (index * 360) / MERIDIAN_COUNT,
      ),
    ),
    markers: [
      marker('home', text('home'), state.hour),
      marker('away', text('opposite'), state.hour + 12),
    ],
    turn: turnArrow(
      earth,
      earth.radius + TURN_ARC.gap,
      TURN_ARC.from,
      TURN_ARC.to,
    ),
    labels: [
      {
        key: 'sun',
        x: DAY_SUN_LABEL.x,
        y: DAY_SUN_LABEL.y,
        text: text('sun'),
      },
      {
        key: 'day',
        x: earth.x - earth.radius / 2,
        y: DAY_LABEL_Y,
        text: text('daySide'),
      },
      {
        key: 'night',
        x: earth.x + earth.radius / 2,
        y: DAY_LABEL_Y,
        text: text('nightSide'),
      },
    ],
  }
}

const orbitPoint = (day: number, rx: number, ry: number): SkyPoint => {
  const angle = radians(orbitAngle(day))
  return {
    x: round(ORBIT.x + rx * Math.cos(angle)),
    y: round(ORBIT.y - ry * Math.sin(angle)),
  }
}

export const buildSeasons = (
  state: EarthSunState,
  locale: Locale,
  update: EarthSunUpdate,
): SeasonsView => {
  const text = (key: EarthSunTextKey) => tx(EARTH_SUN_TEXT[key], locale)
  const day = dayAt(state.month)
  const sunLatitude = declination(day)
  const earth = orbitPoint(day, ORBIT.rx, ORBIT.ry)
  const tilt = radians(AXIS_TILT)
  const reach = ORBIT_EARTH_RADIUS + AXIS_OVERSHOOT
  const sunDirection = Math.atan2(ORBIT.y - earth.y, ORBIT.x - earth.x)
  const lean = radians(sunLatitude)
  const insetReach = INSET.radius + AXIS_OVERSHOOT
  const current = monthIndex(state.month)
  return {
    viewBox: SEASONS_VIEW_BOX,
    orbit: ORBIT,
    sun: { x: ORBIT.x, y: ORBIT.y, radius: ORBIT_SUN_RADIUS },
    earth: {
      ...earth,
      radius: ORBIT_EARTH_RADIUS,
      night: nightPath(earth, ORBIT_EARTH_RADIUS, sunDirection),
      axis: {
        north: {
          x: round(earth.x + reach * Math.sin(tilt)),
          y: round(earth.y - reach * Math.cos(tilt)),
        },
        south: {
          x: round(earth.x - reach * Math.sin(tilt)),
          y: round(earth.y + reach * Math.cos(tilt)),
        },
      },
    },
    months: MONTH_DAYS.map((days, index) => {
      const angle = radians(orbitAngle(days))
      return {
        index,
        ...orbitPoint(days, ORBIT.rx, ORBIT.ry),
        label: tx(MONTH_SHORT[index], locale),
        labelX: round(
          ORBIT.x + (ORBIT.rx + MONTH_LABEL_OFFSET.x) * Math.cos(angle),
        ),
        labelY: round(
          ORBIT.y - (ORBIT.ry + MONTH_LABEL_OFFSET.y) * Math.sin(angle) + 3,
        ),
        isCurrent: index === current,
        onPick: () => update((now) => setMonth(now, index)),
      }
    }),
    inset: {
      x: INSET.x,
      y: INSET.y,
      radius: INSET.radius,
      night: nightPath(INSET, INSET.radius, Math.PI),
      axis: {
        north: {
          x: round(INSET.x - insetReach * Math.sin(lean)),
          y: round(INSET.y - insetReach * Math.cos(lean)),
        },
        south: {
          x: round(INSET.x + insetReach * Math.sin(lean)),
          y: round(INSET.y + insetReach * Math.cos(lean)),
        },
      },
      equator: {
        from: {
          x: round(INSET.x - INSET.radius * Math.cos(lean)),
          y: round(INSET.y + INSET.radius * Math.sin(lean)),
        },
        to: {
          x: round(INSET.x + INSET.radius * Math.cos(lean)),
          y: round(INSET.y - INSET.radius * Math.sin(lean)),
        },
      },
      rays: raysTo(INSET, INSET_RAYS_Y, INSET_RAYS_START, INSET_RAYS_GAP),
      places: PLACES.map((entry) => {
        const offset = radians(entry.latitude - sunLatitude)
        return {
          id: entry.id,
          label: tx(entry.name, locale),
          tone: entry.tone,
          x: round(INSET.x - INSET.radius * Math.cos(offset)),
          y: round(INSET.y - INSET.radius * Math.sin(offset)),
        }
      }),
    },
    labels: [
      {
        key: 'sun',
        x: INSET_RAYS_START,
        y: INSET_RAYS_Y[0] - 12,
        text: text('sun'),
      },
    ],
  }
}

const speedChoice = (
  state: EarthSunState,
  locale: Locale,
  update: EarthSunUpdate,
): EarthSunChoice => ({
  label: tx(EARTH_SUN_TEXT.speed, locale),
  options: EARTH_SUN_SPEEDS.map((value) => ({
    value,
    label: tx(EARTH_SUN_TEXT[value], locale),
  })),
  value: state.speed,
  onChange: (next: string[]) =>
    update((current) =>
      setSpeed(current, pickedValue(next, current.speed, EARTH_SUN_SPEEDS)),
    ),
})

const dayStats = (state: EarthSunState, locale: Locale): StatItem[] => {
  const text = (key: EarthSunTextKey) => tx(EARTH_SUN_TEXT[key], locale)
  const isDay = isDaytime(state.hour)
  return [
    {
      id: 'hour',
      label: text('hour'),
      value: clockLabel(state.hour),
      tone: 'accent',
    },
    {
      id: 'home',
      label: text('home'),
      value: text(isDay ? 'day' : 'night'),
      tone: isDay ? 'good' : 'default',
    },
    {
      id: 'away',
      label: text('opposite'),
      value: text(isDay ? 'night' : 'day'),
    },
    {
      id: 'turned',
      label: text('turned'),
      value: fill(text('turnedValue'), {
        n: formatNumber(Math.min(Math.floor(state.turned), 24), locale),
      }),
      hint: text('turnedHint'),
    },
  ]
}

const seasonStats = (state: EarthSunState, locale: Locale): StatItem[] => {
  const text = (key: EarthSunTextKey) => tx(EARTH_SUN_TEXT[key], locale)
  const index = monthIndex(state.month)
  const sunLatitude = declination(dayAt(state.month))
  return [
    {
      id: 'month',
      label: text('month'),
      value: tx(MONTH_NAMES[index], locale),
      tone: 'accent',
    },
    {
      id: 'north',
      label: text('northSeason'),
      value: text(seasonOf(index, 'nord')),
    },
    {
      id: 'south',
      label: text('southSeason'),
      value: text(seasonOf(index, 'sud')),
    },
    ...PLACES.map((place) => ({
      id: place.id,
      label: fill(text('dayLength'), { place: tx(place.name, locale) }),
      value: formatMinutes(
        Math.round(dayLength(place.latitude, sunLatitude) * 60),
      ),
    })),
  ]
}

/** Everything the Earth and Sun lab draws, for one mode, one state and one language. */
export const buildEarthSun = (
  _spec: LabSpecOf<'earth-sun'>,
  state: EarthSunState,
  locale: Locale,
  update: EarthSunUpdate,
): EarthSunView => {
  const text = (key: EarthSunTextKey) => tx(EARTH_SUN_TEXT[key], locale)
  const mission = missionAt(state.mode, state.mission)
  const isDay = state.mode === 'jour-nuit'
  const hasHint = state.hasMoved && !state.isSolved
  return {
    mode: state.mode,
    day: buildDay(state, locale),
    seasons: buildSeasons(state, locale, update),
    slider: isDay
      ? {
          label: text('hourSlider'),
          display: clockLabel(state.hour),
          value: round(wrap(state.hour, 24)),
          min: 0,
          max: 24,
          step: 0.25,
          onChange: (value) =>
            update((current) => setHour(current, firstValue(value))),
        }
      : {
          label: text('monthSlider'),
          display: tx(MONTH_NAMES[monthIndex(state.month)], locale),
          value: monthIndex(state.month),
          min: 0,
          max: 11,
          step: 1,
          onChange: (value) =>
            update((current) => setMonth(current, firstValue(value))),
        },
    speeds: speedChoice(state, locale, update),
    mission: {
      text: hasHint
        ? `${tx(mission.text, locale)} ${tx(mission.hint, locale)}`
        : tx(mission.text, locale),
      doneText: tx(mission.done, locale),
      isDone: state.isSolved,
      nextLabel: text(state.isSolved ? 'next' : 'skip'),
      onNext: () =>
        update((current) => earthSunAt(current, current.mission + 1)),
    },
    stats: isDay ? dayStats(state, locale) : seasonStats(state, locale),
    reading: text(isDay ? 'readDay' : 'readSeasons'),
  }
}
