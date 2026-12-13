import { SPRITE_TRANSFORM } from '@/lib/labs/food-web/constants'
import type { FoodWebSpeciesProps } from '@/lib/labs/food-web/types'

/** A living thing drawn from simple shapes, in a box of 48 by 40. */
export const FoodWebSpecies = ({ shapes }: FoodWebSpeciesProps) => (
  <g transform={SPRITE_TRANSFORM} className='pointer-events-none'>
    {shapes.map((shape) =>
      'd' in shape ? (
        <path key={shape.key} d={shape.d} className={shape.tone} />
      ) : (
        <ellipse
          key={shape.key}
          cx={shape.cx}
          cy={shape.cy}
          rx={shape.rx}
          ry={shape.ry}
          className={shape.tone}
        />
      ),
    )}
  </g>
)
