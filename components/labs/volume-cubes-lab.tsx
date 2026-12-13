'use client'

import { AnimatePresence, motion } from 'motion/react'

import { ControlGrid } from '@/components/controls/control-grid'
import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { StepperField } from '@/components/controls/stepper-field'
import { useVolumeCubesLab } from '@/hooks/labs/use-volume-cubes-lab'
import type { LabProps } from '@/lib/labs/types'
import { SPRING } from '@/lib/motion/constants'
import { cn } from '@/lib/utils'

/** A block of 1 cm³ cubes in layers: the volume is the layers times the cubes in one layer. */
export const VolumeCubesLab = ({ spec }: LabProps<'volume-cubes'>) => {
  const lab = useVolumeCubesLab(spec)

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
          role='img'
          aria-label={lab.caption}
          className='h-auto w-full max-w-sm'
        >
          <g transform={lab.origin}>
            {lab.floor.map((tile) => (
              <polygon
                key={tile.key}
                points={tile.points}
                strokeWidth={1}
                strokeLinejoin='round'
                className='fill-muted/50 stroke-foreground/15'
              />
            ))}
            <AnimatePresence initial={false}>
              {lab.layers.map((layer) => (
                <motion.g
                  key={layer.key}
                  initial={{ opacity: 0, y: layer.enterY }}
                  animate={{ opacity: 1, y: layer.y }}
                  exit={{ opacity: 0, y: layer.enterY }}
                  transition={SPRING}
                >
                  <polygon points={layer.backing} className='fill-background' />
                  {layer.faces.map((face) => (
                    <polygon
                      key={face.key}
                      points={face.points}
                      strokeWidth={1}
                      strokeLinejoin='round'
                      className={cn('stroke-background', face.tone)}
                    />
                  ))}
                  <text
                    x={layer.label.x}
                    y={layer.label.y}
                    className='fill-foreground/80 font-mono text-[11px] font-semibold'
                  >
                    {layer.label.text}
                  </text>
                </motion.g>
              ))}
            </AnimatePresence>
            {lab.labels.map((label) => (
              <text
                key={label.key}
                x={label.x}
                y={label.y}
                textAnchor={label.anchor}
                className='fill-foreground font-mono text-[12px] font-semibold'
              >
                {label.text}
              </text>
            ))}
          </g>
        </svg>
      </LabStage>
      <p
        aria-live='polite'
        className='min-h-15 px-5 pt-3 text-sm leading-6 font-medium text-pretty sm:min-h-9'
      >
        {lab.hint}
      </p>
      <ControlGrid className='pt-3'>
        {lab.steppers.map((stepper) => (
          <StepperField
            key={stepper.id}
            label={stepper.label}
            display={stepper.display}
            canDecrease={stepper.canDecrease}
            canIncrease={stepper.canIncrease}
            onDecrease={stepper.onDecrease}
            onIncrease={stepper.onIncrease}
          />
        ))}
        <SliderField
          label={lab.slider.label}
          display={lab.slider.display}
          value={lab.slider.value}
          min={lab.slider.min}
          max={lab.slider.max}
          step={lab.slider.step}
          onChange={lab.slider.onChange}
        />
      </ControlGrid>
      <StatRow stats={lab.stats} />
      <Reading>{lab.reading}</Reading>
    </>
  )
}
