import { describe, expect, it } from 'vitest'

import { GUIDE_ORGANISER_L_ANNEE_ET_LA_SEMAINE } from '@/lib/guides/organiser-l-annee-et-la-semaine/constants'
import { GuideSchema } from '@/lib/guides/schema'
import { sourceIds } from '@/lib/sources/utils'

describe('guide organiser-l-annee-et-la-semaine', () => {
  it('fits the schema', () => {
    const parsed = GuideSchema.safeParse(GUIDE_ORGANISER_L_ANNEE_ET_LA_SEMAINE)
    expect(parsed.success ? [] : parsed.error.issues).toEqual([])
  })

  it('cites only sources that exist', () => {
    const known = sourceIds()
    expect(
      GUIDE_ORGANISER_L_ANNEE_ET_LA_SEMAINE.sources.filter(
        (id) => !known.includes(id),
      ),
    ).toEqual([])
  })
})
