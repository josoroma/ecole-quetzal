import { INK_FILL } from '@/lib/experiments/scene/constants'
import type { ScenePartProps } from '@/lib/experiments/scene/types'
import { ballShade, placeOf } from '@/lib/experiments/scene/utils'
import { cn } from '@/lib/utils'

/** A ball, a head or the Moon; `shade` darkens the half the light does not reach. */
export const SceneBall = ({ part }: ScenePartProps<'ball'>) => (
  <g transform={placeOf(part)}>
    <circle
      r={part.r ?? 12}
      strokeWidth={1.5}
      className={cn(INK_FILL[part.ink], 'stroke-foreground/45')}
    />
    {part.shade && (
      <path d={ballShade(part.r ?? 12, part.shade)} className='fill-night/60' />
    )}
  </g>
)
