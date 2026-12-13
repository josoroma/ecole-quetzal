import { describe, expect, it } from 'vitest'

import {
  activityGrid,
  backupFileName,
  buildBoard,
  cleanName,
  marksChart,
  parseBackup,
  serializeVault,
} from '@/lib/dashboard/utils'
import { EMPTY_PROGRESS, EMPTY_VAULT } from '@/lib/progress/constants'
import { activeProfile } from '@/lib/progress/utils'

describe('backup', () => {
  it('names the file by day', () => {
    expect(backupFileName('2026-12-12')).toBe(
      'quetzal-sauvegarde-2026-12-12.json',
    )
  })

  it('round-trips a vault', () => {
    const back = parseBackup(serializeVault(EMPTY_VAULT))
    expect(back?.profiles).toEqual(EMPTY_VAULT.profiles)
  })

  it('refuses text that is not a backup', () => {
    expect(parseBackup('not json')).toBeNull()
    expect(parseBackup('{"a":1}')).toBeNull()
  })
})

describe('empty pupil', () => {
  it('has an empty grid and chart', () => {
    expect(activityGrid({}, '2026-12-12', 'fr').isEmpty).toBe(true)
    expect(activityGrid({}, '2026-12-12', 'fr').cells).toHaveLength(35)
    expect(marksChart([], 'fr').isEmpty).toBe(true)
  })

  it('waits for the date', () => {
    const profile = activeProfile(EMPTY_VAULT)
    expect(buildBoard([], EMPTY_PROGRESS, profile, '', 'fr')).toBeNull()
    expect(
      buildBoard([], EMPTY_PROGRESS, profile, '2026-12-12', 'es'),
    ).not.toBeNull()
  })
})

describe('cleanName', () => {
  it('trims, joins spaces and cuts at 24', () => {
    expect(cleanName('  Lina   Rosa ')).toBe('Lina Rosa')
    expect(cleanName('a'.repeat(40))).toHaveLength(24)
  })
})
