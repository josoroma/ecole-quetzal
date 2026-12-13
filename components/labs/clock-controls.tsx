'use client'

import { ChoiceField } from '@/components/controls/choice-field'
import { ControlGrid } from '@/components/controls/control-grid'
import { StepperField } from '@/components/controls/stepper-field'
import { Button } from '@/components/ui/button'
import type { ClockControlsProps } from '@/lib/labs/clock/types'
import { ITEM_STYLES } from '@/lib/lesson/constants'
import { cn } from '@/lib/utils'

/** Answers to pick, steppers for the hands, jumps along the time line. */
export const ClockControls = ({ controls }: ClockControlsProps) => (
  <>
    {controls.choices.length > 0 && (
      <div className='grid grid-cols-2 gap-2 px-5 pt-4'>
        {controls.choices.map((choice) => (
          <button
            key={choice.key}
            type='button'
            onClick={choice.onPick}
            className={cn(
              'min-h-11 rounded-2xl px-3 py-2 text-center font-medium ring-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95',
              ITEM_STYLES[choice.state],
            )}
          >
            {choice.label}
          </button>
        ))}
      </div>
    )}
    {controls.steppers.length > 0 && (
      <ControlGrid className='pt-4'>
        {controls.steppers.map((stepper) => (
          <StepperField
            key={stepper.key}
            label={stepper.label}
            display={stepper.display}
            canDecrease
            canIncrease
            onDecrease={stepper.onDecrease}
            onIncrease={stepper.onIncrease}
          />
        ))}
        {controls.half && (
          <ChoiceField
            label={controls.half.label}
            options={controls.half.options}
            value={controls.half.value}
            onChange={controls.half.onChange}
          />
        )}
      </ControlGrid>
    )}
    {controls.jumps.length > 0 && (
      <div className='flex flex-wrap justify-center gap-2 px-5 pt-4'>
        {controls.jumps.map((jump) => (
          <Button
            key={jump.key}
            variant='outline'
            disabled={jump.isDisabled}
            onClick={jump.onPress}
            className='min-h-10 font-mono'
          >
            {jump.label}
          </Button>
        ))}
        {controls.undo && (
          <Button
            variant='ghost'
            disabled={controls.undo.isDisabled}
            onClick={controls.undo.onPress}
            className='min-h-10'
          >
            {controls.undo.label}
          </Button>
        )}
      </div>
    )}
  </>
)
