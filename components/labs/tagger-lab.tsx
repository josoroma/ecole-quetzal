'use client'

import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { Button } from '@/components/ui/button'
import { useTaggerLab } from '@/hooks/labs/use-tagger-lab'
import {
  STEP_STYLES,
  TOKEN_MARK_SIGNS,
  TOKEN_MARK_STYLES,
  TOKEN_SIGN_STYLES,
} from '@/lib/labs/tagger/constants'
import type { LabProps } from '@/lib/labs/types'
import { cn } from '@/lib/utils'

/** A sentence whose words take a label: word classes or functions. */
export const TaggerLab = ({ spec }: LabProps<'tagger'>) => {
  const lab = useTaggerLab(spec)

  return (
    <>
      <LabMission
        text={lab.mission.text}
        doneText={lab.mission.doneText}
        isDone={lab.mission.isDone}
        nextLabel={lab.mission.nextLabel}
        onNext={lab.mission.onNext}
      />
      <div
        role='group'
        aria-label={lab.paletteLabel}
        className='flex flex-wrap gap-2 px-5 py-4'
      >
        {lab.palette.map((item) => (
          <button
            key={item.tag}
            type='button'
            aria-pressed={item.isActive}
            onClick={item.onPick}
            className={cn(
              'flex min-h-10 items-center gap-2 rounded-full px-3.5 text-sm font-medium ring-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95',
              item.isActive
                ? cn('ring-2 ring-current', item.tone.bg, item.tone.text)
                : 'bg-background ring-foreground/12 hover:ring-foreground/30',
            )}
          >
            <span
              aria-hidden
              className={cn('size-2.5 shrink-0 rounded-full', item.tone.line)}
            />
            {item.label}
            <span aria-hidden className='font-mono text-xs opacity-70'>
              {item.short}
            </span>
          </button>
        ))}
      </div>
      <LabStage className='flex-col gap-4'>
        <div className='flex items-center gap-3 text-xs text-muted-foreground'>
          <span>{lab.counter}</span>
          <span aria-hidden className='flex gap-1'>
            {lab.steps.map((step) => (
              <span
                key={step.key}
                className={cn(
                  'h-1.5 w-5 rounded-full transition-colors duration-300',
                  STEP_STYLES[step.state],
                )}
              />
            ))}
          </span>
        </div>
        <div
          lang='fr'
          role='group'
          aria-label={lab.sentenceLabel}
          className='flex max-w-2xl flex-wrap items-start justify-center gap-x-1.5 gap-y-3 text-lg'
        >
          {lab.tokens.map((token) =>
            token.isTaggable ? (
              <button
                key={token.key}
                type='button'
                disabled={token.isLocked}
                aria-label={token.ariaLabel}
                onClick={token.onTap}
                className={cn(
                  'flex min-h-14 max-w-full flex-col items-center rounded-xl px-2.5 pt-1.5 pb-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring enabled:cursor-pointer enabled:active:scale-95',
                  token.tone ? token.tone.bg : 'bg-card',
                  TOKEN_MARK_STYLES[token.mark],
                )}
              >
                <span className='leading-7 text-balance'>{token.text}</span>
                <span
                  aria-hidden
                  className={cn(
                    'mt-0.5 h-1 w-full rounded-full transition-colors duration-300',
                    token.tone ? token.tone.line : 'bg-foreground/10',
                  )}
                />
                <span
                  aria-hidden
                  className={cn(
                    'mt-0.5 flex h-4 items-center gap-1 font-mono text-[11px] leading-4 font-semibold',
                    token.tone?.text,
                  )}
                >
                  {token.short}
                  <span className={TOKEN_SIGN_STYLES[token.mark]}>
                    {TOKEN_MARK_SIGNS[token.mark]}
                  </span>
                </span>
              </button>
            ) : (
              <span key={token.key} className='pt-1.5 leading-7'>
                {token.text}
              </span>
            ),
          )}
        </div>
      </LabStage>
      <div className='flex flex-wrap items-center justify-center gap-3 px-5 pt-4'>
        <Button
          size='lg'
          disabled={lab.check.isDisabled}
          onClick={lab.check.onCheck}
        >
          {lab.check.label}
        </Button>
        <Button
          variant='ghost'
          size='lg'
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
