import { MOON_SHAPE, NOTE_TONES, SUN_RAYS } from '@/lib/labs/clock/constants'
import type { ClockDisplayProps } from '@/lib/labs/clock/types'

/** The digital display, the sun or the moon, and the notes beside the clock. */
export const ClockDisplay = ({ display }: ClockDisplayProps) => (
  <g>
    <rect
      x={display.x}
      y={display.y}
      width={display.width}
      height={display.height}
      rx={10}
      strokeWidth={2}
      className='fill-night stroke-foreground/50'
    />
    <text
      x={display.textX}
      y={display.textY}
      textAnchor='middle'
      dominantBaseline='central'
      className='fill-snow font-mono text-[26px] font-semibold'
    >
      {display.text}
    </text>
    <g transform={display.iconTransform}>
      {display.icon === 'sun' ? (
        <>
          <circle r={6} className='fill-sun' />
          <path
            d={SUN_RAYS}
            strokeWidth={2}
            strokeLinecap='round'
            fill='none'
            className='stroke-sun'
          />
        </>
      ) : (
        <path d={MOON_SHAPE} className='fill-sky' />
      )}
    </g>
    {display.notes.map((note) => (
      <text
        key={note.key}
        x={note.x}
        y={note.y}
        textAnchor='middle'
        className={NOTE_TONES[note.tone]}
      >
        {note.text}
      </text>
    ))}
  </g>
)
