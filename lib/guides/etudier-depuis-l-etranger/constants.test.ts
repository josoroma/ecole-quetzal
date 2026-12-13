import { describe, expect, it } from 'vitest'

import { GUIDE_ETUDIER_DEPUIS_L_ETRANGER } from '@/lib/guides/etudier-depuis-l-etranger/constants'
import { GuideSchema } from '@/lib/guides/schema'
import { sourceIds } from '@/lib/sources/utils'

describe('guide etudier-depuis-l-etranger', () => {
  it('fits the schema', () => {
    const parsed = GuideSchema.safeParse(GUIDE_ETUDIER_DEPUIS_L_ETRANGER)
    expect(parsed.success ? [] : parsed.error.issues).toEqual([])
  })

  it('cites only sources that exist', () => {
    const known = sourceIds()
    expect(
      GUIDE_ETUDIER_DEPUIS_L_ETRANGER.sources.filter(
        (id) => !known.includes(id),
      ),
    ).toEqual([])
  })
})
