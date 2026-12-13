'use client'

import { ChoiceField } from '@/components/controls/choice-field'
import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { SymmetryFigure } from '@/components/labs/symmetry-figure'
import { Button } from '@/components/ui/button'
import { useSymmetryLab } from '@/hooks/labs/use-symmetry-lab'
import type { LabProps } from '@/lib/labs/types'

/** Colour the mirror image of a figure across an axis, then fold the paper to check. */
export const SymmetryLab = ({ spec }: LabProps<'symmetry'>) => {
  const lab = useSymmetryLab(spec)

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
        <SymmetryFigure view={lab} />
      </LabStage>
      <div className='flex flex-wrap items-center justify-center gap-3 px-5 pt-4'>
        {lab.brush && (
          <ChoiceField
            label={lab.brush.label}
            options={lab.brush.options}
            value={lab.brush.value}
            onChange={lab.brush.onChange}
          />
        )}
        <Button size='lg' onClick={lab.actions.fold.onClick}>
          {lab.actions.fold.label}
        </Button>
        <Button
          size='lg'
          variant='outline'
          disabled={lab.actions.clear.isDisabled}
          onClick={lab.actions.clear.onClick}
        >
          {lab.actions.clear.label}
        </Button>
      </div>
      <StatRow stats={lab.stats} />
      <Reading>{lab.reading}</Reading>
    </>
  )
}
