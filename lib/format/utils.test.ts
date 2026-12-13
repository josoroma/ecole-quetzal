import { describe, expect, it } from 'vitest'

import {
  formatDate,
  formatGrade,
  formatMinutes,
  formatNumber,
  formatPercent,
  weekdayShort,
} from '@/lib/format/utils'

const NBSP = '\u00a0'

describe('formatNumber', () => {
  it('uses a comma and a no-break space in both editions', () => {
    expect(formatNumber(1250.5, 'fr')).toBe(`1${NBSP}250,5`)
    expect(formatNumber(1250.5, 'es')).toBe(`1${NBSP}250,5`)
    expect(formatNumber(3, 'fr', 2)).toBe('3,00')
    expect(formatNumber(1000000, 'es')).toBe(`1${NBSP}000${NBSP}000`)
  })
})

describe('grades and shares', () => {
  it('writes a mark out of 20', () => {
    expect(formatGrade(16.5, 'fr')).toBe('16,5/20')
    expect(formatPercent(0.8, 'fr')).toBe(`80${NBSP}%`)
  })
})

describe('dates', () => {
  it('writes a day in full', () => {
    expect(formatDate('2026-12-12', 'fr')).toBe('12 décembre 2026')
    expect(formatDate('2027-09-01', 'fr')).toBe('1er septembre 2027')
    expect(formatDate('2026-12-12', 'es')).toBe('12 de diciembre de 2026')
  })

  it('names the weekday', () => {
    expect(weekdayShort('2026-12-12', 'fr')).toBe('sam')
    expect(weekdayShort('2026-12-14', 'es')).toBe('lun')
  })
})

describe('formatMinutes', () => {
  it('switches to hours past 59 minutes', () => {
    expect(formatMinutes(45)).toBe(`45${NBSP}min`)
    expect(formatMinutes(60)).toBe(`1${NBSP}h`)
    expect(formatMinutes(90)).toBe(`1${NBSP}h${NBSP}30`)
  })
})
