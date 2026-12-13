import { StopIcon, VolumeHighIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { DictationEditor } from '@/components/dictations/dictation-editor'
import { Callout } from '@/components/lesson/callout'
import { Button } from '@/components/ui/button'
import { DICTATION_TEXT } from '@/lib/dictations/constants'
import type { DictationWriteProps } from '@/lib/dictations/types'
import { tx } from '@/lib/i18n/utils'

/** Listen with the device, or with an adult, and write. */
export const DictationWrite = ({ view, locale }: DictationWriteProps) => (
  <section className='flex flex-col gap-6'>
    <div>
      <h2 className='font-heading text-2xl font-semibold'>
        {tx(DICTATION_TEXT.writeTitle, locale)}
      </h2>
      <p className='mt-2 max-w-[62ch] leading-7 text-muted-foreground'>
        {tx(DICTATION_TEXT.writeHint, locale)}
      </p>
    </div>
    {!view.isAdult && (
      <div className='flex flex-col gap-4 rounded-3xl bg-card p-4 ring-1 ring-foreground/5 dark:ring-foreground/10'>
        <div className='flex flex-wrap items-center gap-2'>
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
              : tx(DICTATION_TEXT.listenAll, locale)}
          </Button>
          <label className='flex min-h-11 items-center gap-2 px-2 text-sm'>
            <input
              type='checkbox'
              checked={view.isSlow}
              onChange={view.onToggleSlow}
              className='size-5 accent-francais'
            />
            {tx(DICTATION_TEXT.slow, locale)}
          </label>
        </div>
        <div className='flex flex-wrap items-center gap-2'>
          <p className='mr-2 font-mono text-sm tabular-nums'>
            {tx(DICTATION_TEXT.group, locale)} {view.groupNumber} /{' '}
            {view.groupTotal}
          </p>
          <Button
            className='h-11 px-4 text-base'
            aria-pressed={view.isGroupSpeaking}
            onClick={view.onListenGroup}
          >
            <HugeiconsIcon
              icon={view.isGroupSpeaking ? StopIcon : VolumeHighIcon}
              strokeWidth={2}
              data-icon='inline-start'
            />
            {view.isGroupSpeaking
              ? tx(DICTATION_TEXT.stop, locale)
              : tx(DICTATION_TEXT.listenGroup, locale)}
          </Button>
          <Button
            variant='outline'
            className='h-11 px-4'
            disabled={view.isFirstGroup}
            onClick={view.onPrevious}
          >
            {tx(DICTATION_TEXT.previous, locale)}
          </Button>
          <Button
            variant='outline'
            className='h-11 px-4'
            disabled={view.isLastGroup}
            onClick={view.onNext}
          >
            {tx(DICTATION_TEXT.next, locale)}
          </Button>
        </div>
      </div>
    )}
    {!view.hasVoice && !view.isAdult && (
      <Callout tone='attention' title={tx(DICTATION_TEXT.adultTitle, locale)}>
        <p>{tx(DICTATION_TEXT.noVoice, locale)}</p>
      </Callout>
    )}
    {view.isAdult && (
      <Callout tone='idee' title={tx(DICTATION_TEXT.adultTitle, locale)}>
        <p>{tx(DICTATION_TEXT.adultHow, locale)}</p>
        <details>
          <summary className='min-h-11 cursor-pointer py-2 font-semibold'>
            {tx(DICTATION_TEXT.adultReveal, locale)}
          </summary>
          <ol lang='fr' className='mt-2 flex flex-col gap-1 text-lg'>
            {view.adultGroups.map((group) => (
              <li key={group}>{tx(group, locale)}</li>
            ))}
          </ol>
        </details>
      </Callout>
    )}
    <DictationEditor {...view.editor} locale={locale} />
    <div className='flex flex-wrap gap-3'>
      <Button size='lg' className='h-12 px-6 text-base' onClick={view.onFinish}>
        {tx(DICTATION_TEXT.finishWriting, locale)}
      </Button>
      <Button variant='ghost' className='h-12' onClick={view.onToggleAdult}>
        {view.isAdult
          ? tx(DICTATION_TEXT.useDevice, locale)
          : tx(DICTATION_TEXT.useAdult, locale)}
      </Button>
    </div>
  </section>
)
