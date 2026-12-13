'use client'

import type { VocabCardsTileProps } from '@/lib/labs/vocab-cards/types'
import { ITEM_STYLES } from '@/lib/lesson/constants'
import { cn } from '@/lib/utils'

/** One word or picture to touch; once joined it shows its partner. */
export const VocabCardsTile = ({ tile, language }: VocabCardsTileProps) => (
  <li>
    <button
      type='button'
      aria-label={tile.label}
      aria-pressed={tile.state === 'checked'}
      disabled={tile.isLocked}
      onClick={tile.onPick}
      className={cn(
        'flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl px-3 py-2 ring-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95',
        ITEM_STYLES[tile.state],
      )}
    >
      <span
        lang={tile.side === 'word' ? language : undefined}
        className={cn(
          'leading-7',
          tile.side === 'word' ? 'text-lg font-semibold' : 'text-3xl',
        )}
      >
        {tile.text}
      </span>
      {tile.partner && (
        <span
          lang={tile.side === 'word' ? undefined : language}
          className={cn(
            'leading-7',
            tile.side === 'word' ? 'text-2xl' : 'text-base font-semibold',
          )}
        >
          {tile.partner}
        </span>
      )}
    </button>
  </li>
)
