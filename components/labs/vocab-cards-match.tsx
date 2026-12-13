'use client'

import { VocabCardsTile } from '@/components/labs/vocab-cards-tile'
import type { VocabCardsMatchProps } from '@/lib/labs/vocab-cards/types'

/** Two columns, words on the left and pictures on the right: join each word to its picture. */
export const VocabCardsMatch = ({
  words,
  pictures,
  wordsLabel,
  picturesLabel,
  language,
}: VocabCardsMatchProps) => (
  <div className='grid w-full max-w-md grid-cols-2 gap-x-4'>
    <ul aria-label={wordsLabel} className='flex flex-col gap-2'>
      {words.map((tile) => (
        <VocabCardsTile key={tile.key} tile={tile} language={language} />
      ))}
    </ul>
    <ul aria-label={picturesLabel} className='flex flex-col gap-2'>
      {pictures.map((tile) => (
        <VocabCardsTile key={tile.key} tile={tile} language={language} />
      ))}
    </ul>
  </div>
)
