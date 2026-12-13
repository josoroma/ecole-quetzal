import type { StatItem } from '@/lib/controls/types'
import type { L10n, Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  WATER_CYCLE_CLOUD_STYLES,
  WATER_CYCLE_LABEL_HEIGHT,
  WATER_CYCLE_MISSIONS,
  WATER_CYCLE_ORDER_HINTS,
  WATER_CYCLE_PLACES,
  WATER_CYCLE_STAGE_IDS,
  WATER_CYCLE_STAGES,
  WATER_CYCLE_TEXT,
  WATER_CYCLE_VIEW_HEIGHT,
  WATER_CYCLE_VIEW_WIDTH,
} from '@/lib/labs/water-cycle/constants'
import type {
  CycleLabelView,
  CycleSpotState,
  CycleStage,
  WaterCycleState,
  WaterCycleView,
} from '@/lib/labs/water-cycle/types'
import type { LabSpecOf } from '@/lib/labs/types'
import { scramble } from '@/lib/random/utils'

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

export const missionOf = (state: WaterCycleState) =>
  WATER_CYCLE_MISSIONS[state.mission % WATER_CYCLE_MISSIONS.length]

export const initialWaterCycle = (): WaterCycleState => ({
  mission: 0,
  active: null,
  miss: null,
  isSolved: false,
  placed: [],
  place: 'sea',
  trail: [],
  isRetry: false,
})

/**
 * A stage can be placed once every earlier stage is. Runoff and infiltration
 * happen at the same time, so either may come first.
 */
export const canPlace = (placed: CycleStage[], stage: CycleStage) =>
  !placed.includes(stage) &&
  WATER_CYCLE_STAGE_IDS.every(
    (other) =>
      WATER_CYCLE_STAGES[other].rank >= WATER_CYCLE_STAGES[stage].rank ||
      placed.includes(other),
  )

/** The rank of the next stage to place, or 0 when all are placed. */
export const expectedRank = (placed: CycleStage[]) =>
  WATER_CYCLE_STAGE_IDS.filter((stage) => !placed.includes(stage)).reduce(
    (lowest, stage) =>
      lowest === 0
        ? WATER_CYCLE_STAGES[stage].rank
        : Math.min(lowest, WATER_CYCLE_STAGES[stage].rank),
    0,
  )

/** The stage names of the ordering challenge, never shown in the right order. */
export const orderChoices = (mission: number) =>
  scramble(WATER_CYCLE_STAGE_IDS, mission + 11)

/** A tap on a round button of the landscape: it always plays the stage, and may answer the challenge. */
export const tapStage = (
  state: WaterCycleState,
  stage: CycleStage,
): WaterCycleState => {
  const mission = missionOf(state)
  const played = { ...state, active: stage }
  if (state.isSolved || mission.kind === 'order') return played
  if (mission.kind === 'find')
    return stage === mission.stage
      ? { ...played, miss: null, isSolved: true }
      : { ...played, miss: stage }

  const { from, to } = WATER_CYCLE_STAGES[stage]
  if (!from.includes(state.place)) return { ...played, miss: stage }
  const trail = [...state.trail, to]
  if (to !== 'sea')
    return { ...played, miss: null, place: to, trail, isRetry: false }
  const isGoodLap = mission.through === null || trail.includes(mission.through)
  return {
    ...played,
    miss: null,
    place: to,
    trail: isGoodLap ? trail : [],
    isSolved: isGoodLap,
    isRetry: !isGoodLap,
  }
}

/** A tap on a stage name in the ordering challenge. */
export const placeStage = (
  state: WaterCycleState,
  stage: CycleStage,
): WaterCycleState => {
  if (state.isSolved || state.placed.includes(stage)) return state
  if (!canPlace(state.placed, stage)) return { ...state, miss: stage }
  const placed = [...state.placed, stage]
  return {
    ...state,
    active: stage,
    miss: null,
    placed,
    isSolved: placed.length === WATER_CYCLE_STAGE_IDS.length,
  }
}

const nextMission = (state: WaterCycleState): WaterCycleState => ({
  ...initialWaterCycle(),
  mission: state.mission + 1,
})

/** Width of the pill behind a stage name, from its length. */
export const labelWidth = (text: string) => Math.round(text.length * 7.2 + 20)

export const stageLabel = (
  stage: CycleStage,
  locale: Locale,
): CycleLabelView => {
  const { label, name } = WATER_CYCLE_STAGES[stage]
  const text = tx(name, locale)
  const width = labelWidth(text)
  return {
    text,
    x: label.x,
    y: label.y,
    left: label.x - width / 2,
    top: label.y - WATER_CYCLE_LABEL_HEIGHT / 2,
    width,
    height: WATER_CYCLE_LABEL_HEIGHT,
  }
}

const spotState = (
  state: WaterCycleState,
  stage: CycleStage,
): CycleSpotState => {
  const mission = missionOf(state)
  if (mission.kind === 'find' && state.isSolved && stage === mission.stage)
    return 'right'
  if (mission.kind === 'order' && stage !== state.active)
    return state.placed.includes(stage) ? 'right' : 'idle'
  if (mission.kind !== 'order' && stage === state.miss) return 'wrong'
  return stage === state.active ? 'active' : 'idle'
}

const missionText = (
  state: WaterCycleState,
  locale: Locale,
): { text: string; doneText: string } => {
  const mission = missionOf(state)
  const read = (text: L10n) => tx(text, locale)
  const text = (key: keyof typeof WATER_CYCLE_TEXT) =>
    read(WATER_CYCLE_TEXT[key])
  const picked = state.miss ? read(WATER_CYCLE_STAGES[state.miss].name) : ''

  if (mission.kind === 'find') {
    const stage = WATER_CYCLE_STAGES[mission.stage]
    return {
      text: state.miss
        ? `${fill(text('findMiss'), { picked })} ${read(stage.clue)}`
        : read(stage.find),
      doneText: read(stage.found),
    }
  }

  if (mission.kind === 'order')
    return {
      text: state.miss
        ? read(WATER_CYCLE_ORDER_HINTS[expectedRank(state.placed) - 1])
        : text('order'),
      doneText: text('orderDone'),
    }

  const lead = state.miss
    ? fill(text('followMiss'), { picked })
    : state.isRetry
      ? text('followRetry')
      : state.trail.length === 0
        ? text(mission.through ? 'followGround' : 'follow')
        : ''
  const prompt = read(WATER_CYCLE_PLACES[state.place].prompt)
  return {
    text: lead ? `${lead} ${prompt}` : prompt,
    doneText: text(mission.through ? 'followGroundDone' : 'followDone'),
  }
}

/**
 * Everything the water-cycle lab draws for one state and one language, with
 * the handlers bound to `update`.
 */
export const buildWaterCycle = (
  spec: LabSpecOf<'water-cycle'>,
  state: WaterCycleState,
  locale: Locale,
  update: (change: (current: WaterCycleState) => WaterCycleState) => void,
): WaterCycleView => {
  const read = (text: L10n) => tx(text, locale)
  const text = (key: keyof typeof WATER_CYCLE_TEXT) =>
    read(WATER_CYCLE_TEXT[key])
  const mission = missionOf(state)
  const { active, isSolved } = state
  const place = WATER_CYCLE_PLACES[state.place]
  const stats: StatItem[] = [
    {
      id: 'stage',
      label: text('stage'),
      value: active ? read(WATER_CYCLE_STAGES[active].name) : text('none'),
      tone: 'accent',
    },
    {
      id: 'water',
      label: text('water'),
      value: active ? read(WATER_CYCLE_STAGES[active].water) : text('none'),
    },
    ...(mission.kind === 'follow'
      ? [{ id: 'drop', label: text('drop'), value: read(place.name) }]
      : []),
    ...(mission.kind === 'order'
      ? [
          {
            id: 'progress',
            label: text('progress'),
            value: `${state.placed.length}/${WATER_CYCLE_STAGE_IDS.length}`,
          },
        ]
      : []),
    {
      id: 'challenge',
      label: text('challenge'),
      value: `${(state.mission % WATER_CYCLE_MISSIONS.length) + 1}/${WATER_CYCLE_MISSIONS.length}`,
    },
  ]

  return {
    viewBox: `0 0 ${WATER_CYCLE_VIEW_WIDTH} ${WATER_CYCLE_VIEW_HEIGHT}`,
    cloudTone:
      active === 'precipitation'
        ? WATER_CYCLE_CLOUD_STYLES.raining
        : active === 'condensation'
          ? WATER_CYCLE_CLOUD_STYLES.forming
          : WATER_CYCLE_CLOUD_STYLES.calm,
    plays: {
      evaporation: active === 'evaporation',
      condensation: active === 'condensation',
      precipitation: active === 'precipitation',
      runoff: active === 'runoff',
      infiltration: active === 'infiltration',
    },
    spots: WATER_CYCLE_STAGE_IDS.map((stage) => ({
      id: stage,
      ...WATER_CYCLE_STAGES[stage].spot,
      state: spotState(state, stage),
      badge:
        mission.kind === 'order' && state.placed.includes(stage)
          ? String(state.placed.indexOf(stage) + 1)
          : '',
      ariaLabel: read(WATER_CYCLE_STAGES[stage].where),
      onPick: () => update((current) => tapStage(current, stage)),
    })),
    label: active ? stageLabel(active, locale) : null,
    drop:
      mission.kind === 'follow'
        ? { x: place.x, y: place.y, isVapour: state.place === 'sky' }
        : null,
    chips:
      mission.kind === 'order'
        ? orderChoices(state.mission).map((stage) => ({
            id: stage,
            label: state.placed.includes(stage)
              ? `${state.placed.indexOf(stage) + 1}. ${read(WATER_CYCLE_STAGES[stage].name)}`
              : read(WATER_CYCLE_STAGES[stage].name),
            state: state.placed.includes(stage)
              ? ('right' as const)
              : stage === state.miss
                ? ('wrong' as const)
                : ('idle' as const),
            onPick: () => update((current) => placeStage(current, stage)),
          }))
        : [],
    mission: {
      ...missionText(state, locale),
      isDone: isSolved,
      nextLabel: text(isSolved ? 'next' : 'skip'),
      onNext: () => update(nextMission),
    },
    stats,
    reading: active
      ? read(WATER_CYCLE_STAGES[active].reading)
      : text('readIntro'),
  }
}
