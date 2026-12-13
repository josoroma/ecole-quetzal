import {
  BALANCE_BAR_HEIGHT,
  BALANCE_LEFT,
  BALANCE_TRACK,
} from '@/lib/labs/timetable/constants'
import type { TimetableBalanceProps } from '@/lib/labs/timetable/types'
import { cn } from '@/lib/utils'

/** Two bars of the same length, cut by subject: the pupil's week and the school week. */
export const TimetableBalance = ({ balance }: TimetableBalanceProps) => (
  <svg
    viewBox={balance.viewBox}
    role='img'
    aria-label={balance.label}
    className='h-auto w-full max-w-md'
  >
    {balance.bars.map((bar) => (
      <g key={bar.id}>
        <text
          x={BALANCE_LEFT}
          y={bar.labelY}
          className='fill-foreground text-[12px] font-semibold'
        >
          {bar.label}
        </text>
        <rect
          x={BALANCE_LEFT}
          y={bar.y}
          width={BALANCE_TRACK}
          height={BALANCE_BAR_HEIGHT}
          className='fill-muted/60'
        />
        {bar.segments.map((segment) => (
          <rect
            key={segment.key}
            x={segment.x}
            y={bar.y}
            width={segment.width}
            height={BALANCE_BAR_HEIGHT}
            className={cn(
              'stroke-background transition-[x,width] duration-300',
              segment.tone,
            )}
          />
        ))}
        {bar.segments.map((segment) => (
          <text
            key={segment.key}
            x={segment.labelX}
            y={bar.textY}
            textAnchor='middle'
            className={cn(
              'pointer-events-none text-[10px] font-medium tabular-nums',
              segment.ink,
            )}
          >
            {segment.label}
          </text>
        ))}
        <rect
          x={BALANCE_LEFT}
          y={bar.y}
          width={BALANCE_TRACK}
          height={BALANCE_BAR_HEIGHT}
          fill='none'
          strokeWidth={1.25}
          className='stroke-foreground/45'
        />
      </g>
    ))}
  </svg>
)
