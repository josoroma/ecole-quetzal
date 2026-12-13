import { formatNumber } from '@/lib/format/utils'
import { RECT_UNIT } from '@/lib/visuals/constants'
import type { RectangleVisualProps } from '@/lib/visuals/types'
import { gridCells } from '@/lib/visuals/utils'

/** A rectangle with its two measures written on its sides. */
export const RectangleVisual = ({ visual, locale }: RectangleVisualProps) => (
  <svg
    viewBox={`-34 -8 ${visual.width * RECT_UNIT + 46} ${visual.height * RECT_UNIT + 36}`}
    role='img'
    aria-label={`${visual.width} × ${visual.height}`}
    className='h-auto w-full max-w-sm'
  >
    <rect
      width={visual.width * RECT_UNIT}
      height={visual.height * RECT_UNIT}
      strokeWidth={2.5}
      className='fill-maths/15 stroke-maths'
    />
    {visual.grid &&
      gridCells(Math.ceil(visual.height), Math.ceil(visual.width), 0).map(
        (cell) => (
          <rect
            key={cell.key}
            x={cell.col * RECT_UNIT}
            y={cell.row * RECT_UNIT}
            width={RECT_UNIT}
            height={RECT_UNIT}
            fill='none'
            strokeWidth={0.75}
            className='stroke-maths/50'
          />
        ),
      )}
    <text
      x={(visual.width * RECT_UNIT) / 2}
      y={visual.height * RECT_UNIT + 20}
      textAnchor='middle'
      className='fill-foreground font-mono text-[13px]'
    >
      {formatNumber(visual.width, locale)} {visual.unit ?? ''}
    </text>
    <text
      x={-8}
      y={(visual.height * RECT_UNIT) / 2}
      textAnchor='end'
      dominantBaseline='middle'
      className='fill-foreground font-mono text-[13px]'
    >
      {formatNumber(visual.height, locale)} {visual.unit ?? ''}
    </text>
  </svg>
)
