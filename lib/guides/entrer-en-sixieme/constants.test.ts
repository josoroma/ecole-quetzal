import { describe, expect, it } from 'vitest'

import { GUIDE_ENTRER_EN_SIXIEME } from '@/lib/guides/entrer-en-sixieme/constants'
import { GuideSchema } from '@/lib/guides/schema'
import { sourceIds } from '@/lib/sources/utils'

describe('guide entrer-en-sixieme', () => {
  it('fits the schema', () => {
    const parsed = GuideSchema.safeParse(GUIDE_ENTRER_EN_SIXIEME)
    expect(parsed.success ? [] : parsed.error.issues).toEqual([])
  })

  it('cites only sources that exist', () => {
    const known = sourceIds()
    expect(
      GUIDE_ENTRER_EN_SIXIEME.sources.filter((id) => !known.includes(id)),
    ).toEqual([])
  })
})
