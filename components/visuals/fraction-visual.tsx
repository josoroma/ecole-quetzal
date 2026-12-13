import type { FractionVisualProps } from '@/lib/visuals/types'
import { fractionLayout } from '@/lib/visuals/utils'
import { cn } from '@/lib/utils'

/** A fraction drawn as discs or bars cut into equal parts. */
export const FractionVisual = ({
  numerator,
  denominator,
  shape = 'disque',
  tone = 'fill-maths',
  className,
}: FractionVisualProps) => {
  const layout = fractionLayout(numerator, denominator, shape)

  return (
    <svg
      viewBox={`-2 -2 ${layout.width + 4} ${layout.height + 4}`}
      role='img'
      aria-label={`${numerator}/${denominator}`}
      className={cn(
        'h-auto w-full',
        shape === 'disque' ? 'max-w-[calc(var(--wholes)*7rem)]' : 'max-w-72',
        className,
      )}
      style={{ '--wholes': layout.wholes.length } as React.CSSProperties}
    >
      {layout.wholes.map((whole) => (
        <g key={whole.key} transform={`translate(${whole.x} ${whole.y})`}>
          {whole.parts.map((part) => (
            <path
              key={part.key}
              d={part.path}
              strokeWidth={1.5}
              strokeLinejoin='round'
              className={cn(
                'stroke-foreground/60 transition-colors duration-300',
                part.isFilled ? tone : 'fill-muted/60',
              )}
            />
          ))}
        </g>
      ))}
    </svg>
  )
}
