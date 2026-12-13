'use client'

import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { PlaceValueChart } from '@/components/labs/place-value-chart'
import { usePlaceValueLab } from '@/hooks/labs/use-place-value-lab'
import type { LabProps } from '@/lib/labs/types'
import { ITEM_STYLES } from '@/lib/lesson/constants'
import { cn } from '@/lib/utils'

/** The place-value chart: counters in columns, from the millions to the thousandths. */
export const PlaceValueLab = ({ spec }: LabProps<'place-value'>) => {
  const lab = usePlaceValueLab(spec)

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
        <PlaceValueChart chart={lab.chart} />
      </LabStage>
      {lab.choices.length > 0 && (
        <div className='flex flex-wrap justify-center gap-3 px-5 pt-4'>
          {lab.choices.map((choice) => (
            <button
              key={choice.key}
              type='button'
              onClick={choice.onPick}
              className={cn(
                'flex h-12 min-w-16 items-center justify-center rounded-2xl px-4 font-mono text-lg ring-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95',
                ITEM_STYLES[choice.state],
              )}
            >
              {choice.label}
            </button>
          ))}
        </div>
      )}
      <dl aria-live='polite' className='grid gap-y-3 px-5 py-4'>
        {lab.lines.map((line) => (
          <div key={line.id}>
            <dt className='text-xs text-muted-foreground'>{line.label}</dt>
            <dd lang={line.lang} className={cn('mt-0.5', line.style)}>
              {line.value}
            </dd>
          </div>
        ))}
      </dl>
      <Reading>{lab.reading}</Reading>
    </>
  )
}
