import Link from 'next/link'

import { SUBJECT_STYLES } from '@/lib/course/constants'
import { localizePath, tx } from '@/lib/i18n/utils'
import { LABORATORY_TEXT } from '@/lib/laboratory/constants'
import type { LabCardProps } from '@/lib/laboratory/types'
import { cn } from '@/lib/utils'

/** One lab of the gallery. */
export const LabCard = ({ entry, locale }: LabCardProps) => (
  <Link
    href={localizePath(`/laboratoire/${entry.slug}`, locale)}
    className='group flex h-full flex-col gap-2 rounded-3xl bg-card p-5 ring-1 ring-foreground/5 transition-all hover:-translate-y-0.5 hover:shadow-lg dark:ring-foreground/10'
  >
    <span className='flex flex-wrap gap-1.5'>
      {entry.levels.map((level) => (
        <span
          key={level}
          className={cn(
            'rounded-full px-2 py-0.5 font-mono text-[11px] tracking-wide uppercase',
            SUBJECT_STYLES[entry.subject].soft,
            SUBJECT_STYLES[entry.subject].text,
          )}
        >
          {level}
        </span>
      ))}
    </span>
    <span className='font-heading text-lg font-semibold tracking-tight text-balance'>
      {tx(entry.title, locale)}
    </span>
    <span className='text-[0.95rem] leading-6 text-muted-foreground'>
      {tx(entry.summary, locale)}
    </span>
    <span
      className={cn(
        'mt-auto pt-2 text-sm font-medium underline-offset-4 group-hover:underline',
        SUBJECT_STYLES[entry.subject].text,
      )}
    >
      {tx(LABORATORY_TEXT.open, locale)} →
    </span>
  </Link>
)
