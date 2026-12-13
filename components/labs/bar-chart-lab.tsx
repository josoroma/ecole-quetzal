'use client'

import { ControlGrid } from '@/components/controls/control-grid'
import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { StepperField } from '@/components/controls/stepper-field'
import { BarChartPlot } from '@/components/labs/bar-chart-plot'
import { BarChartTable } from '@/components/labs/bar-chart-table'
import { useBarChartLab } from '@/hooks/labs/use-bar-chart-lab'
import type { LabProps } from '@/lib/labs/types'
import { ITEM_STYLES } from '@/lib/lesson/constants'
import { cn } from '@/lib/utils'

/** A table and its bar chart: build the chart, then answer questions about it. */
export const BarChartLab = ({ spec }: LabProps<'bar-chart'>) => {
  const lab = useBarChartLab(spec)

  return (
    <>
      <LabMission
        text={lab.mission.text}
        doneText={lab.mission.doneText}
        isDone={lab.mission.isDone}
        nextLabel={lab.mission.nextLabel}
        onNext={lab.mission.onNext}
      />
      <BarChartTable table={lab.table} />
      <LabStage className='mt-4'>
        <BarChartPlot plot={lab.plot} />
      </LabStage>
      {lab.stepper && (
        <ControlGrid className='pt-4'>
          <StepperField
            label={lab.stepper.label}
            display={lab.stepper.display}
            canDecrease={lab.stepper.canDecrease}
            canIncrease={lab.stepper.canIncrease}
            onDecrease={lab.stepper.onDecrease}
            onIncrease={lab.stepper.onIncrease}
          />
        </ControlGrid>
      )}
      {lab.choices.length > 0 && (
        <div className='grid grid-cols-2 gap-2 px-5 pt-4'>
          {lab.choices.map((choice) => (
            <button
              key={choice.key}
              type='button'
              onClick={choice.onPick}
              className={cn(
                'min-h-11 rounded-2xl px-3 py-2 text-center font-medium ring-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95',
                ITEM_STYLES[choice.state],
              )}
            >
              {choice.label}
            </button>
          ))}
        </div>
      )}
      <StatRow stats={lab.stats} />
      <Reading>{lab.reading}</Reading>
    </>
  )
}
