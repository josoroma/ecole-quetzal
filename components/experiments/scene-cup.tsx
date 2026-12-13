import type { ScenePartProps } from '@/lib/experiments/scene/types'
import { placeOf } from '@/lib/experiments/scene/utils'

/** A paper cup lying on its side: the bottom on the anchor, the opening to the right. */
export const SceneCup = ({ part }: ScenePartProps<'cup'>) => (
  <g transform={placeOf(part)}>
    <path
      d='M0 -11 L0 11 L30 17 L30 -17 Z'
      strokeWidth={2}
      strokeLinejoin='round'
      className='fill-snow stroke-foreground/60'
    />
    <ellipse
      cx={30}
      cy={0}
      rx={4}
      ry={17}
      strokeWidth={2}
      className='fill-card stroke-foreground/60'
    />
  </g>
)
