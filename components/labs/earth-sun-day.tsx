import type { EarthSunDayProps } from '@/lib/labs/earth-sun/types'

/** The Earth seen from above the North Pole: the Sun at the left, a marker that turns with the globe. */
export const EarthSunDay = ({ day }: EarthSunDayProps) => (
  <svg
    viewBox={day.viewBox}
    className='h-auto w-full max-w-md'
    role='img'
    aria-label={day.labels.map((label) => label.text).join(', ')}
  >
    <circle
      cx={day.sun.x}
      cy={day.sun.y}
      r={day.sun.radius + 8}
      className='anim-pulse-soft fill-sun/25'
    />
    <circle
      cx={day.sun.x}
      cy={day.sun.y}
      r={day.sun.radius}
      className='fill-sun'
    />
    {day.rays.map((ray) => (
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
      cx={day.earth.x}
      cy={day.earth.y}
      r={day.earth.radius}
      className='fill-water'
    />
    {day.meridians.map((point) => (
      <line
        key={`${point.x}-${point.y}`}
        x1={day.earth.x}
        y1={day.earth.y}
        x2={point.x}
        y2={point.y}
        strokeWidth={1}
        className='stroke-foreground/25'
      />
    ))}
    <path d={day.night} className='fill-night/60' />
    <circle
      cx={day.earth.x}
      cy={day.earth.y}
      r={day.earth.radius}
      fill='none'
      strokeWidth={1.5}
      className='stroke-foreground/40'
    />
    <circle
      cx={day.earth.x}
      cy={day.earth.y}
      r={3}
      className='fill-foreground'
    />
    <path
      d={day.turn.arc}
      fill='none'
      strokeWidth={2}
      strokeLinecap='round'
      className='stroke-foreground/60'
    />
    <polygon points={day.turn.head} className='fill-foreground/60' />
    {day.markers.map((marker) => (
      <g key={marker.id}>
        <circle
          cx={marker.x}
          cy={marker.y}
          r={7}
          strokeWidth={2}
          className={
            marker.isDay
              ? 'fill-sun stroke-foreground transition-colors'
              : 'fill-night stroke-foreground transition-colors'
          }
        />
        <text
          x={marker.labelX}
          y={marker.labelY}
          textAnchor='middle'
          fontSize={10}
          fontWeight={600}
          strokeWidth={3}
          paintOrder='stroke'
          className='fill-foreground stroke-background'
        >
          {marker.label}
        </text>
      </g>
    ))}
    {day.labels.map((label) => (
      <text
        key={label.key}
        x={label.x}
        y={label.y}
        textAnchor={label.key === 'sun' ? 'start' : 'middle'}
        fontSize={11}
        className='fill-foreground/80'
      >
        {label.text}
      </text>
    ))}
  </svg>
)
