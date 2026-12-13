import {
  GLASS,
  INK_FILL,
  OUTLINE,
  WRAP_STYLES,
} from '@/lib/experiments/scene/constants'
import type { ScenePartProps } from '@/lib/experiments/scene/types'
import { glassLayers, placeOf } from '@/lib/experiments/scene/utils'

/** A drinking glass seen from the side, standing on its anchor. */
export const SceneGlass = ({ part }: ScenePartProps<'glass'>) => {
  const glass = glassLayers(part)

  return (
    <g transform={placeOf(part)}>
      {glass.layers.map((layer) => (
        <polygon
          key={layer.points}
          points={layer.points}
          className={INK_FILL[layer.ink]}
        />
      ))}
      {glass.wrap && part.wrap && (
        <polygon
          points={glass.wrap}
          strokeWidth={1}
          className={WRAP_STYLES[part.wrap]}
        />
      )}
      <path
        d={GLASS.path}
        strokeWidth={2.5}
        strokeLinecap='round'
        strokeLinejoin='round'
        className={OUTLINE}
      />
    </g>
  )
}
