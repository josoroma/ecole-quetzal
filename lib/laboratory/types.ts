import type { SubjectId } from '@/lib/course/types'
import type { Locale } from '@/lib/i18n/types'
import type { LabGalleryItem } from '@/lib/labs/types'

/** A gallery card with its own page address. */
export type LabEntry = LabGalleryItem & {
  /** Route segment: /laboratoire/<slug>. */
  slug: string
}

export type LaboratoryViewProps = {
  locale: Locale
}

export type LabShelfProps = {
  subject: SubjectId
  entries: LabEntry[]
  locale: Locale
}

export type LabCardProps = {
  entry: LabEntry
  locale: Locale
}

export type LabPageViewProps = {
  entry: LabEntry
  previous: LabEntry | null
  next: LabEntry | null
  locale: Locale
}

export type LaboratoryParams = {
  params: Promise<{ atelier: string }>
}
