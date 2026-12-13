import {
  HANDLE_GRAB_RADIUS,
  HANDLE_RADIUS,
} from '@/lib/labs/shape-explorer/constants'
import type { ShapeExplorerFigureProps } from '@/lib/labs/shape-explorer/types'
import { keyActivate } from '@/lib/controls/utils'
import { cn } from '@/lib/utils'

/** The grid, the figure, its marks and the points a finger can take. */
export const ShapeExplorerFigure = ({
  figure,
  pointer,
}: ShapeExplorerFigureProps) => (
  <svg
    viewBox={figure.viewBox}
    className='h-auto w-full max-w-md touch-none select-none'
    onPointerDown={pointer.onPointerDown}
    onPointerMove={pointer.onPointerMove}
    onPointerUp={pointer.onPointerUp}
    onPointerCancel={pointer.onPointerCancel}
  >
    {figure.gridLines.map((line) => (
      <line
        key={line.key}
        x1={line.x1}
        y1={line.y1}
        x2={line.x2}
        y2={line.y2}
        strokeWidth={1}
        className='stroke-foreground/12'
      />
    ))}
    {figure.outline && (
      <polygon
        points={figure.outline.points}
        className={cn('transition-[fill] duration-200', figure.outline.tone)}
      />
    )}
    {figure.circle && (
      <circle
        cx={figure.circle.cx}
        cy={figure.circle.cy}
        r={figure.circle.r}
        fill='none'
        strokeWidth={3}
        className='fill-maths/10 stroke-maths/60 transition-[r] duration-200'
      />
    )}
    {figure.segments.map((segment) => (
      <line
        key={segment.key}
        x1={segment.x1}
        y1={segment.y1}
        x2={segment.x2}
        y2={segment.y2}
        strokeWidth={segment.width}
        strokeLinecap='round'
        className={segment.tone}
      />
    ))}
    {figure.ticks.map((tick) => (
      <path
        key={tick.key}
        d={tick.path}
        fill='none'
        strokeWidth={2}
        strokeLinecap='round'
        className='stroke-foreground'
      />
    ))}
    {figure.rightMarks.map((mark) => (
      <path
        key={mark.key}
        d={mark.path}
        fill='none'
        strokeWidth={2}
        strokeLinejoin='round'
        className='stroke-foreground'
      />
    ))}
    {figure.lengths.map((length) => (
      <text
        key={length.key}
        x={length.x}
        y={length.y}
        textAnchor='middle'
        dominantBaseline='central'
        className='fill-foreground/80 text-[13px] font-semibold tabular-nums'
      >
        {length.text}
      </text>
    ))}
    {figure.centre && (
      <>
        <circle
          cx={figure.centre.x}
          cy={figure.centre.y}
          r={4}
          className='fill-foreground'
        />
        <text
          x={figure.centre.label.x}
          y={figure.centre.label.y}
          textAnchor='middle'
          dominantBaseline='central'
          className='fill-foreground font-heading text-[15px] font-semibold'
        >
          O
        </text>
      </>
    )}
    {figure.handles.map((handle) => (
      <g
        key={handle.key}
        role='button'
        tabIndex={0}
        aria-label={handle.ariaLabel}
        onClick={handle.onSelect}
        onKeyDown={keyActivate(handle.onSelect)}
        className='cursor-grab outline-none'
      >
        <circle
          cx={handle.x}
          cy={handle.y}
          r={HANDLE_GRAB_RADIUS}
          className='fill-transparent'
        />
        <circle
          cx={handle.x}
          cy={handle.y}
          r={HANDLE_RADIUS}
          strokeWidth={3}
          className={cn(
            'fill-maths transition-[stroke] duration-200',
            handle.isGrabbed || handle.isSelected
              ? 'stroke-sun'
              : 'stroke-background',
          )}
        />
        <text
          x={handle.label.x}
          y={handle.label.y}
          textAnchor='middle'
          dominantBaseline='central'
          className='fill-foreground font-heading text-[16px] font-semibold'
        >
          {handle.letter}
        </text>
      </g>
    ))}
  </svg>
)
