import { keyActivate } from '@/lib/controls/utils'
import type { EuropeUnionMapProps } from '@/lib/labs/europe-union/types'
import { cn } from '@/lib/utils'

/** One rounded square per country, lit when the country is a member in the chosen year. */
export const EuropeUnionMap = ({ lab }: EuropeUnionMapProps) => (
  <svg viewBox={lab.viewBox} className='h-auto w-full max-w-md'>
    {lab.tiles.map((tile) => (
      <g
        key={tile.id}
        role='button'
        tabIndex={0}
        aria-label={tile.ariaLabel}
        aria-pressed={tile.isSelected}
        onClick={tile.onPick}
        onKeyDown={keyActivate(tile.onPick)}
        className='group cursor-pointer outline-none'
      >
        <rect
          x={tile.x}
          y={tile.y}
          width={tile.size}
          height={tile.size}
          rx={9}
          strokeWidth={tile.isSelected || tile.isNew ? 3 : 1.5}
          strokeDasharray={tile.status === 'former' ? '4 3' : undefined}
          className={cn(
            'transition-[fill,stroke] duration-500 group-focus-visible:stroke-ring',
            tile.status === 'future' && 'fill-muted/40 stroke-foreground/20',
            tile.status === 'member' && 'fill-water stroke-water',
            tile.status === 'euro' && 'fill-sun stroke-sun',
            tile.status === 'other' && 'fill-water/25 stroke-water',
            tile.status === 'former' && 'fill-none stroke-foreground/50',
            tile.isNew && 'stroke-leaf',
            tile.isSelected && 'stroke-foreground',
            tile.state === 'right' && 'stroke-good',
            tile.state === 'wrong' && 'stroke-bad',
          )}
        />
        <text
          x={tile.x + tile.size / 2}
          y={tile.y + tile.size / 2 + 5}
          textAnchor='middle'
          className={cn(
            'pointer-events-none text-[14px] font-semibold transition-[fill] duration-500',
            tile.status === 'member' && 'fill-snow',
            tile.status === 'euro' && 'fill-night',
            tile.status === 'other' && 'fill-foreground',
            (tile.status === 'future' || tile.status === 'former') &&
              'fill-muted-foreground',
          )}
        >
          {tile.code}
        </text>
      </g>
    ))}
  </svg>
)
