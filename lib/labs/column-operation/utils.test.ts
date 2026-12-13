import { describe, expect, it } from 'vitest'

import type {
  ColumnOperationState,
  Decimal,
  OperationKind,
} from '@/lib/labs/column-operation/types'
import {
  answerDigit,
  buildColumnOperation,
  compareDecimals,
  decimalText,
  initialColumnOperation,
  makeSum,
  operationSeries,
  planSheet,
  sameShape,
  sheetLayout,
  stepSentences,
  tidyDecimal,
  toDecimal,
  writtenSoFar,
} from '@/lib/labs/column-operation/utils'
import type { LabSpecOf } from '@/lib/labs/types'
import { randomInt, seeded } from '@/lib/random/utils'

type Spec = LabSpecOf<'column-operation'>

/** The number as a whole count of 10^-scale, to check the digits with integers. */
const scaled = (value: Decimal, scale: number) =>
  Number(value.digits.join('')) * 10 ** (scale - value.scale)

const fromScaled = (count: number, scale: number) =>
  tidyDecimal({ digits: [...String(count)].map(Number), scale })

const expected = (kind: OperationKind, a: Decimal, b: Decimal) => {
  if (kind === 'multiplication')
    return fromScaled(
      scaled(a, a.scale) * scaled(b, b.scale),
      a.scale + b.scale,
    )
  const scale = Math.max(a.scale, b.scale)
  const left = scaled(a, scale)
  const right = scaled(b, scale)
  return fromScaled(
    kind === 'addition' ? left + right : Math.abs(left - right),
    scale,
  )
}

const result = (kind: OperationKind, a: number, b: number) =>
  decimalText(
    planSheet(makeSum(kind, toDecimal(a), toDecimal(b))).result,
    'fr',
  ).replace(/\u00a0/g, ' ')

/** Plays a whole operation with the right digits and returns the last state. */
const play = (spec: Spec, mission = 0) => {
  const sheet = planSheet(operationSeries(spec)[mission])
  return sheet.steps.reduce<ColumnOperationState>(
    (state, step) => answerDigit(spec, state, step.digit),
    { ...initialColumnOperation(), mission },
  )
}

describe('decimals as digits', () => {
  it('reads a number through its decimal writing', () => {
    expect(toDecimal(12.75)).toEqual({ digits: [1, 2, 7, 5], scale: 2 })
    expect(toDecimal(0.1 + 0.2)).toEqual({ digits: [0, 3], scale: 1 })
    expect(toDecimal(4000)).toEqual({ digits: [4, 0, 0, 0], scale: 0 })
    expect(toDecimal(0.05)).toEqual({ digits: [0, 0, 5], scale: 2 })
  })

  it('drops the zeros that say nothing and writes with a comma', () => {
    expect(tidyDecimal({ digits: [0, 0, 7], scale: 0 })).toEqual({
      digits: [7],
      scale: 0,
    })
    expect(tidyDecimal({ digits: [1, 0, 0], scale: 1 })).toEqual({
      digits: [1, 0],
      scale: 0,
    })
    expect(tidyDecimal({ digits: [1, 5], scale: 2 })).toEqual({
      digits: [0, 1, 5],
      scale: 2,
    })
    expect(decimalText(toDecimal(1250.5), 'fr')).toBe('1\u00a0250,5')
    expect(decimalText(toDecimal(0.75), 'es')).toBe('0,75')
  })

  it('compares decimals of different lengths', () => {
    expect(compareDecimals(toDecimal(3.75), toDecimal(12.5))).toBeLessThan(0)
    expect(compareDecimals(toDecimal(2.5), toDecimal(2.45))).toBeGreaterThan(0)
    expect(compareDecimals(toDecimal(7), toDecimal(7))).toBe(0)
  })
})

describe('addition in columns', () => {
  it('aligns the commas and carries', () => {
    expect(result('addition', 47.8, 6.75)).toBe('54,55')
    expect(result('addition', 4578, 2964)).toBe('7 542')
    expect(result('addition', 0.5, 0.5)).toBe('1')
  })

  it('carries across several columns and writes the last carry in front', () => {
    const sheet = planSheet(makeSum('addition', toDecimal(999), toDecimal(1)))
    expect(sheet.steps.map((step) => step.digit)).toEqual([0, 0, 0, 1])
    expect(sheet.steps.at(-1)?.say.type).toBe('last-carry')
    expect(sheet.columns).toBe(4)
    expect(decimalText(sheet.result, 'fr')).toBe('1\u00a0000')
  })

  it('fills the missing decimals with grey zeros', () => {
    const sheet = planSheet(makeSum('addition', toDecimal(12), toDecimal(3.75)))
    const ghosts = sheet.cells.filter((cell) => cell.tone === 'ghost')
    expect(ghosts.map((cell) => `${cell.row}${cell.column}`)).toEqual([
      'a0',
      'a1',
    ])
    expect(sheet.commas.map((comma) => comma.tone)).toEqual(['ghost', 'ink'])
    expect(decimalText(sheet.result, 'fr')).toBe('15,75')
  })

  it('says what was computed, with the carry', () => {
    const sheet = planSheet(makeSum('addition', toDecimal(47), toDecimal(38)))
    const told = stepSentences(sheet.steps[0].say, 'fr').told
    expect(told).toContain('7 + 8 = 15')
    expect(told).toContain('je retiens 1')
    const next = stepSentences(sheet.steps[1].say, 'fr')
    expect(next.ask).toContain('4 + 3, plus 1 de retenue')
    expect(next.told).toContain('4 + 3 + 1 = 8')
    expect(stepSentences(sheet.steps[0].say, 'es').told).toContain('me llevo 1')
  })
})

describe('subtraction by breaking a ten', () => {
  it('borrows from the next column', () => {
    expect(result('soustraction', 52, 27)).toBe('25')
    expect(result('soustraction', 12.5, 3.75)).toBe('8,75')
    expect(result('soustraction', 27, 52)).toBe('25')
  })

  it('goes through zeros in the middle', () => {
    const sheet = planSheet(
      makeSum('soustraction', toDecimal(503), toDecimal(278)),
    )
    const [units] = sheet.steps
    expect(units.say).toMatchObject({ type: 'break', more: 13, isFar: true })
    expect(units.struck.map((cell) => cell.column)).toEqual([1, 2])
    expect(units.before.map((cell) => cell.text)).toEqual(['9', '4', '1'])
    expect(decimalText(sheet.result, 'fr')).toBe('225')
    expect(result('soustraction', 1000, 1)).toBe('999')
    expect(result('soustraction', 4002, 1765)).toBe('2 237')
  })

  it('rewrites a digit that lends, then breaks for itself', () => {
    const sheet = planSheet(
      makeSum('soustraction', toDecimal(532), toDecimal(187)),
    )
    // The 3 lends a ten (2 left), then needs one: 12 is written above it.
    expect(sheet.steps[1].say).toMatchObject({
      type: 'break',
      top: 2,
      more: 12,
    })
    expect(writtenSoFar(sheet, 1).map((cell) => cell.text)).toContain('12')
    expect(decimalText(sheet.result, 'fr')).toBe('345')
  })

  it('does not ask for zeros in front of the result', () => {
    const sheet = planSheet(
      makeSum('soustraction', toDecimal(105), toDecimal(98)),
    )
    expect(sheet.steps).toHaveLength(1)
    expect(decimalText(sheet.result, 'fr')).toBe('7')
    const small = planSheet(
      makeSum('soustraction', toDecimal(1.2), toDecimal(0.75)),
    )
    expect(small.steps.map((step) => step.digit)).toEqual([5, 4, 0])
    expect(decimalText(small.result, 'fr')).toBe('0,45')
  })

  it('explains the break in words', () => {
    const sheet = planSheet(
      makeSum('soustraction', toDecimal(52), toDecimal(27)),
    )
    const { ask, told, hint } = stepSentences(sheet.steps[0].say, 'fr')
    expect(ask).toContain('1 dizaine en 10 unités')
    expect(ask).toContain('12 − 7')
    expect(told).toContain('12 − 7 = 5')
    expect(hint).toContain('ajouter à 7 pour arriver à 12')
  })
})

describe('multiplication in columns', () => {
  it('multiplies by one digit with carries', () => {
    const sheet = planSheet(
      makeSum('multiplication', toDecimal(345), toDecimal(7)),
    )
    expect(sheet.steps.map((step) => step.digit)).toEqual([5, 1, 4, 2])
    expect(sheet.rows.map((row) => row.id)).toEqual([
      'carry',
      'a',
      'b',
      'result',
    ])
    expect(stepSentences(sheet.steps[1].say, 'fr').told).toContain(
      '7 × 4 + 3 = 31',
    )
  })

  it('shifts each line and adds them', () => {
    const sheet = planSheet(
      makeSum('multiplication', toDecimal(34.5), toDecimal(27)),
    )
    expect(sheet.rows.map((row) => row.id)).toEqual([
      'carry',
      'a',
      'b',
      'sum-carry',
      'p0',
      'p1',
      'result',
    ])
    expect(decimalText(sheet.result, 'fr')).toBe('931,5')
    const last = sheet.steps.at(-1)
    expect(last?.say).toEqual({ type: 'comma', count: 1 })
    expect(last?.digit).toBe(1)
  })

  it('skips the line of a zero in the multiplier', () => {
    const sheet = planSheet(
      makeSum('multiplication', toDecimal(305), toDecimal(207)),
    )
    const shift = sheet.steps.find((step) => step.row === 'p1')
    expect(shift?.before.map((cell) => cell.text)).toEqual(['0', '0'])
    expect(shift?.say).toMatchObject({ lead: { type: 'shift', zeros: 2 } })
    expect(decimalText(sheet.result, 'fr')).toBe('63\u00a0135')
    expect(result('multiplication', 46, 30)).toBe('1 380')
  })

  it('places the comma and the zeros in front', () => {
    expect(result('multiplication', 0.05, 3)).toBe('0,15')
    expect(result('multiplication', 2.5, 4)).toBe('10')
    expect(result('multiplication', 1.25, 0.4)).toBe('0,5')
    expect(result('multiplication', 0, 7)).toBe('0')
  })

  it('wipes the carries of a line when the next one starts', () => {
    const sheet = planSheet(
      makeSum('multiplication', toDecimal(48), toDecimal(36)),
    )
    const first = sheet.steps.findIndex((step) => step.row === 'p1')
    const carries = (entered: number) =>
      writtenSoFar(sheet, entered).filter((cell) => cell.row === 'carry')
    expect(carries(first - 1).length).toBeGreaterThan(0)
    expect(carries(first)).toHaveLength(0)
  })
})

describe('every operation', () => {
  it('agrees with whole-number arithmetic on many cases', () => {
    const random = seeded(2026)
    const kinds: OperationKind[] = [
      'addition',
      'soustraction',
      'multiplication',
    ]
    const number = (longest: number, deepest: number): Decimal => {
      const scale = randomInt(random, 0, deepest)
      const whole = randomInt(random, 1, longest)
      return sameShape(random, {
        digits: Array.from({ length: whole + scale }, () => 1),
        scale,
      })
    }
    for (const kind of kinds)
      for (let round = 0; round < 400; round += 1) {
        const a = number(kind === 'multiplication' ? 4 : 6, 3)
        const b = number(kind === 'multiplication' ? 3 : 6, 3)
        const sheet = planSheet(makeSum(kind, a, b))
        expect(sheet.result).toEqual(expected(kind, a, b))
      }
  })

  it('handles zeros inside the numbers', () => {
    expect(result('addition', 1005, 995)).toBe('2 000')
    expect(result('addition', 90.09, 9.91)).toBe('100')
    expect(result('soustraction', 10.01, 9.99)).toBe('0,02')
    expect(result('soustraction', 70000, 6)).toBe('69 994')
    expect(result('multiplication', 1009, 90)).toBe('90 810')
    expect(result('multiplication', 40.05, 105)).toBe('4 205,25')
  })
})

describe('the lab', () => {
  const spec: Spec = {
    id: 'column-operation',
    operation: 'addition',
    a: 47.8,
    b: 6.75,
  }

  it('moves on a right digit and keeps a wrong one to explain it', () => {
    const start = initialColumnOperation()
    const wrong = answerDigit(spec, start, 4)
    expect(wrong).toEqual({ mission: 0, entered: 0, wrong: 4 })
    const view = buildColumnOperation(spec, wrong, 'fr', () => {})
    expect(view.mission.text).toContain('0 + 5')
    expect(view.keys.find((key) => key.digit === 4)?.state).toBe('wrong')
    expect(answerDigit(spec, wrong, 5)).toEqual({
      mission: 0,
      entered: 1,
      wrong: null,
    })
  })

  it('ends with the result once every digit is written', () => {
    const end = play(spec)
    const view = buildColumnOperation(spec, end, 'fr', () => {})
    expect(view.mission.isDone).toBe(true)
    expect(view.mission.doneText).toBe('47,8 + 6,75 = 54,55')
    expect(view.keys.every((key) => key.isDisabled)).toBe(true)
    expect(answerDigit(spec, end, 3)).toBe(end)
  })

  it('binds the keypad and the next button', () => {
    const states: ColumnOperationState[] = []
    const view = buildColumnOperation(
      spec,
      initialColumnOperation(),
      'es',
      (change) => states.push(change(initialColumnOperation())),
    )
    view.keys.find((key) => key.digit === 5)?.onPick()
    view.mission.onNext()
    expect(states).toEqual([
      { mission: 0, entered: 1, wrong: null },
      { mission: 1, entered: 0, wrong: null },
    ])
  })

  it('makes a series of the same kind and size, the same each time', () => {
    const series = operationSeries(spec)
    expect(series).toEqual(operationSeries(spec))
    expect(series).toHaveLength(7)
    for (const sum of series) {
      expect(sum.kind).toBe('addition')
      expect(sum.a.digits).toHaveLength(3)
      expect(sum.a.scale).toBe(1)
      expect(sum.b.digits).toHaveLength(3)
      expect(sum.b.scale).toBe(2)
    }
    const times = operationSeries({
      ...spec,
      operation: 'multiplication',
      b: 6,
    })
    expect(times.slice(1).every((sum) => sum.b.digits[0] >= 2)).toBe(true)
    const minus = operationSeries({ ...spec, operation: 'soustraction' })
    expect(minus.every((sum) => compareDecimals(sum.a, sum.b) >= 0)).toBe(true)
  })

  it('keeps every digit, box and line inside the drawing', () => {
    const specs: Spec[] = [
      spec,
      { id: 'column-operation', operation: 'soustraction', a: 5003, b: 278.5 },
      { id: 'column-operation', operation: 'multiplication', a: 34.5, b: 27 },
      {
        id: 'column-operation',
        operation: 'multiplication',
        a: 9999.99,
        b: 999,
      },
      { id: 'column-operation', operation: 'addition', a: 9999999, b: 9999999 },
    ]
    for (const item of specs)
      for (let mission = 0; mission < 7; mission += 1) {
        const sheet = planSheet(operationSeries(item)[mission])
        const layout = sheetLayout(sheet)
        for (let entered = 0; entered <= sheet.steps.length; entered += 1) {
          const view = buildColumnOperation(
            item,
            { mission, entered, wrong: null },
            'fr',
            () => {},
          )
          expect(view.viewBox).toBe(`0 0 ${layout.width} ${layout.height}`)
          for (const digit of [...view.inked, ...view.written]) {
            expect(digit.x).toBeGreaterThan(0)
            expect(digit.x).toBeLessThan(layout.width)
            expect(digit.y).toBeGreaterThan(0)
            expect(digit.y).toBeLessThan(layout.height)
          }
          const boxes = view.target ? [...view.focus, view.target] : view.focus
          for (const box of boxes) {
            expect(box.x).toBeGreaterThanOrEqual(0)
            expect(box.x + box.width).toBeLessThanOrEqual(layout.width)
            expect(box.y + box.height).toBeLessThanOrEqual(layout.height)
          }
          const keys = [...view.inked, ...view.written].map(
            (digit) => digit.key,
          )
          expect(new Set(keys).size).toBe(keys.length)
        }
      }
  })
})
