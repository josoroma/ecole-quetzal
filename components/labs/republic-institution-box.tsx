import { keyActivate } from '@/lib/controls/utils'
import type { RepublicInstitutionBoxProps } from '@/lib/labs/republic/types'
import { cn } from '@/lib/utils'

/** One institution of the diagram, with its label centred in a rounded box. */
export const RepublicInstitutionBox = ({
  part,
}: RepublicInstitutionBoxProps) => (
  <g
    role='button'
    tabIndex={0}
    aria-label={part.ariaLabel}
    aria-pressed={part.isSelected}
    onClick={part.onPick}
    onKeyDown={keyActivate(part.onPick)}
    className='group cursor-pointer outline-none'
  >
    <rect
      x={part.x}
      y={part.y}
      width={part.width}
      height={part.height}
      rx={12}
      strokeWidth={part.isSelected ? 3 : 1.5}
      className={cn(
        'transition-[fill,stroke] duration-300 group-focus-visible:stroke-ring group-focus-visible:stroke-[3px]',
        part.state === 'idle' && `${part.tone} stroke-foreground/40`,
        part.state === 'right' && 'fill-good/25 stroke-good',
        part.state === 'wrong' && 'fill-bad/20 stroke-bad',
      )}
    />
    {part.rows.map((row) => (
      <text
        key={row.text}
        x={part.labelX}
        y={row.y}
        textAnchor='middle'
        className='fill-foreground text-[10.5px] font-semibold'
      >
        {row.text}
      </text>
    ))}
  </g>
)
