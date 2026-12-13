import { describe, expect, it } from 'vitest'

import {
  CHART_WIDTH,
  TRACK_END,
  TRACK_START,
} from '@/lib/labs/bar-chart/constants'
import type { BarChartState } from '@/lib/labs/bar-chart/types'
import {
  barQuestion,
  barScale,
  buildBarChart,
  chartHeight,
  initialBarChart,
  stepX,
  stepsAt,
  stepsOf,
  valueOfSteps,
  wrapLabel,
} from '@/lib/labs/bar-chart/utils'
import type { LabSpecOf } from '@/lib/labs/types'

const spec: LabSpecOf<'bar-chart'> = {
  id: 'bar-chart',
  title: { fr: 'Voyages', es: 'Viajes' },
  unit: { fr: 'élèves', es: 'alumnos' },
  data: [
    { label: { fr: 'À pied', es: 'A pie' }, value: 9 },
    { label: { fr: 'À vélo', es: 'En bicicleta' }, value: 4 },
    { label: { fr: 'En bus', es: 'En bus' }, value: 6 },
    { label: { fr: 'En voiture', es: 'En carro' }, value: 7 },
  ],
}

const play = (state: BarChartState, locale: 'fr' | 'es' = 'fr') => {
  let next = state
  const view = buildBarChart(spec, state, locale, (change) => {
    next = change(next)
  })
  return { view, state: () => next }
}

describe('scale', () => {
  it('keeps whole steps for whole counts', () => {
    expect(barScale([9, 4, 6, 7])).toEqual({ step: 1, count: 10, tickEvery: 2 })
    expect(barScale([4, 3, 2, 1])).toMatchObject({ step: 1, count: 4 })
  })

  it('gives bars enough steps for round tens', () => {
    const scale = barScale([50, 100, 150, 200])
    expect(scale.step).toBe(10)
    expect(scale.count % scale.tickEvery).toBe(0)
    expect(scale.count * scale.step).toBeGreaterThanOrEqual(200)
  })

  it('handles decimals and zeros', () => {
    const scale = barScale([0.5, 1.5, 2])
    expect(scale.step).toBeLessThan(1)
    expect(valueOfSteps(stepsOf(1.5, scale), scale)).toBe(1.5)
    expect(barScale([0, 0])).toEqual({ step: 1, count: 1, tickEvery: 1 })
  })
})

describe('geometry', () => {
  it('maps steps to x and back', () => {
    const scale = barScale([9, 4])
    expect(stepX(0, scale)).toBe(TRACK_START)
    expect(stepX(scale.count, scale)).toBe(TRACK_END)
    expect(stepsAt(TRACK_START - 40, scale)).toBe(0)
    expect(stepsAt(TRACK_END + 40, scale)).toBe(scale.count)
    expect(stepsAt(stepX(7, scale), scale)).toBe(7)
  })

  it('wraps labels in two lines at most', () => {
    expect(wrapLabel('À pied')).toEqual(['À pied'])
    const lines = wrapLabel('Restes de repas et épluchures')
    expect(lines).toHaveLength(2)
    expect(
      wrapLabel('Un très long nom de catégorie qui ne tient pas du tout'),
    ).toHaveLength(2)
  })

  it('keeps every bar and value inside the drawing', () => {
    const { view } = play({ ...initialBarChart(spec), mission: 1 })
    for (const bar of view.plot.bars) {
      expect(bar.handleX).toBeLessThanOrEqual(TRACK_END)
      expect(bar.rowY + 34).toBeLessThanOrEqual(chartHeight(4))
    }
    expect(CHART_WIDTH).toBeGreaterThan(TRACK_END + 40)
  })
})

describe('questions', () => {
  const values = spec.data.map((item) => item.value)
  const scale = barScale(values)

  it('asks the largest, smallest, difference and total in turn', () => {
    const kinds = [1, 2, 3, 4].map(
      (mission) => barQuestion(values, mission, scale).kind,
    )
    expect(kinds).toEqual(['largest', 'smallest', 'difference', 'total'])
    expect(barQuestion(values, 1, scale).answer).toBe(0)
    expect(barQuestion(values, 2, scale).answer).toBe(1)
    expect(barQuestion(values, 4, scale).answer).toBe(26)
  })

  it('computes the difference from the two named bars', () => {
    const question = barQuestion(values, 3, scale)
    const [a, b] = question.indexes
    expect(question.answer).toBe(values[a] - values[b])
    expect(question.options).toContain(question.answer)
    expect(new Set(question.options).size).toBe(question.options.length)
  })

  it('never asks the impossible when bars are equal', () => {
    for (let mission = 1; mission <= 12; mission += 1) {
      const question = barQuestion([3, 3, 3], mission, barScale([3, 3, 3]))
      expect(question.kind).toBe('total')
      expect(question.answer).toBe(9)
    }
  })
})

describe('the lab', () => {
  it('starts with empty bars and is done when each bar has its value', () => {
    const state = initialBarChart(spec)
    expect(play(state).view.mission.isDone).toBe(false)
    const built: BarChartState = {
      ...state,
      steps: [9, 4, 6, 7],
      touched: true,
    }
    expect(play(built).view.mission.isDone).toBe(true)
  })

  it('moves the selected bar with the stepper, and says which bar to look at', () => {
    const { view, state } = play(initialBarChart(spec))
    view.stepper?.onIncrease()
    expect(state().steps[0]).toBe(1)
    const touched = play(state())
    expect(touched.view.mission.text).toContain('À pied')
    expect(touched.view.table.rows[0].mine).toBe('1')
  })

  it('moves a bar with a pointer and with keys', () => {
    const { view, state } = play(initialBarChart(spec))
    const bar = view.plot.bars[1]
    const target = stepX(4, barScale([9, 4, 6, 7]))
    const event = {
      clientX: (target / CHART_WIDTH) * 360,
      pointerId: 1,
      currentTarget: {
        setPointerCapture: () => undefined,
        ownerSVGElement: {
          getBoundingClientRect: () => ({ left: 0, width: 360 }),
        },
      },
    }
    bar.onDown?.(event)
    expect(state().steps[1]).toBe(4)
    bar.onKey?.({ key: 'ArrowLeft', preventDefault: () => undefined })
    expect(state().steps[1]).toBe(3)
  })

  it('fills the chart, then asks a question and checks the answer', () => {
    const first = play(initialBarChart(spec))
    first.view.mission.onNext()
    expect(first.state().steps).toEqual([9, 4, 6, 7])
    expect(first.state().mission).toBe(0)
    const ask = play({ ...first.state(), mission: 1 }, 'es')
    expect(ask.view.choices.length).toBeGreaterThanOrEqual(2)
    const right = ask.view.choices.find((choice) => choice.label === 'A pie')
    right?.onPick()
    const done = play(ask.state(), 'es')
    expect(done.view.mission.isDone).toBe(true)
    expect(done.view.mission.doneText).toContain('A pie')
  })
})
