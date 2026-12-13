'use client'

import { keyActivate } from '@/lib/controls/utils'
import type { TimetableGridProps } from '@/lib/labs/timetable/types'
import { cn } from '@/lib/utils'

/** The week, or one day of it: columns of slots that the pupil taps to fill. */
export const TimetableGrid = ({ grid, className }: TimetableGridProps) => (
  <svg
    viewBox={grid.viewBox}
    role='group'
    aria-label={grid.label}
    className={cn('h-auto w-full touch-manipulation', className)}
  >
    {grid.headers.map((header) => (
      <text
        key={header.key}
        x={header.x}
        y={header.y}
        textAnchor='middle'
        className='fill-foreground text-[13px] font-semibold'
      >
        {header.label}
      </text>
    ))}
    {grid.times.map((time) => (
      <text
        key={time.key}
        x={time.x}
        y={time.y}
        textAnchor='end'
        className={cn('fill-muted-foreground tabular-nums', grid.timeClass)}
      >
        {time.label}
      </text>
    ))}
    <line
      x1={grid.lunch.x1}
      x2={grid.lunch.x2}
      y1={grid.lunch.y}
      y2={grid.lunch.y}
      strokeDasharray='3 5'
      className='stroke-foreground/25'
    />
    <text
      x={grid.lunch.labelX}
      y={grid.lunch.y + 3.5}
      textAnchor='middle'
      className='fill-muted-foreground stroke-background stroke-[8px] text-[10px] [paint-order:stroke]'
    >
      {grid.lunch.label}
    </text>
    {grid.slots.map((slot) => (
      <g
        key={slot.key}
        role='button'
        tabIndex={0}
        aria-label={slot.ariaLabel}
        onClick={slot.onPlace}
        onKeyDown={keyActivate(slot.onPlace)}
        className='group cursor-pointer outline-none'
      >
        <rect
          x={slot.x}
          y={slot.y}
          width={slot.width}
          height={slot.height}
          rx={8}
          className={cn(
            'transition-[fill] duration-300 group-hover:stroke-foreground/50 group-focus-visible:stroke-ring group-focus-visible:stroke-[3px]',
            slot.tone,
            slot.isFlagged
              ? 'stroke-warn stroke-[3px]'
              : 'stroke-foreground/20',
          )}
        />
        <text
          x={slot.labelX}
          y={slot.labelY}
          textAnchor='middle'
          className={cn(
            'pointer-events-none font-medium select-none',
            grid.labelClass,
            slot.ink,
          )}
        >
          {slot.label}
        </text>
      </g>
    ))}
  </svg>
)
