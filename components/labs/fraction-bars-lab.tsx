'use client'

import { ControlGrid } from '@/components/controls/control-grid'
import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { StepperField } from '@/components/controls/stepper-field'
import { useFractionBarsLab } from '@/hooks/labs/use-fraction-bars-lab'
import { keyActivate } from '@/lib/controls/utils'
import { BAR_HEIGHT } from '@/lib/labs/fraction-bars/constants'
import type { LabProps } from '@/lib/labs/types'
import { ITEM_STYLES } from '@/lib/lesson/constants'
import { cn } from '@/lib/utils'

/** Bars cut into equal parts: build, compare, find an equal fraction, add. */
export const FractionBarsLab = ({ spec }: LabProps<'fraction-bars'>) => {
  const lab = useFractionBarsLab(spec)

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
        <svg viewBox={lab.viewBox} className='h-auto w-full max-w-2xl'>
          {lab.bars.map((bar) => (
            <g key={bar.id}>
              <text
                x={12}
                y={bar.y - 9}
                className='fill-foreground font-mono text-[15px] font-semibold'
              >
                {bar.label}
              </text>
              {bar.cells.map((cell) => (
                <rect
                  key={cell.key}
                  x={cell.x}
                  y={bar.y}
                  width={cell.width}
                  height={BAR_HEIGHT}
                  strokeWidth={1.25}
                  role={cell.onToggle ? 'button' : undefined}
                  tabIndex={cell.onToggle ? 0 : undefined}
                  aria-label={cell.onToggle ? `${cell.index + 1}` : undefined}
                  onClick={cell.onToggle}
                  onKeyDown={keyActivate(cell.onToggle)}
                  className={cn(
                    'stroke-foreground/45 transition-[fill] duration-300 outline-none',
                    cell.isFilled ? bar.tone : 'fill-muted/50',
                    cell.onToggle &&
                      'cursor-pointer focus-visible:stroke-ring focus-visible:stroke-[3px]',
                    cell.onToggle && !cell.isFilled && 'hover:fill-maths/30',
                  )}
                />
              ))}
              {bar.wholes.map((whole) => (
                <rect
                  key={whole.key}
                  x={whole.x}
                  y={bar.y}
                  width={whole.width}
                  height={BAR_HEIGHT}
                  rx={3}
                  fill='none'
                  strokeWidth={2.5}
                  className='pointer-events-none stroke-foreground/80'
                />
              ))}
            </g>
          ))}
        </svg>
      </LabStage>
      {lab.signs.length > 0 && (
        <div className='flex justify-center gap-3 px-5 pt-4'>
          {lab.signs.map((choice) => (
            <button
              key={choice.sign}
              type='button'
              onClick={choice.onPick}
              className={cn(
                'flex size-14 items-center justify-center rounded-2xl font-mono text-2xl ring-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95',
                ITEM_STYLES[choice.state],
              )}
            >
              {choice.sign}
            </button>
          ))}
        </div>
      )}
      {(lab.stepper || lab.slider) && (
        <ControlGrid className='pt-4'>
          {lab.stepper && (
            <StepperField
              label={lab.stepper.label}
              display={lab.stepper.display}
              canDecrease={lab.stepper.canDecrease}
              canIncrease={lab.stepper.canIncrease}
              onDecrease={lab.stepper.onDecrease}
              onIncrease={lab.stepper.onIncrease}
            />
          )}
          {lab.slider && (
            <SliderField
              label={lab.slider.label}
              display={lab.slider.display}
              value={lab.slider.value}
              min={lab.slider.min}
              max={lab.slider.max}
              step={lab.slider.step}
              onChange={lab.slider.onChange}
            />
          )}
        </ControlGrid>
      )}
      {lab.stats.length > 0 && <StatRow stats={lab.stats} />}
      <Reading>{lab.reading}</Reading>
    </>
  )
}
