'use client'

import { ChoiceField } from '@/components/controls/choice-field'
import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { EarthSunDay } from '@/components/labs/earth-sun-day'
import { EarthSunSeasons } from '@/components/labs/earth-sun-seasons'
import { useEarthSunLab } from '@/hooks/labs/use-earth-sun-lab'
import type { LabProps } from '@/lib/labs/types'

/** The Earth and the Sun: day and night from the turn, seasons from the tilt of the axis. */
export const EarthSunLab = ({ spec }: LabProps<'earth-sun'>) => {
  const lab = useEarthSunLab(spec)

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
        {lab.mode === 'jour-nuit' ? (
          <EarthSunDay day={lab.day} />
        ) : (
          <EarthSunSeasons seasons={lab.seasons} />
        )}
      </LabStage>
      <div className='flex flex-col gap-4 px-5 pt-4'>
        <SliderField
          label={lab.slider.label}
          display={lab.slider.display}
          value={lab.slider.value}
          min={lab.slider.min}
          max={lab.slider.max}
          step={lab.slider.step}
          onChange={lab.slider.onChange}
        />
        <div className='flex justify-center'>
          <ChoiceField
            label={lab.speeds.label}
            options={lab.speeds.options}
            value={lab.speeds.value}
            onChange={lab.speeds.onChange}
          />
        </div>
      </div>
      <StatRow stats={lab.stats} />
      <Reading>{lab.reading}</Reading>
    </>
  )
}
