import {
  FUNNEL_COTTON,
  FUNNEL_PATH,
  OUTLINE,
} from '@/lib/experiments/scene/constants'
import type { ScenePartProps } from '@/lib/experiments/scene/types'
import { placeOf } from '@/lib/experiments/scene/utils'

/** The top of a cut bottle, upside down, with cotton packed in the neck. */
export const SceneFunnel = ({ part }: ScenePartProps<'funnel'>) => (
  <g transform={placeOf(part)}>
    <path d={FUNNEL_PATH} className='fill-water/10' />
    {FUNNEL_COTTON.map((puff) => (
      <circle
        key={`${puff.cx}-${puff.cy}`}
        cx={puff.cx}
        cy={puff.cy}
        r={puff.r}
        strokeWidth={0.8}
        className='fill-snow stroke-foreground/25'
      />
    ))}
    <path
      d={FUNNEL_PATH}
      strokeWidth={2}
      strokeLinejoin='round'
      className={OUTLINE}
    />
  </g>
)
