import Link from 'next/link'

import type { LevelCardsProps } from '@/lib/content/types'
import { lessonsOfLevel } from '@/lib/content/utils'
import { LEVEL_IDS, LEVELS } from '@/lib/course/constants'
import { UI } from '@/lib/i18n/constants'
import { localizePath, tx } from '@/lib/i18n/utils'

/** The two levels of the course, side by side. */
export const LevelCards = ({ lessons, locale }: LevelCardsProps) => (
  <div className='grid gap-4 md:grid-cols-2'>
    {LEVEL_IDS.map((level) => (
      <Link
        key={level}
        href={localizePath(`/${level}`, locale)}
        className='group relative flex flex-col gap-2 overflow-hidden rounded-4xl bg-card p-6 ring-1 ring-foreground/5 transition-all hover:-translate-y-0.5 hover:shadow-lg dark:ring-foreground/10'
      >
        <span className='font-heading text-5xl font-semibold tracking-tight text-primary'>
          {LEVELS[level].label}
        </span>
        <span className='font-heading text-xl font-semibold'>
          {tx(LEVELS[level].title, locale)}
        </span>
        <span className='font-mono text-xs tracking-widest text-muted-foreground uppercase'>
          {tx(LEVELS[level].age, locale)} ·{' '}
          {lessonsOfLevel(lessons, level).length} {tx(UI.lessons, locale)}
        </span>
        <span className='text-[0.98rem] leading-7 text-muted-foreground'>
          {tx(LEVELS[level].summary, locale)}
        </span>
      </Link>
    ))}
  </div>
)
