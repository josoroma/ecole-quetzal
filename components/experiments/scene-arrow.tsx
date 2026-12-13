import { TONE_FILL, TONE_STROKE } from '@/lib/experiments/scene/constants'
import type { ScenePartProps } from '@/lib/experiments/scene/types'
import { arrowShape, placeOf } from '@/lib/experiments/scene/utils'
import { cn } from '@/lib/utils'

/** An arrow, or a plain line (a string, a film) when `head` is false. */
export const SceneArrow = ({ part }: ScenePartProps<'arrow'>) => {
  const arrow = arrowShape(part)

  return (
    <g transform={placeOf(part)}>
      <path
        d={arrow.d}
        strokeWidth={2.2}
        strokeLinecap='round'
        strokeDasharray={part.flow ? '7 5' : part.dashed ? '4 5' : undefined}
        className={cn(
          'fill-none',
          TONE_STROKE[part.tone ?? 'encre'],
          part.flow && 'anim-dash',
        )}
      />
      {arrow.head && (
        <polygon
          points={arrow.head}
          className={TONE_FILL[part.tone ?? 'encre']}
        />
      )}
    </g>
  )
}
