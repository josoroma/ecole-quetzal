'use client'

import { ChoiceField } from '@/components/controls/choice-field'
import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { FranceMapCanvas } from '@/components/labs/france-map-canvas'
import { useFranceMapLab } from '@/hooks/labs/use-france-map-lab'
import type { LabProps } from '@/lib/labs/types'

/** A simplified map of France: touch to read, or find a city, a river, a relief. */
export const FranceMapLab = ({ spec }: LabProps<'france-map'>) => {
  const lab = useFranceMapLab(spec)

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
        <FranceMapCanvas lab={lab} />
      </LabStage>
      <div className='flex justify-center px-5 pt-4'>
        <ChoiceField
          label={lab.layersLabel}
          options={lab.layers}
          value={lab.layer}
          onChange={lab.onLayer}
        />
      </div>
      <div aria-live='polite' className='px-5 pt-4'>
        {lab.panel ? (
          <div className='rounded-2xl border bg-card px-4 py-3'>
            <p className='font-mono text-xs tracking-wide text-histoire uppercase'>
              {lab.panel.kind}
            </p>
            <p className='font-heading text-lg font-semibold'>
              {lab.panel.title}
            </p>
            <p className='mt-1 text-sm leading-6 text-muted-foreground'>
              {lab.panel.detail}
            </p>
          </div>
        ) : (
          <p className='text-sm text-muted-foreground'>{lab.panelHint}</p>
        )}
      </div>
      <StatRow stats={lab.stats} />
      <Reading>{lab.reading}</Reading>
    </>
  )
}
