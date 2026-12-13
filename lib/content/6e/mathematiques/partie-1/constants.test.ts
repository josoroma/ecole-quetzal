import { describe, expect, it } from 'vitest'

import { SIXIEME_MATHEMATIQUES_PARTIE_1 } from '@/lib/content/6e/mathematiques/partie-1/constants'
import { partIssues } from '@/lib/content/utils'
import { sourceIds } from '@/lib/sources/utils'

describe('6e/mathematiques, partie 1', () => {
  it('fits the schema and has no dangling answer, lab setting or source', () => {
    expect(
      partIssues(
        '6e',
        'mathematiques',
        SIXIEME_MATHEMATIQUES_PARTIE_1,
        sourceIds(),
      ),
    ).toEqual([])
  })
})
