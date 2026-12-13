'use client'

import { ChoiceField } from '@/components/controls/choice-field'
import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { BodyChips } from '@/components/labs/body-chips'
import { BodyFigure } from '@/components/labs/body-figure'
import { BodyPulse } from '@/components/labs/body-pulse'
import { BodyTourPanel } from '@/components/labs/body-tour-panel'
import { useBodyLab } from '@/hooks/labs/use-body-lab'
import type { LabProps } from '@/lib/labs/types'

/** A schematic body: follow food, air or blood, name the organs, say what each one does. */
export const BodyLab = ({ spec }: LabProps<'body'>) => {
  const lab = useBodyLab(spec)

  return (
    <>
      <LabMission
        text={lab.mission.text}
        doneText={lab.mission.doneText}
        isDone={lab.mission.isDone}
        nextLabel={lab.mission.nextLabel}
        onNext={lab.mission.onNext}
      />
      <div className='flex justify-center px-5 py-3'>
        <ChoiceField
          label={lab.activities.label}
          options={lab.activities.options}
          value={lab.activities.value}
          onChange={lab.activities.onChange}
        />
      </div>
      <LabStage>
        <BodyFigure figure={lab.figure} />
      </LabStage>
      {lab.tour && <BodyTourPanel tour={lab.tour} />}
      {lab.chips.length > 0 && <BodyChips chips={lab.chips} />}
      {lab.pulse && <BodyPulse pulse={lab.pulse} />}
      {lab.stats.length > 0 && <StatRow stats={lab.stats} />}
      <Reading>{lab.reading}</Reading>
    </>
  )
}
