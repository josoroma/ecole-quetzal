'use client'

import { motion } from 'motion/react'

import { ControlGrid } from '@/components/controls/control-grid'
import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { StepperField } from '@/components/controls/stepper-field'
import { useNumberLineLab } from '@/hooks/labs/use-number-line-lab'
import { LINE_X0, LINE_X1, LINE_Y } from '@/lib/labs/number-line/constants'
import type { LabProps } from '@/lib/labs/types'
import { SPRING } from '@/lib/motion/constants'
import { cn } from '@/lib/utils'

/** A graduated line: tap or drag the marker, zoom between two graduations. */
export const NumberLineLab = ({ spec }: LabProps<'number-line'>) => {
  const lab = useNumberLineLab(spec)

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
          role='slider'
          tabIndex={0}
          aria-label={lab.markerStepper.label}
          aria-valuetext={lab.markerLabel}
          onPointerDown={lab.onPointerDown}
          onPointerMove={lab.onPointerMove}
          onKeyDown={lab.onKeyDown}
          className='h-auto w-full max-w-2xl cursor-pointer touch-pan-y rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring'
        >
          <line
            x1={LINE_X0 - 14}
            x2={LINE_X1 + 14}
            y1={LINE_Y}
            y2={LINE_Y}
            strokeWidth={3}
            strokeLinecap='round'
            className='stroke-foreground/70'
          />
          <motion.g
            key={lab.zoom}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={SPRING}
          >
            {lab.ticks.map((tick) => (
              <g key={tick.key}>
                <line
                  x1={tick.x}
                  x2={tick.x}
                  y1={LINE_Y - (tick.isMajor ? 12 : 7)}
                  y2={LINE_Y + (tick.isMajor ? 12 : 7)}
                  strokeWidth={tick.isMajor ? 2.5 : 1.5}
                  className='stroke-foreground/70'
                />
                {tick.label && (
                  <text
                    x={tick.x}
                    y={LINE_Y + 32}
                    textAnchor='middle'
                    className='fill-foreground font-mono text-[12px]'
                  >
                    {tick.label}
                  </text>
                )}
              </g>
            ))}
          </motion.g>
          <motion.g
            initial={false}
            animate={{ x: lab.markerX }}
            transition={SPRING}
            className='pointer-events-none'
          >
            <line
              x1={0}
              x2={0}
              y1={LINE_Y - 44}
              y2={LINE_Y}
              strokeWidth={2}
              className={cn(
                'transition-[stroke] duration-300',
                lab.isRight ? 'stroke-good' : 'stroke-maths',
              )}
            />
            <circle
              cx={0}
              cy={LINE_Y - 50}
              r={9}
              className={cn(
                'stroke-background transition-[fill] duration-300',
                lab.isRight ? 'fill-good' : 'fill-maths',
              )}
              strokeWidth={2}
            />
          </motion.g>
        </svg>
      </LabStage>
      <ControlGrid className='pt-4'>
        <StepperField
          label={lab.markerStepper.label}
          display={lab.markerStepper.display}
          canDecrease={lab.markerStepper.canDecrease}
          canIncrease={lab.markerStepper.canIncrease}
          onDecrease={lab.markerStepper.onDecrease}
          onIncrease={lab.markerStepper.onIncrease}
        />
        <StepperField
          label={lab.zoomStepper.label}
          display={lab.zoomStepper.display}
          canDecrease={lab.zoomStepper.canDecrease}
          canIncrease={lab.zoomStepper.canIncrease}
          onDecrease={lab.zoomStepper.onDecrease}
          onIncrease={lab.zoomStepper.onIncrease}
        />
      </ControlGrid>
      <StatRow stats={lab.stats} />
      <Reading>{lab.reading}</Reading>
    </>
  )
}
