import { describe, expect, it } from 'vitest'

import { SIXIEME_FRANCAIS_PARTIE_2 } from '@/lib/content/6e/francais/partie-2/constants'
import { partIssues } from '@/lib/content/utils'
import { sourceIds } from '@/lib/sources/utils'

describe('6e/francais, partie 2', () => {
  it('fits the schema and has no dangling answer, lab setting or source', () => {
    expect(
      partIssues('6e', 'francais', SIXIEME_FRANCAIS_PARTIE_2, sourceIds()),
    ).toEqual([])
  })
})
