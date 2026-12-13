import { VAPOUR_WISPS } from '@/lib/experiments/scene/constants'
import type { ScenePartProps } from '@/lib/experiments/scene/types'
import { placeOf } from '@/lib/experiments/scene/utils'
import { cn } from '@/lib/utils'

/** Wavy lines rising from a warm surface. */
export const SceneVapour = ({ part }: ScenePartProps<'vapour'>) => (
  <g transform={placeOf(part)}>
    {VAPOUR_WISPS.map((wisp) => (
      <path
        key={wisp.d}
        d={wisp.d}
        strokeWidth={2}
        strokeLinecap='round'
        className={cn('anim-rise fill-none stroke-foreground/35', wisp.delay)}
      />
    ))}
  </g>
)
