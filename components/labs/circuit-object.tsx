import { RULER_TICKS } from '@/lib/labs/circuit/constants'
import type { CircuitObjectProps } from '@/lib/labs/circuit/types'

/** The object under test, drawn round its own middle so the clips grip its two ends. */
export const CircuitObject = ({ id }: CircuitObjectProps) => (
  <g strokeWidth={1.25} strokeLinejoin='round'>
    {id === 'cle' && (
      <>
        <rect
          x={-22}
          y={-3}
          width={64}
          height={6}
          rx={2}
          className='fill-stone stroke-foreground/60'
        />
        <rect
          x={22}
          y={3}
          width={5}
          height={6}
          className='fill-stone stroke-foreground/60'
        />
        <rect
          x={32}
          y={3}
          width={5}
          height={5}
          className='fill-stone stroke-foreground/60'
        />
        <circle cx={-31} r={11} className='fill-stone stroke-foreground/60' />
        <circle
          cx={-31}
          r={4}
          className='fill-background stroke-foreground/60'
        />
      </>
    )}
    {id === 'regle' && (
      <>
        <rect
          x={-44}
          y={-8}
          width={88}
          height={16}
          rx={2}
          className='fill-water/40 stroke-foreground/60'
        />
        {RULER_TICKS.map((tick) => (
          <line
            key={tick}
            x1={tick}
            y1={-8}
            x2={tick}
            y2={-2}
            className='stroke-foreground/60'
          />
        ))}
      </>
    )}
    {id === 'piece' && (
      <>
        <circle r={13} className='fill-sun stroke-foreground/60' />
        <circle r={9} fill='none' className='stroke-foreground/35' />
      </>
    )}
    {id === 'cuillere' && (
      <>
        <rect
          x={-20}
          y={-3}
          width={64}
          height={6}
          rx={3}
          className='fill-soil stroke-foreground/60'
        />
        <ellipse
          cx={-30}
          rx={14}
          ry={9}
          className='fill-soil stroke-foreground/60'
        />
      </>
    )}
    {id === 'ficelle' && (
      <path
        d='M -44 0 q 11 -9 22 0 t 22 0 t 22 0 t 22 0'
        fill='none'
        strokeWidth={3}
        strokeLinecap='round'
        className='stroke-soil'
      />
    )}
    {id === 'aluminium' && (
      <>
        <path
          d='M -40 -8 L -22 -10 L -6 -7 L 12 -10 L 40 -8 L 38 8 L 18 10 L 0 7 L -20 10 L -40 8 Z'
          className='fill-stone/60 stroke-foreground/60'
        />
        <path
          d='M -22 -10 L -14 9 M 12 -10 L 6 8'
          fill='none'
          className='stroke-foreground/35'
        />
      </>
    )}
    {id === 'mine' && (
      <rect
        x={-44}
        y={-2.5}
        width={88}
        height={5}
        rx={2.5}
        className='fill-foreground/80 stroke-foreground'
      />
    )}
  </g>
)
