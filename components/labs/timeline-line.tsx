'use client'

import { motion } from 'motion/react'

import { keyActivate } from '@/lib/controls/utils'
import {
  BAND_HEIGHT,
  CHIP_HEIGHT,
  CHIP_PAD,
  CHIP_STYLES,
  DOT_RADIUS,
  MAP_HEIGHT,
} from '@/lib/labs/timeline/constants'
import type { TimelineLineProps } from '@/lib/labs/timeline/types'
import { SPRING } from '@/lib/motion/constants'
import { cn } from '@/lib/utils'

/** The drawing of the time line: parts to tap, axis, bands, dots and labels. */
export const TimelineLine = ({ lab }: TimelineLineProps) => (
  <svg viewBox={lab.viewBox} className='h-auto w-full max-w-xl'>
    {lab.slots.map((slot) => (
      <rect
        key={slot.key}
        x={slot.x}
        y={slot.y}
        width={slot.width}
        height={slot.height}
        rx={6}
        strokeWidth={2}
        role='button'
        tabIndex={0}
        aria-label={slot.ariaLabel}
        onClick={slot.onPick}
        onKeyDown={keyActivate(slot.onPick)}
        className={cn(
          'cursor-pointer stroke-background transition-[fill] duration-300 outline-none focus-visible:stroke-ring',
          slot.tone,
        )}
      />
    ))}
    <line
      x1={lab.axis.x1}
      y1={lab.axis.y}
      x2={lab.axis.x2}
      y2={lab.axis.y}
      strokeWidth={2}
      strokeLinecap='round'
      className='pointer-events-none stroke-foreground/60'
    />
    <polygon
      points={lab.axis.head}
      className='pointer-events-none fill-foreground/60'
    />
    {lab.ticks.map((tick) => (
      <motion.g
        key={tick.key}
        initial={false}
        animate={{ x: tick.x }}
        transition={SPRING}
        className='pointer-events-none'
      >
        <line
          x1={0}
          y1={lab.axis.y}
          x2={0}
          y2={lab.axis.tickY}
          strokeWidth={1.5}
          className='stroke-foreground/60'
        />
        <text
          x={0}
          y={lab.axis.labelY}
          textAnchor='middle'
          className='fill-muted-foreground text-[9.5px] tabular-nums'
        >
          {tick.label}
        </text>
        {tick.era && (
          <text
            x={0}
            y={lab.axis.eraY}
            textAnchor='middle'
            className='fill-muted-foreground text-[7px]'
          >
            {tick.era}
          </text>
        )}
      </motion.g>
    ))}
    {lab.items.map(
      (item) =>
        item.band && (
          <motion.rect
            key={item.key}
            initial={false}
            animate={{ x: item.band.x, width: item.band.width }}
            transition={SPRING}
            y={item.band.y}
            height={BAND_HEIGHT}
            rx={3}
            onClick={item.onPick}
            className={cn(
              item.tone,
              item.onPick ? 'cursor-pointer' : 'pointer-events-none',
            )}
          />
        ),
    )}
    {lab.items.map((item) => (
      <motion.g
        key={item.key}
        initial={false}
        animate={{ x: item.anchorX }}
        transition={SPRING}
        className='pointer-events-none'
      >
        <line
          x1={0}
          y1={item.leaderTop}
          x2={0}
          y2={item.leaderBottom}
          strokeWidth={1.25}
          className='stroke-foreground/35'
        />
        {item.dotY !== null && (
          <circle
            cx={0}
            cy={item.dotY}
            r={DOT_RADIUS}
            strokeWidth={1.5}
            className={cn('stroke-background', item.tone)}
          />
        )}
      </motion.g>
    ))}
    {lab.items.map((item) => (
      <motion.g
        key={item.key}
        initial={false}
        animate={{ x: item.chipX, y: item.chipY }}
        transition={SPRING}
        role={item.onPick ? 'button' : undefined}
        tabIndex={item.onPick ? 0 : undefined}
        aria-label={item.ariaLabel}
        onClick={item.onPick}
        onKeyDown={keyActivate(item.onPick)}
        className={cn(
          'group outline-none',
          item.onPick ? 'cursor-pointer' : 'pointer-events-none',
        )}
      >
        <rect
          width={item.chipWidth}
          height={CHIP_HEIGHT}
          rx={8}
          strokeWidth={1.25}
          className={cn(
            'fill-card transition-[stroke] duration-300 group-focus-visible:stroke-ring group-focus-visible:stroke-[3px]',
            CHIP_STYLES[item.state],
          )}
        />
        <rect
          x={CHIP_PAD}
          y={2.5}
          width={18}
          height={3}
          rx={1.5}
          className={item.tone}
        />
        {item.lines.map((line) => (
          <text
            key={line.key}
            x={CHIP_PAD}
            y={line.y}
            className={cn(
              'text-[10px]',
              line.isDate
                ? 'fill-foreground font-semibold tabular-nums'
                : 'fill-foreground/80',
            )}
          >
            {line.text}
          </text>
        ))}
      </motion.g>
    ))}
    {lab.focus && (
      <line
        x1={lab.focus.x}
        y1={lab.focus.top}
        x2={lab.focus.x}
        y2={lab.focus.bottom}
        strokeWidth={2}
        strokeLinecap='round'
        className='pointer-events-none stroke-signal'
      />
    )}
    {lab.map && (
      <g className='pointer-events-none'>
        <rect
          x={lab.map.x}
          y={lab.map.y}
          width={lab.map.width}
          height={MAP_HEIGHT}
          rx={4}
          className='fill-muted'
        />
        <motion.rect
          initial={false}
          animate={{ x: lab.map.windowX, width: lab.map.windowWidth }}
          transition={SPRING}
          y={lab.map.y}
          height={MAP_HEIGHT}
          rx={4}
          className='fill-signal/45'
        />
        {lab.map.marks.map((mark) => (
          <circle
            key={mark.key}
            cx={mark.x}
            cy={mark.y}
            r={1.5}
            className='fill-foreground/70'
          />
        ))}
      </g>
    )}
  </svg>
)
