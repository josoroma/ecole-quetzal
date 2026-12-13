'use client'

import { ChoiceField } from '@/components/controls/choice-field'
import { ControlGrid } from '@/components/controls/control-grid'
import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { StepperField } from '@/components/controls/stepper-field'
import { ShapeExplorerFigure } from '@/components/labs/shape-explorer-figure'
import { useShapeExplorerLab } from '@/hooks/labs/use-shape-explorer-lab'
import type { LabProps } from '@/lib/labs/types'
import { cn } from '@/lib/utils'

/** Drag the points of a triangle, a quadrilateral or a circle; the lab names what you made. */
export const ShapeExplorerLab = ({ spec }: LabProps<'shape-explorer'>) => {
  const lab = useShapeExplorerLab(spec)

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
        <ShapeExplorerFigure figure={lab.figure} pointer={lab.pointer} />
        {lab.legend && lab.legend.length > 0 && (
          <ul className='flex flex-wrap justify-center gap-x-4 gap-y-1 pt-2 text-sm'>
            {lab.legend.map((item) => (
              <li key={item.key} className='flex items-center gap-2'>
                <span className={cn('h-1.5 w-5 rounded-full', item.swatch)} />
                {item.text}
              </li>
            ))}
          </ul>
        )}
      </LabStage>
      <div className='flex flex-wrap items-center justify-center gap-3 px-5 pt-4'>
        <ChoiceField
          label={lab.picker.label}
          options={lab.picker.options}
          value={lab.picker.value}
          onChange={lab.picker.onChange}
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
