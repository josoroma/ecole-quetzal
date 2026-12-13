'use client'

import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { TimetableBalance } from '@/components/labs/timetable-balance'
import { TimetableGrid } from '@/components/labs/timetable-grid'
import { Button } from '@/components/ui/button'
import { useTimetableLab } from '@/hooks/labs/use-timetable-lab'
import type { LabProps } from '@/lib/labs/types'
import { ITEM_STYLES } from '@/lib/lesson/constants'
import { cn } from '@/lib/utils'

/** A week of study at home: choose a block, tap a slot, and watch the balance of the week. */
export const TimetableLab = ({ spec }: LabProps<'timetable'>) => {
  const lab = useTimetableLab(spec)

  return (
    <>
      <LabMission
        text={lab.mission.text}
        doneText={lab.mission.doneText}
        isDone={lab.mission.isDone}
        nextLabel={lab.mission.nextLabel}
        onNext={lab.mission.onNext}
      />
      <LabStage className='flex-col gap-3'>
        <div
          role='group'
          aria-label={lab.daysLabel}
          className='grid w-full max-w-sm grid-cols-5 gap-1.5 sm:hidden'
        >
          {lab.days.map((day) => (
            <button
              key={day.key}
              type='button'
              aria-pressed={day.isActive}
              aria-label={day.name}
              onClick={day.onPick}
              className={cn(
                'relative flex h-10 items-center justify-center rounded-2xl text-sm ring-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95',
                ITEM_STYLES[day.state],
                day.isActive && 'font-semibold ring-2',
              )}
            >
              {day.label}
              {day.isFlagged && (
                <span className='absolute top-1.5 right-1.5 size-1.5 rounded-full bg-warn' />
              )}
            </button>
          ))}
        </div>
        <TimetableGrid grid={lab.dayGrid} className='max-w-sm sm:hidden' />
        <TimetableGrid
          grid={lab.weekGrid}
          className='hidden max-w-2xl sm:block'
        />
      </LabStage>
      <p
        aria-live='polite'
        className='mx-5 mt-3 rounded-xl border border-warn/35 bg-warn/8 px-3 py-2 text-sm leading-6 empty:hidden'
      >
        {lab.hint}
      </p>
      <div
        role='group'
        aria-label={lab.toolsLabel}
        className='flex flex-wrap gap-2 px-5 pt-4'
      >
        {lab.tools.map((tool) => (
          <button
            key={tool.id}
            type='button'
            aria-pressed={tool.isActive}
            onClick={tool.onPick}
            className={cn(
              'flex h-10 items-center gap-2 rounded-2xl px-3 text-sm ring-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95',
              ITEM_STYLES[tool.state],
              tool.isActive && 'font-semibold ring-2',
            )}
          >
            <span
              className={cn('size-3.5 shrink-0 rounded-[5px]', tool.swatch)}
            />
            {tool.label}
          </button>
        ))}
        <Button
          variant='ghost'
          size='lg'
          disabled={lab.clear.isDisabled}
          onClick={lab.clear.onClear}
        >
          {lab.clear.label}
        </Button>
      </div>
      <div className='flex justify-center px-5 pt-5'>
        <TimetableBalance balance={lab.balance} />
      </div>
      <StatRow stats={lab.stats} />
      <Reading>{lab.reading}</Reading>
    </>
  )
}
