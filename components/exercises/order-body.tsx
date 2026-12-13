'use client'

import { ArrowDown01Icon, ArrowUp01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { motion } from 'motion/react'

import { useLocale } from '@/hooks/use-locale'
import type { OrderBodyProps } from '@/lib/exercises/types'
import { UI } from '@/lib/i18n/constants'
import { tx } from '@/lib/i18n/utils'
import { ITEM_STYLES } from '@/lib/lesson/constants'
import { SPRING } from '@/lib/motion/constants'
import { cn } from '@/lib/utils'

/** Items to put in order: a list moved with arrows, or words tapped into a line. */
export const OrderBody = ({ view, help }: OrderBodyProps) => {
  const locale = useLocale()

  return view.layout === 'ligne' ? (
    <div className='flex flex-col gap-3'>
      <p className='text-sm text-muted-foreground'>{help}</p>
      <div className='flex min-h-14 flex-wrap items-center gap-2 rounded-2xl border border-dashed border-foreground/25 bg-background/60 p-2.5'>
        {view.items.map((item) => (
          <motion.button
            key={item.id}
            layout
            layoutId={`w-${item.id}`}
            transition={SPRING}
            type='button'
            disabled={item.isDisabled}
            onClick={item.onToggle}
            className={cn(
              'rounded-xl px-3 py-1.5 text-[1.05rem] ring-1 outline-none focus-visible:ring-2 focus-visible:ring-ring',
              ITEM_STYLES[item.state === 'idle' ? 'checked' : item.state],
            )}
          >
            {item.text}
          </motion.button>
        ))}
      </div>
      <div className='flex min-h-11 flex-wrap gap-2'>
        {view.bank.map((item) => (
          <motion.button
            key={item.id}
            layout
            layoutId={`w-${item.id}`}
            transition={SPRING}
            type='button'
            disabled={item.isDisabled}
            onClick={item.onToggle}
            className={cn(
              'rounded-xl px-3 py-1.5 text-[1.05rem] ring-1 outline-none focus-visible:ring-2 focus-visible:ring-ring',
              ITEM_STYLES.idle,
            )}
          >
            {item.text}
          </motion.button>
        ))}
      </div>
    </div>
  ) : (
    <div className='flex flex-col gap-3'>
      <p className='text-sm text-muted-foreground'>{help}</p>
      <ol className='flex flex-col gap-2'>
        {view.items.map((item, index) => (
          <motion.li
            key={item.id}
            layout
            transition={SPRING}
            className={cn(
              'flex min-h-12 items-center gap-3 rounded-2xl py-1.5 pr-1.5 pl-4 ring-1',
              ITEM_STYLES[item.state],
            )}
          >
            <span className='font-mono text-sm text-muted-foreground tabular-nums'>
              {index + 1}
            </span>
            <span className='min-w-0 flex-1 text-[1.02rem] leading-6'>
              {item.text}
            </span>
            <span className='flex shrink-0 gap-1'>
              <button
                type='button'
                aria-label={tx(UI.moveUp, locale)}
                disabled={item.isDisabled || item.isFirst}
                onClick={item.onUp}
                className='flex size-9 items-center justify-center rounded-xl bg-muted outline-none hover:bg-foreground/10 focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-30'
              >
                <HugeiconsIcon
                  icon={ArrowUp01Icon}
                  strokeWidth={2}
                  className='size-4'
                />
              </button>
              <button
                type='button'
                aria-label={tx(UI.moveDown, locale)}
                disabled={item.isDisabled || item.isLast}
                onClick={item.onDown}
                className='flex size-9 items-center justify-center rounded-xl bg-muted outline-none hover:bg-foreground/10 focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-30'
              >
                <HugeiconsIcon
                  icon={ArrowDown01Icon}
                  strokeWidth={2}
                  className='size-4'
                />
              </button>
            </span>
          </motion.li>
        ))}
      </ol>
    </div>
  )
}
