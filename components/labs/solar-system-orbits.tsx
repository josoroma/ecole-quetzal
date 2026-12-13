import { keyActivate } from '@/lib/controls/utils'
import type { SolarSystemOrbitsProps } from '@/lib/labs/solar-system/types'

/** The orbit view. Distances and sizes are not to scale; the lengths of the years are. */
export const SolarSystemOrbits = ({ orbits }: SolarSystemOrbitsProps) => (
  <svg
    viewBox={orbits.viewBox}
    className='h-auto w-full max-w-md'
    role='group'
    aria-label='Orbites'
  >
    {orbits.rings.map((ring) => (
      <circle
        key={ring.id}
        cx={orbits.centre}
        cy={orbits.centre}
        r={ring.radius}
        fill='none'
        strokeWidth={ring.isSelected ? 1.5 : 1}
        className={
          ring.isSelected ? 'stroke-foreground/50' : 'stroke-foreground/15'
        }
      />
    ))}
    <circle
      cx={orbits.centre}
      cy={orbits.centre}
      r={orbits.sunRadius + 5}
      className='anim-pulse-soft fill-sun/25'
    />
    <circle
      cx={orbits.centre}
      cy={orbits.centre}
      r={orbits.sunRadius}
      className='fill-sun'
    />
    {orbits.planets.map((planet) => (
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
        <circle
          cx={planet.x}
          cy={planet.y}
          r={planet.radius}
          className={planet.tone}
        />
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
      </g>
    ))}
    {orbits.tag && (
      <text
        x={orbits.tag.x}
        y={orbits.tag.y}
        textAnchor='middle'
        fontSize={11}
        fontWeight={600}
        className='pointer-events-none fill-foreground'
      >
        {orbits.tag.text}
      </text>
    )}
    <text
      x={8}
      y={18}
      fontSize={12}
      fontWeight={600}
      className='fill-foreground/70'
    >
      {orbits.clock}
    </text>
  </svg>
)
