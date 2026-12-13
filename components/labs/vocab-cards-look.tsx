'use client'

import { motion } from 'motion/react'

import type { VocabCardsLookProps } from '@/lib/labs/vocab-cards/types'
import { LOOK_CARD_STYLES } from '@/lib/labs/vocab-cards/constants'
import { SPRING } from '@/lib/motion/constants'
import { cn } from '@/lib/utils'

/** The cards: a picture and its word; touching one reads the word and shows its meaning. */
export const VocabCardsLook = ({ cards, language }: VocabCardsLookProps) => (
  <ul className='grid w-full max-w-xl grid-cols-2 gap-3 sm:grid-cols-4'>
    {cards.map((card) => (
      <li key={card.key} className='flex'>
        <button
          type='button'
          aria-label={card.label}
          onClick={card.onOpen}
          className={cn(
            'flex min-h-36 w-full flex-col items-center justify-start gap-1 rounded-2xl bg-card px-2 py-3 text-center transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95',
            LOOK_CARD_STYLES[card.state],
          )}
        >
          <span aria-hidden className='text-5xl leading-none'>
            {card.picture}
          </span>
          <span lang={language} className='text-lg leading-6 font-semibold'>
            {card.word}
          </span>
          {card.translation && (
            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={SPRING}
              className='text-sm leading-5 text-muted-foreground'
            >
              {card.translation}
            </motion.span>
          )}
        </button>
      </li>
    ))}
  </ul>
)
