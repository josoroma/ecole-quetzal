'use client'

import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { WorldMapCanvas } from '@/components/labs/world-map-canvas'
import { useWorldMapLab } from '@/hooks/labs/use-world-map-lab'
import type { LabProps } from '@/lib/labs/types'
import { cn } from '@/lib/utils'

/** A simplified world map: touch to read, or find a continent or an ocean. */
export const WorldMapLab = ({ spec }: LabProps<'world-map'>) => {
  const lab = useWorldMapLab(spec)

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
        <WorldMapCanvas lab={lab} />
      </LabStage>
      {lab.chips.length > 0 && (
        <div
          role='group'
          aria-label={lab.chipsLabel}
          className='flex flex-wrap justify-center gap-2 px-5 pt-4'
        >
          {lab.chips.map((chip) => (
            <button
              key={chip.key}
              type='button'
              aria-pressed={chip.isPicked}
              onClick={chip.onPick}
              className={cn(
                'min-h-11 rounded-2xl px-3.5 py-1.5 text-sm ring-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95',
                chip.isPicked
                  ? 'bg-sun/20 ring-sun'
                  : 'bg-card ring-foreground/15',
              )}
            >
              {chip.label}
            </button>
          ))}
        </div>
      )}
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
