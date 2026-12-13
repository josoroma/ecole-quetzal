import type { PlanRingProps } from '@/lib/plan/types'

/** How much of the week is ticked. */
export const PlanRing = ({ ring }: PlanRingProps) => (
  <svg
    viewBox={ring.viewBox}
    role='img'
    aria-label={ring.label}
    className='size-20 shrink-0'
  >
    <circle
      cx={ring.center}
      cy={ring.center}
      r={ring.radius}
      fill='none'
      strokeWidth={7}
      className='stroke-muted'
    />
    <circle
      cx={ring.center}
      cy={ring.center}
      r={ring.radius}
      fill='none'
      strokeWidth={7}
      strokeLinecap='round'
      strokeDasharray={ring.dash}
      transform={`rotate(-90 ${ring.center} ${ring.center})`}
      className='stroke-good transition-[stroke-dasharray] duration-500'
    />
    <text
      x={ring.center}
      y={ring.center}
      textAnchor='middle'
      dominantBaseline='central'
      className='fill-foreground font-mono text-[15px] font-semibold tabular-nums'
    >
      {ring.text}
    </text>
  </svg>
)
