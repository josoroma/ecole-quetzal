import { describe, expect, it } from 'vitest'

import { MISSION_KINDS, SCENARIOS } from '@/lib/labs/proportion/constants'
import type { Scenario } from '@/lib/labs/proportion/types'
import {
  answerProportion,
  buildProportion,
  choicesFor,
  factorText,
  hundredthsText,
  initialProportion,
  isMissionDone,
  lineTicks,
  missionOf,
  rightAnswer,
  secondOf,
  setFirst,
  startState,
  tickX,
} from '@/lib/labs/proportion/utils'
import type { LabSpecOf } from '@/lib/labs/types'

const spec = (scenario: Scenario): LabSpecOf<'proportion'> => ({
  id: 'proportion',
  scenario,
})

const scenarios = Object.keys(SCENARIOS) as Scenario[]
const noop = () => undefined

describe('the table of proportionality', () => {
  it('keeps the base pair true in every scenario', () => {
    scenarios.forEach((scenario) => {
      const data = SCENARIOS[scenario]
      expect(secondOf(data, data.base.a)).toBe(data.base.b)
    })
  })

  it('knows the prices of the lesson', () => {
    const prix = SCENARIOS.prix
    expect(secondOf(prix, 8)).toBe(1200)
    expect(secondOf(prix, 20)).toBe(3000)
    expect(secondOf(SCENARIOS.echelle, 7)).toBe(3500)
    expect(secondOf(SCENARIOS.vitesse, 20)).toBe(500)
    expect(secondOf(SCENARIOS.pourcentage, 40)).toBe(1000)
    expect(secondOf(SCENARIOS.recette, 12)).toBe(60000)
  })

  it('writes hundredths with a comma and no useless zero', () => {
    expect(hundredthsText(450, 'fr')).toBe('4,5')
    expect(hundredthsText(1500, 'fr')).toBe('15')
    expect(hundredthsText(25, 'fr')).toBe('0,25')
    expect(hundredthsText(1125, 'fr')).toBe('11,25')
    expect(hundredthsText(5, 'fr')).toBe('0,05')
  })

  it('writes the multiplying factor as a decimal, or a fraction', () => {
    expect(factorText(6, 4, 'fr')).toBe('1,5')
    expect(factorText(12, 4, 'fr')).toBe('3')
    expect(factorText(1, 4, 'fr')).toBe('0,25')
    expect(factorText(10, 3, 'fr')).toBe('10/3')
  })
})

describe('the double number line', () => {
  it('aligns a value of the first line with its partner of the second', () => {
    const data = SCENARIOS.recette
    const ticks = lineTicks(data, 6, 'fr')
    const now = ticks.find((tick) => tick.tone === 'now')
    expect(now?.aText).toBe('6')
    expect(now?.bText).toBe('300')
    expect(now?.x).toBe(tickX(data, 6))
  })

  it('stays inside the line and keeps tick labels apart', () => {
    scenarios.forEach((scenario) => {
      const data = SCENARIOS[scenario]
      for (let a = data.min; a <= data.max; a += data.step) {
        const ticks = lineTicks(data, a, 'fr')
        ticks.forEach((tick) => {
          expect(tick.x).toBeGreaterThanOrEqual(24)
          expect(tick.x).toBeLessThanOrEqual(336)
        })
        const xs = ticks
          .map((tick) => tick.x)
          .sort((left, right) => left - right)
        xs.slice(1).forEach((x, index) => {
          expect(x - xs[index]).toBeGreaterThanOrEqual(36)
        })
        expect(ticks.some((tick) => tick.tone === 'now')).toBe(true)
      }
    })
  })

  it('has no mark for a value that is not known yet', () => {
    expect(
      lineTicks(SCENARIOS.prix, null, 'fr').some((tick) => tick.tone === 'now'),
    ).toBe(false)
  })
})

describe('the challenges', () => {
  it('start with a slider, then ask for the second value, then the first', () => {
    expect(MISSION_KINDS[0]).toBe('slide')
    expect(MISSION_KINDS).toContain('find-a')
    expect(missionOf(spec('prix'), 0)).toEqual({ kind: 'slide', a: 5 })
    expect(missionOf(spec('prix'), 6).kind).toBe('find-b')
  })

  it('offers the right answer among distinct, positive choices', () => {
    scenarios.forEach((scenario) => {
      for (let index = 0; index < MISSION_KINDS.length; index += 1) {
        const mission = missionOf(spec(scenario), index)
        if (mission.kind === 'slide') continue
        const choices = choicesFor(spec(scenario), mission)
        expect(choices).toHaveLength(4)
        expect(new Set(choices).size).toBe(4)
        expect(choices.every((choice) => choice > 0)).toBe(true)
        expect(choices).toContain(rightAnswer(spec(scenario), mission))
      }
    })
  })

  it('offers the sum mistake as a choice', () => {
    // 3 notebooks cost 4,50 €: adding 2 to the price of 3 gives 6,50 € for 5.
    const choices = choicesFor(spec('prix'), { kind: 'find-b', a: 5 })
    expect(choices).toContain(650)
    expect(choices).toContain(750)
  })

  it('is done on the slider when the table shows the asked value', () => {
    const lab = spec('recette')
    const start = initialProportion(lab)
    expect(isMissionDone(lab, start)).toBe(false)
    expect(isMissionDone(lab, setFirst(lab, start, 6))).toBe(true)
  })

  it('keeps the slider inside the range', () => {
    const lab = spec('vitesse')
    expect(setFirst(lab, initialProportion(lab), 500).a).toBe(120)
    expect(setFirst(lab, initialProportion(lab), -3).a).toBe(5)
  })

  it('solves a question with the right choice and explains a wrong one', () => {
    const lab = spec('prix')
    const state = startState(lab, 1)
    const wrong = answerProportion(lab, state, 650)
    expect(wrong.isSolved).toBe(false)
    expect(wrong.wrong).toBe(650)
    const view = buildProportion(lab, wrong, 'fr', noop)
    expect(view.mission.text).toContain('multiplie')
    const right = answerProportion(lab, wrong, 1200)
    expect(right.isSolved).toBe(true)
    expect(isMissionDone(lab, right)).toBe(true)
  })

  it('finds the first value from the second', () => {
    const lab = spec('recette')
    const state = startState(lab, 3)
    expect(missionOf(lab, 3).kind).toBe('find-a')
    const view = buildProportion(lab, state, 'fr', noop)
    expect(view.cells.find((cell) => cell.key === 'now-a')?.text).toBe('?')
    expect(view.ticks.some((tick) => tick.tone === 'now')).toBe(false)
    const solved = answerProportion(lab, state, 7)
    expect(solved.a).toBe(7)
  })
})

describe('the view', () => {
  it('hides the second value until the question is answered', () => {
    const lab = spec('echelle')
    const state = startState(lab, 1)
    const asking = buildProportion(lab, state, 'fr', noop)
    expect(asking.cells.find((cell) => cell.key === 'now-b')?.text).toBe('?')
    expect(asking.unknown).not.toBeNull()
    expect(asking.control).toBeNull()
    expect(asking.choices).toHaveLength(4)
    const solved = buildProportion(
      lab,
      answerProportion(lab, state, secondOf(SCENARIOS.echelle, 3)),
      'fr',
      noop,
    )
    expect(solved.cells.find((cell) => cell.key === 'now-b')?.text).toBe('15')
    expect(solved.unknown).toBeNull()
    expect(solved.control).not.toBeNull()
    expect(solved.mission.isDone).toBe(true)
  })

  it('moves the table and the line together when the slider moves', () => {
    const lab = spec('prix')
    let state = initialProportion(lab)
    const view = buildProportion(lab, state, 'fr', (change) => {
      state = change(state)
    })
    view.control?.onIncrease()
    const next = buildProportion(lab, state, 'fr', noop)
    expect(next.cells.find((cell) => cell.key === 'now-a')?.text).toBe('4')
    expect(next.cells.find((cell) => cell.key === 'now-b')?.text).toBe('6')
    expect(next.ticks.find((tick) => tick.tone === 'now')?.bText).toBe('6')
  })

  it('shows the passage through the unit and the factor', () => {
    const view = buildProportion(
      spec('recette'),
      setFirst(spec('recette'), initialProportion(spec('recette')), 6),
      'fr',
      noop,
    )
    expect(view.arrows.map((item) => item.label.text)).toEqual([
      '÷ 4',
      '× 6',
      '× 1,5',
    ])
    expect(view.cells.find((cell) => cell.key === 'unit-b')?.text).toBe('50')
  })

  it('keeps every drawn piece inside the viewBox', () => {
    scenarios.forEach((scenario) => {
      const lab = spec(scenario)
      const view = buildProportion(lab, initialProportion(lab), 'fr', noop)
      const [, , width, height] = view.viewBox.split(' ').map(Number)
      const pieces = [
        ...view.cells,
        ...view.heads,
        ...view.rowLabels,
        ...view.arrows.map((item) => item.label),
        ...view.lines.map((item) => item.title),
      ]
      pieces.forEach((piece) => {
        expect(piece.x).toBeGreaterThan(0)
        expect(piece.x).toBeLessThan(width)
        expect(piece.y).toBeGreaterThan(0)
        expect(piece.y).toBeLessThan(height)
      })
      view.bands.forEach((band) => {
        expect(band.x + band.width).toBeLessThanOrEqual(width)
        expect(band.y + band.height).toBeLessThanOrEqual(height)
      })
    })
  })

  it('speaks Spanish', () => {
    const view = buildProportion(
      spec('prix'),
      initialProportion(spec('prix')),
      'es',
      noop,
    )
    expect(view.mission.text).toContain('cuadernos')
    expect(view.heads[1].text).toBe('Para 1')
  })
})
