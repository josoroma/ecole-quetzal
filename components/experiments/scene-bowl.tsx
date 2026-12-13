import { BOWL, INK_FILL, OUTLINE } from '@/lib/experiments/scene/constants'
import type { ScenePartProps } from '@/lib/experiments/scene/types'
import { bowlLiquid, placeOf } from '@/lib/experiments/scene/utils'

/** A wide bowl standing on its anchor. */
export const SceneBowl = ({ part }: ScenePartProps<'bowl'>) => {
  const liquid = bowlLiquid(part.level)

  return (
    <g transform={placeOf(part)}>
      {liquid && <path d={liquid} className={INK_FILL[part.liquid]} />}
      <path
        d={BOWL.path}
        strokeWidth={1.6}
        strokeLinecap='round'
        className={OUTLINE}
      />
    </g>
  )
}
