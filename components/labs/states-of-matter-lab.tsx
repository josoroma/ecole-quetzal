'use client'

import { motion } from 'motion/react'

import { ControlGrid } from '@/components/controls/control-grid'
import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { StepperField } from '@/components/controls/stepper-field'
import { StatesOfMatterThermometer } from '@/components/labs/states-of-matter-thermometer'
import { useStatesOfMatterLab } from '@/hooks/labs/use-states-of-matter-lab'
import {
  MATTER_BUBBLES,
  MATTER_RADIUS,
} from '@/lib/labs/states-of-matter/constants'
import type { LabProps } from '@/lib/labs/types'
import { FADE_UP, SPRING_SOFT } from '@/lib/motion/constants'
import { cn } from '@/lib/utils'

/** Water particles in a closed jar: heat or cool them and watch the state change. */
export const StatesOfMatterLab = ({ spec }: LabProps<'states-of-matter'>) => {
  const lab = useStatesOfMatterLab(spec)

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
        <svg viewBox={lab.viewBox} className='h-auto w-full max-w-md'>
          <text
            x={130}
            y={30}
            textAnchor='middle'
            className='fill-foreground text-[15px] font-semibold'
          >
            {lab.stateLabel}
          </text>
          <path
            d='M30 50 V262 Q30 270 38 270 H222 Q230 270 230 262 V50 Z'
            className={cn('transition-[fill] duration-500', lab.jarTone)}
          />
          {lab.isBoiling &&
            MATTER_BUBBLES.map((bubble) => (
              <circle
                key={bubble.key}
                cx={bubble.x}
                cy={bubble.y}
                r={bubble.r}
                fill='none'
                strokeWidth={1.5}
                className={cn('anim-rise stroke-foreground/60', bubble.delay)}
              />
            ))}
          {lab.particles.map((particle) => (
            <motion.g
              key={particle.key}
              initial={false}
              animate={{ x: particle.x, y: particle.y }}
              transition={SPRING_SOFT}
            >
              <motion.circle
                r={MATTER_RADIUS}
                strokeWidth={1.5}
                animate={particle.wiggle}
                transition={particle.loop}
                className='fill-water stroke-background'
              />
            </motion.g>
          ))}
          <path
            d='M30 50 V262 Q30 270 38 270 H222 Q230 270 230 262 V50'
            fill='none'
            strokeWidth={3}
            strokeLinecap='round'
            className='stroke-foreground/60'
          />
          <rect
            x={22}
            y={38}
            width={216}
            height={12}
            rx={4}
            className='fill-stone'
          />
          <rect
            x={40}
            y={275}
            width={180}
            height={9}
            rx={4.5}
            className={cn('transition-[fill] duration-500', lab.plateTone)}
          />
          {lab.change && (
            <motion.g
              key={lab.change.key}
              initial={FADE_UP.initial}
              animate={FADE_UP.animate}
            >
              <text
                x={130}
                y={306}
                textAnchor='middle'
                className='fill-signal text-[13px] font-semibold'
              >
                {lab.change.label}
              </text>
            </motion.g>
          )}
          <StatesOfMatterThermometer thermometer={lab.thermometer} />
        </svg>
      </LabStage>
      <ControlGrid className='pt-4'>
        <SliderField
          label={lab.slider.label}
          display={lab.slider.display}
          value={lab.slider.value}
          min={lab.slider.min}
          max={lab.slider.max}
          step={lab.slider.step}
          onChange={lab.slider.onChange}
        />
        <StepperField
          label={lab.stepper.label}
          display={lab.stepper.display}
          canDecrease={lab.stepper.canDecrease}
          canIncrease={lab.stepper.canIncrease}
          onDecrease={lab.stepper.onDecrease}
          onIncrease={lab.stepper.onIncrease}
        />
      </ControlGrid>
      <StatRow stats={lab.stats} />
      <Reading>{lab.reading}</Reading>
    </>
  )
}
