import type { ScenePartProps } from '@/lib/experiments/scene/types'
import { placeOf, ringPath } from '@/lib/experiments/scene/utils'
import { cn } from '@/lib/utils'

/** A round path: an orbit, or the loop the blood follows. */
export const SceneRing = ({ part }: ScenePartProps<'ring'>) => (
  <g transform={placeOf(part)}>
    <path
      d={ringPath(part.r)}
      strokeWidth={2}
      strokeDasharray='6 6'
      className={cn(
        'fill-none',
        part.flow ? 'anim-dash stroke-sciences/70' : 'stroke-foreground/30',
      )}
    />
  </g>
)
