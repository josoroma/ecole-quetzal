import {
  LINE_HEIGHT,
  LINE_PADDING,
  LINE_WIDTH,
  LINE_Y,
} from '@/lib/visuals/constants'
import type { NumberLineVisualProps } from '@/lib/visuals/types'
import { lineMarks, lineTicks } from '@/lib/visuals/utils'

/** A graduated line with optional arrows pointing at values. */
export const NumberLineVisual = ({ visual, locale }: NumberLineVisualProps) => (
  <svg
    viewBox={`0 0 ${LINE_WIDTH} ${LINE_HEIGHT}`}
    role='img'
    aria-label={`${visual.min} – ${visual.max}`}
    className='h-auto w-full max-w-xl'
  >
    <line
      x1={LINE_PADDING - 12}
      x2={LINE_WIDTH - LINE_PADDING + 12}
      y1={LINE_Y}
      y2={LINE_Y}
      strokeWidth={2}
      strokeLinecap='round'
      className='stroke-foreground/70'
    />
    {lineTicks(
      visual.min,
      visual.max,
      visual.step,
      visual.labelEvery,
      locale,
    ).map((tick) => (
      <g key={tick.key}>
        <line
          x1={tick.x}
          x2={tick.x}
          y1={LINE_Y - (tick.isMajor ? 10 : 5)}
          y2={LINE_Y + (tick.isMajor ? 10 : 5)}
          strokeWidth={tick.isMajor ? 2 : 1}
          className='stroke-foreground/70'
        />
        {tick.isMajor && (
          <text
            x={tick.x}
            y={LINE_Y + 30}
            textAnchor='middle'
            className='fill-foreground font-mono text-[13px]'
          >
            {tick.label}
          </text>
        )}
      </g>
    ))}
    {lineMarks(visual, locale).map((mark) => (
      <g key={mark.key}>
        <path
          d={`M ${mark.x} ${LINE_Y - 12} l -6 -11 h 12 Z`}
          className='fill-maths'
        />
        <text
          x={mark.x}
          y={LINE_Y - 28}
          textAnchor='middle'
          className='fill-maths font-mono text-[13px] font-semibold'
        >
          {mark.label}
        </text>
      </g>
    ))}
  </svg>
)
