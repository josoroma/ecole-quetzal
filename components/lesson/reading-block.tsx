'use client'

import { ListenButton } from '@/components/lesson/listen-button'
import { Button } from '@/components/ui/button'
import { useReading } from '@/hooks/use-reading'
import type { ReadingBlockProps } from '@/lib/content/types'
import { tx } from '@/lib/i18n/utils'

/** A text to read and to listen to, with the hard words explained. */
export const ReadingBlock = ({ block, locale }: ReadingBlockProps) => {
  const reading = useReading(block.language, block.paragraphs)

  return (
    <div className='flex flex-col gap-4 px-5 pb-5'>
      <div className='no-print flex flex-wrap items-center gap-2'>
        {reading.isSupported ? (
          <>
            <ListenButton
              label={reading.listenLabel}
              stopLabel={reading.stopLabel}
              isSpeaking={reading.isSpeaking}
              onClick={reading.onListen}
            />
            <Button
              variant={reading.isSlow ? 'secondary' : 'ghost'}
              size='sm'
              aria-pressed={reading.isSlow}
              onClick={reading.onToggleSlow}
            >
              {reading.slowerLabel}
            </Button>
          </>
        ) : (
          <p className='text-sm text-muted-foreground'>
            {reading.noVoiceLabel}
          </p>
        )}
      </div>
      <div
        lang={block.language}
        className='flex max-w-[64ch] flex-col gap-3 text-[1.12rem] leading-8'
      >
        {block.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      {block.credit && (
        <p className='text-sm text-muted-foreground'>
          {tx(block.credit, locale)}
        </p>
      )}
      {block.glossary && block.glossary.length > 0 && (
        <div className='max-w-[64ch] rounded-2xl bg-muted/50 px-4 py-3'>
          <p className='mb-1.5 font-mono text-[11px] tracking-widest text-muted-foreground uppercase'>
            {reading.glossaryLabel}
          </p>
          <dl className='grid gap-x-4 gap-y-1 text-[0.95rem] leading-6 sm:grid-cols-[auto_1fr]'>
            {block.glossary.map((entry) => (
              <div key={entry.word} className='contents'>
                <dt lang={block.language} className='font-medium'>
                  {entry.word}
                </dt>
                <dd className='text-muted-foreground max-sm:mb-1.5'>
                  {tx(entry.meaning, locale)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </div>
  )
}
