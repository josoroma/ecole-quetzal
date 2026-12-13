import { Tick02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { RichInline } from '@/components/lesson/rich-inline'
import type { KeyPointsProps } from '@/lib/content/types'

/** The short list a pupil should be able to say again after the lesson. */
export const KeyPoints = ({ title, items }: KeyPointsProps) => (
  <aside className='max-w-[66ch] rounded-3xl bg-card px-5 py-4 ring-1 ring-foreground/5 dark:ring-foreground/10'>
    <p className='mb-3 font-mono text-[11px] tracking-widest text-muted-foreground uppercase'>
      {title}
    </p>
    <ul className='flex flex-col gap-2.5 text-[1rem] leading-7'>
      {items.map((item) => (
        <li key={item} className='flex gap-2.5'>
          <HugeiconsIcon
            icon={Tick02Icon}
            strokeWidth={2.5}
            className='mt-1.5 size-4 shrink-0 text-good'
          />
          <span>
            <RichInline text={item} />
          </span>
        </li>
      ))}
    </ul>
  </aside>
)
