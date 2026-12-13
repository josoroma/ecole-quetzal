'use client'

import { HugeiconsIcon } from '@hugeicons/react'

import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { RobotGrid } from '@/components/labs/robot-grid'
import { RobotProgram } from '@/components/labs/robot-program'
import { Button } from '@/components/ui/button'
import { useRobotLab } from '@/hooks/labs/use-robot-lab'
import type { LabProps } from '@/lib/labs/types'

/** A robot on a grid: build a program of blocks and run it to the star. */
export const RobotLab = ({ spec }: LabProps<'robot'>) => {
  const lab = useRobotLab(spec)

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
        <RobotGrid grid={lab.grid} />
      </LabStage>
      <div className='flex flex-wrap justify-center gap-2 px-5 pt-4'>
        {lab.controls.map((control) => (
          <Button
            key={control.id}
            variant={control.variant}
            disabled={control.isDisabled}
            onClick={control.onClick}
          >
            <HugeiconsIcon icon={control.icon} strokeWidth={2} />
            {control.label}
          </Button>
        ))}
      </div>
      <RobotProgram program={lab.program} />
      <StatRow stats={lab.stats} />
      <Reading>{lab.reading}</Reading>
    </>
  )
}
