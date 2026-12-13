import { CLOCK_HOURS, CLOCK_SIZE } from '@/lib/visuals/constants'
import type { ClockVisualProps } from '@/lib/visuals/types'
import { clockAngles, polar } from '@/lib/visuals/utils'
import { cn } from '@/lib/utils'

/** A clock face showing one time. */
export const ClockVisual = ({ hour, minute, className }: ClockVisualProps) => {
  const angles = clockAngles(hour, minute)

  return (
    <svg
      viewBox={`0 0 ${CLOCK_SIZE} ${CLOCK_SIZE}`}
      role='img'
      aria-label={`${hour}:${String(minute).padStart(2, '0')}`}
      className={cn('h-auto w-full max-w-40', className)}
    >
      <circle
        cx={CLOCK_SIZE / 2}
        cy={CLOCK_SIZE / 2}
        r={CLOCK_SIZE / 2 - 4}
        strokeWidth={3}
        className='fill-card stroke-foreground/70'
      />
      {CLOCK_HOURS.map((mark) => (
        <text
          key={mark}
          x={polar(CLOCK_SIZE / 2, CLOCK_SIZE / 2, 58, 90 - mark * 30).x}
          y={polar(CLOCK_SIZE / 2, CLOCK_SIZE / 2, 58, 90 - mark * 30).y}
          textAnchor='middle'
          dominantBaseline='central'
          className='fill-foreground font-mono text-[12px]'
        >
          {mark}
        </text>
      ))}
      <line
        x1={CLOCK_SIZE / 2}
        y1={CLOCK_SIZE / 2}
        x2={CLOCK_SIZE / 2}
        y2={CLOCK_SIZE / 2 - 34}
        strokeWidth={5}
        strokeLinecap='round'
        transform={`rotate(${angles.hour} ${CLOCK_SIZE / 2} ${CLOCK_SIZE / 2})`}
        className='stroke-foreground'
      />
      <line
        x1={CLOCK_SIZE / 2}
        y1={CLOCK_SIZE / 2}
        x2={CLOCK_SIZE / 2}
        y2={CLOCK_SIZE / 2 - 52}
        strokeWidth={3}
        strokeLinecap='round'
        transform={`rotate(${angles.minute} ${CLOCK_SIZE / 2} ${CLOCK_SIZE / 2})`}
        className='stroke-maths'
      />
      <circle
        cx={CLOCK_SIZE / 2}
        cy={CLOCK_SIZE / 2}
        r={4.5}
        className='fill-foreground'
      />
    </svg>
  )
}
