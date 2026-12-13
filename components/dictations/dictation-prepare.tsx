import { Callout } from '@/components/lesson/callout'
import { RichText } from '@/components/lesson/rich-text'
import { Button } from '@/components/ui/button'
import { DICTATION_TEXT } from '@/lib/dictations/constants'
import type { DictationPrepareProps } from '@/lib/dictations/types'
import { tx } from '@/lib/i18n/utils'

/** The words to learn and the rule: never the text itself. */
export const DictationPrepare = ({ view, locale }: DictationPrepareProps) => (
  <section className='flex flex-col gap-6'>
    <div>
      <h2 className='font-heading text-2xl font-semibold'>
        {tx(DICTATION_TEXT.prepareTitle, locale)}
      </h2>
      <p className='mt-2 max-w-[62ch] leading-7 text-muted-foreground'>
        {tx(DICTATION_TEXT.prepareIntro, locale)}
      </p>
    </div>
    <div>
      <h3 className='font-mono text-xs tracking-widest text-signal uppercase'>
        {tx(DICTATION_TEXT.wordsTitle, locale)}
      </h3>
      <ul className='mt-3 grid gap-3 sm:grid-cols-2'>
        {view.words.map((entry) => (
          <li
            key={entry.word}
            lang='fr'
            className='rounded-2xl bg-card px-4 py-3 ring-1 ring-foreground/5 dark:ring-foreground/10'
          >
            <p className='font-heading text-xl font-semibold'>
              {tx(entry.word, locale)}
            </p>
            <p
              lang={locale}
              className='mt-1 text-[0.95rem] leading-6 text-muted-foreground'
            >
              {tx(entry.reason, locale)}
            </p>
          </li>
        ))}
      </ul>
    </div>
    {view.names.length > 0 && (
      <p className='max-w-[62ch] leading-7' lang='fr'>
        <strong>{tx(DICTATION_TEXT.namesTitle, locale)} :</strong>{' '}
        {view.names.join(', ')}
      </p>
    )}
    <Callout tone='idee' title={tx(view.ruleTitle, locale)}>
      <RichText text={tx(view.ruleText, locale)} />
    </Callout>
    <Callout tone='astuce' title={tx(DICTATION_TEXT.countTitle, locale)}>
      <p>{tx(DICTATION_TEXT.countText, locale)}</p>
    </Callout>
    <div>
      <Button size='lg' className='h-12 px-6 text-base' onClick={view.onStart}>
        {tx(DICTATION_TEXT.start, locale)}
      </Button>
    </div>
  </section>
)
