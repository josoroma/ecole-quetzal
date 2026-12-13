import { keyActivate } from '@/lib/controls/utils'
import type { SymmetryFigureProps } from '@/lib/labs/symmetry/types'
import { cn } from '@/lib/utils'

/** The grid, the figure, the axis and the pupil's cells, which flip when folded. */
export const SymmetryFigure = ({ view }: SymmetryFigureProps) => (
  <svg viewBox={view.viewBox} className='h-auto w-full max-w-md select-none'>
    {view.cells.map((cell) =>
      cell.isTappable ? (
        <rect
          key={cell.key}
          x={cell.x}
          y={cell.y}
          width={cell.size}
          height={cell.size}
          role='button'
          tabIndex={0}
          aria-label={cell.ariaLabel}
          onClick={cell.onTap}
          onKeyDown={keyActivate(cell.onTap)}
          strokeWidth={1}
          className='cursor-pointer fill-foreground/5 stroke-foreground/20 outline-none hover:fill-foreground/10 focus-visible:stroke-sun'
        />
      ) : (
        <rect
          key={cell.key}
          x={cell.x}
          y={cell.y}
          width={cell.size}
          height={cell.size}
          strokeWidth={1}
          className={cn('stroke-foreground/20', cell.fill ?? 'fill-card')}
        />
      ),
    )}
    <g
      className='pointer-events-none transition-transform ease-in-out'
      style={{
        transform: view.fold.transform,
        transformOrigin: view.fold.origin,
        transitionDuration: `${view.fold.seconds}s`,
      }}
    >
      {view.painted.map((cell) => (
        <rect
          key={cell.key}
          x={cell.x}
          y={cell.y}
          width={cell.size}
          height={cell.size}
          strokeWidth={1}
          className={cn('stroke-foreground/30', cell.fill ?? 'fill-card')}
        />
      ))}
    </g>
    {view.fold.marks.map((mark) => (
      <rect
        key={mark.key}
        x={mark.x + 2}
        y={mark.y + 2}
        width={mark.size - 4}
        height={mark.size - 4}
        fill='none'
        strokeWidth={3}
        strokeDasharray='5 3'
        className='pointer-events-none stroke-bad'
      />
    ))}
    <line
      x1={view.axis.x1}
      y1={view.axis.y1}
      x2={view.axis.x2}
      y2={view.axis.y2}
      strokeWidth={3}
      strokeDasharray='8 6'
      strokeLinecap='round'
      className='pointer-events-none stroke-foreground'
    />
  </svg>
)
