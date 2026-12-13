import type { ScenePartProps } from '@/lib/experiments/scene/types'
import { boxRect, placeOf } from '@/lib/experiments/scene/utils'

/** A cardboard box upside down over something, keeping it in the dark. */
export const SceneBox = ({ part }: ScenePartProps<'box'>) => {
  const box = boxRect(part)

  return (
    <g transform={placeOf(part)}>
      <rect
        x={box.x}
        y={box.y}
        width={box.width}
        height={box.height}
        rx={3}
        strokeWidth={2}
        className='fill-night/25 stroke-soil'
      />
    </g>
  )
}
