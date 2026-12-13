import { CLOCK_RADIUS } from '@/lib/experiments/scene/constants'
import type { ScenePartProps } from '@/lib/experiments/scene/types'
import { clockTicks, placeOf } from '@/lib/experiments/scene/utils'

/** A watch face whose seconds hand keeps turning. */
export const SceneClock = ({ part }: ScenePartProps<'clock'>) => {
  const ticks = clockTicks()

  return (
    <g transform={placeOf(part)}>
      <circle
        r={CLOCK_RADIUS}
        strokeWidth={2}
        className='fill-card stroke-foreground/60'
      />
      {ticks.map((tick) => (
        <line
          key={`${tick.x2}-${tick.y2}`}
          x1={tick.x1}
          y1={tick.y1}
          x2={tick.x2}
          y2={tick.y2}
          strokeWidth={1}
          className='stroke-foreground/50'
        />
      ))}
      <g className='anim-spin-slow'>
        <circle r={CLOCK_RADIUS - 2} className='fill-none' />
        <line
          x1={0}
          y1={2}
          x2={0}
          y2={-12}
          strokeWidth={1.5}
          strokeLinecap='round'
          className='stroke-ruby'
        />
      </g>
      <circle r={1.8} className='fill-foreground/70' />
    </g>
  )
}
