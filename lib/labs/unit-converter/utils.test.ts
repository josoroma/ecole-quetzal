import { describe, expect, it } from 'vitest'

import type { LabSpecOf } from '@/lib/labs/types'
import {
  CHART_HEIGHT,
  CONVERTER_CHALLENGES,
  MAX_DECIMAL_DIGITS,
  MAX_INTEGER_DIGITS,
  QUANTITY_CHARTS,
} from '@/lib/labs/unit-converter/constants'
import type {
  ConverterQuantity,
  Measure,
  UnitConverterState,
} from '@/lib/labs/unit-converter/types'
import {
  buildUnitConverter,
  chartCells,
  chartLayout,
  chartResult,
  commaX,
  convertMeasure,
  formatMeasure,
  hopsPath,
  initialUnitConverter,
  parseMeasure,
  sameMeasure,
  sanitizeMeasure,
  unitSlot,
} from '@/lib/labs/unit-converter/utils'

const QUANTITIES: ConverterQuantity[] = [
  'longueur',
  'masse',
  'contenance',
  'aire',
]

const measure = (text: string): Measure =>
  parseMeasure(text) ?? { whole: '0', decimals: '' }

/** A measure converted between two units of a quantity, as the pupil reads it. */
const convert = (
  quantity: ConverterQuantity,
  value: string,
  from: string,
  to: string,
) => {
  const layout = chartLayout(quantity)
  const shift = unitSlot(layout, to) - unitSlot(layout, from)
  return formatMeasure(convertMeasure(measure(value), shift)).replace(
    /\u00a0/g,
    ' ',
  )
}

/** The lab driven without React: each handler changes the state, then the view is rebuilt. */
const drive = (spec: LabSpecOf<'unit-converter'>) => {
  let state = initialUnitConverter(spec)
  const update = (
    change: (current: UnitConverterState) => UnitConverterState,
  ) => {
    state = change(state)
  }
  return {
    view: () => buildUnitConverter(spec, state, 'fr', update),
    state: () => state,
  }
}

describe('measures as digits', () => {
  it('converts without rounding', () => {
    expect(convert('longueur', '3,5', 'km', 'm')).toBe('3 500')
    expect(convert('longueur', '250', 'cm', 'm')).toBe('2,5')
    expect(convert('longueur', '750', 'm', 'km')).toBe('0,75')
    expect(convert('longueur', '8', 'mm', 'm')).toBe('0,008')
    expect(convert('longueur', '0,1', 'cm', 'mm')).toBe('1')
    expect(convert('masse', '4,05', 'hg', 'dg')).toBe('4 050')
    expect(convert('contenance', '33', 'cL', 'L')).toBe('0,33')
    expect(convert('longueur', '7,25', 'm', 'm')).toBe('7,25')
  })

  it('moves two places per unit for areas', () => {
    expect(convert('aire', '2,5', 'm²', 'dm²')).toBe('250')
    expect(convert('aire', '4', 'm²', 'cm²')).toBe('40 000')
    expect(convert('aire', '5000', 'cm²', 'm²')).toBe('0,5')
    expect(convert('aire', '0,75', 'km²', 'hm²')).toBe('75')
    expect(convert('aire', '1', 'km²', 'mm²')).toBe('1 000 000 000 000')
  })

  it('cleans what is typed', () => {
    expect(sanitizeMeasure('3.5')).toBe('3,5')
    expect(sanitizeMeasure('12a,5,7 m')).toBe('12,57')
    expect(sanitizeMeasure('00042')).toBe('42')
    expect(sanitizeMeasure('123456')).toBe('1234')
    expect(sanitizeMeasure('1,23456')).toBe('1,234')
    expect(sanitizeMeasure('0,5')).toBe('0,5')
    expect(sanitizeMeasure('3,')).toBe('3,')
    expect(parseMeasure('')).toBeNull()
    expect(parseMeasure(',5')).toEqual({ whole: '0', decimals: '5' })
    expect(sameMeasure(measure('2,50'), measure('2,5'))).toBe(true)
    expect(sameMeasure(measure('25'), measure('2,5'))).toBe(false)
  })
})

describe('the chart', () => {
  it('puts the units digit in the column of the unit and adds zeros up to the comma', () => {
    const layout = chartLayout('longueur')
    const source = unitSlot(layout, 'km')
    const target = unitSlot(layout, 'm')
    const cells = chartCells(measure('3,5'), source, target, layout.slots)
    expect(cells[source]).toEqual({ digit: '3', kind: 'typed' })
    expect(cells[source + 1]).toEqual({ digit: '5', kind: 'typed' })
    expect(cells[source + 2]).toEqual({ digit: '0', kind: 'added' })
    expect(cells[target]).toEqual({ digit: '0', kind: 'added' })
    expect(cells[target + 1].kind).toBe('empty')
    expect(formatMeasure(chartResult(cells, target))).toBe('3\u00a0500')
  })

  it('adds a zero in front when the comma lands left of the digits', () => {
    const layout = chartLayout('longueur')
    const source = unitSlot(layout, 'm')
    const target = unitSlot(layout, 'km')
    const cells = chartCells(measure('750'), source, target, layout.slots)
    expect(cells[target]).toEqual({ digit: '0', kind: 'added' })
    expect(formatMeasure(chartResult(cells, target))).toBe('0,75')
  })

  it('holds every challenge, and reads the same result as the digits', () => {
    for (const quantity of QUANTITIES) {
      const layout = chartLayout(quantity)
      const { units } = QUANTITY_CHARTS[quantity]
      for (const challenge of CONVERTER_CHALLENGES[quantity]) {
        expect(units).toContain(challenge.from)
        expect(units).toContain(challenge.to)
        expect(challenge.from).not.toBe(challenge.to)
        expect(sanitizeMeasure(challenge.value)).toBe(challenge.value)
        const source = unitSlot(layout, challenge.from)
        const target = unitSlot(layout, challenge.to)
        const typed = measure(challenge.value)
        const cells = chartCells(typed, source, target, layout.slots)
        expect(cells).toHaveLength(layout.slots)
        expect(chartResult(cells, target)).toEqual(
          convertMeasure(typed, target - source),
        )
      }
    }
  })

  it('keeps the longest numbers and the comma inside the drawing', () => {
    for (const quantity of QUANTITIES) {
      const layout = chartLayout(quantity)
      const { units } = QUANTITY_CHARTS[quantity]
      const longest = {
        whole: '9'.repeat(MAX_INTEGER_DIGITS),
        decimals: '9'.repeat(MAX_DECIMAL_DIGITS),
      }
      for (const from of units)
        for (const to of units) {
          const source = unitSlot(layout, from)
          const target = unitSlot(layout, to)
          const cells = chartCells(longest, source, target, layout.slots)
          const typed = cells.filter((cell) => cell.kind === 'typed')
          expect(typed).toHaveLength(MAX_INTEGER_DIGITS + MAX_DECIMAL_DIGITS)
          expect(commaX(layout, target)).toBeGreaterThan(0)
          expect(commaX(layout, target)).toBeLessThan(layout.width)
        }
    }
  })

  it('draws one jump per place, inside the drawing', () => {
    const layout = chartLayout('aire')
    const from = commaX(layout, unitSlot(layout, 'm²'))
    const to = commaX(layout, unitSlot(layout, 'cm²'))
    const path = hopsPath(from, to, layout.slotWidth)
    expect(path.match(/q/g)).toHaveLength(4)
    expect(hopsPath(to, from, layout.slotWidth)).toContain(
      `q ${-layout.slotWidth / 2}`,
    )
  })
})

describe('the lab', () => {
  it('guides the pupil from the number to the two units, then says the result', () => {
    const lab = drive({ id: 'unit-converter', quantity: 'longueur' })
    lab.view().mission.onNext()
    expect(lab.view().mission.text).toContain('Convertis 3,5 km en m.')

    lab.view().input.onChange({ target: { value: '35' } })
    expect(lab.view().mission.text).toContain('Écris d’abord le nombre 3,5')

    lab.view().input.onChange({ target: { value: '3.5' } })
    expect(lab.state().text).toBe('3,5')
    expect(lab.view().mission.text).toContain('unité de départ')

    lab.view().from.onChange(['km'])
    expect(lab.view().mission.isDone).toBe(true)
    expect(lab.view().mission.doneText).toContain('3,5 km = 3\u00a0500 m.')
    expect(lab.view().mission.doneText).toContain('multiplié par 1\u00a0000')
    expect(lab.view().stats[1].value).toBe('3\u00a0500\u00a0m')
    expect(lab.view().stats[2].value).toBe('×\u00a01\u00a0000')
  })

  it('moves the comma when a column is touched', () => {
    const lab = drive({ id: 'unit-converter', quantity: 'longueur' })
    lab.view().input.onChange({ target: { value: '4' } })
    const before = lab.view().chart.comma
    const column = lab.view().chart.columns.find((item) => item.unit === 'cm')
    column?.onPick()
    const after = lab.view()
    expect(lab.state().to).toBe('cm')
    expect(after.chart.comma?.x).toBeGreaterThan(before?.x ?? 0)
    expect(after.chart.ghostX).toBe(before?.x)
    expect(after.mission.isDone).toBe(true)
    expect(after.chart.columns.find((item) => item.unit === 'cm')?.state).toBe(
      'target',
    )
    expect(after.chart.columns.find((item) => item.unit === 'm')?.state).toBe(
      'source',
    )
  })

  it('starts each challenge with an empty chart', () => {
    const lab = drive({ id: 'unit-converter', quantity: 'aire' })
    lab.view().input.onChange({ target: { value: '3' } })
    lab.view().to.onChange(['dm²'])
    expect(lab.view().mission.isDone).toBe(true)
    lab.view().mission.onNext()
    expect(lab.state()).toEqual({ mission: 1, text: '', from: 'm²', to: 'm²' })
    expect(lab.view().chart.comma).toBeNull()
    expect(lab.view().chart.hops).toBeNull()
  })

  it('keeps every drawn element inside the viewBox, in both languages', () => {
    for (const quantity of QUANTITIES) {
      const spec = { id: 'unit-converter' as const, quantity }
      const layout = chartLayout(quantity)
      const { units } = QUANTITY_CHARTS[quantity]
      const state: UnitConverterState = {
        mission: 0,
        text: '1234,567',
        from: units[0],
        to: units[units.length - 1],
      }
      for (const locale of ['fr', 'es'] as const) {
        const { chart } = buildUnitConverter(spec, state, locale, () => {})
        expect(chart.viewBox).toBe(`0 0 ${layout.width} ${CHART_HEIGHT}`)
        for (const slot of chart.slots) {
          expect(slot.x).toBeGreaterThanOrEqual(0)
          expect(slot.x + slot.width).toBeLessThanOrEqual(layout.width)
        }
        for (const column of chart.columns) {
          expect(column.x).toBeGreaterThanOrEqual(0)
          expect(column.x + column.width).toBeLessThanOrEqual(layout.width)
        }
        const half = ((chart.factor?.text.length ?? 0) * 8) / 2
        expect((chart.factor?.x ?? 0) - half).toBeGreaterThanOrEqual(0)
        expect((chart.factor?.x ?? 0) + half).toBeLessThanOrEqual(layout.width)
      }
    }
  })
})
