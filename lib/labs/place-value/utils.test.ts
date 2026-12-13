import { describe, expect, it } from 'vitest'

import {
  CHART_HEIGHT,
  COLUMN_WIDTH,
  COUNTER_RADIUS,
  DECIMAL_MISSIONS,
  PLACE_COLUMNS,
  TRAY_Y,
  WHOLE_MISSIONS,
} from '@/lib/labs/place-value/constants'
import type { PlaceValueState } from '@/lib/labs/place-value/types'
import {
  addCounter,
  buildPlaceValue,
  chartWidth,
  columnX,
  counterSpot,
  countOf,
  countOptions,
  digitAt,
  expandedForm,
  frenchWords,
  hasMisplacedDigits,
  initialPlaceValue,
  numberWords,
  placeMissions,
  removeCounter,
  spanishWords,
  toThousandths,
} from '@/lib/labs/place-value/utils'
import type { LabSpecOf } from '@/lib/labs/types'

const NBSP = String.fromCharCode(160)
const plain = (text: string) => text.split(NBSP).join(' ')

/** A lab driven without React: `update` applies each change to a local state. */
const play = (
  spec: LabSpecOf<'place-value'>,
  locale: 'fr' | 'es' = 'fr',
  from: PlaceValueState = initialPlaceValue(),
) => {
  let state = from
  const view = () =>
    buildPlaceValue(spec, state, locale, (change) => {
      state = change(state)
    })
  return { view, state: () => state }
}

describe('place value: digits and counts', () => {
  it('reads the digit of a column and the number of that unit', () => {
    const number = toThousandths(3456)
    expect(digitAt(number, 2)).toBe(4)
    expect(countOf(number, 2)).toBe(34)
    expect(digitAt(toThousandths(12.345), -2)).toBe(4)
    expect(countOf(toThousandths(3.4), -1)).toBe(34)
  })

  it('trades ten counters for one in the next column', () => {
    expect(addCounter(toThousandths(9), 0)).toEqual({
      thousandths: toThousandths(10),
      traded: [0],
    })
    expect(addCounter(toThousandths(99), 0)).toEqual({
      thousandths: toThousandths(100),
      traded: [0, 1],
    })
    expect(addCounter(toThousandths(0.09), -2).traded).toEqual([-2])
    expect(addCounter(toThousandths(41), 1).traded).toEqual([])
  })

  it('never goes past the chart or below zero', () => {
    const full = toThousandths(9_999_999)
    expect(addCounter(full, 6).thousandths).toBe(full)
    expect(addCounter(full, 0).thousandths).toBe(full)
    expect(removeCounter(toThousandths(305), 1)).toBe(toThousandths(305))
    expect(removeCounter(toThousandths(305), 2)).toBe(toThousandths(205))
  })

  it('offers the digit of the column among the answers for "le nombre de"', () => {
    expect(countOptions(toThousandths(5280), 2)).toEqual([2, 5, 52, 80])
    expect(countOptions(toThousandths(1.25), -2)).toEqual([5, 12, 125, 1250])
    expect(countOptions(toThousandths(1_250_000), 3)).toEqual([
      0, 125, 1250, 12500,
    ])
  })

  it('spots the right digits in the wrong columns', () => {
    expect(hasMisplacedDigits(toThousandths(470), toThousandths(4070))).toBe(
      true,
    )
    expect(hasMisplacedDigits(toThousandths(4070), toThousandths(4070))).toBe(
      false,
    )
    expect(hasMisplacedDigits(toThousandths(4080), toThousandths(4070))).toBe(
      false,
    )
  })
})

describe('place value: number words', () => {
  it('writes whole numbers in French', () => {
    expect(frenchWords(0)).toBe('zéro')
    expect(frenchWords(21)).toBe('vingt et un')
    expect(frenchWords(71)).toBe('soixante et onze')
    expect(frenchWords(80)).toBe('quatre-vingts')
    expect(frenchWords(81)).toBe('quatre-vingt-un')
    expect(frenchWords(99)).toBe('quatre-vingt-dix-neuf')
    expect(frenchWords(200)).toBe('deux cents')
    expect(frenchWords(201)).toBe('deux cent un')
    expect(frenchWords(1000)).toBe('mille')
    expect(frenchWords(80_000)).toBe('quatre-vingt mille')
    expect(frenchWords(306_040)).toBe('trois cent six mille quarante')
    expect(frenchWords(2_080_300)).toBe(
      'deux millions quatre-vingt mille trois cents',
    )
    expect(frenchWords(1_000_000)).toBe('un million')
  })

  it('writes whole numbers in Spanish', () => {
    expect(spanishWords(21)).toBe('veintiuno')
    expect(spanishWords(100)).toBe('cien')
    expect(spanishWords(101)).toBe('ciento uno')
    expect(spanishWords(1000)).toBe('mil')
    expect(spanishWords(21_000)).toBe('veintiún mil')
    expect(spanishWords(31_000)).toBe('treinta y un mil')
    expect(spanishWords(306_040)).toBe('trescientos seis mil cuarenta')
    expect(spanishWords(2_080_300)).toBe('dos millones ochenta mil trescientos')
    expect(spanishWords(1_000_000)).toBe('un millón')
    expect(spanishWords(501, 'feminine')).toBe('quinientas una')
  })

  it('reads a decimal number as units and a decimal part', () => {
    expect(numberWords(toThousandths(3.07), 'fr')).toBe(
      'trois unités et sept centièmes',
    )
    expect(numberWords(toThousandths(1.5), 'fr')).toBe(
      'une unité et cinq dixièmes',
    )
    expect(numberWords(toThousandths(0.021), 'fr')).toBe(
      'vingt et un millièmes',
    )
    expect(numberWords(toThousandths(12.345), 'es')).toBe(
      'doce enteros y trescientas cuarenta y cinco milésimas',
    )
    expect(numberWords(toThousandths(1.1), 'es')).toBe('un entero y una décima')
    expect(numberWords(toThousandths(4070), 'fr')).toBe(
      'quatre mille soixante-dix',
    )
  })

  it('breaks a number into what each digit is worth', () => {
    expect(plain(expandedForm(toThousandths(3456), 'fr'))).toBe(
      '3 000 + 400 + 50 + 6',
    )
    expect(plain(expandedForm(toThousandths(12.305), 'fr'))).toBe(
      '10 + 2 + 0,3 + 0,005',
    )
    expect(expandedForm(0, 'fr')).toBe('0')
  })
})

describe('place value: geometry', () => {
  it('keeps every column and counter inside the drawing', () => {
    const width = chartWidth(PLACE_COLUMNS.length)
    PLACE_COLUMNS.forEach((_column, index) => {
      expect(columnX(index)).toBeGreaterThanOrEqual(0)
      expect(columnX(index) + COLUMN_WIDTH).toBeLessThanOrEqual(width)
      for (let slot = 0; slot < 10; slot += 1) {
        const spot = counterSpot(index, slot)
        expect(spot.cx - COUNTER_RADIUS).toBeGreaterThan(columnX(index))
        expect(spot.cx + COUNTER_RADIUS).toBeLessThan(
          columnX(index) + COLUMN_WIDTH,
        )
        expect(spot.cy - COUNTER_RADIUS).toBeGreaterThan(TRAY_Y)
        expect(spot.cy + COUNTER_RADIUS).toBeLessThan(CHART_HEIGHT)
      }
    })
  })

  it('never lets two columns overlap', () => {
    PLACE_COLUMNS.slice(1).forEach((_column, index) => {
      expect(columnX(index + 1)).toBeGreaterThanOrEqual(
        columnX(index) + COLUMN_WIDTH,
      )
    })
  })

  it('draws seven columns for whole numbers and ten with decimals', () => {
    expect(play({ id: 'place-value' }).view().chart.columns).toHaveLength(7)
    const decimal = play({ id: 'place-value', decimals: true }).view().chart
    expect(decimal.columns).toHaveLength(10)
    expect(decimal.comma).not.toBeNull()
    expect(decimal.scrollDir).toBe('rtl')
  })
})

describe('place value: challenges', () => {
  it('ends a writing challenge when the counters show the number', () => {
    const lab = play({ id: 'place-value' })
    expect(lab.view().mission.isDone).toBe(false)
    const press = (index: number, times: number) => {
      for (let count = 0; count < times; count += 1)
        lab.view().chart.columns[index].onAdd?.()
    }
    press(4, 3)
    press(5, 5)
    press(6, 2)
    expect(lab.state().thousandths).toBe(toThousandths(352))
    expect(lab.view().mission.isDone).toBe(true)
    expect(lab.view().chart.counters).toHaveLength(10)
    expect(lab.view().mission.doneText).toContain('trois cent cinquante-deux')
  })

  it('shows the trade and explains it', () => {
    const lab = play({ id: 'place-value' })
    for (let count = 0; count < 10; count += 1)
      lab.view().chart.columns[6].onAdd?.()
    const view = lab.view()
    expect(lab.state().thousandths).toBe(toThousandths(10))
    expect(view.chart.ghosts).toHaveLength(10)
    expect(view.chart.ghosts[0].dx).toBe(-COLUMN_WIDTH)
    expect(view.chart.counters).toHaveLength(1)
    expect(view.chart.counters[0].delay).toBeGreaterThan(0)
    expect(view.reading).toContain('Dix unités font une dizaine.')
  })

  it('points to the zeros when the digits are in the wrong columns', () => {
    const lab = play({ id: 'place-value' }, 'fr', {
      ...initialPlaceValue(),
      mission: 1,
      thousandths: toThousandths(470),
    })
    expect(lab.view().mission.text).toContain('zéros')
    expect(plain(lab.view().mission.text)).toContain('4 070')
  })

  it('answers a digit challenge by touching the column', () => {
    const lab = play({ id: 'place-value' }, 'fr', {
      ...initialPlaceValue(),
      mission: 2,
    })
    const columns = () => lab.view().chart.columns
    expect(
      columns()
        .map((column) => column.digit)
        .join(''),
    ).toBe('0058317')
    expect(columns()[0].onAdd).toBeUndefined()
    columns()[4].onPick?.()
    expect(columns()[4].state).toBe('wrong')
    expect(lab.view().mission.text).toContain('des centaines')
    expect(lab.view().mission.text).toContain('la lettre U')
    columns()[3].onPick?.()
    expect(columns()[3].state).toBe('right')
    expect(lab.view().mission.isDone).toBe(true)
  })

  it('tells the digit from the number of hundreds', () => {
    const lab = play({ id: 'place-value' }, 'fr', {
      ...initialPlaceValue(),
      mission: 5,
    })
    const pick = (label: string) =>
      lab
        .view()
        .choices.find((choice) => choice.label === label)
        ?.onPick()
    expect(lab.view().chart.bracket).toBeNull()
    pick('2')
    expect(lab.view().mission.isDone).toBe(false)
    expect(lab.view().mission.text).toContain('seulement le chiffre')
    expect(lab.view().chart.bracket).not.toBeNull()
    pick('52')
    expect(lab.view().mission.isDone).toBe(true)
  })

  it('starts with questions on the number a lesson gives', () => {
    const missions = placeMissions({ id: 'place-value', start: 3456 })
    expect(missions.slice(0, 2)).toEqual([
      { kind: 'digit', number: 3456, power: 2 },
      { kind: 'count', number: 3456, power: 2 },
    ])
    expect(placeMissions({ id: 'place-value' })).toBe(WHOLE_MISSIONS)
    expect(placeMissions({ id: 'place-value', decimals: true })).toBe(
      DECIMAL_MISSIONS,
    )
  })

  it('gives the French words and adds the Spanish ones in the Spanish edition', () => {
    const state = { ...initialPlaceValue(), mission: 6 }
    const french = play({ id: 'place-value' }, 'fr', state).view()
    const spanish = play({ id: 'place-value' }, 'es', state).view()
    expect(french.mission.text).toContain('trois cent six mille quarante')
    expect(spanish.mission.text).toContain('trois cent six mille quarante')
    expect(spanish.mission.text).toContain('trescientos seis mil cuarenta')
    expect(french.lines.map((line) => line.id)).toEqual(['digits', 'sum'])
    const free = play({ id: 'place-value' }, 'es').view()
    expect(free.lines.map((line) => line.id)).toEqual([
      'digits',
      'french',
      'spanish',
      'sum',
    ])
  })
})
