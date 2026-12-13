import type { ScenePartProps } from '@/lib/experiments/scene/types'
import { rulerShape } from '@/lib/experiments/scene/utils'

/** A ruler lying flat, or standing up from its foot when `vertical`. */
export const SceneRuler = ({ part }: ScenePartProps<'ruler'>) => {
  const ruler = rulerShape(part)

  return (
    <g transform={ruler.transform}>
      <rect
        x={0}
        y={-8}
        width={part.length}
        height={8}
        rx={1.5}
        strokeWidth={1}
        className='fill-sun/30 stroke-foreground/50'
      />
      {ruler.ticks.map((tick) => (
        <line
          key={tick.x1}
          x1={tick.x1}
          y1={tick.y1}
          x2={tick.x2}
          y2={tick.y2}
          strokeWidth={0.8}
          className='stroke-foreground/60'
        />
      ))}
    </g>
  )
}
