import { firstValue, pickedValue } from '@/lib/controls/utils'
import type { StatItem } from '@/lib/controls/types'
import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  BASE_GERMINATION,
  BASE_RATE,
  BURN_DAY,
  CAPTION_STEP,
  CAPTION_TONES,
  CAPTION_WORDS,
  COLD_DAY,
  DARK_RATE,
  DIM_RATE,
  DRY_DAY,
  FACTORS,
  FACTOR_NAMES,
  FATE_TEXT,
  GOOD_CONDITIONS,
  GROWTH_HEIGHT,
  GROWTH_WIDTH,
  LATE_GERMINATION,
  LIGHT_LABELS,
  LIGHT_LEVELS,
  MAX_DAYS,
  MAX_HEIGHT,
  PLANT_GROWTH_TEXT,
  PLANT_MISSIONS,
  POT_CENTERS,
  PX_PER_CM,
  RESERVE_DAYS,
  ROT_DAY,
  SEED_Y,
  SHAPE_TONES,
  SLOW_RATE,
  SOIL_TONES,
  SOIL_Y,
  SUN_TONES,
  TEMP_DEGREES,
  TEMP_LEVELS,
  WATER_LABELS,
  WATER_LEVELS,
  CAPTION_Y,
} from '@/lib/labs/plant-growth/constants'
import type {
  Conditions,
  Factor,
  Fate,
  KeyedShape,
  PlantGrowthState,
  PlantGrowthView,
  PlantMission,
  PlantResult,
  PotId,
  PotView,
  SetupProblem,
  Shape,
} from '@/lib/labs/plant-growth/types'
import type { LabSpecOf } from '@/lib/labs/types'

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

export const initialPlantGrowth = (): PlantGrowthState => startMission(0)

/** A fresh state for challenge `index`: both pots set, day 0, pot A selected. */
export const startMission = (index: number): PlantGrowthState => {
  const mission = PLANT_MISSIONS[index % PLANT_MISSIONS.length]
  const pair =
    mission.kind === 'fair'
      ? { a: mission.a, b: mission.b }
      : { a: GOOD_CONDITIONS, b: GOOD_CONDITIONS }
  return { mission: index, pots: pair, days: 0, selected: 'a' }
}

export const missionOf = (state: PlantGrowthState): PlantMission =>
  PLANT_MISSIONS[state.mission % PLANT_MISSIONS.length]

/** The factors on which two pots disagree. */
export const differences = (left: Conditions, right: Conditions): Factor[] =>
  FACTORS.filter((factor) => left[factor] !== right[factor])

/** What a bean looks like after `days` days with these conditions. */
export const simulatePlant = (
  conditions: Conditions,
  days: number,
): PlantResult => {
  const { water, light, temp } = conditions
  const none = { height: 0, pairs: 0, growthDays: 0, isSwollen: false }
  if (days <= 0) return { fate: 'seed', ...none }
  if (water === 'flood') {
    return { fate: days >= ROT_DAY ? 'rotten' : 'seed', ...none }
  }
  if (temp === 'hot') {
    return { fate: days >= BURN_DAY ? 'burnt' : 'seed', ...none }
  }
  if (water === 'dry') {
    return { fate: days >= DRY_DAY ? 'dry' : 'seed', ...none }
  }
  if (temp === 'cold') {
    return { fate: days >= COLD_DAY ? 'cold' : 'seed', ...none }
  }
  const germination =
    BASE_GERMINATION +
    (water === 'little' ? LATE_GERMINATION : 0) +
    (temp === 'cool' ? LATE_GERMINATION : 0)
  if (days < germination) {
    return { fate: 'seed', ...none, isSwollen: days >= germination - 1 }
  }
  const growthDays = days - germination
  const isDark = light === 'dark'
  const factor =
    (water === 'little' ? SLOW_RATE : 1) *
    (temp === 'cool' ? SLOW_RATE : 1) *
    (light === 'dim' ? DIM_RATE : 1)
  const rate = isDark ? DARK_RATE : BASE_RATE * factor
  const livedDays = isDark ? Math.min(growthDays, RESERVE_DAYS) : growthDays
  const height = Math.min(MAX_HEIGHT, rate * livedDays)
  const pairs = isDark ? 0 : Math.min(4, Math.floor(growthDays / 2))
  let fate: Fate = 'green'
  if (isDark) fate = growthDays >= RESERVE_DAYS ? 'dead' : 'pale'
  else if (factor < 1) fate = 'slow'
  return { fate, height, pairs, growthDays, isSwollen: false }
}

const leafPath = (side: number, y: number, size: number, droop: number) =>
  `M0 ${y} C${side * size * 0.3} ${y - size * 0.45} ${side * size * 0.85} ${y - size * 0.5 + droop} ${side * size} ${y + droop} C${side * size * 0.8} ${y + size * 0.35 + droop} ${side * size * 0.3} ${y + size * 0.3} 0 ${y} Z`

/** The shapes of a seed and its plant, drawn around x = 0. */
export const plantShapes = (result: PlantResult): KeyedShape[] => {
  const shapes: KeyedShape[] = []
  const add = (shape: Shape) => {
    shapes.push({ ...shape, key: `p${shapes.length}` })
  }
  const { fate, height, growthDays, pairs } = result
  const isGrown =
    fate === 'green' || fate === 'slow' || fate === 'pale' || fate === 'dead'

  if (!isGrown) {
    const seedTone = {
      seed: SHAPE_TONES.seed,
      dry: SHAPE_TONES.seedDry,
      cold: SHAPE_TONES.seed,
      rotten: SHAPE_TONES.seedRotten,
      burnt: SHAPE_TONES.seedBurnt,
    }[fate as 'seed' | 'dry' | 'cold' | 'rotten' | 'burnt']
    const grow =
      fate === 'rotten'
        ? 1.25
        : result.isSwollen
          ? 1.2
          : fate === 'dry' || fate === 'burnt'
            ? 0.85
            : 1
    add({ tone: seedTone, cx: 0, cy: SEED_Y, rx: 8 * grow, ry: 5 * grow })
    add({ tone: SHAPE_TONES.hilum, cx: 3, cy: SEED_Y - 1, rx: 1.4, ry: 0.9 })
    if (fate === 'dry' || fate === 'burnt') {
      add({
        tone: SHAPE_TONES.wrinkle,
        d: `M-5 ${SEED_Y - 2} Q0 ${SEED_Y + 1} 5 ${SEED_Y - 2} M-4 ${SEED_Y + 2} Q0 ${SEED_Y + 4} 4 ${SEED_Y + 2}`,
      })
    }
    if (fate === 'rotten') {
      add({ tone: SHAPE_TONES.mold, cx: -6, cy: SEED_Y - 5, rx: 2, ry: 1.6 })
      add({ tone: SHAPE_TONES.mold, cx: 5, cy: SEED_Y + 5, rx: 2.4, ry: 1.8 })
      add({ tone: SHAPE_TONES.mold, cx: 9, cy: SEED_Y - 3, rx: 1.4, ry: 1.2 })
    }
    if (result.isSwollen) {
      add({
        tone: SHAPE_TONES.root,
        d: `M-6 ${SEED_Y + 3} Q-9 ${SEED_Y + 9} -7 ${SEED_Y + 14}`,
      })
    }
    return shapes
  }

  const rootDepth = Math.min(34, 8 + growthDays * 4)
  add({
    tone: SHAPE_TONES.root,
    d: `M0 ${SEED_Y - 6} C-3 ${SEED_Y + 4} 3 ${SEED_Y + rootDepth * 0.5} 0 ${SEED_Y + rootDepth}`,
  })
  if (growthDays >= 2) {
    add({
      tone: SHAPE_TONES.root,
      d: `M-1 ${SEED_Y + rootDepth * 0.4} Q-12 ${SEED_Y + rootDepth * 0.5} -16 ${SEED_Y + rootDepth * 0.7} M1 ${SEED_Y + rootDepth * 0.55} Q12 ${SEED_Y + rootDepth * 0.65} 15 ${SEED_Y + rootDepth * 0.8}`,
    })
  }

  const reach = height * PX_PER_CM
  const top = SOIL_Y - reach
  const middle = SOIL_Y - reach / 2
  const isDead = fate === 'dead'
  const isPale = fate === 'pale'
  const shrink = Math.max(0.4, 1 - growthDays * 0.06)
  const cotyledon = isDead ? SHAPE_TONES.cotyledonDead : SHAPE_TONES.cotyledon

  if (isDead) {
    const bend = SOIL_Y - reach * 0.7
    add({
      tone: SHAPE_TONES.stemDead,
      d: `M0 ${SOIL_Y} L0 ${bend} Q2 ${bend - 10} 16 ${bend + reach * 0.2}`,
    })
    add({
      tone: SHAPE_TONES.leafDead,
      cx: 18,
      cy: bend + reach * 0.22,
      rx: 3.4,
      ry: 2.2,
    })
    add({
      tone: SHAPE_TONES.leafDead,
      cx: 13,
      cy: bend + reach * 0.2,
      rx: 3.2,
      ry: 2,
    })
  } else if (isPale) {
    add({
      tone: SHAPE_TONES.stemPale,
      d: `M0 ${SOIL_Y} C-3 ${middle} 3 ${middle - 6} 0 ${top}`,
    })
    add({
      tone: SHAPE_TONES.stemPale,
      d: `M0 ${top} C0 ${top - 8} 8 ${top - 9} 9 ${top - 3}`,
    })
    add({ tone: SHAPE_TONES.leafPale, cx: 9, cy: top - 2, rx: 3.6, ry: 2.4 })
  } else {
    const isSlow = fate === 'slow'
    add({
      tone: isSlow ? SHAPE_TONES.stemSlow : SHAPE_TONES.stemGreen,
      d: `M0 ${SOIL_Y} L0 ${top}`,
    })
    for (let index = 0; index < pairs; index += 1) {
      const y = SOIL_Y - reach * (0.3 + index * 0.2)
      const size = (11 + index * 2) * (isSlow ? 0.8 : 1)
      const tone = isSlow ? SHAPE_TONES.leafSlow : SHAPE_TONES.leaf
      add({ tone, d: leafPath(-1, y, size, 3) })
      add({ tone, d: leafPath(1, y, size, 3) })
    }
    add({ tone: SHAPE_TONES.bud, cx: 0, cy: top - 1, rx: 3.2, ry: 4 })
  }
  add({
    tone: cotyledon,
    cx: -8,
    cy: SOIL_Y - 2,
    rx: 6.5 * shrink,
    ry: 3.8 * shrink,
  })
  add({
    tone: cotyledon,
    cx: 8,
    cy: SOIL_Y - 2,
    rx: 6.5 * shrink,
    ry: 3.8 * shrink,
  })
  return shapes
}

/** What the pupil has to fix before the test can be read. */
export const setupProblem = (state: PlantGrowthState): SetupProblem => {
  const mission = missionOf(state)
  const diff = differences(state.pots.a, state.pots.b)
  if (mission.kind === 'grow') return { kind: 'ok' }
  if (diff.length === 0) return { kind: 'same' }
  if (diff.length > 1) return { kind: 'many', factors: diff }
  if (mission.kind === 'test') {
    if (diff[0] !== mission.factor)
      return { kind: 'wrongFactor', factors: diff }
    if (state.pots.a[mission.factor] !== mission.level) {
      return { kind: 'wrongLevel' }
    }
  }
  return { kind: 'ok' }
}

export const isMissionDone = (state: PlantGrowthState) => {
  const mission = missionOf(state)
  if (state.days < mission.days) return false
  const a = simulatePlant(state.pots.a, state.days)
  if (mission.kind === 'grow') {
    return (
      a.fate === 'green' &&
      simulatePlant(state.pots.b, state.days).fate === 'green'
    )
  }
  if (setupProblem(state).kind !== 'ok') return false
  if (mission.kind === 'slow') {
    const b = simulatePlant(state.pots.b, state.days)
    return a.fate === 'slow' && a.height < b.height
  }
  return true
}

const joinList = (names: string[], locale: Locale) => {
  const word = locale === 'fr' ? 'et' : 'y'
  if (names.length < 2) return names.join('')
  return `${names.slice(0, -1).join(', ')} ${word} ${names[names.length - 1]}`
}

const levelLabel = (factor: Factor, level: string, locale: Locale): string => {
  if (factor === 'water')
    return tx(WATER_LABELS[level as keyof typeof WATER_LABELS], locale)
  if (factor === 'light')
    return tx(LIGHT_LABELS[level as keyof typeof LIGHT_LABELS], locale)
  return `${formatNumber(TEMP_DEGREES[level as keyof typeof TEMP_DEGREES], locale)} °C`
}

export const buildPlantGrowth = (
  spec: LabSpecOf<'plant-growth'>,
  state: PlantGrowthState,
  locale: Locale,
  update: (next: PlantGrowthState) => void,
): PlantGrowthView => {
  void spec
  const text = (key: keyof typeof PLANT_GROWTH_TEXT) =>
    tx(PLANT_GROWTH_TEXT[key], locale)
  const mission = missionOf(state)
  const isDone = isMissionDone(state)
  const results = {
    a: simulatePlant(state.pots.a, state.days),
    b: simulatePlant(state.pots.b, state.days),
  }
  const setPot = (id: PotId, next: Conditions) =>
    update({ ...state, pots: { ...state.pots, [id]: next } })
  const potIds: PotId[] = ['a', 'b']

  const pots: PotView[] = potIds.map((id) => {
    const own = state.pots[id]
    const other = state.pots[id === 'a' ? 'b' : 'a']
    const label = text(id === 'a' ? 'potA' : 'potB')
    return {
      id,
      x: POT_CENTERS[id],
      label,
      ariaLabel: `${label}${state.selected === id ? `, ${text('selectedPot')}` : ''}`,
      isSelected: state.selected === id,
      onSelect: () => update({ ...state, selected: id }),
      shapes: plantShapes(results[id]),
      soilTone: SOIL_TONES[own.water],
      sunTone: SUN_TONES[own.light],
      isFlooded: own.water === 'flood',
      isDark: own.light === 'dark',
      caption: [
        {
          key: 'water',
          text: tx(CAPTION_WORDS.water[own.water], locale),
          differs: own.water !== other.water,
        },
        {
          key: 'light',
          text: tx(CAPTION_WORDS.light[own.light], locale),
          differs: own.light !== other.light,
        },
        {
          key: 'temp',
          text: `${text('temp')} : ${levelLabel('temp', own.temp, locale)}`,
          differs: own.temp !== other.temp,
        },
      ],
    }
  })

  const editing = state.pots[state.selected]
  const levels: Record<Factor, readonly string[]> = {
    water: WATER_LEVELS,
    light: LIGHT_LEVELS,
    temp: TEMP_LEVELS,
  }
  const controls = FACTORS.map((factor) => ({
    factor,
    label: text(factor),
    options: levels[factor].map((level) => ({
      value: level,
      label: levelLabel(factor, level, locale),
    })),
    value: editing[factor],
    onChange: (next: string[]) => {
      const chosen = pickedValue(
        next,
        editing[factor] as string,
        levels[factor],
      )
      setPot(state.selected, { ...editing, [factor]: chosen })
    },
  }))

  const problem = setupProblem(state)
  const reading = (): string => {
    if (problem.kind === 'same') {
      return mission.kind === 'test'
        ? fill(text('same'), {
            factor: tx(FACTOR_NAMES[mission.factor], locale),
          })
        : text('sameAny')
    }
    if (problem.kind === 'many') {
      return fill(text('many'), {
        count: formatNumber(problem.factors.length, locale),
        list: joinList(
          problem.factors.map((factor) => tx(FACTOR_NAMES[factor], locale)),
          locale,
        ),
      })
    }
    if (problem.kind === 'wrongFactor' && mission.kind === 'test') {
      return fill(text('wrongFactor'), {
        list: joinList(
          problem.factors.map((factor) => tx(FACTOR_NAMES[factor], locale)),
          locale,
        ),
        factor: tx(FACTOR_NAMES[mission.factor], locale),
      })
    }
    if (problem.kind === 'wrongLevel' && mission.kind === 'test') {
      return fill(text('wrongLevel'), {
        factor: tx(FACTOR_NAMES[mission.factor], locale),
      })
    }
    if (state.days === 0 && !isDone) return text('start')
    if (state.days < mission.days) {
      return fill(text('moreDays'), {
        days: formatNumber(mission.days, locale),
      })
    }
    const fate = tx(FATE_TEXT[results.a.fate], locale)
    if (mission.kind === 'slow' && !isDone) return `${fate} ${text('slowHint')}`
    return fate
  }

  const count = (value: number) => formatNumber(value, locale)
  const stats: StatItem[] = [
    { id: 'days', label: text('days'), value: count(state.days) },
    {
      id: 'a',
      label: text('heightA'),
      value: `${formatNumber(Math.round(results.a.height), locale)} ${text('cm')}`,
    },
    {
      id: 'b',
      label: text('heightB'),
      value: `${formatNumber(Math.round(results.b.height), locale)} ${text('cm')}`,
    },
    {
      id: 'diff',
      label: text('differences'),
      value: count(differences(state.pots.a, state.pots.b).length),
      tone:
        differences(state.pots.a, state.pots.b).length === 1
          ? 'good'
          : 'default',
    },
  ]

  const isLast = state.mission >= PLANT_MISSIONS.length - 1
  return {
    viewBox: `0 0 ${GROWTH_WIDTH} ${GROWTH_HEIGHT}`,
    pots,
    potChoice: {
      label: text('editing'),
      options: [
        { value: 'a', label: text('potA') },
        { value: 'b', label: text('potB') },
      ],
      value: state.selected,
      onChange: (next) =>
        update({
          ...state,
          selected: pickedValue(next, state.selected, potIds),
        }),
    },
    controls,
    days: {
      label: text('day'),
      display: count(state.days),
      value: state.days,
      min: 0,
      max: MAX_DAYS,
      step: 1,
      onChange: (value) => update({ ...state, days: firstValue(value) }),
    },
    mission: {
      text: tx(mission.text, locale),
      doneText: tx(mission.done, locale),
      isDone,
      nextLabel: isLast
        ? text('restart')
        : isDone
          ? text('next')
          : text('skip'),
      onNext: () => update(startMission(isLast ? 0 : state.mission + 1)),
    },
    stats,
    reading: reading(),
  }
}

export const potCaptionY = (index: number) => CAPTION_Y + index * CAPTION_STEP

export const captionTone = (differs: boolean) =>
  differs ? CAPTION_TONES.differs : CAPTION_TONES.same
