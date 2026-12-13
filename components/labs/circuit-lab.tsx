'use client'

import { ChoiceField } from '@/components/controls/choice-field'
import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { CircuitBoard } from '@/components/labs/circuit-board'
import { useCircuitLab } from '@/hooks/labs/use-circuit-lab'
import { TRAY_STYLES } from '@/lib/labs/circuit/constants'
import type { LabProps } from '@/lib/labs/types'
import { ITEM_STYLES } from '@/lib/lesson/constants'
import { cn } from '@/lib/utils'

/** A battery, bulbs and wires: closed loops, conductors, series and parallel. */
export const CircuitLab = ({ spec }: LabProps<'circuit'>) => {
  const lab = useCircuitLab(spec)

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
        <CircuitBoard board={lab.board} />
      </LabStage>
      {lab.layouts && (
        <div className='flex justify-center px-5 pt-4'>
          <ChoiceField
            label={lab.layouts.label}
            options={lab.layouts.options}
            value={lab.layouts.value}
            onChange={lab.layouts.onChange}
          />
        </div>
      )}
      {lab.guesses.length > 0 && (
        <div className='flex flex-wrap justify-center gap-3 px-5 pt-4'>
          {lab.guesses.map((choice) => (
            <button
              key={choice.guess}
              type='button'
              onClick={choice.onPick}
              className={cn(
                'min-h-12 rounded-2xl px-5 font-medium ring-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95',
                ITEM_STYLES[choice.state],
              )}
            >
              {choice.label}
            </button>
          ))}
        </div>
      )}
      {lab.tray.length > 0 && (
        <div className='flex flex-wrap justify-center gap-2 px-5 pt-4'>
          {lab.tray.map((chip) => (
            <button
              key={chip.id}
              type='button'
              aria-pressed={chip.tone === 'current'}
              onClick={chip.onPick}
              className={cn(
                'min-h-10 rounded-full px-3.5 text-sm ring-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95',
                TRAY_STYLES[chip.tone],
              )}
            >
              {chip.label}
            </button>
          ))}
        </div>
      )}
      {lab.bins.length > 0 && (
        <dl
          aria-live='polite'
          className='grid gap-x-6 gap-y-2 px-5 pt-4 text-sm sm:grid-cols-2'
        >
          {lab.bins.map((bin) => (
            <div key={bin.id}>
              <dt className='text-xs text-muted-foreground'>{bin.label}</dt>
              <dd className='font-medium'>{bin.names}</dd>
            </div>
          ))}
        </dl>
      )}
      <StatRow stats={lab.stats} />
      <Reading>{lab.reading}</Reading>
    </>
  )
}
