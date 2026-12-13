'use client'

import { motion } from 'motion/react'

import { keyActivate } from '@/lib/controls/utils'
import {
  CHART_COMMA_Y,
  CHART_DIGIT_Y,
  CHART_FACTOR_Y,
  CHART_HEADER_HEIGHT,
  CHART_HEADER_TEXT_Y,
  CHART_HEADER_TOP,
  CHART_ROW_HEIGHT,
  CHART_ROW_TOP,
  COLUMN_TONES,
  COMMA_TAIL,
  DIGIT_TONES,
} from '@/lib/labs/unit-converter/constants'
import type { UnitConverterChartProps } from '@/lib/labs/unit-converter/types'
import { POP_IN, SPRING, SPRING_BOUNCY } from '@/lib/motion/constants'
import { cn } from '@/lib/utils'

/** The conversion chart: unit columns, the digits in their places, the comma and its jumps. */
export const UnitConverterChart = ({ chart }: UnitConverterChartProps) => (
  <svg viewBox={chart.viewBox} className='h-auto w-full max-w-2xl'>
    {chart.slots.map((slot) => (
      <rect
        key={slot.key}
        x={slot.x}
        y={CHART_ROW_TOP}
        width={slot.width}
        height={CHART_ROW_HEIGHT}
        strokeWidth={1}
        strokeDasharray={slot.isOverflow ? '3 3' : undefined}
        className={
          slot.isOverflow
            ? 'fill-transparent stroke-foreground/15'
            : 'fill-card stroke-foreground/25'
        }
      />
    ))}
    {chart.columns.map((column) => (
      <g
        key={column.key}
        role='button'
        tabIndex={0}
        aria-label={column.label}
        aria-pressed={column.state === 'target'}
        onClick={column.onPick}
        onKeyDown={keyActivate(column.onPick)}
        className='group cursor-pointer outline-none'
      >
        <rect
          x={column.x}
          y={CHART_HEADER_TOP}
          width={column.width}
          height={CHART_HEADER_HEIGHT}
          strokeWidth={1.5}
          className={cn(
            'stroke-foreground/60 transition-[fill] duration-300',
            COLUMN_TONES[column.state],
          )}
        />
        <rect
          x={column.x}
          y={CHART_ROW_TOP}
          width={column.width}
          height={CHART_ROW_HEIGHT}
          strokeWidth={1.5}
          className='fill-transparent stroke-foreground/60 transition-[fill] duration-200 group-hover:fill-signal/10 group-focus-visible:stroke-ring group-focus-visible:stroke-[3px]'
        />
        <text
          x={column.centre}
          y={CHART_HEADER_TEXT_Y}
          textAnchor='middle'
          dominantBaseline='central'
          className='fill-foreground text-[13px] font-semibold'
        >
          {column.unit}
        </text>
      </g>
    ))}
    {chart.digits.map((slot) => (
      <motion.g
        key={`${slot.key}-${slot.kind}-${slot.digit}`}
        initial={POP_IN.initial}
        animate={POP_IN.animate}
        transition={SPRING_BOUNCY}
        className='pointer-events-none'
      >
        <text
          x={slot.centre}
          y={CHART_DIGIT_Y}
          textAnchor='middle'
          dominantBaseline='central'
          className={cn(
            'font-mono text-[22px] font-semibold',
            DIGIT_TONES[slot.kind],
          )}
        >
          {slot.digit}
        </text>
      </motion.g>
    ))}
    {chart.ghostX !== null && (
      <g
        transform={`translate(${chart.ghostX} ${CHART_COMMA_Y})`}
        className='pointer-events-none fill-foreground/25'
      >
        <circle r={3.4} />
        <path d={COMMA_TAIL} />
      </g>
    )}
    {chart.hops && (
      <g className='pointer-events-none'>
        <path
          d={chart.hops.path}
          fill='none'
          strokeWidth={1.5}
          strokeLinecap='round'
          className='stroke-signal'
        />
        <polygon points={chart.hops.arrow} className='fill-signal' />
      </g>
    )}
    {chart.factor && (
      <text
        x={chart.factor.x}
        y={CHART_FACTOR_Y}
        textAnchor='middle'
        className='pointer-events-none fill-signal font-mono text-[13px] font-semibold'
      >
        {chart.factor.text}
      </text>
    )}
    {chart.comma && (
      <motion.g
        initial={false}
        animate={{ x: chart.comma.x }}
        transition={SPRING}
        className='pointer-events-none'
      >
        <g
          transform={`translate(0 ${CHART_COMMA_Y})`}
          className={cn(
            'transition-[fill] duration-300',
            chart.comma.isWritten ? 'fill-signal' : 'fill-signal/45',
          )}
        >
          <circle r={3.4} />
          <path d={COMMA_TAIL} />
        </g>
      </motion.g>
    )}
  </svg>
)
