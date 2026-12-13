'use client'

import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { Button } from '@/components/ui/button'
import { useDecimalGridLab } from '@/hooks/labs/use-decimal-grid-lab'
import {
  CELL,
  GRID_SIDE,
  GRID_X,
  GRID_Y,
} from '@/lib/labs/decimal-grid/constants'
import type { LabProps } from '@/lib/labs/types'
import { cn } from '@/lib/utils'

/** The square of hundredths: tap, drag or pick a row to colour. */
export const DecimalGridLab = ({ spec }: LabProps<'decimal-grid'>) => {
  const lab = useDecimalGridLab(spec)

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
        <svg
          viewBox={lab.viewBox}
          onPointerDown={lab.onPointerDown}
          onPointerMove={lab.onPointerMove}
          onPointerUp={lab.onPointerUp}
          onPointerCancel={lab.onPointerUp}
          className='h-auto w-full max-w-sm touch-none select-none'
        >
          {lab.rows.map((row) => (
            <g
              key={row.key}
              role='button'
              tabIndex={0}
              aria-label={row.label}
              onClick={row.onToggle}
              onKeyDown={row.onKeyDown}
              className='cursor-pointer outline-none [&:focus-visible>rect]:stroke-ring [&:focus-visible>rect]:stroke-[3px]'
            >
              <rect
                x={6}
                y={row.y + 3}
                width={22}
                height={CELL - 6}
                rx={6}
                strokeWidth={1.5}
                className={cn(
                  'stroke-foreground/30 transition-[fill] duration-300',
                  row.isFull ? 'fill-maths' : 'fill-muted/60',
                )}
              />
              <path
                d={`M 12 ${row.y + CELL / 2} H 22 M 19 ${row.y + CELL / 2 - 4} L 23 ${row.y + CELL / 2} L 19 ${row.y + CELL / 2 + 4}`}
                fill='none'
                strokeWidth={2}
                strokeLinecap='round'
                strokeLinejoin='round'
                className={cn(
                  'pointer-events-none',
                  row.isFull ? 'stroke-background' : 'stroke-foreground/60',
                )}
              />
            </g>
          ))}
          {lab.cells.map((cell) => (
            <rect
              key={cell.key}
              x={cell.x + 1}
              y={cell.y + 1}
              width={CELL - 2}
              height={CELL - 2}
              rx={3}
              role='button'
              tabIndex={0}
              aria-label={cell.label}
              aria-pressed={cell.isFilled}
              onKeyDown={cell.onKeyDown}
              strokeWidth={1}
              className={cn(
                'cursor-pointer stroke-foreground/25 transition-[fill] duration-200 outline-none focus-visible:stroke-ring focus-visible:stroke-[3px]',
                cell.isFilled ? 'fill-maths' : 'fill-muted/50',
              )}
            />
          ))}
          <rect
            x={GRID_X}
            y={GRID_Y}
            width={GRID_SIDE}
            height={GRID_SIDE}
            rx={4}
            fill='none'
            strokeWidth={2.5}
            className='pointer-events-none stroke-foreground/80'
          />
        </svg>
      </LabStage>
      <div className='flex justify-center px-5 pt-4'>
        <Button
          variant='ghost'
          size='sm'
          disabled={lab.clear.isDisabled}
          onClick={lab.clear.onClear}
        >
          {lab.clear.label}
        </Button>
      </div>
      <StatRow stats={lab.stats} />
      <Reading>{lab.reading}</Reading>
    </>
  )
}
