'use client'

import { motion } from 'motion/react'

import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { WaterCycleEffects } from '@/components/labs/water-cycle-effects'
import { WaterCycleLandscape } from '@/components/labs/water-cycle-landscape'
import { useWaterCycleLab } from '@/hooks/labs/use-water-cycle-lab'
import { keyActivate } from '@/lib/controls/utils'
import type { LabProps } from '@/lib/labs/types'
import {
  WATER_CYCLE_DROP,
  WATER_CYCLE_SPOT_RADIUS,
  WATER_CYCLE_SPOT_STYLES,
} from '@/lib/labs/water-cycle/constants'
import { ITEM_STYLES } from '@/lib/lesson/constants'
import { SPRING_SOFT } from '@/lib/motion/constants'
import { cn } from '@/lib/utils'

/** A landscape where each stage of the water cycle can be played, ordered and followed. */
export const WaterCycleLab = ({ spec }: LabProps<'water-cycle'>) => {
  const lab = useWaterCycleLab(spec)

  return (
    <>
      <LabMission
        text={lab.mission.text}
        doneText={lab.mission.doneText}
        isDone={lab.mission.isDone}
        nextLabel={lab.mission.nextLabel}
        onNext={lab.mission.onNext}
      />
      <LabStage>
        <svg
          viewBox={lab.viewBox}
          className='h-auto w-full max-w-xl overflow-hidden rounded-xl'
        >
          <WaterCycleLandscape cloudTone={lab.cloudTone} />
          <WaterCycleEffects plays={lab.plays} />
          {lab.spots.map((spot) => (
            <g
              key={spot.id}
              role='button'
              tabIndex={0}
              aria-label={spot.ariaLabel}
              onClick={spot.onPick}
              onKeyDown={keyActivate(spot.onPick)}
              className='group cursor-pointer outline-none'
            >
              <circle
                cx={spot.x}
                cy={spot.y}
                r={WATER_CYCLE_SPOT_RADIUS}
                className='fill-transparent'
              />
              <circle
                cx={spot.x}
                cy={spot.y}
                r={13}
                strokeWidth={3}
                className={cn(
                  'transition-colors duration-300 group-focus-visible:stroke-ring',
                  WATER_CYCLE_SPOT_STYLES[spot.state].ring,
                )}
              />
              {spot.badge ? (
                <text
                  x={spot.x}
                  y={spot.y + 4.5}
                  textAnchor='middle'
                  className={cn(
                    'font-mono text-[13px] font-bold',
                    WATER_CYCLE_SPOT_STYLES[spot.state].mark,
                  )}
                >
                  {spot.badge}
                </text>
              ) : (
                <circle
                  cx={spot.x}
                  cy={spot.y}
                  r={4.5}
                  className={WATER_CYCLE_SPOT_STYLES[spot.state].mark}
                />
              )}
            </g>
          ))}
          {lab.label && (
            <g className='pointer-events-none'>
              <rect
                x={lab.label.left}
                y={lab.label.top}
                width={lab.label.width}
                height={lab.label.height}
                rx={10}
                strokeWidth={1}
                className='fill-background/90 stroke-foreground/20'
              />
              <text
                x={lab.label.x}
                y={lab.label.y + 4}
                textAnchor='middle'
                className='fill-foreground text-[12px] font-semibold'
              >
                {lab.label.text}
              </text>
            </g>
          )}
          {lab.drop && (
            <motion.g
              initial={false}
              animate={{ x: lab.drop.x, y: lab.drop.y }}
              transition={SPRING_SOFT}
              className='pointer-events-none'
            >
              <circle
                r={16}
                fill='none'
                strokeWidth={2}
                className='anim-pulse-soft stroke-signal'
              />
              <path
                d={WATER_CYCLE_DROP}
                strokeWidth={2}
                strokeDasharray={lab.drop.isVapour ? '3 3' : undefined}
                className={cn(
                  'transition-[fill] duration-300',
                  lab.drop.isVapour
                    ? 'fill-water/20 stroke-foreground/60'
                    : 'fill-water stroke-background',
                )}
              />
            </motion.g>
          )}
        </svg>
      </LabStage>
      {lab.chips.length > 0 && (
        <div className='flex flex-wrap justify-center gap-2 px-5 pt-4'>
          {lab.chips.map((chip) => (
            <button
              key={chip.id}
              type='button'
              onClick={chip.onPick}
              className={cn(
                'min-h-10 rounded-2xl px-3.5 text-sm font-medium ring-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95',
                ITEM_STYLES[chip.state],
              )}
            >
              {chip.label}
            </button>
          ))}
        </div>
      )}
      <StatRow stats={lab.stats} />
      <Reading>{lab.reading}</Reading>
    </>
  )
}
