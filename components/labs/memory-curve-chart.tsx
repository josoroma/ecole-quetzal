'use client'

import { motion } from 'motion/react'

import { keyActivate } from '@/lib/controls/utils'
import {
  MARKER_RADIUS,
  PLOT_BOTTOM,
  PLOT_HEIGHT,
  PLOT_LEFT,
  PLOT_RIGHT,
  PLOT_TOP,
  PLOT_WIDTH,
  STRIP_HEIGHT,
} from '@/lib/labs/memory-curve/constants'
import type { MemoryCurveChartProps } from '@/lib/labs/memory-curve/types'
import { SPRING } from '@/lib/motion/constants'
import { cn } from '@/lib/utils'

/** The curve of what is kept over the month, the line to stay above, and a column to tap per day. */
export const MemoryCurveChart = ({ chart }: MemoryCurveChartProps) => (
  <svg
    viewBox={chart.viewBox}
    role='group'
    aria-label={chart.label}
    className='h-auto w-full max-w-xl touch-manipulation'
  >
    <rect
      x={PLOT_LEFT}
      y={PLOT_TOP}
      width={PLOT_WIDTH}
      height={PLOT_HEIGHT}
      className='fill-card stroke-foreground/15'
    />
    {chart.dips.map((dip) => (
      <rect
        key={dip.key}
        x={dip.x}
        y={dip.y}
        width={dip.width}
        height={dip.height}
        className='fill-bad/15'
      />
    ))}
    <motion.path
      initial={false}
      animate={{ d: chart.area }}
      transition={SPRING}
      className='fill-methodo/15'
    />
    <path
      d={chart.ghost}
      fill='none'
      strokeWidth={1.5}
      strokeDasharray='4 4'
      className='stroke-foreground/40'
    />
    {chart.yTicks.map((tick) => (
      <g key={tick.key}>
        <line
          x1={PLOT_LEFT}
          x2={PLOT_RIGHT}
          y1={tick.y}
          y2={tick.y}
          strokeWidth={tick.isLine ? 2 : 1}
          strokeDasharray={tick.isLine ? '7 4' : undefined}
          className={tick.isLine ? 'stroke-warn' : 'stroke-foreground/15'}
        />
        <text
          x={PLOT_LEFT - 6}
          y={tick.y + 3.5}
          textAnchor='end'
          className={cn(
            'text-[10px] tabular-nums',
            tick.isLine
              ? 'fill-foreground font-semibold'
              : 'fill-muted-foreground',
          )}
        >
          {tick.label}
        </text>
      </g>
    ))}
    <motion.path
      initial={false}
      animate={{ d: chart.curve }}
      transition={SPRING}
      fill='none'
      strokeWidth={2.5}
      strokeLinejoin='round'
      strokeLinecap='round'
      className='stroke-methodo'
    />
    <rect
      x={chart.goal.x}
      y={PLOT_TOP}
      width={chart.goal.shadeWidth}
      height={PLOT_HEIGHT}
      className='fill-background/75'
    />
    <line
      x1={chart.goal.x}
      x2={chart.goal.x}
      y1={PLOT_TOP}
      y2={PLOT_BOTTOM}
      strokeWidth={1.5}
      strokeDasharray='2 3'
      className='stroke-signal'
    />
    <path d={chart.goal.flag} className='fill-signal' />
    {chart.alert && (
      <circle
        cx={chart.alert.x}
        cy={chart.alert.y}
        r={4.5}
        strokeWidth={1.5}
        className='anim-pulse-soft fill-bad stroke-background'
      />
    )}
    {chart.dayMarks.map((mark) => (
      <line
        key={mark.key}
        x1={mark.x}
        x2={mark.x}
        y1={PLOT_BOTTOM}
        y2={PLOT_BOTTOM + 3}
        className='stroke-foreground/35'
      />
    ))}
    {chart.xTicks.map((tick) => (
      <text
        key={tick.key}
        x={tick.x}
        y={PLOT_BOTTOM + 14}
        textAnchor='middle'
        className='fill-muted-foreground text-[10px] tabular-nums'
      >
        {tick.label}
      </text>
    ))}
    <text
      x={PLOT_LEFT + PLOT_WIDTH / 2}
      y={PLOT_BOTTOM + 29}
      textAnchor='middle'
      className='fill-muted-foreground text-[10px]'
    >
      {chart.axisTitle}
    </text>
    {chart.markers.map((marker) => (
      <motion.g
        key={marker.key}
        initial={false}
        animate={{ x: marker.x }}
        transition={SPRING}
      >
        <line
          x1={0}
          x2={0}
          y1={marker.cy}
          y2={PLOT_BOTTOM}
          strokeDasharray='2 3'
          className='stroke-good/70'
        />
        <circle
          cx={0}
          cy={marker.cy}
          r={MARKER_RADIUS}
          strokeWidth={marker.isSelected ? 2 : 1}
          className={cn(
            'fill-good',
            marker.isSelected ? 'stroke-foreground' : 'stroke-background',
          )}
        />
        <text
          x={0}
          y={marker.cy + 3}
          textAnchor='middle'
          className='fill-background text-[9px] font-bold'
        >
          {marker.label}
        </text>
      </motion.g>
    ))}
    {chart.strips.map((strip) => (
      <rect
        key={strip.key}
        x={strip.x}
        y={0}
        width={strip.width}
        height={STRIP_HEIGHT}
        role='button'
        tabIndex={0}
        aria-label={strip.label}
        onClick={strip.onTap}
        onKeyDown={keyActivate(strip.onTap)}
        className='cursor-pointer fill-transparent outline-none hover:fill-foreground/5 focus-visible:fill-ring/35'
      />
    ))}
  </svg>
)
