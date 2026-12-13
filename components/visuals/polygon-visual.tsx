import { POLYGON_POINTS, POLYGON_SIZE } from '@/lib/visuals/constants'
import type { PolygonVisualProps } from '@/lib/visuals/types'
import { cn } from '@/lib/utils'

/** One named plane figure. */
export const PolygonVisual = ({ shape, className }: PolygonVisualProps) => (
  <svg
    viewBox={`0 0 ${POLYGON_SIZE} ${POLYGON_SIZE}`}
    role='img'
    aria-label={shape}
    className={cn('h-auto w-full max-w-44', className)}
  >
    {shape === 'cercle' ? (
      <>
        <circle
          cx={90}
          cy={90}
          r={66}
          strokeWidth={3}
          className='fill-maths/15 stroke-maths'
        />
        <circle cx={90} cy={90} r={3.5} className='fill-foreground' />
      </>
    ) : (
      <polygon
        points={POLYGON_POINTS[shape]}
        strokeWidth={3}
        strokeLinejoin='round'
        className='fill-maths/15 stroke-maths'
      />
    )}
    {shape === 'triangle-rectangle' && (
      <path
        d='M 34 136 h 14 v 14'
        fill='none'
        strokeWidth={2}
        className='stroke-foreground/80'
      />
    )}
  </svg>
)
