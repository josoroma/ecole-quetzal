import { GRID_CELL } from '@/lib/visuals/constants'
import type { GridVisualProps } from '@/lib/visuals/types'
import { gridCells } from '@/lib/visuals/utils'
import { cn } from '@/lib/utils'

/** A grid with its first cells coloured: hundredths, percentages, arrays. */
export const GridVisual = ({
  rows,
  cols,
  filled,
  className,
}: GridVisualProps) => (
  <svg
    viewBox={`-1 -1 ${cols * GRID_CELL + 2} ${rows * GRID_CELL + 2}`}
    role='img'
    aria-label={`${filled} / ${rows * cols}`}
    className={cn('h-auto w-full max-w-52', className)}
  >
    {gridCells(rows, cols, filled).map((cell) => (
      <rect
        key={cell.key}
        x={cell.col * GRID_CELL}
        y={cell.row * GRID_CELL}
        width={GRID_CELL}
        height={GRID_CELL}
        strokeWidth={1}
        className={cn(
          'stroke-foreground/40 transition-colors duration-300',
          cell.isFilled ? 'fill-maths' : 'fill-muted/50',
        )}
      />
    ))}
  </svg>
)
