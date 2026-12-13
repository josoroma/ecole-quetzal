'use client'

import { ControlGrid } from '@/components/controls/control-grid'
import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { StepperField } from '@/components/controls/stepper-field'
import { MemoryCurveChart } from '@/components/labs/memory-curve-chart'
import { Button } from '@/components/ui/button'
import { useMemoryCurveLab } from '@/hooks/labs/use-memory-curve-lab'
import type { LabProps } from '@/lib/labs/types'
import { ITEM_STYLES } from '@/lib/lesson/constants'
import { cn } from '@/lib/utils'

/** A simplified forgetting curve: place reviews on the days and keep the curve above the line. */
export const MemoryCurveLab = ({ spec }: LabProps<'memory-curve'>) => {
  const lab = useMemoryCurveLab(spec)

  return (
    <>
      <LabMission
        text={lab.mission.text}
        doneText={lab.mission.doneText}
        isDone={lab.mission.isDone}
        nextLabel={lab.mission.nextLabel}
        onNext={lab.mission.onNext}
      />
      <LabStage className='flex-col gap-2'>
        <MemoryCurveChart chart={lab.chart} />
        <ul className='flex flex-wrap justify-center gap-x-5 gap-y-1 text-xs text-muted-foreground'>
          {lab.legend.map((item) => (
            <li key={item.id} className='flex items-center gap-2'>
              <span className={item.swatch} />
              {item.label}
            </li>
          ))}
        </ul>
        <p className='text-center text-xs text-muted-foreground'>
          {lab.caption}
        </p>
      </LabStage>
      <p
        aria-live='polite'
        className='mx-5 mt-3 rounded-xl border border-warn/35 bg-warn/8 px-3 py-2 text-sm leading-6 empty:hidden'
      >
        {lab.hint}
      </p>
      <div
        role='group'
        aria-label={lab.chipsLabel}
        className='flex flex-wrap items-center gap-2 px-5 pt-4'
      >
        {lab.chips.map((chip) => (
          <button
            key={chip.key}
            type='button'
            aria-pressed={chip.isSelected}
            aria-label={chip.ariaLabel}
            onClick={chip.onSelect}
            className={cn(
              'flex h-10 items-center gap-2 rounded-2xl pr-3 pl-2 text-sm ring-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95',
              ITEM_STYLES[chip.state],
              chip.isSelected && 'font-semibold ring-2',
            )}
          >
            <span className='flex size-5 shrink-0 items-center justify-center rounded-full bg-good text-xs font-bold text-background'>
              {chip.index}
            </span>
            {chip.label}
          </button>
        ))}
        {lab.spares.map((spare) => (
          <span
            key={spare.key}
            aria-hidden
            className='flex h-10 w-14 items-center justify-center rounded-2xl border border-dashed border-foreground/25 text-muted-foreground'
          >
            +
          </span>
        ))}
      </div>
      <ControlGrid className='pt-4'>
        {lab.stepper ? (
          <StepperField
            label={lab.stepper.label}
            display={lab.stepper.display}
            canDecrease={lab.stepper.canDecrease}
            canIncrease={lab.stepper.canIncrease}
            onDecrease={lab.stepper.onDecrease}
            onIncrease={lab.stepper.onIncrease}
          />
        ) : (
          <p className='text-sm leading-6 text-muted-foreground'>{lab.tip}</p>
        )}
        <div className='flex flex-wrap items-center gap-2'>
          {lab.remove && (
            <Button variant='outline' size='lg' onClick={lab.remove.onRemove}>
              {lab.remove.label}
            </Button>
          )}
          <Button
            variant='ghost'
            size='lg'
            disabled={lab.clear.isDisabled}
            onClick={lab.clear.onClear}
          >
            {lab.clear.label}
          </Button>
        </div>
      </ControlGrid>
      <StatRow stats={lab.stats} />
      <Reading>{lab.reading}</Reading>
    </>
  )
}
