import { describe, expect, it } from 'vitest'

import {
  entriesOfSubject,
  labEntries,
  labNeighbours,
  withSlugs,
} from '@/lib/laboratory/utils'
import { LAB_GALLERY } from '@/lib/labs/gallery/constants'
import { LabSpecSchema } from '@/lib/labs/schema'
import type { LabGalleryItem } from '@/lib/labs/types'

const card = (mode: 'construire' | 'comparer'): LabGalleryItem => ({
  spec: { id: 'fraction-bars', mode },
  title: { fr: 'a', es: 'a' },
  summary: { fr: 'b', es: 'b' },
  subject: 'mathematiques',
  levels: ['cm2'],
})

describe('laboratory', () => {
  it('numbers the cards of one lab', () => {
    expect(
      withSlugs([card('construire'), card('comparer')]).map(
        (entry) => entry.slug,
      ),
    ).toEqual(['fraction-bars', 'fraction-bars-2'])
  })

  it('gives every card a unique address', () => {
    const slugs = labEntries().map((entry) => entry.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('lists only cards whose settings fit the lab schema', () => {
    for (const item of LAB_GALLERY) {
      const parsed = LabSpecSchema.safeParse(item.spec)
      expect(parsed.success ? [] : parsed.error.issues).toEqual([])
    }
  })

  it('finds the neighbours inside a subject', () => {
    const shelf = entriesOfSubject(labEntries(), 'mathematiques')
    expect(labNeighbours(shelf[0]).previous).toBeNull()
    expect(labNeighbours(shelf[0]).next?.slug).toBe(shelf[1].slug)
  })
})
