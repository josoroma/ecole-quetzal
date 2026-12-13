import { tx } from '@/lib/i18n/utils'
import { BARS_HEIGHT, BARS_PADDING, BARS_WIDTH } from '@/lib/visuals/constants'
import type { BarsVisualProps } from '@/lib/visuals/types'
import { barsAxis, barsLayout } from '@/lib/visuals/utils'

/** A bar chart with a graduated axis. */
export const BarsVisual = ({ visual, locale }: BarsVisualProps) => (
  <svg
    viewBox={`0 0 ${BARS_WIDTH} ${BARS_HEIGHT}`}
    role='img'
    aria-label={barsLayout(visual, locale)
      .map((bar) => `${bar.label} ${bar.value}`)
      .join(', ')}
    className='h-auto w-full max-w-xl'
  >
    {barsAxis(
      visual.data.map((item) => item.value),
      locale,
    ).ticks.map((tick) => (
      <g key={tick.key}>
        <line
          x1={BARS_PADDING.left}
          x2={BARS_WIDTH - BARS_PADDING.right}
          y1={tick.y}
          y2={tick.y}
          strokeWidth={1}
          className='stroke-border'
        />
        <text
          x={BARS_PADDING.left - 6}
          y={tick.y}
          textAnchor='end'
          dominantBaseline='middle'
          className='fill-muted-foreground font-mono text-[11px]'
        >
          {tick.label}
        </text>
      </g>
    ))}
    {barsLayout(visual, locale).map((bar) => (
      <g key={bar.key}>
        <rect
          x={bar.x}
          y={bar.y}
          width={bar.width}
          height={bar.height}
          rx={4}
          className='fill-maths'
        />
        <text
          x={bar.x + bar.width / 2}
          y={BARS_HEIGHT - BARS_PADDING.bottom + 16}
          textAnchor='middle'
          className='fill-foreground text-[11px]'
        >
          {bar.label}
        </text>
      </g>
    ))}
    {visual.unit && (
      <text
        x={BARS_PADDING.left - 6}
        y={10}
        textAnchor='end'
        className='fill-muted-foreground text-[10px]'
      >
        {tx(visual.unit, locale)}
      </text>
    )}
  </svg>
)
