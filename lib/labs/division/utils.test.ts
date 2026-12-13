import { describe, expect, it } from 'vitest'

import { decimalText, toDecimal } from '@/lib/labs/column-operation/utils'
import type { DivisionState } from '@/lib/labs/division/types'
import {
  answerDivision,
  buildDivision,
  divisionLayout,
  divisionSeries,
  initialDivision,
  planDivision,
  toldSentence,
} from '@/lib/labs/division/utils'
import type { LabSpecOf } from '@/lib/labs/types'

type Spec = LabSpecOf<'division'>

const spec = (dividend: number, divisor: number, decimals?: number): Spec => ({
  id: 'division',
  dividend,
  divisor,
  ...(decimals === undefined ? {} : { decimals }),
})

const plan = (dividend: number, divisor: number, places = 0) =>
  planDivision({ dividend: toDecimal(dividend), divisor, places })

const quotientText = (dividend: number, divisor: number, places = 0) =>
  decimalText(plan(dividend, divisor, places).quotient, 'fr')

const remainderText = (dividend: number, divisor: number, places = 0) =>
  decimalText(plan(dividend, divisor, places).remainder, 'fr')

/** Plays a whole division with the right digits and returns the last state. */
const play = (settings: Spec, mission = 0) => {
  const steps = planDivision(divisionSeries(settings)[mission]).steps
  return steps.reduce<DivisionState>(
    (state, step) => answerDivision(settings, state, step.digit),
    { ...initialDivision(), mission },
  )
}

describe('long division of whole numbers', () => {
  it('takes two digits when the first is too small', () => {
    const result = plan(47, 6)
    expect(result.lead).toBe(4)
    expect(result.steps[0].partial).toBe(47)
    expect(quotientText(47, 6)).toBe('7')
    expect(remainderText(47, 6)).toBe('5')
  })

  it('brings the digits down one at a time', () => {
    const result = plan(395, 6)
    expect(result.steps.map((step) => step.partial)).toEqual([39, 35])
    expect(quotientText(395, 6)).toBe('65')
    expect(remainderText(395, 6)).toBe('5')
  })

  it('keeps a zero inside the quotient', () => {
    expect(quotientText(4203, 7)).toBe('600')
    expect(remainderText(4203, 7)).toBe('3')
    const result = plan(2405, 8)
    expect(result.quotient.digits).toEqual([3, 0, 0])
    expect(remainderText(2405, 8)).toBe('5')
    expect(plan(6012, 6).quotient.digits).toEqual([1, 0, 0, 2])
  })

  it('divides by two digits', () => {
    expect(quotientText(487, 23)).toBe('21')
    expect(remainderText(487, 23)).toBe('4')
  })

  it('writes 0 first when the dividend is smaller than the divisor', () => {
    expect(quotientText(3, 4)).toBe('0')
    expect(remainderText(3, 4)).toBe('3')
  })

  it('never lets a remainder reach the divisor, and the check holds', () => {
    const cases = [
      [47, 6],
      [395, 6],
      [487, 23],
      [9999, 7],
      [1000, 8],
      [90909, 9],
      [123456, 78],
    ]
    cases.forEach(([dividend, divisor]) => {
      const result = plan(dividend, divisor)
      const quotient = Number(result.quotient.digits.join(''))
      const rest = Number(result.remainder.digits.join(''))
      expect(rest).toBeLessThan(divisor)
      expect(quotient * divisor + rest).toBe(dividend)
    })
  })
})

describe('decimal quotients', () => {
  it('carries on after the comma', () => {
    expect(quotientText(27, 4, 2)).toBe('6,75')
    expect(remainderText(27, 4, 2)).toBe('0')
    expect(quotientText(3, 4, 2)).toBe('0,75')
  })

  it('stops at the places asked and keeps the remainder', () => {
    expect(quotientText(2, 3, 3)).toBe('0,666')
    expect(remainderText(2, 3, 3)).toBe('0,002')
  })

  it('divides a decimal dividend', () => {
    expect(quotientText(9.75, 3, 2)).toBe('3,25')
    expect(quotientText(17.4, 4, 2)).toBe('4,35')
    expect(quotientText(0.75, 3, 2)).toBe('0,25')
  })

  it('stops as soon as the remainder is zero', () => {
    const result = plan(9, 2, 3)
    expect(decimalText(result.quotient, 'fr')).toBe('4,5')
    expect(result.steps).toHaveLength(2)
  })

  it('opens the decimals once, on the step after the units', () => {
    const opening = plan(27, 4, 2).steps.filter((step) => step.opensDecimals)
    expect(opening).toHaveLength(1)
    expect(opening[0].brought).toBe(0)
  })

  it('checks quotient × divisor + remainder with integers', () => {
    const result = plan(2, 3, 3)
    const scaled = Number(result.quotient.digits.join(''))
    const rest = Number(result.remainder.digits.join(''))
    expect(scaled * 3 + rest).toBe(2000)
  })
})

describe('the lesson settings', () => {
  const settings: [number, number, number | undefined][] = [
    [47, 6, undefined],
    [395, 6, undefined],
    [27, 4, 2],
    [9.75, 3, 2],
    [3, 4, 2],
    [2, 3, 3],
    [17.4, 4, 2],
    [487, 23, 0],
  ]

  it.each(settings)(
    'plays %s ÷ %s to the end',
    (dividend, divisor, decimals) => {
      const lesson = spec(dividend, divisor, decimals)
      const state = play(lesson)
      const steps = planDivision(divisionSeries(lesson)[0]).steps
      expect(state.entered).toBe(steps.length)
      const view = buildDivision(lesson, state, 'fr', () => undefined)
      expect(view.mission.isDone).toBe(true)
      expect(view.mission.doneText).toContain('Vérification')
    },
  )

  it('has a series that starts with the lesson and stays the same', () => {
    const lesson = spec(395, 6)
    const first = divisionSeries(lesson)
    expect(first).toHaveLength(7)
    expect(first[0].divisor).toBe(6)
    expect(divisionSeries(lesson)).toEqual(first)
  })

  it('makes up divisions that all work, some with a zero inside', () => {
    const series = divisionSeries(spec(487, 23, 0))
    series.forEach((task) => {
      const result = planDivision(task)
      const quotient = Number(result.quotient.digits.join(''))
      const rest = Number(result.remainder.digits.join(''))
      const value = Number(task.dividend.digits.join(''))
      expect(quotient * task.divisor + rest).toBe(value)
    })
    expect(
      series.some((task) => planDivision(task).quotient.digits.includes(0)),
    ).toBe(true)
  })
})

describe('the pupil answers', () => {
  const lesson = spec(47, 6)

  it('moves on with the right digit', () => {
    expect(answerDivision(lesson, initialDivision(), 7)).toEqual({
      mission: 0,
      entered: 1,
      wrong: null,
    })
  })

  it('keeps a wrong digit to explain it', () => {
    const state = answerDivision(lesson, initialDivision(), 8)
    expect(state).toEqual({ mission: 0, entered: 0, wrong: 8 })
    const view = buildDivision(lesson, state, 'fr', () => undefined)
    expect(view.mission.text).toContain('plus que 47')
    const small = buildDivision(
      lesson,
      answerDivision(lesson, initialDivision(), 5),
      'fr',
      () => undefined,
    )
    expect(small.mission.text).toContain('plus grand')
  })

  it('says what was done after a right digit', () => {
    const result = plan(395, 6)
    expect(toldSentence(result, result.steps[0], 'fr')).toContain('6 × 6 = 36')
    expect(toldSentence(result, result.steps[0], 'fr')).toContain(
      'abaisse le 5',
    )
  })

  it('says a zero is written when the number is smaller than the divisor', () => {
    const result = plan(4203, 7)
    expect(toldSentence(result, result.steps[1], 'fr')).toContain(
      '0 au quotient',
    )
  })

  it('goes to the next division', () => {
    let state = initialDivision()
    const view = buildDivision(lesson, state, 'fr', (change) => {
      state = change(state)
    })
    view.mission.onNext()
    expect(state.mission).toBe(1)
  })
})

describe('the drawing', () => {
  it('keeps everything inside the viewBox', () => {
    const cases = [spec(47, 6), spec(395, 6), spec(2, 3, 3), spec(487, 23, 0)]
    cases.forEach((lesson) => {
      const finished = play(lesson)
      const view = buildDivision(lesson, finished, 'fr', () => undefined)
      const [, , width, height] = view.viewBox.split(' ').map(Number)
      const points = [...view.inked, ...view.written]
      points.forEach((item) => {
        expect(item.x).toBeGreaterThan(0)
        expect(item.x).toBeLessThan(width)
        expect(item.y).toBeGreaterThan(0)
        expect(item.y).toBeLessThan(height)
      })
      ;[...view.frame, ...view.rules].forEach((line) => {
        expect(Math.min(line.x1, line.x2)).toBeGreaterThanOrEqual(0)
        expect(Math.max(line.x1, line.x2)).toBeLessThanOrEqual(width)
        expect(Math.max(line.y1, line.y2)).toBeLessThanOrEqual(height)
      })
    })
  })

  it('puts the quotient to the right of the bar', () => {
    const result = plan(27, 4, 2)
    const layout = divisionLayout(result)
    expect(layout.right).toBeGreaterThan(layout.bar)
    expect(layout.end).toBeGreaterThan(layout.right)
  })

  it('shows the box of the digit to find, and none when done', () => {
    const lesson = spec(47, 6)
    const start = buildDivision(
      lesson,
      initialDivision(),
      'fr',
      () => undefined,
    )
    expect(start.target).not.toBeNull()
    expect(start.focus).not.toBeNull()
    const end = buildDivision(lesson, play(lesson), 'fr', () => undefined)
    expect(end.target).toBeNull()
    expect(end.focus).toBeNull()
  })

  it('writes the product, the rule and the rest after a right digit', () => {
    const lesson = spec(47, 6)
    const view = buildDivision(
      lesson,
      answerDivision(lesson, initialDivision(), 7),
      'fr',
      () => undefined,
    )
    const texts = view.written.map((item) => item.text)
    expect(texts).toEqual(expect.arrayContaining(['7', '4', '2', '−', '5']))
    expect(view.rules).toHaveLength(1)
  })
})
