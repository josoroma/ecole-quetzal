import { describe, expect, it } from 'vitest'

import {
  barCells,
  buildFractionBars,
  compareFractions,
  fractionWords,
  initialFractionBars,
  mixedText,
  sameValue,
  simplify,
  toggleCell,
} from '@/lib/labs/fraction-bars/utils'

describe('fractions', () => {
  it('simplifies and compares', () => {
    expect(simplify({ numerator: 6, denominator: 8 })).toEqual({
      numerator: 3,
      denominator: 4,
    })
    expect(
      sameValue(
        { numerator: 2, denominator: 4 },
        { numerator: 1, denominator: 2 },
      ),
    ).toBe(true)
    expect(
      compareFractions(
        { numerator: 2, denominator: 3 },
        { numerator: 3, denominator: 4 },
      ),
    ).toBe('<')
  })

  it('names fractions in both languages', () => {
    expect(fractionWords({ numerator: 3, denominator: 4 }, 'fr')).toBe(
      'trois quarts',
    )
    expect(fractionWords({ numerator: 1, denominator: 2 }, 'es')).toBe(
      'un medio',
    )
    expect(fractionWords({ numerator: 0, denominator: 4 }, 'es')).toBe(
      'cero cuartos',
    )
    expect(fractionWords({ numerator: 0, denominator: 4 }, 'fr')).toBe(
      'zéro quart',
    )
  })

  it('writes fractions larger than one as a whole plus a fraction', () => {
    expect(mixedText({ numerator: 7, denominator: 4 })).toBe('1 + 3/4')
    expect(mixedText({ numerator: 8, denominator: 4 })).toBe('2')
    expect(mixedText({ numerator: 3, denominator: 4 })).toBe('3/4')
  })

  it('colours up to the tapped cell and empties the last one on a second tap', () => {
    expect(toggleCell(0, 2)).toBe(3)
    expect(toggleCell(3, 2)).toBe(2)
    expect(barCells({ numerator: 3, denominator: 4 }, 2)).toHaveLength(8)
  })

  it('marks a build challenge as done for an equivalent fraction', () => {
    const view = buildFractionBars(
      { id: 'fraction-bars', mode: 'construire' },
      { ...initialFractionBars(), numerator: 2, denominator: 4 },
      'fr',
      () => {},
    )
    expect(view.mission.isDone).toBe(true)
    expect(view.mission.doneText).toContain('2/4')
  })
})
