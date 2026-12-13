import { STICK_HEIGHT } from '@/lib/experiments/scene/constants'
import type { ScenePartProps } from '@/lib/experiments/scene/types'
import { placeOf, stickShadow } from '@/lib/experiments/scene/utils'

/** A stick planted in the ground, its shadow, and the shadows of the day. */
export const SceneStick = ({ part }: ScenePartProps<'stick'>) => {
  const shape = stickShadow(part)

  return (
    <g transform={placeOf(part)}>
      {shape.traces.map((trace) => (
        <g key={`${trace.pebble.x}-${trace.pebble.y}`}>
          <line
            x1={trace.segment.x1}
            y1={trace.segment.y1}
            x2={trace.segment.x2}
            y2={trace.segment.y2}
            strokeWidth={1.5}
            strokeDasharray='3 4'
            className='stroke-foreground/30'
          />
          <circle
            cx={trace.pebble.x}
            cy={trace.pebble.y}
            r={3.5}
            className='fill-stone stroke-foreground/40'
            strokeWidth={1}
          />
        </g>
      ))}
      <line
        x1={shape.shadow.x1}
        y1={shape.shadow.y1}
        x2={shape.shadow.x2}
        y2={shape.shadow.y2}
        strokeWidth={5}
        strokeLinecap='round'
        className='stroke-night/45'
      />
      <rect
        x={-2.5}
        y={-STICK_HEIGHT}
        width={5}
        height={STICK_HEIGHT}
        rx={2}
        className='fill-soil'
      />
    </g>
  )
}
