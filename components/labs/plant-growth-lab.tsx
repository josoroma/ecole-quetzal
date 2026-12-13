'use client'

import { ChoiceField } from '@/components/controls/choice-field'
import { ControlGrid } from '@/components/controls/control-grid'
import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { PlantGrowthPot } from '@/components/labs/plant-growth-pot'
import { usePlantGrowthLab } from '@/hooks/labs/use-plant-growth-lab'
import type { LabProps } from '@/lib/labs/types'

/** A bean in two pots: change one setting and compare with the witness. */
export const PlantGrowthLab = ({ spec }: LabProps<'plant-growth'>) => {
  const lab = usePlantGrowthLab(spec)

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
        <svg viewBox={lab.viewBox} className='h-auto w-full max-w-md'>
          {lab.pots.map((pot) => (
            <PlantGrowthPot key={pot.id} pot={pot} />
          ))}
        </svg>
      </LabStage>
      <ControlGrid className='pt-4'>
        <SliderField
          label={lab.days.label}
          display={lab.days.display}
          value={lab.days.value}
          min={lab.days.min}
          max={lab.days.max}
          step={lab.days.step}
          onChange={lab.days.onChange}
        />
        <div className='flex flex-col gap-1.5'>
          <span className='text-sm text-muted-foreground'>
            {lab.potChoice.label}
          </span>
          <ChoiceField
            label={lab.potChoice.label}
            options={lab.potChoice.options}
            value={lab.potChoice.value}
            onChange={lab.potChoice.onChange}
          />
        </div>
        {lab.controls.map((control) => (
          <div key={control.factor} className='flex flex-col gap-1.5'>
            <span className='text-sm text-muted-foreground'>
              {control.label}
            </span>
            <ChoiceField
              label={control.label}
              options={control.options}
              value={control.value}
              onChange={control.onChange}
            />
          </div>
        ))}
      </ControlGrid>
      <StatRow stats={lab.stats} />
      <Reading>{lab.reading}</Reading>
    </>
  )
}
