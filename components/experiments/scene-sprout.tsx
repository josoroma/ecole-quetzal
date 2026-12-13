import { SPROUT_SHAPES } from '@/lib/experiments/scene/constants'
import type { ScenePartProps } from '@/lib/experiments/scene/types'
import { placeOf } from '@/lib/experiments/scene/utils'

/** A bean: dry, with a green shoot, or with the long pale shoot grown in the dark. */
export const SceneSprout = ({ part }: ScenePartProps<'sprout'>) => (
  <g transform={placeOf(part)}>
    {part.stage !== 'graine' && (
      <>
        <path
          d='M0 2 Q-3 8 -1 13 M0 2 Q4 7 3 11'
          strokeWidth={1.5}
          strokeLinecap='round'
          className='fill-none stroke-soil/70'
        />
        <path
          d={SPROUT_SHAPES[part.stage].stem}
          strokeWidth={SPROUT_SHAPES[part.stage].stemWidth}
          strokeLinecap='round'
          className={SPROUT_SHAPES[part.stage].stemClass}
        />
        <g
          transform={SPROUT_SHAPES[part.stage].leaves}
          className={SPROUT_SHAPES[part.stage].leafClass}
        >
          <ellipse
            cx={-7}
            cy={-3}
            rx={SPROUT_SHAPES[part.stage].leaf.rx}
            ry={SPROUT_SHAPES[part.stage].leaf.ry}
            transform='rotate(-25)'
          />
          <ellipse
            cx={7}
            cy={-3}
            rx={SPROUT_SHAPES[part.stage].leaf.rx}
            ry={SPROUT_SHAPES[part.stage].leaf.ry}
            transform='rotate(25)'
          />
        </g>
      </>
    )}
    <ellipse
      cx={0}
      cy={0}
      rx={7}
      ry={4.5}
      strokeWidth={1}
      className='fill-soil stroke-foreground/40'
    />
  </g>
)
