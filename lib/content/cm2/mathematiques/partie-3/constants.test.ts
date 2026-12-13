import { describe, expect, it } from 'vitest'

import { CM2_MATHEMATIQUES_PARTIE_3 } from '@/lib/content/cm2/mathematiques/partie-3/constants'
import { partIssues } from '@/lib/content/utils'
import { sourceIds } from '@/lib/sources/utils'

describe('cm2/mathematiques, partie 3', () => {
  it('fits the schema and has no dangling answer, lab setting or source', () => {
    expect(
      partIssues(
        'cm2',
        'mathematiques',
        CM2_MATHEMATIQUES_PARTIE_3,
        sourceIds(),
      ),
    ).toEqual([])
  })
})
