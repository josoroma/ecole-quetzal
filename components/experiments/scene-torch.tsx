import type { ScenePartProps } from '@/lib/experiments/scene/types'
import { placeOf, torchBeam } from '@/lib/experiments/scene/utils'

/** A torch pointing right, with its cone of light when `beam` is set. */
export const SceneTorch = ({ part }: ScenePartProps<'torch'>) => {
  const beam = torchBeam(part.beam)

  return (
    <g transform={placeOf(part)}>
      {beam && <polygon points={beam} className='fill-sun/25' />}
      <rect
        x={-26}
        y={-6}
        width={30}
        height={12}
        rx={3}
        strokeWidth={1.5}
        className='fill-stone stroke-foreground/50'
      />
      <path
        d='M4 -6 L14 -10 L14 10 L4 6 Z'
        strokeWidth={1.5}
        strokeLinejoin='round'
        className='fill-stone/70 stroke-foreground/50'
      />
      <line
        x1={14}
        y1={-9}
        x2={14}
        y2={9}
        strokeWidth={2.5}
        className='stroke-sun'
      />
    </g>
  )
}
