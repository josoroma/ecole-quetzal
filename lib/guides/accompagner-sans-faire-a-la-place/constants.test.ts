import { describe, expect, it } from 'vitest'

import { GUIDE_ACCOMPAGNER_SANS_FAIRE_A_LA_PLACE } from '@/lib/guides/accompagner-sans-faire-a-la-place/constants'
import { GuideSchema } from '@/lib/guides/schema'
import { sourceIds } from '@/lib/sources/utils'

describe('guide accompagner-sans-faire-a-la-place', () => {
  it('fits the schema', () => {
    const parsed = GuideSchema.safeParse(
      GUIDE_ACCOMPAGNER_SANS_FAIRE_A_LA_PLACE,
    )
    expect(parsed.success ? [] : parsed.error.issues).toEqual([])
  })

  it('cites only sources that exist', () => {
    const known = sourceIds()
    expect(
      GUIDE_ACCOMPAGNER_SANS_FAIRE_A_LA_PLACE.sources.filter(
        (id) => !known.includes(id),
      ),
    ).toEqual([])
  })
})
