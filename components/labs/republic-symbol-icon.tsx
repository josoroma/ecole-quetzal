import type { RepublicSymbolIconProps } from '@/lib/labs/republic/types'

/** The drawing of one symbol, in a box 104 wide and 84 high. */
export const RepublicSymbolIcon = ({
  id,
  transform,
}: RepublicSymbolIconProps) => (
  <g transform={transform}>
    {id === 'drapeau' && (
      <>
        <line
          x1={20}
          y1={10}
          x2={20}
          y2={80}
          strokeWidth={3}
          className='stroke-foreground/60'
        />
        <rect x={22} y={12} width={20} height={40} className='fill-water' />
        <rect x={42} y={12} width={20} height={40} className='fill-snow' />
        <rect x={62} y={12} width={20} height={40} className='fill-ruby' />
        <rect
          x={22}
          y={12}
          width={60}
          height={40}
          fill='none'
          strokeWidth={1.5}
          className='stroke-foreground/40'
        />
      </>
    )}
    {id === 'marianne' && (
      <>
        <path
          d='M24 80 C24 62 38 58 52 58 C66 58 80 62 80 80 Z'
          className='fill-water'
        />
        <ellipse cx={52} cy={38} rx={17} ry={20} className='fill-snow' />
        <path
          d='M34 36 C34 14 54 8 62 18 C70 14 74 24 70 28 C66 22 46 24 34 36 Z'
          className='fill-ruby'
        />
        <circle cx={44} cy={42} r={2} className='fill-night' />
        <circle cx={60} cy={42} r={2} className='fill-night' />
        <path
          d='M46 52 Q52 56 58 52'
          fill='none'
          strokeWidth={2}
          strokeLinecap='round'
          className='stroke-night'
        />
        <circle cx={50} cy={22} r={4} className='fill-snow' />
      </>
    )}
    {id === 'devise' && (
      <>
        <rect
          x={10}
          y={8}
          width={84}
          height={68}
          rx={8}
          strokeWidth={1.5}
          className='fill-snow stroke-foreground/40'
        />
        <rect x={10} y={8} width={84} height={6} className='fill-water' />
        <text
          x={52}
          y={34}
          textAnchor='middle'
          className='fill-night text-[11px] font-semibold'
        >
          Liberté
        </text>
        <text
          x={52}
          y={50}
          textAnchor='middle'
          className='fill-night text-[11px] font-semibold'
        >
          Égalité
        </text>
        <text
          x={52}
          y={66}
          textAnchor='middle'
          className='fill-night text-[11px] font-semibold'
        >
          Fraternité
        </text>
      </>
    )}
    {id === 'marseillaise' && (
      <>
        <path
          d='M34 60 L34 14 L74 8 L74 54'
          fill='none'
          strokeWidth={4}
          strokeLinejoin='round'
          className='stroke-foreground/70'
        />
        <path d='M34 22 L74 16' strokeWidth={5} className='stroke-ruby' />
        <ellipse
          cx={26}
          cy={62}
          rx={10}
          ry={7}
          className='fill-foreground/80'
        />
        <ellipse
          cx={66}
          cy={56}
          rx={10}
          ry={7}
          className='fill-foreground/80'
        />
      </>
    )}
    {id === 'quatorze-juillet' && (
      <>
        <g strokeWidth={3} strokeLinecap='round'>
          <path d='M52 16 L52 30' className='stroke-water' />
          <path d='M52 62 L52 48' className='stroke-water' />
          <path d='M20 39 L34 39' className='stroke-ruby' />
          <path d='M84 39 L70 39' className='stroke-ruby' />
          <path d='M29 16 L39 26' className='stroke-sun' />
          <path d='M75 16 L65 26' className='stroke-sun' />
          <path d='M29 62 L39 52' className='stroke-sun' />
          <path d='M75 62 L65 52' className='stroke-sun' />
        </g>
        <circle cx={52} cy={39} r={5} className='fill-sun' />
        <text
          x={52}
          y={80}
          textAnchor='middle'
          className='fill-foreground font-mono text-[13px] font-semibold'
        >
          14/07
        </text>
      </>
    )}
    {id === 'coq' && (
      <>
        <path
          d='M24 30 C14 20 20 8 30 10 C28 18 34 22 38 24 Z'
          className='fill-ruby'
        />
        <path
          d='M30 52 C18 54 12 40 22 34 C26 44 36 44 42 40 Z'
          className='fill-water'
        />
        <ellipse cx={54} cy={52} rx={22} ry={18} className='fill-sun' />
        <circle cx={68} cy={30} r={12} className='fill-sun' />
        <path
          d='M62 20 C60 10 66 6 68 12 C70 6 78 8 74 18 Z'
          className='fill-ruby'
        />
        <path d='M78 30 L90 34 L78 38 Z' className='fill-fire' />
        <circle cx={71} cy={28} r={2} className='fill-night' />
        <path
          d='M64 42 C64 50 68 54 70 54 C72 50 70 44 66 42 Z'
          className='fill-ruby'
        />
        <path
          d='M46 70 L44 80 M60 70 L62 80'
          strokeWidth={3}
          strokeLinecap='round'
          className='stroke-fire'
        />
      </>
    )}
  </g>
)
