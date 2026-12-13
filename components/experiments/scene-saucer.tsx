import {
  SAUCER_COTTON,
  SAUCER_CRYSTALS,
} from '@/lib/experiments/scene/constants'
import type { ScenePartProps } from '@/lib/experiments/scene/types'
import { placeOf } from '@/lib/experiments/scene/utils'

/** A flat saucer standing on its anchor: empty, with water, crystals or cotton. */
export const SceneSaucer = ({ part }: ScenePartProps<'saucer'>) => (
  <g transform={placeOf(part)}>
    <ellipse
      cx={0}
      cy={-3}
      rx={32}
      ry={5}
      strokeWidth={1.5}
      className='fill-card stroke-foreground/60'
    />
    {part.content === 'eau' && (
      <ellipse cx={0} cy={-4} rx={24} ry={3} className='fill-water/50' />
    )}
    {part.content === 'cristaux' &&
      SAUCER_CRYSTALS.map((points) => (
        <polygon
          key={points}
          points={points}
          strokeWidth={1}
          className='fill-snow stroke-stone'
        />
      ))}
    {part.content === 'coton' &&
      SAUCER_COTTON.map((puff) => (
        <circle
          key={puff.cx}
          cx={puff.cx}
          cy={puff.cy}
          r={puff.r}
          strokeWidth={1}
          className='fill-snow stroke-foreground/25'
        />
      ))}
  </g>
)
