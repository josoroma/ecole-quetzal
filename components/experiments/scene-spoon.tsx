import { SPOON_HANDLE } from '@/lib/experiments/scene/constants'
import type { ScenePartProps } from '@/lib/experiments/scene/types'
import { placeOf } from '@/lib/experiments/scene/utils'

/** A spoon, its bowl on the anchor and the handle up to the right. */
export const SceneSpoon = ({ part }: ScenePartProps<'spoon'>) => (
  <g transform={placeOf(part)}>
    <line
      x1={0}
      y1={0}
      x2={SPOON_HANDLE.x2}
      y2={SPOON_HANDLE.y2}
      strokeWidth={3}
      strokeLinecap='round'
      className='stroke-stone'
    />
    <ellipse
      cx={0}
      cy={0}
      rx={7}
      ry={4}
      transform='rotate(-62)'
      className='fill-stone'
    />
  </g>
)
