import type { LevelId, SubjectId } from '@/lib/course/types'
import type { L10n } from '@/lib/i18n/types'
import type { LabSpec } from '@/lib/labs/schema'

export type LabId = LabSpec['id']

/** The settings object of one lab: `LabSpecOf<'clock'>`. */
export type LabSpecOf<Id extends LabId> = Extract<LabSpec, { id: Id }>

/** Props of the component behind a lab id. */
export type LabProps<Id extends LabId> = {
  spec: LabSpecOf<Id>
}

export type LabHostProps = {
  spec: LabSpec
}

export type LabGroup =
  | 'maths-number'
  | 'maths-space'
  | 'words'
  | 'histoire'
  | 'sciences-matter'
  | 'sciences-life'

/** One card of the laboratory page: a lab with ready-made settings. */
export type LabGalleryItem = {
  spec: LabSpec
  title: L10n
  summary: L10n
  subject: SubjectId
  /** Levels the lab is useful for. */
  levels: LevelId[]
}
