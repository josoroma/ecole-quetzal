import {
  WATER_CYCLE_RAIN,
  WATER_CYCLE_RISING,
  WATER_CYCLE_RIVER,
  WATER_CYCLE_SEEPS,
  WATER_CYCLE_VAPOUR,
} from '@/lib/labs/water-cycle/constants'
import type { WaterCycleEffectsProps } from '@/lib/labs/water-cycle/types'
import { cn } from '@/lib/utils'

/** The moving water of the stage being played. Still under reduced motion, and still readable. */
export const WaterCycleEffects = ({ plays }: WaterCycleEffectsProps) => (
  <g className='pointer-events-none'>
    {plays.evaporation &&
      WATER_CYCLE_VAPOUR.map((puff) => (
        <circle
          key={puff.key}
          cx={puff.x}
          cy={puff.y}
          r={3.5}
          fill='none'
          strokeWidth={1.5}
          className={cn('anim-rise stroke-foreground/60', puff.delay)}
        />
      ))}
    {plays.condensation &&
      WATER_CYCLE_RISING.map((puff) => (
        <circle
          key={puff.key}
          cx={puff.x}
          cy={puff.y}
          r={3.5}
          fill='none'
          strokeWidth={1.5}
          className={cn('anim-rise stroke-foreground/60', puff.delay)}
        />
      ))}
    {plays.precipitation &&
      WATER_CYCLE_RAIN.map((drop) => (
        <line
          key={drop.key}
          x1={drop.x1}
          y1={drop.y1}
          x2={drop.x2}
          y2={drop.y2}
          strokeWidth={2.5}
          strokeLinecap='round'
          className={cn('anim-fall stroke-water', drop.delay)}
        />
      ))}
    {plays.runoff && (
      <path
        d={WATER_CYCLE_RIVER}
        fill='none'
        strokeWidth={2}
        strokeLinecap='round'
        strokeDasharray='6 6'
        className='anim-dash stroke-snow'
      />
    )}
    {plays.infiltration &&
      WATER_CYCLE_SEEPS.map((seep) => (
        <line
          key={seep.key}
          x1={seep.x}
          y1={seep.y1}
          x2={seep.x}
          y2={seep.y2}
          strokeWidth={2.5}
          strokeLinecap='round'
          strokeDasharray='6 6'
          className='anim-dash stroke-snow'
        />
      ))}
  </g>
)
