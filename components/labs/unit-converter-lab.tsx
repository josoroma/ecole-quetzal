'use client'

import { ChoiceField } from '@/components/controls/choice-field'
import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { UnitConverterChart } from '@/components/labs/unit-converter-chart'
import { useUnitConverterLab } from '@/hooks/labs/use-unit-converter-lab'
import type { LabProps } from '@/lib/labs/types'

/** The conversion chart: type a measure, choose its unit, then bring the comma to the unit wanted. */
export const UnitConverterLab = ({ spec }: LabProps<'unit-converter'>) => {
  const lab = useUnitConverterLab(spec)

  return (
    <>
      <LabMission
        text={lab.mission.text}
        doneText={lab.mission.doneText}
        isDone={lab.mission.isDone}
        nextLabel={lab.mission.nextLabel}
        onNext={lab.mission.onNext}
      />
      <div className='grid gap-x-8 gap-y-4 px-5 py-4 sm:grid-cols-[minmax(0,12rem)_minmax(0,1fr)]'>
        <label className='flex flex-col gap-2'>
          <span className='text-sm text-muted-foreground'>
            {lab.input.label}
          </span>
          <input
            type='text'
            inputMode='decimal'
            autoComplete='off'
            value={lab.input.value}
            placeholder={lab.input.placeholder}
            onChange={lab.input.onChange}
            className='h-11 w-full rounded-2xl border bg-background px-4 font-mono text-lg tabular-nums transition-colors outline-none placeholder:font-sans placeholder:text-sm placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 dark:bg-input/30'
          />
        </label>
        <div className='flex min-w-0 flex-col gap-2'>
          <span className='text-sm text-muted-foreground'>
            {lab.from.label}
          </span>
          <ChoiceField
            label={lab.from.label}
            options={lab.from.options}
            value={lab.from.value}
            onChange={lab.from.onChange}
          />
        </div>
      </div>
      <LabStage>
        <UnitConverterChart chart={lab.chart} />
      </LabStage>
      <div className='flex min-w-0 flex-col gap-2 px-5 pt-4'>
        <span className='text-sm text-muted-foreground'>{lab.to.label}</span>
        <ChoiceField
          label={lab.to.label}
          options={lab.to.options}
          value={lab.to.value}
          onChange={lab.to.onChange}
        />
      </div>
      <StatRow stats={lab.stats} />
      <Reading>{lab.reading}</Reading>
    </>
  )
}
