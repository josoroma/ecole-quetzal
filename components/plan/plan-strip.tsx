'use client'

import { usePlanStrip } from '@/hooks/use-plan-strip'
import {
  PLAN_DOT_STYLES,
  PLAN_LEGEND_STYLES,
  PLAN_STRIP,
} from '@/lib/plan/constants'
import { dotKeyHandler } from '@/lib/plan/utils'
import type { PlanStripProps } from '@/lib/plan/types'
import { cn } from '@/lib/utils'

/** The 36 weeks as dots in five groups. It scrolls inside its box on a phone. */
export const PlanStrip = ({ strip }: PlanStripProps) => {
  const box = usePlanStrip(strip.week)

  return (
    <section aria-label={strip.label}>
      <div
        ref={box}
        className='overflow-x-auto rounded-3xl bg-card px-2 py-1 ring-1 ring-foreground/5 dark:ring-foreground/10'
      >
        <svg
          viewBox={strip.viewBox}
          role='group'
          aria-label={strip.label}
          className='h-16 min-w-[1440px] sm:w-full sm:min-w-0'
        >
          {strip.periods.map((period) => (
            <g key={period.id}>
              <rect
                x={period.x}
                y={PLAN_STRIP.dotY - 14}
                width={period.width}
                height={28}
                rx={14}
                className='fill-muted/60'
              />
              <text
                x={period.x + period.width / 2}
                y={PLAN_STRIP.labelY}
                textAnchor='middle'
                className='fill-muted-foreground font-mono text-[9px] tracking-widest uppercase'
              >
                {period.label}
              </text>
            </g>
          ))}
          {strip.dots.map((dot) => (
            <g
              key={dot.week}
              role='button'
              tabIndex={0}
              aria-label={dot.label}
              aria-current={dot.isSelected ? 'step' : undefined}
              onClick={dot.onPick}
              onKeyDown={dotKeyHandler(dot.onPick)}
              className='cursor-pointer outline-none [&:focus-visible>circle:first-child]:stroke-signal'
            >
              <circle
                cx={dot.x}
                cy={PLAN_STRIP.dotY}
                r={PLAN_STRIP.radius + 2}
                fill='transparent'
                className={cn(dot.isSelected && 'stroke-foreground stroke-2')}
              />
              <circle
                cx={dot.x}
                cy={PLAN_STRIP.dotY}
                r={PLAN_STRIP.radius - 1}
                className={PLAN_DOT_STYLES[dot.status].circle}
              />
              <text
                x={dot.x}
                y={PLAN_STRIP.dotY}
                textAnchor='middle'
                dominantBaseline='central'
                className={cn(
                  'pointer-events-none font-mono text-[9px] tabular-nums',
                  PLAN_DOT_STYLES[dot.status].text,
                )}
              >
                {dot.week}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <ul className='mt-2 flex flex-wrap gap-x-4 gap-y-1 px-2 text-xs text-muted-foreground'>
        {strip.legend.map((item) => (
          <li key={item.status} className='flex items-center gap-1.5'>
            <span
              aria-hidden
              className={cn(
                'size-3 rounded-full ring-1',
                PLAN_LEGEND_STYLES[item.status],
              )}
            />
            {item.label}
          </li>
        ))}
      </ul>
    </section>
  )
}
