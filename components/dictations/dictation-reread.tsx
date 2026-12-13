import { StopIcon, VolumeHighIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { DictationEditor } from '@/components/dictations/dictation-editor'
import { Button } from '@/components/ui/button'
import { DICTATION_TEXT } from '@/lib/dictations/constants'
import type { DictationRereadProps } from '@/lib/dictations/types'
import { tx } from '@/lib/i18n/utils'

/** The pupil rereads, fixes and ticks a four-line checklist. */
export const DictationReread = ({ view, locale }: DictationRereadProps) => (
  <section className='flex flex-col gap-6'>
    <div>
      <h2 className='font-heading text-2xl font-semibold'>
        {tx(DICTATION_TEXT.rereadTitle, locale)}
      </h2>
      <p className='mt-2 max-w-[62ch] leading-7 text-muted-foreground'>
        {tx(DICTATION_TEXT.rereadIntro, locale)}
      </p>
    </div>
    <DictationEditor {...view.editor} locale={locale} />
    {view.canSpeak && (
      <div>
        <Button
          variant='outline'
          className='h-11 px-4 text-base'
          aria-pressed={view.isWholeSpeaking}
          onClick={view.onListenWhole}
        >
          <HugeiconsIcon
            icon={view.isWholeSpeaking ? StopIcon : VolumeHighIcon}
            strokeWidth={2}
            data-icon='inline-start'
          />
          {view.isWholeSpeaking
            ? tx(DICTATION_TEXT.stop, locale)
            : tx(DICTATION_TEXT.listenAgain, locale)}
        </Button>
      </div>
    )}
    <ul className='flex flex-col gap-2'>
      {view.checks.map((check) => (
        <li key={check.id}>
          <label className='flex min-h-12 cursor-pointer items-start gap-3 rounded-2xl bg-card px-4 py-3 ring-1 ring-foreground/5 dark:ring-foreground/10'>
            <input
              type='checkbox'
              checked={check.isChecked}
              onChange={check.onToggle}
              className='mt-0.5 size-6 shrink-0 accent-francais'
            />
            <span className='leading-6'>{tx(check.label, locale)}</span>
          </label>
        </li>
      ))}
    </ul>
    <div className='flex flex-wrap gap-3'>
      <Button
        size='lg'
        className='h-12 px-6 text-base'
        disabled={!view.canContinue}
        onClick={view.onContinue}
      >
        {tx(DICTATION_TEXT.toCorrect, locale)}
      </Button>
      <Button variant='ghost' className='h-12' onClick={view.onBack}>
        {tx(DICTATION_TEXT.backToWrite, locale)}
      </Button>
    </div>
  </section>
)
