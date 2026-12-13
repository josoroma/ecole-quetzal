import { describe, expect, it } from 'vitest'

import { GUIDE_LIRE_ECRIRE_CHAQUE_JOUR } from '@/lib/guides/lire-ecrire-chaque-jour/constants'
import { GuideSchema } from '@/lib/guides/schema'
import { sourceIds } from '@/lib/sources/utils'

describe('guide lire-ecrire-chaque-jour', () => {
  it('fits the schema', () => {
    const parsed = GuideSchema.safeParse(GUIDE_LIRE_ECRIRE_CHAQUE_JOUR)
    expect(parsed.success ? [] : parsed.error.issues).toEqual([])
  })

  it('cites only sources that exist', () => {
    const known = sourceIds()
    expect(
      GUIDE_LIRE_ECRIRE_CHAQUE_JOUR.sources.filter((id) => !known.includes(id)),
    ).toEqual([])
  })
})
