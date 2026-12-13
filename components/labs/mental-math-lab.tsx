'use client'

import { ChoiceField } from '@/components/controls/choice-field'
import { LabMission } from '@/components/controls/lab-mission'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { MentalPlay } from '@/components/mental/mental-play'
import { useMentalMathLab } from '@/hooks/labs/use-mental-math-lab'
import type { LabProps } from '@/lib/labs/types'

/** Rounds of mental calculation for one skill: a clock the pupil starts, a number pad, a record to beat. */
export const MentalMathLab = ({ spec }: LabProps<'mental-math'>) => {
  const lab = useMentalMathLab(spec)

  return (
    <>
      <LabMission
        text={lab.mission.text}
        doneText={lab.mission.doneText}
        isDone={lab.mission.isDone}
        nextLabel={lab.mission.nextLabel}
        onNext={lab.mission.onNext}
      />
      <MentalPlay round={lab.round} />
      <div className='flex justify-center px-5 pt-4'>
        <ChoiceField
          label={lab.modes.label}
          options={lab.modes.options}
          value={lab.modes.value}
          onChange={lab.modes.onChange}
        />
      </div>
      <StatRow stats={lab.stats} />
      <Reading>{lab.reading}</Reading>
    </>
  )
}
