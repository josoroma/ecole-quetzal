import { Button } from '@/components/ui/button'
import { DICTATION_TEXT } from '@/lib/dictations/constants'
import type { DictationCorrectProps } from '@/lib/dictations/types'
import { tx } from '@/lib/i18n/utils'

/** The pupil's text against the model, difference by difference. */
export const DictationCorrect = ({ view, locale }: DictationCorrectProps) => (
  <section className='flex flex-col gap-6'>
    <div>
      <h2 className='font-heading text-2xl font-semibold'>
        {tx(DICTATION_TEXT.correctTitle, locale)}
      </h2>
      <p className='mt-2 max-w-[62ch] leading-7 text-muted-foreground'>
        {tx(DICTATION_TEXT.correctIntro, locale)}
      </p>
    </div>
    <p
      lang='fr'
      className='rounded-3xl bg-card p-5 text-xl leading-10 ring-1 ring-foreground/5 dark:ring-foreground/10'
    >
      {view.items.map((item) => (
        <span key={item.key} className={item.className}>
          {item.plain}
          {item.struck && <del className='text-bad'>{item.struck}</del>}
          {item.struck && item.fixed && ' '}
          {item.fixed && (
            <ins className='font-semibold text-good no-underline'>
              {item.fixed}
            </ins>
          )}
        </span>
      ))}
    </p>
    <ul className='flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground'>
      <li>
        <del className='text-bad'>x</del>{' '}
        {tx(DICTATION_TEXT.legendWrong, locale)} {view.wrong}
      </li>
      <li>
        <ins className='font-semibold text-good no-underline'>x</ins>{' '}
        {tx(DICTATION_TEXT.legendMissing, locale)} {view.missing}
      </li>
      <li>
        <del className='text-bad'>x</del>{' '}
        {tx(DICTATION_TEXT.legendExtra, locale)} {view.extra}
      </li>
    </ul>
    {view.wrong + view.missing + view.extra === 0 && (
      <p className='font-semibold text-good'>
        {tx(DICTATION_TEXT.perfect, locale)}
      </p>
    )}
    {view.missed.length > 0 && (
      <div>
        <h3 className='font-mono text-xs tracking-widest text-signal uppercase'>
          {tx(DICTATION_TEXT.missedTitle, locale)}
        </h3>
        <ul className='mt-3 grid gap-3 sm:grid-cols-2'>
          {view.missed.map((entry) => (
            <li
              key={entry.word}
              className='rounded-2xl bg-warn/10 px-4 py-3 ring-1 ring-warn/25'
            >
              <p lang='fr' className='font-heading text-xl font-semibold'>
                {tx(entry.word, locale)}
              </p>
              <p className='mt-1 text-[0.95rem] leading-6'>
                {tx(entry.reason, locale)}
              </p>
            </li>
          ))}
        </ul>
      </div>
    )}
    {view.retypes.length > 0 && (
      <div>
        <h3 className='font-mono text-xs tracking-widest text-signal uppercase'>
          {tx(DICTATION_TEXT.retypeTitle, locale)}
        </h3>
        <p className='mt-1 text-sm text-muted-foreground'>
          {tx(DICTATION_TEXT.retypeHint, locale)}
        </p>
        <ul className='mt-3 grid gap-3 sm:grid-cols-2'>
          {view.retypes.map((retype) => (
            <li key={retype.word} className='flex flex-col gap-1'>
              <label className='flex flex-col gap-1'>
                <span lang='fr' className='font-heading text-lg font-semibold'>
                  {retype.word}
                </span>
                <input
                  type='text'
                  lang='fr'
                  value={retype.value}
                  onChange={retype.onChange}
                  spellCheck={false}
                  autoCorrect='off'
                  autoCapitalize='off'
                  aria-label={`${tx(DICTATION_TEXT.retypeLabel, locale)} : ${retype.word}`}
                  className='h-12 rounded-2xl border border-input bg-card px-4 text-lg outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30'
                />
              </label>
              {retype.isRight && (
                <span className='text-sm font-semibold text-good'>
                  {tx(DICTATION_TEXT.retypeRight, locale)}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    )}
    <div>
      <Button size='lg' className='h-12 px-6 text-base' onClick={view.onFinish}>
        {tx(DICTATION_TEXT.seeMark, locale)}
      </Button>
    </div>
  </section>
)
