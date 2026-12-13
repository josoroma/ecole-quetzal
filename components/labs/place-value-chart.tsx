'use client'

import { AnimatePresence, motion } from 'motion/react'

import { keyActivate } from '@/lib/controls/utils'
import {
  ADD_Y,
  BUTTON_HEIGHT,
  BUTTON_INSET,
  COLUMN_WIDTH,
  COUNTER_RADIUS,
  DIGIT_HEIGHT,
  DIGIT_Y,
  HEADER_HEIGHT,
  HEADER_Y,
  LETTER_Y,
  PLACE_TRAY_STYLES,
  REMOVE_Y,
  TRADE_SECONDS,
  TRAY_HEIGHT,
  TRAY_Y,
} from '@/lib/labs/place-value/constants'
import type { PlaceValueChartProps } from '@/lib/labs/place-value/types'
import { EASE_OUT, SPRING_BOUNCY } from '@/lib/motion/constants'
import { cn } from '@/lib/utils'

/** The chart itself: classes, columns, counters, and the + and − of each column. */
export const PlaceValueChart = ({ chart }: PlaceValueChartProps) => (
  <div dir={chart.scrollDir} className='w-full min-w-0 overflow-x-auto'>
    <div dir='ltr' className={chart.frameClass}>
      <svg
        viewBox={chart.viewBox}
        role='group'
        aria-label={chart.label}
        className='block h-auto w-full touch-manipulation select-none'
      >
        {chart.groups.map((group) => (
          <g key={group.key}>
            <rect
              x={group.x + 1}
              y={HEADER_Y}
              width={group.width - 2}
              height={HEADER_HEIGHT}
              rx={6}
              className={group.band}
            />
            <text
              x={group.x + group.width / 2}
              y={HEADER_Y + 13}
              textAnchor='middle'
              className='fill-foreground text-[10px] font-semibold'
            >
              {group.name}
            </text>
          </g>
        ))}
        {chart.columns.map((column) => (
          <g key={column.key}>
            <text
              x={column.centre}
              y={LETTER_Y}
              textAnchor='middle'
              className='fill-muted-foreground font-mono text-[11px] font-semibold'
            >
              {column.letter}
            </text>
            <rect
              x={column.x + 1}
              y={TRAY_Y}
              width={COLUMN_WIDTH - 2}
              height={TRAY_HEIGHT}
              rx={8}
              strokeWidth={1.25}
              className={cn(
                'transition-[fill,stroke] duration-300',
                PLACE_TRAY_STYLES[column.state],
              )}
            />
            <rect
              x={column.x + BUTTON_INSET}
              y={ADD_Y}
              width={COLUMN_WIDTH - 2 * BUTTON_INSET}
              height={BUTTON_HEIGHT}
              rx={12}
              strokeWidth={1.25}
              role={column.onAdd ? 'button' : undefined}
              tabIndex={column.onAdd ? 0 : undefined}
              aria-label={column.onAdd ? column.addLabel : undefined}
              onClick={column.onAdd}
              onKeyDown={keyActivate(column.onAdd)}
              className={cn(
                'transition-[fill] duration-150 outline-none',
                column.onAdd
                  ? 'cursor-pointer fill-card stroke-foreground/30 hover:fill-maths/15 focus-visible:stroke-ring focus-visible:stroke-[3px] active:fill-maths/30'
                  : 'fill-muted/30 stroke-foreground/10',
              )}
            />
            <path
              d={`M${column.centre - 7} ${ADD_Y + BUTTON_HEIGHT / 2}h14m-7 -7v14`}
              fill='none'
              strokeWidth={2.5}
              strokeLinecap='round'
              className={cn(
                'pointer-events-none',
                column.onAdd ? 'stroke-foreground/80' : 'stroke-foreground/20',
              )}
            />
            <text
              x={column.centre}
              y={DIGIT_Y + 25}
              textAnchor='middle'
              className={cn(
                'font-mono text-[22px] font-semibold transition-[fill] duration-300',
                column.digitTone,
              )}
            >
              {column.digit}
            </text>
            <rect
              x={column.x + BUTTON_INSET}
              y={REMOVE_Y}
              width={COLUMN_WIDTH - 2 * BUTTON_INSET}
              height={BUTTON_HEIGHT}
              rx={12}
              strokeWidth={1.25}
              role={column.onRemove ? 'button' : undefined}
              tabIndex={column.onRemove ? 0 : undefined}
              aria-label={column.onRemove ? column.removeLabel : undefined}
              onClick={column.onRemove}
              onKeyDown={keyActivate(column.onRemove)}
              className={cn(
                'transition-[fill] duration-150 outline-none',
                column.onRemove
                  ? 'cursor-pointer fill-card stroke-foreground/30 hover:fill-maths/15 focus-visible:stroke-ring focus-visible:stroke-[3px] active:fill-maths/30'
                  : 'fill-muted/30 stroke-foreground/10',
              )}
            />
            <path
              d={`M${column.centre - 7} ${REMOVE_Y + BUTTON_HEIGHT / 2}h14`}
              fill='none'
              strokeWidth={2.5}
              strokeLinecap='round'
              className={cn(
                'pointer-events-none',
                column.onRemove
                  ? 'stroke-foreground/80'
                  : 'stroke-foreground/20',
              )}
            />
          </g>
        ))}
        {chart.comma && (
          <text
            x={chart.comma.x}
            y={DIGIT_Y + 25}
            textAnchor='middle'
            className={cn(
              'font-mono text-[22px] font-semibold',
              chart.comma.tone,
            )}
          >
            ,
          </text>
        )}
        {chart.bracket && (
          <rect
            x={chart.bracket.x}
            y={DIGIT_Y}
            width={chart.bracket.width}
            height={DIGIT_HEIGHT}
            rx={9}
            fill='none'
            strokeWidth={2}
            strokeDasharray='5 4'
            className='pointer-events-none stroke-signal'
          />
        )}
        <AnimatePresence initial={false}>
          {chart.counters.map((counter) => (
            <motion.circle
              key={counter.key}
              cx={counter.cx}
              cy={counter.cy}
              r={COUNTER_RADIUS}
              strokeWidth={1.25}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ ...SPRING_BOUNCY, delay: counter.delay }}
              className={cn(
                'pointer-events-none stroke-foreground/45',
                counter.tone,
              )}
            />
          ))}
        </AnimatePresence>
        {chart.ghosts.map((ghost) => (
          <motion.circle
            key={ghost.key}
            cx={ghost.cx}
            cy={ghost.cy}
            r={COUNTER_RADIUS}
            initial={{ opacity: 0.9, x: 0, scale: 1 }}
            animate={{ opacity: 0, x: ghost.dx, scale: 0.6 }}
            transition={{ duration: TRADE_SECONDS, ease: EASE_OUT }}
            className={cn('pointer-events-none', ghost.tone)}
          />
        ))}
        {chart.columns.map(
          (column) =>
            column.onPick && (
              <rect
                key={column.key}
                x={column.x + 1}
                y={TRAY_Y}
                width={COLUMN_WIDTH - 2}
                height={DIGIT_Y + DIGIT_HEIGHT - TRAY_Y}
                rx={8}
                strokeWidth={1.25}
                role='button'
                tabIndex={0}
                aria-label={column.pickLabel}
                onClick={column.onPick}
                onKeyDown={keyActivate(column.onPick)}
                className='cursor-pointer fill-transparent stroke-transparent outline-none hover:fill-maths/10 focus-visible:stroke-ring focus-visible:stroke-[3px]'
              />
            ),
        )}
      </svg>
    </div>
  </div>
)
