import type { PointerEvent } from 'react'

import type { StatItem } from '@/lib/controls/types'
import type { L10n } from '@/lib/i18n/types'

export type DecimalGridState = {
  mission: number
  /** One flag per cell, row by row, 100 in all. */
  cells: boolean[]
  /** What a drag does, fixed by the first cell touched. */
  drag: 'fill' | 'erase' | null
}

export type KeyHandler = (event: {
  key: string
  preventDefault: () => void
}) => void

export type GridCellView = {
  key: string
  index: number
  x: number
  y: number
  isFilled: boolean
  label: string
  onKeyDown: KeyHandler
}

export type GridRowView = {
  key: string
  y: number
  label: string
  isFull: boolean
  onToggle: () => void
  onKeyDown: KeyHandler
}

export type DecimalGridView = {
  viewBox: string
  cells: GridCellView[]
  rows: GridRowView[]
  onPointerDown: (event: PointerEvent<SVGSVGElement>) => void
  onPointerMove: (event: PointerEvent<SVGSVGElement>) => void
  onPointerUp: () => void
  clear: { label: string; isDisabled: boolean; onClear: () => void }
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

export type GridTarget = {
  /** Cells to colour out of 100. */
  cells: number
  text: L10n
  done: L10n
}
