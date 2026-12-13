import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { DICTATION_TEXT } from '@/lib/dictations/constants'
import type { DictationResultProps } from '@/lib/dictations/types'
import { localizePath, tx } from '@/lib/i18n/utils'

/** The mark out of 20, saved, with the earlier ones. */
export const DictationResult = ({ view, locale }: DictationResultProps) => (
  <section className='flex flex-col items-start gap-5'>
    <h2 className='font-heading text-2xl font-semibold'>
      {tx(DICTATION_TEXT.resultTitle, locale)}
    </h2>
    <p className='font-heading text-6xl font-semibold text-francais tabular-nums'>
      {view.mark}
    </p>
    <p className='text-muted-foreground'>
      {view.correct} {tx(DICTATION_TEXT.wordsRight, locale)} {view.total}
    </p>
    <p className='max-w-[58ch] text-lg leading-8'>{tx(view.message, locale)}</p>
    <p className='text-sm text-muted-foreground'>
      {tx(DICTATION_TEXT.saved, locale)}
    </p>
    {view.earlier.length > 0 && (
      <div>
        <h3 className='font-mono text-xs tracking-widest text-signal uppercase'>
          {tx(DICTATION_TEXT.earlier, locale)}
        </h3>
        <ul className='mt-2 flex flex-wrap gap-2 font-mono text-sm tabular-nums'>
          {view.earlier.map((mark, index) => (
            <li
              key={`${index}-${mark}`}
              className='rounded-full bg-muted px-3 py-1'
            >
              {mark}
            </li>
          ))}
        </ul>
      </div>
    )}
    <div className='flex flex-wrap gap-3'>
      <Button
        size='lg'
        className='h-12 px-6 text-base'
        onClick={view.onRestart}
      >
        {tx(DICTATION_TEXT.again, locale)}
      </Button>
      <Link
        href={localizePath('/dictees', locale)}
        className='inline-flex h-12 items-center rounded-4xl px-5 text-sm font-medium hover:bg-muted'
      >
        {tx(DICTATION_TEXT.back, locale)}
      </Link>
    </div>
  </section>
)
