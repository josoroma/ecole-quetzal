import { describe, expect, it } from 'vitest'

import { GUIDES } from '@/lib/guides/constants'
import { GuideSchema } from '@/lib/guides/schema'
import { sourceIds } from '@/lib/sources/utils'

describe('guides for adults', () => {
  it('fit the schema', () => {
    for (const guide of GUIDES) {
      const parsed = GuideSchema.safeParse(guide)
      expect(parsed.success ? [] : parsed.error.issues).toEqual([])
    }
  })

  it('cite only sources that exist, and have unique slugs', () => {
    const known = sourceIds()
    const unknown = GUIDES.flatMap((guide) =>
      guide.sources.filter((id) => !known.includes(id)),
    )
    expect(unknown).toEqual([])
    const slugs = GUIDES.map((guide) => guide.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('have unique source ids across the course', () => {
    const ids = sourceIds()
    expect(new Set(ids).size).toBe(ids.length)
  })
})
