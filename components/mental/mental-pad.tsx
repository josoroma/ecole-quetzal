'use client'

import { Eraser01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { Button } from '@/components/ui/button'
import type { MentalPadProps } from '@/lib/mental/types'
import { cn } from '@/lib/utils'

/**
 * The number pad with its decimal comma. Until the pupil starts the round the
 * keys are dimmed and the start button sits over them, where the fingers will be.
 */
export const MentalPad = ({ pad }: MentalPadProps) => (
  <div data-mental-pad className='relative w-full max-w-xs'>
    <div
      aria-hidden={pad.isLocked}
      className={cn(
        'grid grid-cols-3 gap-1.5 transition-opacity duration-300',
        pad.isLocked && 'opacity-20',
      )}
    >
      {pad.buttons.map((button) => (
        <button
          key={button.key}
          type='button'
          aria-label={button.ariaLabel}
          disabled={pad.isLocked}
          onClick={button.onPress}
          className='flex h-11 touch-manipulation items-center justify-center rounded-2xl bg-card font-mono text-xl font-medium ring-1 ring-foreground/12 transition-all outline-none select-none hover:ring-foreground/30 focus-visible:ring-2 focus-visible:ring-ring active:scale-95 active:bg-maths/15 sm:h-12'
        >
          {button.key === 'effacer' ? (
            <HugeiconsIcon
              icon={Eraser01Icon}
              strokeWidth={2}
              className='size-5'
            />
          ) : (
            button.label
          )}
        </button>
      ))}
      <button
        type='button'
        disabled={pad.isLocked}
        onClick={pad.onSkip}
        className='flex h-11 touch-manipulation items-center justify-center rounded-2xl bg-muted text-sm font-medium text-muted-foreground transition-all outline-none select-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring active:scale-95 sm:h-12'
      >
        {pad.skipLabel}
      </button>
      <button
        type='button'
        aria-label={pad.okAriaLabel}
        disabled={!pad.canValidate}
        onClick={pad.onValidate}
        className='col-span-2 flex h-11 touch-manipulation items-center justify-center rounded-2xl bg-primary text-lg font-semibold text-primary-foreground transition-all outline-none select-none hover:bg-primary/85 focus-visible:ring-2 focus-visible:ring-ring active:scale-95 disabled:opacity-45 sm:h-12'
      >
        {pad.okLabel}
      </button>
    </div>
    {pad.isLocked && (
      <div className='absolute inset-0 flex items-center justify-center'>
        <Button
          size='lg'
          onClick={pad.onStart}
          className='h-14 px-7 text-base shadow-md'
        >
          {pad.startLabel}
        </Button>
      </div>
    )}
  </div>
)
