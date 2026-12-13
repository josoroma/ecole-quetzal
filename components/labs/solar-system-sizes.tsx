import { keyActivate } from '@/lib/controls/utils'
import type { SolarSystemSizesProps } from '@/lib/labs/solar-system/types'

/** The size view: every body at the same scale, a slice of the Sun at the left. */
export const SolarSystemSizes = ({ sizes }: SolarSystemSizesProps) => (
  <svg
    viewBox={sizes.viewBox}
    className='h-auto w-full max-w-md'
    role='group'
    aria-label='Tailles'
  >
    <path d={sizes.sun} className='fill-sun' />
    {sizes.planets.map((planet) => (
      <g
        key={planet.id}
        role='button'
        tabIndex={0}
        aria-label={planet.name}
        aria-pressed={planet.isSelected}
        onClick={planet.onSelect}
        onKeyDown={keyActivate(planet.onSelect)}
        className='cursor-pointer outline-none [&:focus-visible>circle:first-child]:stroke-signal'
      >
        <circle
          cx={planet.x}
          cy={planet.y}
          r={planet.hit}
          fill='transparent'
          strokeWidth={2}
          className='stroke-transparent'
        />
        {planet.rings && <path d={planet.rings.back} className='fill-sun/50' />}
        <circle
          cx={planet.x}
          cy={planet.y}
          r={planet.radius}
          className={planet.tone}
        />
        {planet.rings && (
          <path d={planet.rings.front} className='fill-sun/50' />
        )}
        {planet.isSelected && (
          <circle
            cx={planet.x}
            cy={planet.y}
            r={planet.radius + 3}
            fill='none'
            strokeWidth={1.5}
            className='stroke-foreground'
          />
        )}
        <text
          x={planet.x}
          y={planet.labelY}
          textAnchor='middle'
          fontSize={10}
          className='fill-foreground'
        >
          {planet.name}
        </text>
      </g>
    ))}
  </svg>
)
