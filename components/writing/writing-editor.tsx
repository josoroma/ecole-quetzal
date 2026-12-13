'use client'

import { WritingPanel } from '@/components/writing/writing-panel'
import { WritingPlan } from '@/components/writing/writing-plan'
import { WritingWords } from '@/components/writing/writing-words'
import { tx } from '@/lib/i18n/utils'
import type { WritingEditorProps } from '@/lib/writing/types'
import { WRITING_TEXT } from '@/lib/writing/workshop/constants'

/** Second moment: the text area, saved as the pupil types. */
export const WritingEditor = ({
  subject,
  locale,
  text,
  wordsLabel,
  lengthLabel,
  saveLabel,
  onChange,
  onBlur,
}: WritingEditorProps) => (
  <WritingPanel
    kind={tx(WRITING_TEXT.writeKind, locale)}
    title={tx(WRITING_TEXT.editorTitle, locale)}
    hint={tx(WRITING_TEXT.editorHint, locale)}
  >
    <p className='max-w-[66ch] rounded-2xl bg-muted/60 px-4 py-3 text-[0.95rem] leading-6'>
      <span className='block font-mono text-[11px] tracking-widest text-muted-foreground uppercase'>
        {tx(WRITING_TEXT.instruction, locale)}
      </span>
      {tx(subject.instruction, locale)}
    </p>
    <textarea
      lang='fr'
      value={text}
      onChange={onChange}
      onBlur={onBlur}
      aria-label={tx(WRITING_TEXT.editorTitle, locale)}
      placeholder={tx(WRITING_TEXT.placeholder, locale)}
      spellCheck={false}
      autoCorrect='off'
      rows={14}
      className='mt-4 min-h-80 w-full resize-y rounded-2xl bg-background px-4 py-3 text-[1.05rem] leading-8 ring-1 ring-foreground/15 outline-none focus-visible:ring-2 focus-visible:ring-francais'
    />
    <div className='mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm'>
      <span className='font-mono tabular-nums'>
        {wordsLabel}
        <span className='text-muted-foreground'> / {lengthLabel}</span>
      </span>
      <span className='text-muted-foreground'>{saveLabel}</span>
    </div>
    <div className='mt-5 flex flex-col gap-2'>
      <details className='group rounded-2xl ring-1 ring-foreground/10'>
        <summary className='flex min-h-11 cursor-pointer items-center px-4 font-medium'>
          {tx(WRITING_TEXT.seePlan, locale)}
        </summary>
        <div className='px-4 pt-1 pb-4'>
          <WritingPlan plan={subject.plan} locale={locale} />
        </div>
      </details>
      <details className='group rounded-2xl ring-1 ring-foreground/10'>
        <summary className='flex min-h-11 cursor-pointer items-center px-4 font-medium'>
          {tx(WRITING_TEXT.seeWords, locale)}
        </summary>
        <div className='px-4 pt-1 pb-4'>
          <WritingWords groups={subject.words} locale={locale} />
        </div>
      </details>
    </div>
  </WritingPanel>
)
