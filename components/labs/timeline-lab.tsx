'use client'

import { ControlGrid } from '@/components/controls/control-grid'
import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { StepperField } from '@/components/controls/stepper-field'
import { TimelineLine } from '@/components/labs/timeline-line'
import { useTimelineLab } from '@/hooks/labs/use-timeline-lab'
import type { LabProps } from '@/lib/labs/types'
import { ITEM_STYLES } from '@/lib/lesson/constants'
import { cn } from '@/lib/utils'

/** A time line: read its events and periods, or put them back at their date. */
export const TimelineLab = ({ spec }: LabProps<'timeline'>) => {
  const lab = useTimelineLab(spec)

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
        <TimelineLine lab={lab} />
      </LabStage>
      {lab.tray.length > 0 && (
        <div
          role='group'
          aria-label={lab.trayLabel}
          className='flex flex-wrap justify-center gap-2 px-5 pt-4'
        >
          {lab.tray.map((item) => (
            <button
              key={item.key}
              type='button'
              aria-pressed={item.isPicked}
              onClick={item.onPick}
              className={cn(
                'flex min-h-11 flex-col items-center justify-center rounded-2xl px-3.5 py-1.5 text-sm ring-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95',
                ITEM_STYLES[item.state],
              )}
            >
              <span className='font-medium'>{item.label}</span>
              {item.date && (
                <span className='font-mono text-xs text-muted-foreground tabular-nums'>
                  {item.date}
                </span>
              )}
            </button>
          ))}
        </div>
      )}
      {lab.panelHint && (
        <div aria-live='polite' className='px-5 pt-4'>
          {lab.panel ? (
            <div className='rounded-2xl border bg-card px-4 py-3'>
              <p className='font-heading text-lg font-semibold'>
                {lab.panel.title}
              </p>
              <p className='font-mono text-sm text-histoire tabular-nums'>
                {lab.panel.date}
              </p>
              {lab.panel.detail && (
                <p className='mt-1.5 text-sm leading-6 text-muted-foreground'>
                  {lab.panel.detail}
                </p>
              )}
            </div>
          ) : (
            <p className='text-sm text-muted-foreground'>{lab.panelHint}</p>
          )}
        </div>
      )}
      {(lab.zoom || lab.pan) && (
        <ControlGrid className='pt-4'>
          {lab.zoom && (
            <StepperField
              label={lab.zoom.label}
              display={lab.zoom.display}
              canDecrease={lab.zoom.canDecrease}
              canIncrease={lab.zoom.canIncrease}
              onDecrease={lab.zoom.onDecrease}
              onIncrease={lab.zoom.onIncrease}
            />
          )}
          {lab.pan && (
            <SliderField
              label={lab.pan.label}
              display={lab.pan.display}
              value={lab.pan.value}
              min={lab.pan.min}
              max={lab.pan.max}
              step={lab.pan.step}
              onChange={lab.pan.onChange}
            />
          )}
        </ControlGrid>
      )}
      <StatRow stats={lab.stats} />
      <Reading>{lab.reading}</Reading>
    </>
  )
}
