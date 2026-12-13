'use client'

import { HAND_TONES } from '@/lib/labs/clock/constants'
import type { ClockFaceProps } from '@/lib/labs/clock/types'
import { cn } from '@/lib/utils'

/** The dial and its two hands. A hand with a slider can be dragged. */
export const ClockFace = ({ face }: ClockFaceProps) => (
  <g>
    <circle
      cx={face.cx}
      cy={face.cy}
      r={face.radius}
      strokeWidth={3 * face.strokeScale}
      className='fill-card stroke-foreground/60'
    />
    {face.ticks.map((tick) => (
      <line
        key={tick.key}
        x1={tick.x1}
        y1={tick.y1}
        x2={tick.x2}
        y2={tick.y2}
        strokeWidth={(tick.isHour ? 2.5 : 1) * face.strokeScale}
        className={
          tick.isHour ? 'stroke-foreground/80' : 'stroke-foreground/35'
        }
      />
    ))}
    {face.numbers.map((label) => (
      <text
        key={label.key}
        x={label.x}
        y={label.y}
        textAnchor='middle'
        dominantBaseline='central'
        fontSize={face.numberSize}
        className='fill-foreground font-heading font-semibold'
      >
        {label.text}
      </text>
    ))}
    {face.minutes.map((label) => (
      <text
        key={label.key}
        x={label.x}
        y={label.y}
        textAnchor='middle'
        dominantBaseline='central'
        fontSize={face.minuteSize}
        className='fill-muted-foreground font-mono'
      >
        {label.text}
      </text>
    ))}
    {face.sides.map((label) => (
      <text
        key={label.key}
        x={label.x}
        y={label.y}
        textAnchor='middle'
        dominantBaseline='central'
        fontSize={face.sideSize}
        className='fill-muted-foreground font-semibold italic'
      >
        {label.text}
      </text>
    ))}
    {face.hands.map((hand) => (
      <g
        key={hand.name}
        style={{
          transform: `rotate(${hand.angle}deg)`,
          transformOrigin: face.origin,
        }}
        className={cn(face.isGliding && 'transition-transform duration-300')}
      >
        <line
          x1={face.cx}
          y1={face.cy}
          x2={face.cx}
          y2={hand.tipY}
          strokeWidth={hand.width}
          strokeLinecap='round'
          className={HAND_TONES[hand.name].line}
        />
        {hand.slider && (
          <>
            <circle
              cx={face.cx}
              cy={hand.tipY}
              r={face.knob}
              className={HAND_TONES[hand.name].knob}
            />
            <line
              x1={face.cx}
              y1={hand.gripY}
              x2={face.cx}
              y2={hand.tipY}
              strokeWidth={face.grip * 2}
              strokeLinecap='round'
              {...hand.slider}
              onPointerDown={hand.onDown}
              onPointerMove={hand.onMove}
              onPointerUp={hand.onUp}
              onPointerCancel={hand.onUp}
              onKeyDown={hand.onKey}
              className='cursor-grab touch-none stroke-transparent outline-none focus-visible:stroke-ring/30 active:cursor-grabbing'
            />
          </>
        )}
      </g>
    ))}
    <circle
      cx={face.cx}
      cy={face.cy}
      r={face.cap}
      className='fill-foreground'
    />
  </g>
)
