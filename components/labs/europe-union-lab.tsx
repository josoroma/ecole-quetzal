'use client'

import { ChoiceField } from '@/components/controls/choice-field'
import { ControlGrid } from '@/components/controls/control-grid'
import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { EuropeUnionMap } from '@/components/labs/europe-union-map'
import { useEuropeUnionLab } from '@/hooks/labs/use-europe-union-lab'
import type { LabProps } from '@/lib/labs/types'
import { cn } from '@/lib/utils'

/** The European Union as a tile map: slide through the years and watch the members light up. */
export const EuropeUnionLab = ({ spec }: LabProps<'europe-union'>) => {
  const lab = useEuropeUnionLab(spec)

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
        <EuropeUnionMap lab={lab} />
      </LabStage>
      <p className='px-5 pt-3 text-xs leading-5 text-muted-foreground'>
        {lab.legend}
      </p>
      <ControlGrid className='pt-3'>
        <SliderField
          label={lab.slider.label}
          display={lab.slider.display}
          value={lab.slider.value}
          min={lab.slider.min}
          max={lab.slider.max}
          step={lab.slider.step}
          onChange={lab.slider.onChange}
        />
        <ChoiceField
          label={lab.layer.label}
          options={lab.layer.options}
          value={lab.layer.value}
          onChange={lab.layer.onChange}
        />
      </ControlGrid>
      <div className='flex flex-wrap justify-center gap-1.5 px-5 pt-3'>
        {lab.jumps.map((jump) => (
          <button
            key={jump.year}
            type='button'
            aria-pressed={jump.isActive}
            onClick={jump.onPick}
            className={cn(
              'min-h-9 rounded-full px-3 font-mono text-sm tabular-nums ring-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95',
              jump.isActive
                ? 'bg-histoire/15 text-foreground ring-histoire'
                : 'text-muted-foreground ring-border hover:bg-muted/60',
            )}
          >
            {jump.year}
          </button>
        ))}
      </div>
      <div aria-live='polite' className='px-5 pt-4'>
        {lab.panel ? (
          <div className='rounded-2xl border bg-card px-4 py-3'>
            <p className='font-heading text-lg font-semibold'>
              {lab.panel.title}
            </p>
            <dl className='mt-1.5 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm'>
              {lab.panel.facts.map((fact) => (
                <div key={fact.label} className='contents'>
                  <dt className='text-muted-foreground'>{fact.label}</dt>
                  <dd className='font-medium'>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : (
          <p className='text-sm text-muted-foreground'>{lab.panelHint}</p>
        )}
      </div>
      <StatRow stats={lab.stats} className='pt-4' />
      <Reading>{lab.reading}</Reading>
    </>
  )
}
