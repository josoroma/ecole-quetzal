'use client'

import { SPEAKER_NAME_STYLES } from '@/lib/labs/dialogue/constants'
import type { DialogueTrayProps } from '@/lib/labs/dialogue/types'
import { ITEM_STYLES } from '@/lib/lesson/constants'
import { cn } from '@/lib/utils'

/** The lines still to place: touch the one that comes next. */
export const DialogueTray = ({ items, label, language }: DialogueTrayProps) => (
  <ul aria-label={label} className='flex w-full max-w-md flex-col gap-2'>
    {items.map((item) => (
      <li key={item.key}>
        <button
          type='button'
          onClick={item.onPick}
          className={cn(
            'flex min-h-12 w-full flex-col items-start gap-0.5 rounded-2xl px-4 py-2 text-left ring-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98]',
            ITEM_STYLES[item.state],
          )}
        >
          <span
            className={cn(
              'text-xs font-semibold tracking-wide uppercase',
              SPEAKER_NAME_STYLES[item.side],
            )}
          >
            {item.speaker}
          </span>
          <span lang={language} className='text-base leading-6 text-pretty'>
            {item.text}
          </span>
        </button>
      </li>
    ))}
  </ul>
)
