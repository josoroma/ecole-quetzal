import { describe, expect, it } from 'vitest'

import { GUIDE_COMPRENDRE_L_ECOLE_FRANCAISE } from '@/lib/guides/comprendre-l-ecole-francaise/constants'
import { GuideSchema } from '@/lib/guides/schema'
import { sourceIds } from '@/lib/sources/utils'

describe('guide comprendre-l-ecole-francaise', () => {
  it('fits the schema', () => {
    const parsed = GuideSchema.safeParse(GUIDE_COMPRENDRE_L_ECOLE_FRANCAISE)
    expect(parsed.success ? [] : parsed.error.issues).toEqual([])
  })

  it('cites only sources that exist', () => {
    const known = sourceIds()
    expect(
      GUIDE_COMPRENDRE_L_ECOLE_FRANCAISE.sources.filter(
        (id) => !known.includes(id),
      ),
    ).toEqual([])
  })
})
