'use client'

import { ChoiceField } from '@/components/controls/choice-field'
import { ControlGrid } from '@/components/controls/control-grid'
import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { StepperField } from '@/components/controls/stepper-field'
import { AreaGridDrawing } from '@/components/labs/area-grid-drawing'
import { useAreaGridLab } from '@/hooks/labs/use-area-grid-lab'
import type { LabProps } from '@/lib/labs/types'

/** A square grid, 1 square = 1 cm²: a rectangle, half of it as a triangle, or an L-shape cut in two. */
export const AreaGridLab = ({ spec }: LabProps<'area-grid'>) => {
  const lab = useAreaGridLab(spec)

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
        <AreaGridDrawing view={lab} />
      </LabStage>
      <p
        aria-live='polite'
        className='min-h-15 px-5 pt-3 text-sm leading-6 font-medium text-pretty sm:min-h-9'
      >
        {lab.hint}
      </p>
      {lab.cutChoice && (
        <div className='flex justify-center px-5 pt-2'>
          <ChoiceField
            label={lab.cutChoice.label}
            options={lab.cutChoice.options}
            value={lab.cutChoice.value}
            onChange={lab.cutChoice.onChange}
          />
        </div>
      )}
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
      </ControlGrid>
      <StatRow stats={lab.stats} />
      <Reading>{lab.reading}</Reading>
    </>
  )
}
