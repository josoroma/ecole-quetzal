import { describe, expect, it } from 'vitest'

import { GUIDE_PREMIERS_PAS } from '@/lib/guides/premiers-pas/constants'
import { GuideSchema } from '@/lib/guides/schema'
import { sourceIds } from '@/lib/sources/utils'

describe('guide premiers-pas', () => {
  it('fits the schema', () => {
    const parsed = GuideSchema.safeParse(GUIDE_PREMIERS_PAS)
    expect(parsed.success ? [] : parsed.error.issues).toEqual([])
  })

  it('cites only sources that exist', () => {
    const known = sourceIds()
    expect(
      GUIDE_PREMIERS_PAS.sources.filter((id) => !known.includes(id)),
    ).toEqual([])
  })
})
