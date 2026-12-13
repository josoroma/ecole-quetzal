import { WAVE_ARCS } from '@/lib/experiments/scene/constants'
import type { ScenePartProps } from '@/lib/experiments/scene/types'
import { placeOf } from '@/lib/experiments/scene/utils'
import { cn } from '@/lib/utils'

/** Sound going right, as arcs that pulse one after the other. */
export const SceneWaves = ({ part }: ScenePartProps<'waves'>) => (
  <g transform={placeOf(part)}>
    {WAVE_ARCS.map((arc) => (
      <path
        key={arc.d}
        d={arc.d}
        strokeWidth={2}
        strokeLinecap='round'
        className={cn('anim-pulse-soft fill-none stroke-sciences', arc.delay)}
      />
    ))}
  </g>
)
