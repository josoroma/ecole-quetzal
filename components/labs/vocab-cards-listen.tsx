'use client'

import { Mascot } from '@/components/mascot/mascot'
import { Button } from '@/components/ui/button'
import { ListenButton } from '@/components/lesson/listen-button'
import { CHOICE_GRID } from '@/lib/labs/vocab-cards/constants'
import type { VocabCardsListenProps } from '@/lib/labs/vocab-cards/types'
import { ITEM_STYLES } from '@/lib/lesson/constants'
import { cn } from '@/lib/utils'

/** Hear a word, then pick its picture. The written word waits until it is found or asked for. */
export const VocabCardsListen = ({
  panel,
  language,
}: VocabCardsListenProps) => (
  <div className='flex w-full max-w-md flex-col items-center gap-4'>
    <div className='flex w-full items-center gap-4'>
      <Mascot mood={panel.mood} className='w-14 shrink-0' />
      <div className='flex min-h-16 min-w-0 flex-1 flex-col items-start justify-center gap-1.5'>
        {panel.listen && (
          <ListenButton
            label={panel.listen.label}
            stopLabel={panel.listen.label}
            isSpeaking={panel.listen.isSpeaking}
            onClick={panel.listen.onClick}
          />
        )}
        {panel.word && (
          <p lang={language} className='text-xl leading-7 font-semibold'>
            {panel.word}
          </p>
        )}
        {panel.translation && (
          <p className='text-sm leading-5 text-muted-foreground'>
            {panel.translation}
          </p>
        )}
        {panel.reveal && (
          <Button variant='ghost' size='sm' onClick={panel.reveal.onClick}>
            {panel.reveal.label}
          </Button>
        )}
      </div>
    </div>
    <ul className={cn('grid w-full gap-3', CHOICE_GRID[panel.columns])}>
      {panel.choices.map((choice) => (
        <li key={choice.key}>
          <button
            type='button'
            aria-label={choice.label}
            disabled={choice.isLocked}
            onClick={choice.onPick}
            className={cn(
              'flex aspect-square w-full items-center justify-center rounded-2xl text-5xl ring-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95',
              ITEM_STYLES[choice.state],
            )}
          >
            <span aria-hidden>{choice.picture}</span>
          </button>
        </li>
      ))}
    </ul>
    {panel.next && (
      <Button onClick={panel.next.onClick}>{panel.next.label}</Button>
    )}
  </div>
)
