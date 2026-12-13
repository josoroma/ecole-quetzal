import { DROP_PATH, INK_FILL } from '@/lib/experiments/scene/constants'
import type { ScenePartProps } from '@/lib/experiments/scene/types'
import { placeOf } from '@/lib/experiments/scene/utils'
import { cn } from '@/lib/utils'

/** A drop of liquid; `fall` makes it drop again and again. */
export const SceneDrop = ({ part }: ScenePartProps<'drop'>) => (
  <g transform={placeOf(part)}>
    <path
      d={DROP_PATH}
      strokeWidth={1}
      className={cn(
        INK_FILL[part.ink ?? 'water'],
        'stroke-foreground/30',
        part.fall && 'anim-fall',
      )}
    />
  </g>
)
