import { keyActivate } from '@/lib/controls/utils'
import {
  LINE_HOUR_LABEL_Y,
  LINE_PIN_LABEL_Y,
  LINE_TONES,
  LINE_Y,
} from '@/lib/labs/clock/constants'
import type { ClockTimelineProps } from '@/lib/labs/clock/types'

/** The time line of the duration mode: hours to jump to, jumps as arches. */
export const ClockTimeline = ({ line }: ClockTimelineProps) => (
  <g>
    <line
      x1={line.left}
      y1={LINE_Y}
      x2={line.right}
      y2={LINE_Y}
      strokeWidth={3}
      strokeLinecap='round'
      className='stroke-foreground/60'
    />
    {line.ticks.map((tick) => (
      <line
        key={tick.key}
        x1={tick.x}
        y1={LINE_Y - (tick.isHalf ? 6 : 4)}
        x2={tick.x}
        y2={LINE_Y}
        strokeWidth={1}
        className='stroke-foreground/35'
      />
    ))}
    {line.arcs.map((arc) => (
      <g key={arc.key}>
        <path
          d={arc.path}
          fill='none'
          strokeWidth={2.5}
          className='stroke-maths'
        />
        {arc.text !== '' && (
          <text
            x={arc.labelX}
            y={arc.labelY}
            textAnchor='middle'
            className='fill-maths font-mono text-[10px] font-semibold'
          >
            {arc.text}
          </text>
        )}
      </g>
    ))}
    {line.marks.map((mark) => (
      <g key={mark.key}>
        <line
          x1={mark.x}
          y1={LINE_Y - 9}
          x2={mark.x}
          y2={LINE_Y + 5}
          strokeWidth={2.5}
          className='stroke-foreground/80'
        />
        {mark.isLabelled && (
          <text
            x={mark.x}
            y={LINE_HOUR_LABEL_Y}
            textAnchor='middle'
            className='fill-foreground font-mono text-[11px]'
          >
            {mark.text}
          </text>
        )}
        {mark.onPick && (
          <rect
            x={mark.x - line.reach}
            y={LINE_Y - 22}
            width={line.reach * 2}
            height={44}
            rx={6}
            role='button'
            tabIndex={0}
            aria-label={mark.label}
            onClick={mark.onPick}
            onKeyDown={keyActivate(mark.onPick)}
            className='cursor-pointer fill-maths/0 outline-none hover:fill-maths/15 focus-visible:fill-maths/20'
          />
        )}
      </g>
    ))}
    <text
      x={line.start.textX}
      y={LINE_PIN_LABEL_Y}
      textAnchor={line.start.anchor}
      className='fill-muted-foreground font-mono text-[10px]'
    >
      {line.start.text}
    </text>
    <text
      x={line.end.textX}
      y={LINE_PIN_LABEL_Y}
      textAnchor={line.end.anchor}
      className='fill-muted-foreground font-mono text-[10px]'
    >
      {line.end.text}
    </text>
    <circle
      cx={line.start.x}
      cy={LINE_Y}
      r={4}
      className='fill-foreground/70'
    />
    <circle
      cx={line.end.x}
      cy={LINE_Y}
      r={4}
      fill='none'
      strokeWidth={2}
      className='stroke-foreground/70'
    />
    <circle
      cx={line.x}
      cy={LINE_Y}
      r={7}
      className={`${LINE_TONES[line.state]} transition-all duration-300`}
    />
  </g>
)
