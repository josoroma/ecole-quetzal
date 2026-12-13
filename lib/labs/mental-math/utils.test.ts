import { describe, expect, it, vi } from 'vitest'

import {
  MENTAL_MATH_FREE_TARGET,
  MENTAL_MATH_TARGETS,
} from '@/lib/labs/mental-math/constants'
import { buildMentalMath, missionTarget } from '@/lib/labs/mental-math/utils'
import {
  MENTAL_FREE_COUNT,
  MENTAL_PAD_KEYS,
  MENTAL_ROUND_SECONDS,
  MENTAL_SKILL_INFO,
} from '@/lib/mental/constants'
import {
  buildMentalRound,
  currentQuestion,
  initialMentalRound,
  pressMentalKey,
  startMentalRound,
  tickMentalRound,
} from '@/lib/mental/round/utils'
import type {
  MentalMode,
  MentalRoundView,
  MentalRoundState,
} from '@/lib/mental/types'
import type { MentalRecord } from '@/lib/progress/schema'

const SPEC = { id: 'mental-math', skill: 'tables' } as const
const NO_RECORD: MentalRecord = { best: 0, rounds: 0 }

const repeat = (
  state: MentalRoundState,
  times: number,
  step: (current: MentalRoundState) => MentalRoundState,
) => Array.from({ length: times }).reduce<MentalRoundState>(step, state)

const typeNumber = (state: MentalRoundState, value: number) =>
  [...String(value)].reduce(
    (current, digit) =>
      MENTAL_PAD_KEYS.filter((key) => key === digit).reduce(
        (typed, key) => pressMentalKey(typed, key),
        current,
      ),
    state,
  )

const answerRight = (state: MentalRoundState) =>
  pressMentalKey(typeNumber(state, currentQuestion(state).answer), 'valider')

const answerWrong = (state: MentalRoundState) =>
  pressMentalKey(
    typeNumber(state, currentQuestion(state).answer + 1),
    'valider',
  )

const start = (mode: MentalMode, record: MentalRecord) =>
  startMentalRound(initialMentalRound(), 'tables', mode, record)

/** A minute played to its end with a number of right answers. */
const minute = (right: number, record = NO_RECORD) =>
  repeat(
    repeat(start('chrono', record), right, answerRight),
    MENTAL_ROUND_SECONDS,
    tickMentalRound,
  )

/** Ten questions without the clock, the first ones right. */
const series = (right: number) =>
  repeat(
    repeat(start('libre', NO_RECORD), right, answerRight),
    MENTAL_FREE_COUNT - right,
    answerWrong,
  )

const handle = (
  state: MentalRoundState,
  mode: MentalMode = 'chrono',
  record = NO_RECORD,
  actions = { onKey: () => {}, onStart: () => {}, onStop: () => {} },
): MentalRoundView =>
  buildMentalRound(
    state,
    { skill: 'tables', mode, record, tone: 'jade' },
    'fr',
    actions,
  )

const noMode = () => {}

describe('the challenges', () => {
  it('rise with the record, then ask for one more than the record', () => {
    expect(missionTarget(0)).toBe(MENTAL_MATH_TARGETS[0])
    expect(missionTarget(5)).toBe(8)
    expect(missionTarget(7)).toBe(8)
    expect(missionTarget(29)).toBe(30)
    expect(missionTarget(30)).toBe(31)
    expect(missionTarget(44)).toBe(45)
    const sorted = [...MENTAL_MATH_TARGETS].sort((left, right) => left - right)
    expect(MENTAL_MATH_TARGETS).toEqual(sorted)
    expect(new Set(MENTAL_MATH_TARGETS).size).toBe(MENTAL_MATH_TARGETS.length)
  })

  it('wait for the pupil to start the clock', () => {
    const onStart = vi.fn()
    const round = handle(initialMentalRound(), 'chrono', NO_RECORD, {
      onKey: () => {},
      onStart,
      onStop: () => {},
    })
    const lab = buildMentalMath(SPEC, round, 'fr', noMode)
    expect(lab.mission.isDone).toBe(false)
    expect(lab.mission.text).toContain('5 réponses justes en une minute')
    expect(lab.mission.nextLabel).toBe('Démarrer')
    lab.mission.onNext()
    expect(onStart).toHaveBeenCalledOnce()
  })

  it('aim above the record already set', () => {
    const round = handle(initialMentalRound(), 'chrono', {
      best: 13,
      rounds: 6,
    })
    const lab = buildMentalMath(SPEC, round, 'es', noMode)
    expect(lab.mission.text).toContain('16')
    expect(lab.mission.text).toContain('Reto')
  })

  it('let the pupil stop a round that is running', () => {
    const onStop = vi.fn()
    const round = handle(start('chrono', NO_RECORD), 'chrono', NO_RECORD, {
      onKey: () => {},
      onStart: () => {},
      onStop,
    })
    const lab = buildMentalMath(SPEC, round, 'fr', noMode)
    expect(lab.mission.isDone).toBe(false)
    expect(lab.mission.nextLabel).toBe('Arrêter')
    lab.mission.onNext()
    expect(onStop).toHaveBeenCalledOnce()
  })

  it('are met when the minute reaches the target, and name the next one', () => {
    const lab = buildMentalMath(SPEC, handle(minute(6)), 'fr', noMode)
    expect(lab.mission.isDone).toBe(true)
    expect(lab.mission.doneText).toContain('6')
    expect(lab.mission.doneText).toContain('8')
    expect(lab.mission.nextLabel).toBe('Rejouer')
  })

  it('say what to look at when the target is missed', () => {
    const record = { best: 9, rounds: 2 }
    const lab = buildMentalMath(
      SPEC,
      handle(minute(4, record), 'chrono', record),
      'fr',
      noMode,
    )
    expect(lab.mission.isDone).toBe(false)
    expect(lab.mission.text).toContain('4 sur les 12')
    expect(lab.mission.text).toContain('calculs à revoir')
    expect(lab.mission.nextLabel).toBe('Rejouer')
  })

  it('ask for eight out of ten without the clock', () => {
    const ready = buildMentalMath(
      SPEC,
      handle(initialMentalRound(), 'libre'),
      'fr',
      noMode,
    )
    expect(ready.mission.text).toContain(
      `${MENTAL_MATH_FREE_TARGET} réponses justes sur ${MENTAL_FREE_COUNT}`,
    )
    const met = buildMentalMath(SPEC, handle(series(8), 'libre'), 'fr', noMode)
    expect(met.mission.isDone).toBe(true)
    expect(met.mission.doneText).toContain('8 sur 10')
    const missed = buildMentalMath(
      SPEC,
      handle(series(7), 'libre'),
      'fr',
      noMode,
    )
    expect(missed.mission.isDone).toBe(false)
    expect(missed.mission.text).toContain('7 sur 10')
  })
})

describe('the lab around the round', () => {
  it('shows the figures of the round and the record', () => {
    const record = { best: 9, rounds: 2 }
    const played = answerWrong(repeat(start('chrono', record), 3, answerRight))
    const lab = buildMentalMath(
      SPEC,
      handle(played, 'chrono', record),
      'fr',
      noMode,
    )
    expect(lab.stats.map((stat) => stat.value)).toEqual(['3', '1', '9', '2'])
    expect(lab.stats.map((stat) => stat.id)).toEqual([
      'right',
      'missed',
      'best',
      'rounds',
    ])
  })

  it('gives the tip of the skill as its reading, in both languages', () => {
    const round = handle(initialMentalRound())
    expect(buildMentalMath(SPEC, round, 'es', noMode).reading).toBe(
      MENTAL_SKILL_INFO.tables.tip.es,
    )
    expect(
      buildMentalMath(
        { id: 'mental-math', skill: 'pourcentages' },
        round,
        'es',
        noMode,
      ).reading,
    ).toBe(MENTAL_SKILL_INFO.pourcentages.tip.es)
  })

  it('stops the round when the pupil changes the mode', () => {
    const onStop = vi.fn()
    const setMode = vi.fn()
    const round = handle(start('chrono', NO_RECORD), 'chrono', NO_RECORD, {
      onKey: () => {},
      onStart: () => {},
      onStop,
    })
    const lab = buildMentalMath(SPEC, round, 'fr', setMode)
    expect(lab.modes.value).toBe('chrono')
    expect(lab.modes.options.map((option) => option.value)).toEqual([
      'chrono',
      'libre',
    ])
    lab.modes.onChange(['chrono'])
    lab.modes.onChange([])
    expect(setMode).not.toHaveBeenCalled()
    expect(onStop).not.toHaveBeenCalled()
    lab.modes.onChange(['libre'])
    expect(onStop).toHaveBeenCalledOnce()
    expect(setMode).toHaveBeenCalledWith('libre')
  })
})
