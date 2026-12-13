import type { StatItem } from '@/lib/controls/types'
import type { L10n } from '@/lib/i18n/types'

/** A symbol tile or an institution box: one thing to touch. */
export type RepublicPart = {
  id: string
  x: number
  y: number
  width: number
  height: number
  /** Theme class for the idle fill. */
  tone: string
  /** Lines of the label are separated by "|". */
  label: L10n
  /** Short description that finishes "c’est …". */
  role: L10n
  detail: L10n
}

export type RepublicState = {
  mission: number
  selected: string | null
  /** Parts the pupil has opened, in the order seen. */
  seen: string[]
}

export type PartView = {
  id: string
  x: number
  y: number
  width: number
  height: number
  tone: string
  lines: string[]
  /** Where each label line sits inside the box. */
  labelX: number
  rows: { text: string; y: number }[]
  ariaLabel: string
  state: 'idle' | 'right' | 'wrong'
  isSelected: boolean
  onPick: () => void
}

export type EdgeView = {
  id: string
  x1: number
  y1: number
  x2: number
  y2: number
  isDashed: boolean
  label: string
  labelX: number
  labelY: number
  anchor: 'start' | 'middle'
}

export type RepublicView = {
  view: 'symboles' | 'institutions'
  viewBox: string
  parts: PartView[]
  edges: EdgeView[]
  parliament: { x1: number; x2: number; y: number; label: string } | null
  panel: { title: string; detail: string } | null
  panelHint: string
  mission: {
    text: string
    doneText: string
    isDone: boolean
    nextLabel: string
    onNext: () => void
  }
  stats: StatItem[]
  reading: string
}

export type RepublicInstitutionsProps = {
  lab: RepublicView
}

export type RepublicInstitutionBoxProps = {
  part: PartView
}

export type RepublicSymbolIconProps = {
  id: string
  transform: string
}
