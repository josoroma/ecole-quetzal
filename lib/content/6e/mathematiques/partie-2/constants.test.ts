import { describe, expect, it } from 'vitest'

import { SIXIEME_MATHEMATIQUES_PARTIE_2 } from '@/lib/content/6e/mathematiques/partie-2/constants'
import { partIssues } from '@/lib/content/utils'
import { sourceIds } from '@/lib/sources/utils'

describe('6e/mathematiques, partie 2', () => {
  it('fits the schema and has no dangling answer, lab setting or source', () => {
    expect(
      partIssues(
        '6e',
        'mathematiques',
        SIXIEME_MATHEMATIQUES_PARTIE_2,
        sourceIds(),
      ),
    ).toEqual([])
  })
})
