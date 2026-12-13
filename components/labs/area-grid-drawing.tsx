'use client'

import { ArrowExpand01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { motion } from 'motion/react'

import {
  GRID_CELL,
  GRID_CELL_STYLES,
  GRID_LEGEND,
  GRID_SHAPE_STYLES,
} from '@/lib/labs/area-grid/constants'
import type { AreaGridDrawingProps } from '@/lib/labs/area-grid/types'
import { SPRING } from '@/lib/motion/constants'
import { cn } from '@/lib/utils'

/**
 * The grid, the shape on it and the corners the pupil drags. The corners are
 * real buttons laid over the drawing: a finger gets a full-size target and the
 * page does not scroll while it pulls one.
 */
export const AreaGridDrawing = ({ view }: AreaGridDrawingProps) => (
  <div className='relative w-full max-w-xl'>
    <svg
      viewBox={view.viewBox}
      role='img'
      aria-label={view.caption}
      className='block h-auto w-full'
    >
      {view.cells.map((cell) => (
        <rect
          key={cell.key}
          x={cell.x}
          y={cell.y}
          width={GRID_CELL}
          height={GRID_CELL}
          strokeWidth={1}
          className={cn(
            'stroke-foreground/20 transition-[fill] duration-200',
            GRID_CELL_STYLES[cell.tone],
          )}
        />
      ))}
      {view.shapes.map((shape) => (
        <polygon
          key={shape.key}
          points={shape.points}
          strokeLinejoin='round'
          strokeDasharray={shape.isDashed ? '6 5' : undefined}
          className={cn(
            'transition-[fill,stroke] duration-200',
            GRID_SHAPE_STYLES[shape.tone],
          )}
        />
      ))}
      {view.cut && (
        <line
          x1={view.cut.x1}
          y1={view.cut.y1}
          x2={view.cut.x2}
          y2={view.cut.y2}
          strokeWidth={2.5}
          strokeLinecap='round'
          strokeDasharray='6 5'
          className='stroke-foreground/80'
        />
      )}
      <rect
        x={GRID_LEGEND.x}
        y={GRID_LEGEND.y}
        width={GRID_LEGEND.size}
        height={GRID_LEGEND.size}
        strokeWidth={1}
        className='fill-maths/25 stroke-foreground/40'
      />
      <text
        x={GRID_LEGEND.textX}
        y={GRID_LEGEND.textY}
        className='fill-foreground/60 font-mono text-[11px]'
      >
        {GRID_LEGEND.text}
      </text>
      {view.labels.map((label) => (
        <text
          key={label.key}
          x={label.x}
          y={label.y}
          textAnchor={label.anchor}
          className='fill-foreground font-mono text-[12px] font-semibold'
        >
          {label.text}
        </text>
      ))}
    </svg>
    {view.handles.map((handle) => (
      <motion.button
        key={handle.id}
        type='button'
        aria-label={handle.label}
        initial={false}
        animate={{ left: handle.left, top: handle.top }}
        transition={SPRING}
        onPointerDown={handle.onGrab}
        onPointerMove={handle.onDrag}
        onPointerUp={handle.onRelease}
        onPointerCancel={handle.onRelease}
        onKeyDown={handle.onKey}
        className='group absolute -mt-6 -ml-6 flex size-12 cursor-grab touch-none items-center justify-center rounded-full outline-none select-none active:cursor-grabbing'
      >
        <span className='flex size-7 items-center justify-center rounded-full bg-maths text-background shadow-md ring-2 ring-background transition-transform group-focus-visible:ring-4 group-focus-visible:ring-ring group-active:scale-110'>
          <HugeiconsIcon
            icon={ArrowExpand01Icon}
            strokeWidth={2.5}
            className='size-4'
          />
        </span>
      </motion.button>
    ))}
  </div>
)
