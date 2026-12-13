import { COIN } from '@/lib/experiments/scene/constants'
import type { ScenePartProps } from '@/lib/experiments/scene/types'
import { balanceShape, placeOf } from '@/lib/experiments/scene/utils'

/** A ruler balanced on a round pencil, with piles of coins on each side. */
export const SceneBalance = ({ part }: ScenePartProps<'balance'>) => {
  const balance = balanceShape(part)

  return (
    <g transform={placeOf(part)}>
      <circle
        cx={0}
        cy={7}
        r={5}
        strokeWidth={1.5}
        className='fill-sun stroke-foreground/50'
      />
      <g transform={balance.rotate}>
        <rect
          x={balance.beam.x}
          y={-2}
          width={balance.beam.width}
          height={4}
          rx={1}
          strokeWidth={1}
          className='fill-sun/40 stroke-foreground/60'
        />
        {balance.ticks.map((tick) => (
          <line
            key={tick.x1}
            x1={tick.x1}
            y1={tick.y1}
            x2={tick.x2}
            y2={tick.y2}
            strokeWidth={1}
            className='stroke-foreground/50'
          />
        ))}
        {balance.coins.map((coin) => (
          <rect
            key={coin.key}
            x={coin.x}
            y={coin.y}
            width={COIN.width}
            height={COIN.height}
            rx={1.5}
            strokeWidth={0.8}
            className='fill-sun stroke-warn'
          />
        ))}
      </g>
    </g>
  )
}
