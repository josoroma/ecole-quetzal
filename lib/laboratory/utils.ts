import type { SubjectId } from '@/lib/course/types'
import type { LabEntry } from '@/lib/laboratory/types'
import { LAB_GALLERY } from '@/lib/labs/gallery/constants'
import type { LabGalleryItem } from '@/lib/labs/types'

/**
 * Gives each card an address. The first card of a lab takes the lab's id, the
 * next ones a number: `fraction-bars`, `fraction-bars-2`…
 */
export const withSlugs = (items: LabGalleryItem[]): LabEntry[] =>
  items.map((item, index) => {
    const rank = items
      .slice(0, index)
      .filter((other) => other.spec.id === item.spec.id).length
    return {
      ...item,
      slug: rank === 0 ? item.spec.id : `${item.spec.id}-${rank + 1}`,
    }
  })

export const labEntries = (): LabEntry[] => withSlugs(LAB_GALLERY)

export const entriesOfSubject = (entries: LabEntry[], subject: SubjectId) =>
  entries.filter((entry) => entry.subject === subject)

export const findLabEntry = (slug: string) =>
  labEntries().find((entry) => entry.slug === slug) ?? null

/** The cards before and after one, inside its subject. */
export const labNeighbours = (entry: LabEntry) => {
  const shelf = entriesOfSubject(labEntries(), entry.subject)
  const index = shelf.findIndex((other) => other.slug === entry.slug)
  return {
    previous: index > 0 ? shelf[index - 1] : null,
    next: index >= 0 && index < shelf.length - 1 ? shelf[index + 1] : null,
  }
}

/** Route params of every card. */
export const laboratoryParams = () =>
  labEntries().map((entry) => ({ atelier: entry.slug }))
