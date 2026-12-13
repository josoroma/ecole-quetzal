import { BOTTLE, INK_FILL, OUTLINE } from '@/lib/experiments/scene/constants'
import type { ScenePartProps } from '@/lib/experiments/scene/types'
import { bottleLayers, placeOf } from '@/lib/experiments/scene/utils'

/** A small plastic bottle standing on its anchor, with or without its cap. */
export const SceneBottle = ({ part }: ScenePartProps<'bottle'>) => {
  const layers = bottleLayers(part)

  return (
    <g transform={placeOf(part)}>
      {layers.map((layer) => (
        <rect
          key={layer.y}
          x={-BOTTLE.half}
          y={layer.y}
          width={BOTTLE.half * 2}
          height={layer.height}
          rx={2}
          className={INK_FILL[layer.ink]}
        />
      ))}
      <path
        d={BOTTLE.path}
        strokeWidth={2.5}
        strokeLinejoin='round'
        className={OUTLINE}
      />
      {part.cap && (
        <rect
          x={-8.5}
          y={-104}
          width={17}
          height={9}
          rx={2}
          className='fill-ruby/80 stroke-foreground/50'
          strokeWidth={1}
        />
      )}
    </g>
  )
}
