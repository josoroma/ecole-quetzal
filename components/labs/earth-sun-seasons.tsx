import { keyActivate } from '@/lib/controls/utils'
import type { EarthSunSeasonsProps } from '@/lib/labs/earth-sun/types'

/** The Earth on its orbit with a tilted axis, and the same Earth seen from the side with the same light. */
export const EarthSunSeasons = ({ seasons }: EarthSunSeasonsProps) => (
  <svg
    viewBox={seasons.viewBox}
    className='h-auto w-full max-w-md'
    role='group'
    aria-label={seasons.labels.map((label) => label.text).join(', ')}
  >
    <ellipse
      cx={seasons.orbit.x}
      cy={seasons.orbit.y}
      rx={seasons.orbit.rx}
      ry={seasons.orbit.ry}
      fill='none'
      strokeWidth={1.5}
      strokeDasharray='4 4'
      className='stroke-foreground/30'
    />
    <circle
      cx={seasons.sun.x}
      cy={seasons.sun.y}
      r={seasons.sun.radius + 6}
      className='anim-pulse-soft fill-sun/25'
    />
    <circle
      cx={seasons.sun.x}
      cy={seasons.sun.y}
      r={seasons.sun.radius}
      className='fill-sun'
    />
    {seasons.months.map((month) => (
      <g
        key={month.index}
        role='button'
        tabIndex={0}
        aria-label={month.label}
        aria-pressed={month.isCurrent}
        onClick={month.onPick}
        onKeyDown={keyActivate(month.onPick)}
        className='cursor-pointer outline-none [&:focus-visible>circle:first-child]:stroke-signal'
      >
        <circle
          cx={month.x}
          cy={month.y}
          r={14}
          fill='transparent'
          strokeWidth={2}
          className='stroke-transparent'
        />
        <circle
          cx={month.x}
          cy={month.y}
          r={month.isCurrent ? 4 : 3}
          className={month.isCurrent ? 'fill-signal' : 'fill-foreground/40'}
        />
        <text
          x={month.labelX}
          y={month.labelY}
          textAnchor='middle'
          fontSize={10}
          fontWeight={month.isCurrent ? 700 : 400}
          className={month.isCurrent ? 'fill-foreground' : 'fill-foreground/70'}
        >
          {month.label}
        </text>
      </g>
    ))}
    <g className='pointer-events-none'>
      <circle
        cx={seasons.earth.x}
        cy={seasons.earth.y}
        r={seasons.earth.radius}
        className='fill-water'
      />
      <path d={seasons.earth.night} className='fill-night/60' />
      <line
        x1={seasons.earth.axis.south.x}
        y1={seasons.earth.axis.south.y}
        x2={seasons.earth.axis.north.x}
        y2={seasons.earth.axis.north.y}
        strokeWidth={1.5}
        strokeLinecap='round'
        className='stroke-foreground'
      />
      <circle
        cx={seasons.earth.axis.north.x}
        cy={seasons.earth.axis.north.y}
        r={2.5}
        className='fill-foreground'
      />
    </g>
    {seasons.inset.rays.map((ray) => (
      <line
        key={ray.y}
        x1={ray.x1}
        x2={ray.x2}
        y1={ray.y}
        y2={ray.y}
        strokeWidth={2}
        strokeLinecap='round'
        strokeDasharray='6 6'
        className='anim-dash stroke-sun/70'
      />
    ))}
    <circle
      cx={seasons.inset.x}
      cy={seasons.inset.y}
      r={seasons.inset.radius}
      className='fill-water'
    />
    <path d={seasons.inset.night} className='fill-night/60' />
    <line
      x1={seasons.inset.equator.from.x}
      y1={seasons.inset.equator.from.y}
      x2={seasons.inset.equator.to.x}
      y2={seasons.inset.equator.to.y}
      strokeWidth={1}
      strokeDasharray='3 3'
      className='stroke-foreground/60'
    />
    <line
      x1={seasons.inset.axis.south.x}
      y1={seasons.inset.axis.south.y}
      x2={seasons.inset.axis.north.x}
      y2={seasons.inset.axis.north.y}
      strokeWidth={1.5}
      strokeLinecap='round'
      className='stroke-foreground'
    />
    <circle
      cx={seasons.inset.axis.north.x}
      cy={seasons.inset.axis.north.y}
      r={2.5}
      className='fill-foreground'
    />
    {seasons.inset.places.map((place) => (
      <g key={place.id}>
        <circle
          cx={place.x}
          cy={place.y}
          r={4.5}
          strokeWidth={1.5}
          className={`${place.tone} stroke-foreground`}
        />
        <text
          x={place.x - 8}
          y={place.y + 3.5}
          textAnchor='end'
          fontSize={10}
          strokeWidth={3}
          paintOrder='stroke'
          className='fill-foreground stroke-background'
        >
          {place.label}
        </text>
      </g>
    ))}
    {seasons.labels.map((label) => (
      <text
        key={label.key}
        x={label.x}
        y={label.y}
        fontSize={11}
        className='fill-foreground/80'
      >
        {label.text}
      </text>
    ))}
  </svg>
)
