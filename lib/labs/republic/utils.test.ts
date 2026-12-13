import { describe, expect, it } from 'vitest'

import {
  EDGES,
  INSTITUTION_MISSIONS,
  INSTITUTIONS,
  SYMBOL_MISSIONS,
  SYMBOLS,
} from '@/lib/labs/republic/constants'
import type { RepublicState } from '@/lib/labs/republic/types'
import {
  buildRepublic,
  edgeViews,
  initialRepublic,
  labelLines,
  labelRows,
  markSeen,
  targetOf,
} from '@/lib/labs/republic/utils'

const build = (
  view: 'symboles' | 'institutions',
  state: RepublicState,
  locale: 'fr' | 'es' = 'fr',
) => {
  let latest = state
  const model = buildRepublic(
    { id: 'republic', view },
    state,
    locale,
    (change) => {
      latest = change(latest)
    },
  )
  return { model, get: () => latest }
}

const viewBoxSize = (box: string) => {
  const [, , width, height] = box.split(' ').map(Number)
  return { width, height }
}

describe('republic data', () => {
  it('has six symbols and seven institutions, every mission pointing at a real part', () => {
    expect(SYMBOLS).toHaveLength(6)
    expect(INSTITUTIONS).toHaveLength(7)
    expect(
      SYMBOL_MISSIONS.every(({ id }) => SYMBOLS.some((part) => part.id === id)),
    ).toBe(true)
    expect(
      INSTITUTION_MISSIONS.every(({ id }) =>
        INSTITUTIONS.some((part) => part.id === id),
      ),
    ).toBe(true)
  })

  it('keeps every part inside its viewBox', () => {
    const symbols = viewBoxSize(
      build('symboles', initialRepublic()).model.viewBox,
    )
    const institutions = viewBoxSize(
      build('institutions', initialRepublic()).model.viewBox,
    )
    for (const part of SYMBOLS) {
      expect(part.x + part.width).toBeLessThanOrEqual(symbols.width)
      expect(part.y + part.height).toBeLessThanOrEqual(symbols.height)
    }
    for (const part of INSTITUTIONS) {
      expect(part.x).toBeGreaterThanOrEqual(0)
      expect(part.x + part.width).toBeLessThanOrEqual(institutions.width)
      expect(part.y + part.height).toBeLessThanOrEqual(institutions.height)
    }
    for (const edge of EDGES) {
      for (const value of [edge.x1, edge.x2]) {
        expect(value).toBeGreaterThanOrEqual(0)
        expect(value).toBeLessThanOrEqual(institutions.width)
      }
    }
  })

  it('draws no two symbols over each other', () => {
    for (const first of SYMBOLS) {
      for (const second of SYMBOLS) {
        if (first.id === second.id) continue
        const apart =
          first.x + first.width <= second.x ||
          second.x + second.width <= first.x ||
          first.y + first.height <= second.y ||
          second.y + second.height <= first.y
        expect(apart).toBe(true)
      }
    }
  })

  it('states the constitutional facts', () => {
    const detail = (id: string) =>
      INSTITUTIONS.find((part) => part.id === id)?.detail.fr ?? ''
    expect(detail('president')).toContain('cinq ans')
    expect(detail('president')).toContain('suffrage universel direct')
    expect(detail('assemblee')).toContain('suffrage universel direct')
    expect(detail('senat')).toContain('suffrage indirect')
    expect(detail('conseil')).toContain('élit le maire')
  })

  it('marks the Senate arrow as indirect and the others as direct', () => {
    const edges = edgeViews('fr')
    expect(edges.find((edge) => edge.id === 'citoyens-senat')).toMatchObject({
      isDashed: true,
      label: 'indirect',
    })
    expect(
      edges.filter((edge) => edge.label === 'direct' && !edge.isDashed),
    ).toHaveLength(3)
  })
})

describe('republic lab rules', () => {
  it('splits labels into lines', () => {
    const president = INSTITUTIONS.find((part) => part.id === 'president')
    expect(president && labelLines(president, 'fr')).toEqual([
      'Président',
      'de la',
      'République',
    ])
  })

  it('centres the label lines in their box', () => {
    const president = INSTITUTIONS.find((part) => part.id === 'president')
    const rows = president ? labelRows(president, ['a', 'b', 'c']) : []
    expect(rows[1].y).toBe(118 + 25 + 4)
    expect(rows[2].y - rows[0].y).toBe(26)
  })

  it('wraps the mission list around', () => {
    expect(targetOf('symboles', 0).id).toBe(SYMBOL_MISSIONS[0].id)
    expect(targetOf('symboles', SYMBOL_MISSIONS.length).id).toBe(
      SYMBOL_MISSIONS[0].id,
    )
  })

  it('is done when the pupil touches the target, and says what the wrong part is', () => {
    const wrong = build('symboles', { mission: 0, selected: 'coq', seen: [] })
    expect(wrong.model.mission.isDone).toBe(false)
    expect(wrong.model.mission.text).toContain('Coq')
    expect(wrong.model.parts.find((part) => part.id === 'coq')?.state).toBe(
      'wrong',
    )
    const right = build('symboles', {
      mission: 0,
      selected: 'drapeau',
      seen: [],
    })
    expect(right.model.mission.isDone).toBe(true)
    expect(right.model.parts.find((part) => part.id === 'drapeau')?.state).toBe(
      'right',
    )
  })

  it('records what was opened once, and moves to the next challenge', () => {
    expect(markSeen(['a'], 'a')).toEqual(['a'])
    const start = build('institutions', initialRepublic())
    start.model.parts[1].onPick()
    start.model.parts[1].onPick()
    expect(start.get().seen).toHaveLength(1)
    start.model.mission.onNext()
    expect(start.get()).toMatchObject({ mission: 1, selected: null })
  })

  it('speaks Spanish when asked', () => {
    const model = build(
      'institutions',
      { mission: 1, selected: null, seen: [] },
      'es',
    ).model
    expect(model.mission.text).toContain('alcalde')
  })
})
