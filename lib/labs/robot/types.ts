import type { IconSvgElement } from '@hugeicons/react'

import type { StatItem } from '@/lib/controls/types'
import type { ItemState } from '@/lib/exercises/types'

export type RobotCommand = 'forward' | 'left' | 'right'

export type RobotBlockKind = RobotCommand | 'repeat'

/** One block of a program. A loop holds a count and a short list of commands. */
export type RobotBlock =
  | { kind: RobotCommand }
  | { kind: 'repeat'; count: number; body: RobotCommand[] }

export type RobotCell = { x: number; y: number }

export type RobotMapSource = {
  id: string
  /**
   * One string per row: `.` free, `#` wall, `*` the star, and `^ > v <` for
   * the robot and the side it faces.
   */
  rows: string[]
  /** The most blocks a program may hold on this map. */
  maxBlocks: number
  /** A program that reaches the star: the tests run it. */
  solution: RobotBlock[]
}

export type RobotMap = {
  cols: number
  rows: number
  start: RobotCell
  /** Quarter turns to the right from "up" at the start: 0 up, 1 right, 2 down, 3 left. */
  turns: number
  target: RobotCell
  walls: RobotCell[]
}

export type RobotStatus = 'moving' | 'blocked' | 'arrived'

/** Where the robot stands and where it looks. */
export type RobotPose = RobotCell & {
  /** Quarter turns to the right since "up", never wrapped, so the drawing turns the short way. */
  turns: number
}

/** The robot after one command of the program. */
export type RobotStep = RobotPose & {
  /** 0 up, 1 right, 2 down, 3 left. */
  heading: number
  status: RobotStatus
  /** The block that gave this command, and its line inside a loop. */
  block: number
  inner: number | null
}

export type RobotLine = {
  command: RobotCommand
  block: number
  inner: number | null
}

/** How a run stands: not started, under way, or ended in one of three ways. */
export type RobotOutcome = 'idle' | 'running' | 'arrived' | 'blocked' | 'short'

export type RobotState = {
  /** Which map of the level is on screen. */
  map: number
  program: RobotBlock[]
  /** The loop that receives the next blocks, when one is open. */
  open: number | null
  /** How many steps of the run have been played; 0 is the start. */
  frame: number
  isPlaying: boolean
}

export type RobotUpdate = (change: (current: RobotState) => RobotState) => void

export type RobotGridView = {
  viewBox: string
  /** Read by assistive tech in place of the drawing. */
  label: string
  cells: {
    key: string
    x: number
    y: number
    size: number
    isWall: boolean
  }[]
  start: RobotCell
  /** The star, as the points of a polygon. */
  star: string
  /** The cells visited so far, as the points of a line. */
  trail: string
  robot: {
    key: string
    x: number
    y: number
    rotate: number
    tone: string
  }
  /** A cross where the robot hit a wall or the edge. */
  bump: string | null
}

export type RobotLineView = {
  key: string
  icon: IconSvgElement
  state: ItemState
  removeLabel: string
  onRemove: () => void
}

export type RobotLoopView = {
  count: string
  timesLabel: string
  canDecrease: boolean
  canIncrease: boolean
  decreaseLabel: string
  increaseLabel: string
  onDecrease: () => void
  onIncrease: () => void
  lines: RobotLineView[]
  /** Shown while the loop holds nothing. */
  emptyText: string
  isOpen: boolean
  /** Opens or closes the loop for new blocks; absent once the loop is full. */
  toggle: { label: string; onClick: () => void } | null
}

export type RobotBlockView = {
  key: string
  number: number
  icon: IconSvgElement
  label: string
  state: ItemState
  removeLabel: string
  onRemove: () => void
  loop: RobotLoopView | null
}

export type RobotPaletteItem = {
  kind: RobotBlockKind
  icon: IconSvgElement
  label: string
  isDisabled: boolean
  onAdd: () => void
}

export type RobotControl = {
  id: string
  label: string
  icon: IconSvgElement
  variant: 'default' | 'outline' | 'ghost'
  isDisabled: boolean
  onClick: () => void
}

export type RobotProgramView = {
  title: string
  /** "5/8": blocks used out of the blocks allowed. */
  count: string
  blocks: RobotBlockView[]
  emptyText: string
  paletteLabel: string
  palette: RobotPaletteItem[]
  clear: RobotControl
}

export type RobotView = {
  level: number
  isPlaying: boolean
  grid: RobotGridView
  controls: RobotControl[]
  program: RobotProgramView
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

export type RobotGridProps = {
  grid: RobotGridView
}

export type RobotProgramProps = {
  program: RobotProgramView
}
