'use client'

import { keyActivate } from '@/lib/controls/utils'
import { MATTER_THERMO } from '@/lib/labs/states-of-matter/constants'
import type { StatesOfMatterThermometerProps } from '@/lib/labs/states-of-matter/types'
import { cn } from '@/lib/utils'

/** The thermometer beside the jar. Its 0 °C and 100 °C marks set the temperature. */
export const StatesOfMatterThermometer = ({
  thermometer,
}: StatesOfMatterThermometerProps) => (
  <g>
    <text
      x={MATTER_THERMO.x + 18}
      y={34}
      textAnchor='middle'
      className='fill-foreground font-mono text-[16px] font-semibold tabular-nums'
    >
      {thermometer.display}
    </text>
    <rect
      x={MATTER_THERMO.x - 7}
      y={MATTER_THERMO.top - 8}
      width={14}
      height={MATTER_THERMO.bulb - MATTER_THERMO.top + 8}
      rx={7}
      strokeWidth={2}
      className='fill-card stroke-foreground/50'
    />
    <rect
      x={MATTER_THERMO.x - 3.5}
      y={MATTER_THERMO.top}
      width={7}
      height={MATTER_THERMO.bulb - MATTER_THERMO.top}
      style={{ transform: `scaleY(${thermometer.fill})` }}
      className='origin-bottom fill-ruby transition-transform duration-300 [transform-box:fill-box]'
    />
    <circle
      cx={MATTER_THERMO.x}
      cy={MATTER_THERMO.bulb}
      r={11}
      strokeWidth={2}
      className='fill-ruby stroke-foreground/50'
    />
    {thermometer.marks.map((mark) => (
      <g key={mark.key}>
        <line
          x1={MATTER_THERMO.x + 7}
          x2={MATTER_THERMO.x + 12}
          y1={mark.y}
          y2={mark.y}
          strokeWidth={1.5}
          className='stroke-foreground/60'
        />
        <text
          x={MATTER_THERMO.x + 16}
          y={mark.y + 3.5}
          className='fill-muted-foreground font-mono text-[10px]'
        >
          {mark.label}
        </text>
      </g>
    ))}
    {thermometer.presets.map((preset) => (
      <g
        key={preset.key}
        role='button'
        tabIndex={0}
        aria-label={preset.ariaLabel}
        aria-pressed={preset.isActive}
        onClick={preset.onPick}
        onKeyDown={keyActivate(preset.onPick)}
        className='group cursor-pointer outline-none'
      >
        <rect
          x={MATTER_THERMO.x - 22}
          y={preset.y - 22}
          width={86}
          height={44}
          className='fill-transparent'
        />
        <rect
          x={MATTER_THERMO.x + 14}
          y={preset.y - 11}
          width={48}
          height={22}
          rx={11}
          strokeWidth={1.5}
          className={cn(
            'stroke-signal transition-colors group-focus-visible:stroke-ring group-focus-visible:stroke-[3px]',
            preset.isActive
              ? 'fill-signal'
              : 'fill-background group-hover:fill-signal/15',
          )}
        />
        <text
          x={MATTER_THERMO.x + 38}
          y={preset.y + 4}
          textAnchor='middle'
          className={cn(
            'font-mono text-[11px] font-semibold',
            preset.isActive ? 'fill-background' : 'fill-signal',
          )}
        >
          {preset.label}
        </text>
      </g>
    ))}
  </g>
)
