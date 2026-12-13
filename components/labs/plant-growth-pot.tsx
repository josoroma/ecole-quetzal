import { PlantGrowthShapes } from '@/components/labs/plant-growth-shapes'
import { keyActivate } from '@/lib/controls/utils'
import {
  CAPTION_STEP,
  CAPTION_TONES,
  CAPTION_Y,
  CELL_HALF,
  CELL_HEIGHT,
  CELL_TOP,
  LABEL_Y,
  POT_BOTTOM_HALF,
  POT_BOTTOM_Y,
  POT_RIM_Y,
  POT_TONES,
  POT_TOP_HALF,
  SOIL_Y,
  SUN_RAYS,
  SUN_Y,
} from '@/lib/labs/plant-growth/constants'
import type { PlantGrowthPotProps } from '@/lib/labs/plant-growth/types'
import { cn } from '@/lib/utils'

/** One pot with its sun, its soil, its bean and the three settings under it. */
export const PlantGrowthPot = ({ pot }: PlantGrowthPotProps) => (
  <g
    transform={`translate(${pot.x} 0)`}
    role='button'
    tabIndex={0}
    aria-label={pot.ariaLabel}
    aria-pressed={pot.isSelected}
    onClick={pot.onSelect}
    onKeyDown={keyActivate(pot.onSelect)}
    className='cursor-pointer outline-none focus-visible:[&>rect]:stroke-ring'
  >
    <rect
      x={-CELL_HALF}
      y={CELL_TOP}
      width={CELL_HALF * 2}
      height={CELL_HEIGHT}
      rx={14}
      className={cn(
        'transition-[fill,stroke] duration-300',
        pot.isSelected ? POT_TONES.cellSelected : POT_TONES.cell,
      )}
    />
    <text
      y={LABEL_Y}
      textAnchor='middle'
      className='fill-foreground text-[11px] font-semibold'
    >
      {pot.label}
    </text>
    <g
      transform={`translate(0 ${SUN_Y})`}
      className={cn('transition-opacity duration-500', pot.sunTone)}
    >
      <g className='anim-spin-slow'>
        <path d={SUN_RAYS} className={POT_TONES.rays} strokeLinecap='round' />
      </g>
      <circle r={9} className={POT_TONES.sun} />
    </g>
    <path
      d={`M${-POT_TOP_HALF} ${POT_RIM_Y} L${POT_TOP_HALF} ${POT_RIM_Y} L${POT_BOTTOM_HALF} ${POT_BOTTOM_Y} L${-POT_BOTTOM_HALF} ${POT_BOTTOM_Y} Z`}
      className={POT_TONES.body}
    />
    <path
      d={`M${-POT_TOP_HALF + 3} ${SOIL_Y} L${POT_TOP_HALF - 3} ${SOIL_Y} L${POT_BOTTOM_HALF - 0.5} ${POT_BOTTOM_Y - 1} L${-POT_BOTTOM_HALF + 0.5} ${POT_BOTTOM_Y - 1} Z`}
      className={cn('transition-[fill] duration-500', pot.soilTone)}
    />
    <PlantGrowthShapes shapes={pot.shapes} />
    <rect
      x={-POT_TOP_HALF + 4}
      y={SOIL_Y - 8}
      width={POT_TOP_HALF * 2 - 8}
      height={POT_BOTTOM_Y - SOIL_Y + 6}
      rx={4}
      className={cn(
        'pointer-events-none transition-opacity duration-500',
        POT_TONES.water,
        pot.isFlooded ? 'opacity-100' : 'opacity-0',
      )}
    />
    <rect
      x={-POT_TOP_HALF - 8}
      y={SUN_Y + 14}
      width={(POT_TOP_HALF + 8) * 2}
      height={POT_BOTTOM_Y - SUN_Y - 10}
      rx={10}
      className={cn(
        'pointer-events-none transition-opacity duration-500',
        POT_TONES.night,
        pot.isDark ? 'opacity-100' : 'opacity-0',
      )}
    />
    <path
      d={`M${-POT_TOP_HALF - 3} ${POT_RIM_Y} H${POT_TOP_HALF + 3}`}
      className={POT_TONES.rim}
      strokeLinecap='round'
    />
    {pot.caption.map((line, index) => (
      <text
        key={line.key}
        y={CAPTION_Y + index * CAPTION_STEP}
        textAnchor='middle'
        className={cn(
          'text-[10px]',
          line.differs ? CAPTION_TONES.differs : CAPTION_TONES.same,
        )}
      >
        {line.text}
      </text>
    ))}
  </g>
)
