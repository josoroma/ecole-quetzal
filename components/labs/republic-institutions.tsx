import { RepublicInstitutionBox } from '@/components/labs/republic-institution-box'
import type { RepublicInstitutionsProps } from '@/lib/labs/republic/types'

/** The diagram of who elects whom: arrows from the citizens up to each institution. */
export const RepublicInstitutions = ({ lab }: RepublicInstitutionsProps) => (
  <svg viewBox={lab.viewBox} className='h-auto w-full max-w-md'>
    <defs>
      <marker
        id='republic-arrow'
        viewBox='0 0 10 10'
        refX={8}
        refY={5}
        markerWidth={6}
        markerHeight={6}
        orient='auto-start-reverse'
      >
        <path d='M0 0 L10 5 L0 10 Z' className='fill-foreground/60' />
      </marker>
    </defs>
    {lab.edges.map((edge) => (
      <g key={edge.id}>
        <line
          x1={edge.x1}
          y1={edge.y1}
          x2={edge.x2}
          y2={edge.y2}
          strokeWidth={2}
          strokeDasharray={edge.isDashed ? '5 4' : undefined}
          markerEnd='url(#republic-arrow)'
          className='stroke-foreground/50'
        />
        <text
          x={edge.labelX}
          y={edge.labelY}
          textAnchor={edge.anchor}
          strokeWidth={4}
          paintOrder='stroke'
          className='fill-foreground/80 stroke-background text-[10px] font-medium'
        >
          {edge.label}
        </text>
      </g>
    ))}
    {lab.parliament && (
      <g className='pointer-events-none'>
        <path
          d={`M${lab.parliament.x1} ${lab.parliament.y + 8} V${lab.parliament.y} H${lab.parliament.x2} V${lab.parliament.y + 8}`}
          fill='none'
          strokeWidth={1.5}
          className='stroke-foreground/40'
        />
        <text
          x={(lab.parliament.x1 + lab.parliament.x2) / 2}
          y={lab.parliament.y - 6}
          textAnchor='middle'
          className='fill-muted-foreground text-[10px]'
        >
          {lab.parliament.label}
        </text>
      </g>
    )}
    {lab.parts.map((part) => (
      <RepublicInstitutionBox key={part.id} part={part} />
    ))}
  </svg>
)
