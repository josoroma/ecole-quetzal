'use client'

import { SliderField } from '@/components/controls/slider-field'
import { StepperField } from '@/components/controls/stepper-field'
import { Button } from '@/components/ui/button'
import type { BodyPulseProps } from '@/lib/labs/body/types'

/** The pulse counter: a ring that empties in fifteen seconds, then the count and its product. */
export const BodyPulse = ({ pulse }: BodyPulseProps) => (
  <div className='flex flex-col items-center gap-4 px-5 pt-4'>
    <div className='relative size-32'>
      <svg viewBox='0 0 120 120' className='size-full' aria-hidden>
        <circle
          cx={60}
          cy={60}
          r={pulse.ring.radius}
          fill='none'
          strokeWidth={8}
          className='stroke-muted'
        />
        <circle
          cx={60}
          cy={60}
          r={pulse.ring.radius}
          fill='none'
          strokeWidth={8}
          strokeLinecap='round'
          strokeDasharray={pulse.ring.length}
          strokeDashoffset={pulse.ring.offset}
          className='origin-center -rotate-90 stroke-signal transition-[stroke-dashoffset] duration-1000 ease-linear [transform-box:fill-box]'
        />
      </svg>
      <div className='absolute inset-0 flex flex-col items-center justify-center'>
        <span className='font-mono text-4xl tabular-nums'>{pulse.seconds}</span>
        <span className='text-xs text-muted-foreground'>
          {pulse.secondsLabel}
        </span>
      </div>
    </div>
    <p className='max-w-md text-center text-sm leading-6 text-muted-foreground'>
      {pulse.prompt}
    </p>
    {(pulse.phase === 'ready' || pulse.phase === 'done') && (
      <Button size='lg' onClick={pulse.onStart}>
        {pulse.startLabel}
      </Button>
    )}
    {pulse.phase === 'counting' && (
      <Button variant='outline' size='lg' onClick={pulse.onStop}>
        {pulse.stopLabel}
      </Button>
    )}
    {pulse.phase === 'entering' && (
      <div className='flex w-full max-w-sm flex-col gap-4'>
        <StepperField
          label={pulse.stepper.label}
          display={pulse.stepper.display}
          canDecrease={pulse.stepper.canDecrease}
          canIncrease={pulse.stepper.canIncrease}
          onDecrease={pulse.stepper.onDecrease}
          onIncrease={pulse.stepper.onIncrease}
        />
        <SliderField
          label={pulse.slider.label}
          display={pulse.slider.display}
          value={pulse.slider.value}
          min={pulse.slider.min}
          max={pulse.slider.max}
          step={pulse.slider.step}
          onChange={pulse.slider.onChange}
        />
      </div>
    )}
    {pulse.result && (
      <p
        aria-live='polite'
        className='font-mono text-2xl font-semibold tabular-nums'
      >
        {pulse.result}
      </p>
    )}
    {pulse.phase === 'entering' && (
      <Button size='lg' onClick={pulse.onConfirm}>
        {pulse.confirmLabel}
      </Button>
    )}
  </div>
)
