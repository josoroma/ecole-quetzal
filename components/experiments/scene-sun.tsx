import type { ScenePartProps } from '@/lib/experiments/scene/types'
import { placeOf, sunPath, sunRays } from '@/lib/experiments/scene/utils'

/** The Sun; with `travel`, the dashed path it seems to follow across the sky. */
export const SceneSun = ({ part }: ScenePartProps<'sun'>) => {
  const path = sunPath(part.travel)
  const rays = sunRays()

  return (
    <g transform={placeOf(part)}>
      {path && (
        <path
          d={path}
          strokeWidth={2}
          strokeDasharray='6 6'
          className='anim-dash fill-none stroke-sun/70'
        />
      )}
      {rays.map((ray) => (
        <line
          key={`${ray.x2}-${ray.y2}`}
          x1={ray.x1}
          y1={ray.y1}
          x2={ray.x2}
          y2={ray.y2}
          strokeWidth={2.5}
          strokeLinecap='round'
          className='stroke-sun'
        />
      ))}
      <circle r={14} className='fill-sun stroke-warn/40' strokeWidth={1.5} />
    </g>
  )
}
