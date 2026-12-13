import { describe, expect, it } from 'vitest'

import { SIXIEME_METHODOLOGIE_PARTIE_1 } from '@/lib/content/6e/methodologie/partie-1/constants'
import { partIssues } from '@/lib/content/utils'
import { sourceIds } from '@/lib/sources/utils'

describe('6e/methodologie, partie 1', () => {
  it('fits the schema and has no dangling answer, lab setting or source', () => {
    expect(
      partIssues(
        '6e',
        'methodologie',
        SIXIEME_METHODOLOGIE_PARTIE_1,
        sourceIds(),
      ),
    ).toEqual([])
  })
})
