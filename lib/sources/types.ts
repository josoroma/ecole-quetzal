import type { Locale, Txt } from '@/lib/i18n/types'

/** A page that was opened and read: an official programme, a study, a report. */
export type Source = {
  id: string
  /** Chip text: "Programme cycle 3". */
  short: string
  title: string
  publisher: string
  url: string
  /** Date of the document (ISO, or a year). */
  published: string
  /** The day the page was opened and read (ISO). */
  accessed: string
  /** What was read there, or a caveat. */
  note?: Txt
  /** Groups the sources page. */
  group: 'programmes' | 'cadre' | 'recherche' | 'donnees'
}

export type SourceListProps = {
  sources: Source[]
  locale: Locale
}

export type CiteProps = {
  source: Source
}
