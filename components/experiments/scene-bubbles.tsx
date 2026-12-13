import { BUBBLE_DOTS } from '@/lib/experiments/scene/constants'
import type { ScenePartProps } from '@/lib/experiments/scene/types'
import { placeOf } from '@/lib/experiments/scene/utils'
import { cn } from '@/lib/utils'

/** Rising bubbles of gas, or drops of oil going back up. */
export const SceneBubbles = ({ part }: ScenePartProps<'bubbles'>) => (
  <g transform={placeOf(part)}>
    {BUBBLE_DOTS.map((bubble) => (
      <circle
        key={bubble.delay}
        cx={bubble.dot.cx}
        cy={bubble.dot.cy}
        r={bubble.dot.r}
        strokeWidth={1}
        className={cn(
          part.tone === 'gaz'
            ? 'fill-snow/50 stroke-foreground/45'
            : 'fill-sun/80 stroke-warn/50',
          !part.still && 'anim-rise',
          bubble.delay,
        )}
      />
    ))}
  </g>
)
