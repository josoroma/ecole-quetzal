'use client'

import { WritingPanel } from '@/components/writing/writing-panel'
import { tx } from '@/lib/i18n/utils'
import { cn } from '@/lib/utils'
import type { WritingRereadProps } from '@/lib/writing/types'
import {
  LEVEL_STYLES,
  REMARK_STYLES,
  WRITING_TEXT,
} from '@/lib/writing/workshop/constants'

/** Third moment: the pupil's text, the checklist, the automatic remarks. */
export const WritingReread = ({
  locale,
  text,
  hasText,
  checklist,
  checkSummary,
  remarks,
  remarksNote,
}: WritingRereadProps) => (
  <div className='flex flex-col gap-5'>
    {hasText && (
      <WritingPanel
        kind={tx(WRITING_TEXT.rereadKind, locale)}
        title={tx(WRITING_TEXT.yourText, locale)}
      >
        <p
          lang='fr'
          className='max-h-96 overflow-y-auto rounded-2xl bg-muted/50 px-4 py-3 text-[1.05rem] leading-8 whitespace-pre-wrap'
        >
          {text}
        </p>
      </WritingPanel>
    )}
    <WritingPanel
      kind={tx(WRITING_TEXT.rereadKind, locale)}
      title={tx(WRITING_TEXT.checklistTitle, locale)}
      hint={tx(WRITING_TEXT.checklistHint, locale)}
    >
      <ul className='flex flex-col gap-2'>
        {checklist.map((item) => (
          <li key={item.id}>
            <label
              className={cn(
                'flex min-h-12 cursor-pointer items-start gap-3 rounded-2xl px-4 py-3 transition',
                LEVEL_STYLES[item.isChecked ? 'picked' : 'idle'],
              )}
            >
              <input
                type='checkbox'
                checked={item.isChecked}
                onChange={item.onToggle}
                className='mt-1 size-5 shrink-0 accent-signal'
              />
              <span className='text-[1rem] leading-6'>{item.label}</span>
            </label>
          </li>
        ))}
      </ul>
      <p className='mt-3 font-mono text-sm tabular-nums'>{checkSummary}</p>
    </WritingPanel>
    <WritingPanel
      kind={tx(WRITING_TEXT.rereadKind, locale)}
      title={tx(WRITING_TEXT.remarksTitle, locale)}
      hint={tx(WRITING_TEXT.remarksHint, locale)}
    >
      {!hasText && (
        <p className='text-[0.95rem] leading-6'>
          {tx(WRITING_TEXT.remarksEmpty, locale)}
        </p>
      )}
      <ul className='flex flex-col gap-3'>
        {remarks.map((remark) => (
          <li
            key={remark.id}
            className={cn(
              'rounded-2xl border px-4 py-3',
              REMARK_STYLES[remark.isFine ? 'fine' : 'look'],
            )}
          >
            <p className='font-semibold'>{remark.title}</p>
            <p className='mt-1 text-[0.95rem] leading-6'>{remark.text}</p>
            {remark.excerpts.length > 0 && (
              <ul className='mt-2 flex flex-wrap gap-1.5'>
                {remark.excerpts.map((excerpt) => (
                  <li
                    key={excerpt}
                    lang='fr'
                    className='rounded-lg bg-background/80 px-2.5 py-1 text-sm'
                  >
                    {excerpt}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
      {remarksNote && (
        <p className='mt-3 text-sm leading-6 text-muted-foreground'>
          {remarksNote}
        </p>
      )}
    </WritingPanel>
  </div>
)
