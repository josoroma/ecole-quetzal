import { describe, expect, it } from 'vitest'

import { CM2_HISTOIRE_GEO_PARTIE_1 } from '@/lib/content/cm2/histoire-geo/partie-1/constants'
import { partIssues } from '@/lib/content/utils'
import { sourceIds } from '@/lib/sources/utils'

describe('cm2/histoire-geo, partie 1', () => {
  it('fits the schema and has no dangling answer, lab setting or source', () => {
    expect(
      partIssues('cm2', 'histoire-geo', CM2_HISTOIRE_GEO_PARTIE_1, sourceIds()),
    ).toEqual([])
  })
})
