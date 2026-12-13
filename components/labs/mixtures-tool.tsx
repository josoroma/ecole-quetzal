import type { MixturesToolProps } from '@/lib/labs/mixtures/types'

/** What stands between the two containers: funnel, sieve, flame, magnet or a pouring arrow. */
export const MixturesTool = ({
  method,
  hasVapour,
  hasDrip,
}: MixturesToolProps) => (
  <g className='pointer-events-none'>
    {method === 'filtration' && (
      <>
        <path
          d='M222 108 H290 L262 146 H250 Z'
          strokeWidth={2.5}
          strokeLinejoin='round'
          className='fill-card/70 stroke-foreground/60'
        />
        <path
          d='M232 114 L256 142 L280 114'
          fill='none'
          strokeWidth={1.5}
          className='stroke-foreground/40'
        />
        {hasDrip && (
          <circle cx={256} cy={152} r={3} className='anim-fall fill-water' />
        )}
      </>
    )}
    {method === 'decantation' && (
      <path
        d='M304 50 C336 60 336 150 308 170'
        fill='none'
        strokeWidth={3}
        strokeLinecap='round'
        strokeDasharray='5 6'
        className='stroke-foreground/50'
      />
    )}
    {method === 'sieving' && (
      <path
        d='M212 110 H300'
        fill='none'
        strokeWidth={5}
        strokeDasharray='3 3'
        className='stroke-foreground/60'
      />
    )}
    {method === 'evaporation' && (
      <>
        <path
          d='M256 132 C244 120 250 112 256 106 C262 112 268 120 256 132 Z'
          className='anim-pulse-soft fill-fire'
        />
        {hasVapour &&
          [230, 256, 282].map((x) => (
            <path
              key={x}
              d={`M${x} 24 q-5 -5 0 -10 t0 -10`}
              fill='none'
              strokeWidth={2}
              strokeLinecap='round'
              className='anim-rise stroke-foreground/40'
            />
          ))}
      </>
    )}
    {method === 'magnet' && (
      <>
        <path
          d='M244 26 V14 a12 12 0 0 1 24 0 V26'
          fill='none'
          strokeWidth={7}
          className='stroke-ruby'
        />
        <rect
          x={240.5}
          y={26}
          width={7}
          height={5}
          className='fill-foreground/60'
        />
        <rect
          x={264.5}
          y={26}
          width={7}
          height={5}
          className='fill-foreground/60'
        />
      </>
    )}
  </g>
)
