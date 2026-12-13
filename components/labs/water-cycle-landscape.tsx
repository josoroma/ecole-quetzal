import {
  WATER_CYCLE_AQUIFER,
  WATER_CYCLE_CLOUD,
  WATER_CYCLE_GRASS,
  WATER_CYCLE_LAND,
  WATER_CYCLE_MOUNTAIN,
  WATER_CYCLE_RIVER,
  WATER_CYCLE_SEA,
  WATER_CYCLE_SNOW,
  WATER_CYCLE_SUN_RAYS,
  WATER_CYCLE_VIEW_HEIGHT,
  WATER_CYCLE_VIEW_WIDTH,
  WATER_CYCLE_WAVES,
} from '@/lib/labs/water-cycle/constants'
import type { WaterCycleLandscapeProps } from '@/lib/labs/water-cycle/types'
import { cn } from '@/lib/utils'

/** The still part of the water-cycle drawing: sky, sun, sea, land, mountain, river, cloud. */
export const WaterCycleLandscape = ({
  cloudTone,
}: WaterCycleLandscapeProps) => (
  <g>
    <rect
      width={WATER_CYCLE_VIEW_WIDTH}
      height={WATER_CYCLE_VIEW_HEIGHT}
      className='fill-sky/30'
    />
    <path
      d={WATER_CYCLE_SUN_RAYS}
      fill='none'
      strokeWidth={3}
      strokeLinecap='round'
      className='anim-spin-slow stroke-sun'
    />
    <circle cx={46} cy={44} r={17} className='fill-sun' />
    <path d={WATER_CYCLE_LAND} className='fill-soil' />
    <path d={WATER_CYCLE_AQUIFER} className='fill-water/60' />
    <polygon points={WATER_CYCLE_MOUNTAIN} className='fill-stone' />
    <polygon points={WATER_CYCLE_SNOW} className='fill-snow' />
    <path
      d={WATER_CYCLE_GRASS}
      fill='none'
      strokeWidth={5}
      strokeLinecap='round'
      strokeLinejoin='round'
      className='stroke-leaf'
    />
    <path
      d={WATER_CYCLE_RIVER}
      fill='none'
      strokeWidth={5}
      strokeLinecap='round'
      className='stroke-water'
    />
    <path d={WATER_CYCLE_SEA} className='fill-water' />
    <path
      d={WATER_CYCLE_WAVES}
      fill='none'
      strokeWidth={2}
      strokeLinecap='round'
      className='stroke-snow/50'
    />
    <path
      d={WATER_CYCLE_CLOUD}
      strokeWidth={1.5}
      className={cn(
        'stroke-foreground/25 transition-[fill] duration-500',
        cloudTone,
      )}
    />
  </g>
)
