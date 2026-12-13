import { describe, expect, it } from 'vitest'

import { DURATION_MISSIONS } from '@/lib/labs/clock/constants'
import {
  buildClock,
  clockFace,
  dayPeriod,
  digitalClock,
  dragHourHand,
  dragMinuteHand,
  formatClock,
  handAngles,
  initialClock,
  jumpArc,
  nearestTotal,
  pointAngle,
  readChoices,
  timeWords,
  timelineRange,
  timelineX,
} from '@/lib/labs/clock/utils'
import type { ClockState } from '@/lib/labs/clock/types'
import type { LabSpecOf } from '@/lib/labs/types'

const at = (hour: number, minute: number) => hour * 60 + minute

describe('time in words', () => {
  it('writes French times', () => {
    expect(timeWords(at(3, 0), 'fr')).toBe('trois heures')
    expect(timeWords(at(3, 15), 'fr')).toBe('trois heures et quart')
    expect(timeWords(at(3, 30), 'fr')).toBe('trois heures et demie')
    expect(timeWords(at(3, 45), 'fr')).toBe('quatre heures moins le quart')
    expect(timeWords(at(3, 40), 'fr')).toBe('quatre heures moins vingt')
    expect(timeWords(at(3, 5), 'fr')).toBe('trois heures cinq')
    expect(timeWords(at(1, 25), 'fr')).toBe('une heure vingt-cinq')
    expect(timeWords(at(12, 0), 'fr')).toBe('midi')
    expect(timeWords(at(12, 30), 'fr')).toBe('midi et demi')
    expect(timeWords(at(0, 0), 'fr')).toBe('minuit')
    expect(timeWords(at(0, 30), 'fr')).toBe('minuit et demi')
    expect(timeWords(at(11, 50), 'fr')).toBe('midi moins dix')
    expect(timeWords(at(23, 55), 'fr')).toBe('minuit moins cinq')
    expect(timeWords(at(15, 15), 'fr')).toBe('trois heures et quart')
  })

  it('writes Spanish times', () => {
    expect(timeWords(at(3, 15), 'es')).toBe('las tres y cuarto')
    expect(timeWords(at(1, 30), 'es')).toBe('la una y media')
    expect(timeWords(at(3, 45), 'es')).toBe('las cuatro menos cuarto')
    expect(timeWords(at(3, 40), 'es')).toBe('las cuatro menos veinte')
    expect(timeWords(at(12, 0), 'es')).toBe('las doce en punto')
    expect(timeWords(at(0, 5), 'es')).toBe('las doce y cinco')
  })

  it('writes English times', () => {
    expect(timeWords(at(3, 0), 'en')).toBe('three o’clock')
    expect(timeWords(at(3, 20), 'en')).toBe('twenty past three')
    expect(timeWords(at(4, 45), 'en')).toBe('a quarter to five')
    expect(timeWords(at(7, 30), 'en')).toBe('half past seven')
    expect(timeWords(at(11, 55), 'en')).toBe('five to twelve')
  })

  it('has words for every five-minute step of the day, in every language', () => {
    for (const language of ['fr', 'es', 'en'] as const) {
      const seen = new Set<string>()
      for (let time = 0; time < 720; time += 5) {
        const words = timeWords(time, language)
        expect(words).not.toMatch(/\d/)
        expect(words).not.toMatch(/undefined/)
        seen.add(words)
      }
      expect(seen.size).toBe(144)
      expect(timeWords(at(15, 25), language)).toBe(
        timeWords(at(3, 25), language),
      )
    }
  })
})

describe('formats and parts of the day', () => {
  it('formats digits', () => {
    expect(digitalClock(at(8, 5))).toBe('08:05')
    expect(digitalClock(1440 + 65)).toBe('01:05')
    expect(formatClock(at(15, 5), 'en')).toBe('15:05')
    expect(formatClock(at(15, 5), 'fr')).toContain('h')
  })

  it('tells morning from afternoon', () => {
    expect(dayPeriod(at(9, 0), 'fr')).toBe('du matin')
    expect(dayPeriod(at(15, 0), 'es')).toBe('de la tarde')
    expect(dayPeriod(at(0, 0), 'en')).toBe('midnight')
  })
})

describe('hands', () => {
  it('turns the hands', () => {
    expect(handAngles(at(3, 0))).toEqual({ hour: 90, minute: 1080 })
    expect(pointAngle(10, 0, 0, 0)).toBe(90)
    expect(pointAngle(0, 10, 0, 0)).toBe(180)
  })

  it('moves the minute hand across the hour by five minutes', () => {
    expect(dragMinuteHand(at(3, 55), 6)).toBe(at(4, 0))
    expect(dragMinuteHand(at(3, 5), 354)).toBe(at(3, 0))
    expect(dragMinuteHand(at(3, 0), 90)).toBe(at(3, 15))
  })

  it('moves the hour hand and keeps the minutes', () => {
    expect(dragHourHand(at(3, 20), 130)).toBe(at(4, 20))
    expect(dragHourHand(at(11, 0), 0)).toBe(at(12, 0))
  })

  it('finds the same time of day near the current total', () => {
    expect(nearestTotal(at(23, 50), at(0, 10))).toBe(1440 + 10)
    expect(nearestTotal(720, 480)).toBe(480)
  })
})

describe('geometry', () => {
  it('keeps the dial inside its box', () => {
    const face = clockFace(150, 150, 1)
    expect(face.ticks).toHaveLength(60)
    expect(face.numbers).toHaveLength(12)
    for (const label of [...face.numbers, ...face.minutes]) {
      expect(label.x).toBeGreaterThan(0)
      expect(label.x).toBeLessThan(300)
      expect(label.y).toBeGreaterThan(0)
      expect(label.y).toBeLessThan(300)
    }
    expect(clockFace(104, 100, 0.62).minutes).toHaveLength(0)
  })

  it('places the time line', () => {
    const range = timelineRange(at(14, 30), at(16, 10))
    expect(range).toEqual({ from: at(14, 0), to: at(17, 0) })
    expect(timelineX(range.from, range)).toBeLessThan(
      timelineX(range.to, range),
    )
    expect(jumpArc('a', 50, 100, '10 min').text).toBe('10 min')
    expect(jumpArc('a', 50, 60, '10 min').text).toBe('')
  })

  it('offers four different choices including the right one', () => {
    for (const as of ['digits', 'words'] as const) {
      for (let time = 0; time < 1440; time += 5) {
        const choices = readChoices(time, as, 'fr')
        expect(choices).toHaveLength(4)
        expect(choices).toContain(time)
      }
    }
  })
})

describe('the lab', () => {
  const spec: LabSpecOf<'clock'> = { id: 'clock', mode: 'lire' }
  const run = (state: ClockState, locale: 'fr' | 'es', mode = spec) => {
    let next = state
    const view = buildClock(mode, state, locale, (change) => {
      next = change(next)
    })
    return { view, state: () => next }
  }

  it('starts at noon with a time to set, and the steppers move the hands', () => {
    const state = initialClock(spec)
    const { view, state: after } = run(state, 'fr')
    expect(view.mission.isDone).toBe(false)
    view.controls.steppers[1].onIncrease()
    view.controls.steppers[0].onDecrease()
    expect(after().total).toBe(state.total + 5 - 60)
  })

  it('is done when the hands show the asked time', () => {
    const state: ClockState = { ...initialClock(spec), total: 480 }
    expect(run(state, 'fr').view.mission.isDone).toBe(true)
  })

  it('works in English and in Spanish', () => {
    const en = run(initialClock({ ...spec, language: 'en' }), 'fr', {
      ...spec,
      language: 'en',
    })
    expect(en.view.mission.text).toContain('three o’clock')
    const es = run({ ...initialClock(spec), total: 480 }, 'es')
    expect(es.view.words?.text).toBe('las ocho en punto')
  })

  it('measures a duration with jumps that may cross midnight', () => {
    const duree: LabSpecOf<'clock'> = { id: 'clock', mode: 'duree' }
    const index = DURATION_MISSIONS.findIndex((item) => item.end > 1440)
    let state: ClockState = { ...initialClock(duree), mission: index }
    const mission = DURATION_MISSIONS[index]
    const total = mission.end - mission.start
    state = { ...state, jumps: [total - 60, 60] }
    const { view } = run(state, 'es', duree)
    expect(view.mission.isDone).toBe(true)
    expect(view.line?.state).toBe('done')
    const left = run({ ...state, jumps: [] }, 'fr', duree)
    expect(left.view.line?.state).toBe('under')
    expect(left.view.controls.undo?.isDisabled).toBe(true)
  })
})
