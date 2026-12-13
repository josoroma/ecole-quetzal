'use client'

import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { ClockControls } from '@/components/labs/clock-controls'
import { ClockDisplay } from '@/components/labs/clock-display'
import { ClockFace } from '@/components/labs/clock-face'
import { ClockTimeline } from '@/components/labs/clock-timeline'
import { useClockLab } from '@/hooks/labs/use-clock-lab'
import type { LabProps } from '@/lib/labs/types'
import { cn } from '@/lib/utils'

/** A clock to set, to read, or to measure a duration on a time line. */
export const ClockLab = ({ spec }: LabProps<'clock'>) => {
  const lab = useClockLab(spec)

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
          className={cn('h-auto w-full', lab.stageClass)}
        >
          <ClockFace face={lab.face} />
          <ClockDisplay display={lab.display} />
          {lab.line && <ClockTimeline line={lab.line} />}
        </svg>
      </LabStage>
      {lab.words && (
        <p
          aria-live='polite'
          className='px-5 pt-4 text-center font-heading text-xl font-semibold'
        >
          {lab.words.text}
          {lab.words.period !== '' && (
            <span className='ml-2 text-base font-normal text-muted-foreground'>
              {lab.words.period}
            </span>
          )}
        </p>
      )}
      <ClockControls controls={lab.controls} />
      {lab.stats.length > 0 && <StatRow stats={lab.stats} />}
      <Reading>{lab.reading}</Reading>
    </>
  )
}
