import { MENTAL_RING } from '@/lib/mental/constants'
import type { MentalRingProps } from '@/lib/mental/types'
import { cn } from '@/lib/utils'

/** The clock of a round: a ring that empties with the minute, or fills as the questions go by. */
export const MentalRing = ({ ring }: MentalRingProps) => (
  <svg
    viewBox={MENTAL_RING.viewBox}
    role='img'
    aria-label={ring.ariaLabel}
    className='h-auto w-14 shrink-0'
  >
    <circle
      cx={MENTAL_RING.center}
      cy={MENTAL_RING.center}
      r={MENTAL_RING.radius}
      fill='none'
      strokeWidth={MENTAL_RING.stroke}
      className='stroke-muted'
    />
    <circle
      cx={MENTAL_RING.center}
      cy={MENTAL_RING.center}
      r={MENTAL_RING.radius}
      fill='none'
      strokeWidth={MENTAL_RING.stroke}
      strokeDasharray={ring.length}
      strokeDashoffset={ring.offset}
      transform={MENTAL_RING.turn}
      className={cn(
        'transition-[stroke-dashoffset,stroke] duration-700 ease-linear',
        ring.tone,
      )}
    />
    <text
      x={MENTAL_RING.center}
      y={MENTAL_RING.center}
      textAnchor='middle'
      dominantBaseline='central'
      className={cn(
        'fill-foreground font-mono font-semibold tabular-nums',
        ring.labelSize,
      )}
    >
      {ring.label}
    </text>
  </svg>
)
