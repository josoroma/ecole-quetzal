import { describe, expect, it } from 'vitest'

import { GUIDE_COMMENT_ON_APPREND } from '@/lib/guides/comment-on-apprend/constants'
import { GuideSchema } from '@/lib/guides/schema'
import { sourceIds } from '@/lib/sources/utils'

describe('guide comment-on-apprend', () => {
  it('fits the schema', () => {
    const parsed = GuideSchema.safeParse(GUIDE_COMMENT_ON_APPREND)
    expect(parsed.success ? [] : parsed.error.issues).toEqual([])
  })

  it('cites only sources that exist', () => {
    const known = sourceIds()
    expect(
      GUIDE_COMMENT_ON_APPREND.sources.filter((id) => !known.includes(id)),
    ).toEqual([])
  })
})
