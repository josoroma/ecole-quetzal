'use client'

import {
  BAR_HEIGHT,
  BAR_TONES,
  HANDLE_RADIUS,
  LABEL_END_X,
  LABEL_LINE_HEIGHT,
  ROW_HEIGHT,
  TRACK_END,
  TRACK_START,
  VALUE_GAP,
} from '@/lib/labs/bar-chart/constants'
import type { BarChartPlotProps } from '@/lib/labs/bar-chart/types'
import { cn } from '@/lib/utils'

/** The horizontal bars with their axis. A bar with a slider can be dragged. */
export const BarChartPlot = ({ plot }: BarChartPlotProps) => (
  <svg viewBox={plot.viewBox} className='h-auto w-full max-w-md'>
    <text
      x={LABEL_END_X}
      y={14}
      textAnchor='end'
      className='fill-muted-foreground text-[11px] italic'
    >
      {plot.axis.unit}
    </text>
    {plot.axis.ticks.map((tick) => (
      <g key={tick.key}>
        <line
          x1={tick.x}
          y1={plot.axis.top}
          x2={tick.x}
          y2={plot.axis.bottom}
          strokeWidth={1}
          className='stroke-foreground/15'
        />
        <text
          x={tick.x}
          y={14}
          textAnchor='middle'
          className='fill-muted-foreground font-mono text-[10px]'
        >
          {tick.text}
        </text>
      </g>
    ))}
    <line
      x1={TRACK_START}
      y1={plot.axis.top}
      x2={TRACK_START}
      y2={plot.axis.bottom}
      strokeWidth={2}
      className='stroke-foreground/60'
    />
    {plot.bars.map((bar) => (
      <g key={bar.key}>
        {bar.isSelected && (
          <rect
            x={2}
            y={bar.rowY + 1}
            width={TRACK_END + 56}
            height={ROW_HEIGHT - 2}
            rx={8}
            className='fill-signal/10'
          />
        )}
        <text
          textAnchor='end'
          className='fill-foreground text-[11px] font-medium'
        >
          {bar.lines.map((line, index) => (
            <tspan
              key={line}
              x={LABEL_END_X}
              y={bar.labelY + index * LABEL_LINE_HEIGHT}
            >
              {line}
            </tspan>
          ))}
        </text>
        <rect
          x={TRACK_START}
          y={bar.barY}
          width={bar.width}
          height={BAR_HEIGHT}
          rx={4}
          className={cn(
            BAR_TONES[bar.tone],
            'transition-[width,fill] duration-200',
          )}
        />
        {bar.slider && (
          <circle
            cx={bar.handleX}
            cy={bar.rowY + ROW_HEIGHT / 2}
            r={HANDLE_RADIUS}
            strokeWidth={2}
            className='fill-card stroke-foreground/70 transition-[cx] duration-200'
          />
        )}
        <text
          x={bar.handleX + VALUE_GAP}
          y={bar.rowY + ROW_HEIGHT / 2 + 4}
          className='fill-foreground font-mono text-[11px] font-semibold'
        >
          {bar.valueText}
        </text>
        {bar.slider && (
          <rect
            x={TRACK_START - 8}
            y={bar.rowY}
            width={TRACK_END - TRACK_START + 16}
            height={ROW_HEIGHT}
            {...bar.slider}
            onPointerDown={bar.onDown}
            onPointerMove={bar.onMove}
            onPointerUp={bar.onUp}
            onPointerCancel={bar.onUp}
            onKeyDown={bar.onKey}
            className='cursor-ew-resize touch-none fill-transparent outline-none focus-visible:stroke-ring focus-visible:stroke-2'
          />
        )}
      </g>
    ))}
  </svg>
)
