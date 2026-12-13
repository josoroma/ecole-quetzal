'use client'

import { PrinterIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { Button } from '@/components/ui/button'
import { WritingPanel } from '@/components/writing/writing-panel'
import { tx } from '@/lib/i18n/utils'
import { cn } from '@/lib/utils'
import type { WritingReviewProps } from '@/lib/writing/types'
import { LEVEL_STYLES, WRITING_TEXT } from '@/lib/writing/workshop/constants'

/** Fourth moment, for the adult: how to read, the text, the grid, printing. */
export const WritingReview = ({
  locale,
  text,
  hasText,
  steps,
  grid,
  gridSummary,
  strength,
  priority,
  onPrint,
}: WritingReviewProps) => (
  <div className='flex flex-col gap-5'>
    <WritingPanel
      kind={tx(WRITING_TEXT.adultKind, locale)}
      title={tx(WRITING_TEXT.adultTitle, locale)}
      hint={tx(WRITING_TEXT.adultIntro, locale)}
    >
      <ol className='flex max-w-[66ch] flex-col gap-2.5'>
        {steps.map((step, index) => (
          <li key={step} className='flex gap-3 text-[0.98rem] leading-6'>
            <span className='flex size-7 shrink-0 items-center justify-center rounded-full bg-signal/12 font-mono text-xs text-signal tabular-nums'>
              {index + 1}
            </span>
            <span className='pt-0.5'>{step}</span>
          </li>
        ))}
      </ol>
    </WritingPanel>
    <WritingPanel
      kind={tx(WRITING_TEXT.adultKind, locale)}
      title={tx(WRITING_TEXT.sheetText, locale)}
    >
      {hasText ? (
        <p
          lang='fr'
          className='max-h-96 overflow-y-auto rounded-2xl bg-muted/50 px-4 py-3 text-[1.05rem] leading-8 whitespace-pre-wrap'
        >
          {text}
        </p>
      ) : (
        <p className='text-[0.95rem] leading-6 text-muted-foreground'>
          {tx(WRITING_TEXT.sheetEmpty, locale)}
        </p>
      )}
    </WritingPanel>
    <WritingPanel
      kind={tx(WRITING_TEXT.adultKind, locale)}
      title={tx(WRITING_TEXT.gridTitle, locale)}
      hint={tx(WRITING_TEXT.gridHint, locale)}
    >
      <ul className='flex flex-col gap-3'>
        {grid.map((row) => (
          <li
            key={row.id}
            className='rounded-2xl px-4 py-3 ring-1 ring-foreground/10'
          >
            <p className='leading-6 font-medium'>{row.label}</p>
            <p className='mt-0.5 text-xs text-muted-foreground'>
              {row.pupilLabel}
            </p>
            <div
              role='group'
              aria-label={row.label}
              className='mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4'
            >
              {row.choices.map((choice) => (
                <button
                  key={choice.level}
                  type='button'
                  aria-pressed={choice.isPicked}
                  onClick={choice.onPick}
                  className={cn(
                    'min-h-11 rounded-xl px-2 py-2 text-sm font-medium transition',
                    LEVEL_STYLES[choice.isPicked ? 'picked' : 'idle'],
                  )}
                >
                  {choice.label}
                </button>
              ))}
            </div>
          </li>
        ))}
      </ul>
      <p className='mt-3 font-mono text-sm tabular-nums'>{gridSummary}</p>
      <p className='mt-1 text-sm text-muted-foreground'>
        {tx(WRITING_TEXT.notAMark, locale)}
      </p>
    </WritingPanel>
    <div className='grid gap-3 sm:grid-cols-2'>
      <div className='rounded-2xl bg-good/8 px-4 py-3'>
        <p className='font-mono text-[11px] tracking-widest text-good uppercase'>
          {strength.title}
        </p>
        <p
          className={cn(
            'mt-1 leading-6',
            strength.isFound ? 'font-semibold' : 'text-muted-foreground',
          )}
        >
          {strength.text}
        </p>
      </div>
      <div className='rounded-2xl bg-signal/8 px-4 py-3'>
        <p className='font-mono text-[11px] tracking-widest text-signal uppercase'>
          {priority.title}
        </p>
        <p
          className={cn(
            'mt-1 leading-6',
            priority.isFound ? 'font-semibold' : 'text-muted-foreground',
          )}
        >
          {priority.text}
        </p>
      </div>
    </div>
    <p className='max-w-[66ch] text-sm leading-6 text-muted-foreground'>
      {tx(WRITING_TEXT.highlightsNote, locale)}
    </p>
    <Button
      size='lg'
      variant='outline'
      className='self-start'
      onClick={onPrint}
    >
      <HugeiconsIcon icon={PrinterIcon} strokeWidth={2} />
      {tx(WRITING_TEXT.print, locale)}
    </Button>
  </div>
)
