'use client'

import { ChoiceField } from '@/components/controls/choice-field'
import { ControlGrid } from '@/components/controls/control-grid'
import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { StepperField } from '@/components/controls/stepper-field'
import { useGearsLab } from '@/hooks/labs/use-gears-lab'
import type { LabProps } from '@/lib/labs/types'
import { cn } from '@/lib/utils'

/** Toothed wheels that mesh: who turns which way, and how fast. */
export const GearsLab = ({ spec }: LabProps<'gears'>) => {
  const lab = useGearsLab(spec)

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
          aria-label={lab.label}
          className='h-auto w-full max-w-xl'
        >
          <g key={lab.trainKey}>
            {lab.gears.map((gear) => (
              <g key={gear.id} transform={gear.transform}>
                <g className='anim-spin-slow' style={gear.spin}>
                  {/* Keeps the box of the group centred on the axle, whatever the teeth. */}
                  <circle r={gear.outer} fill='none' />
                  <path
                    d={gear.path}
                    strokeWidth={1.25}
                    strokeLinejoin='round'
                    className={cn('stroke-foreground/55', gear.tone)}
                  />
                  <path d={gear.mark} className='fill-foreground/85' />
                </g>
                <circle
                  r={gear.hub}
                  strokeWidth={1.25}
                  className='fill-card stroke-foreground/55'
                />
                <text
                  y={4}
                  textAnchor='middle'
                  className='fill-foreground font-mono text-[11px] font-semibold'
                >
                  {gear.teeth}
                </text>
                <path
                  d={gear.arrow}
                  fill='none'
                  strokeWidth={2.5}
                  strokeLinecap='round'
                  className='stroke-foreground/70'
                />
                <polygon
                  points={gear.arrowHead}
                  className='fill-foreground/70'
                />
                <text
                  y={gear.letterY}
                  textAnchor='middle'
                  className='fill-foreground text-[13px] font-semibold'
                >
                  {gear.letter}
                </text>
              </g>
            ))}
          </g>
        </svg>
      </LabStage>
      <div className='flex justify-center px-5 pt-4'>
        <ChoiceField
          label={lab.count.label}
          options={lab.count.options}
          value={lab.count.value}
          onChange={lab.count.onChange}
        />
      </div>
      <ControlGrid className='pt-4'>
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
      </ControlGrid>
      <StatRow stats={lab.stats} />
      <Reading>{lab.reading}</Reading>
    </>
  )
}
