'use client'

import { ArrowRight01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import Link from 'next/link'

import { Mascot } from '@/components/mascot/mascot'
import { useEvaluationList } from '@/hooks/use-evaluation-list'
import { SUBJECTS, SUBJECT_STYLES } from '@/lib/course/constants'
import { LEVEL_SWITCH_STYLES } from '@/lib/evaluations/constants'
import type { EvaluationListProps } from '@/lib/evaluations/types'
import { cn } from '@/lib/utils'

/** The evaluations of one level, by subject, each with the pupil's marks. */
export const EvaluationList = ({ evaluations }: EvaluationListProps) => {
  const list = useEvaluationList(evaluations)

  return (
    <div className='flex flex-col gap-8'>
      <div role='group' aria-label={list.levelLabel} className='flex gap-2'>
        {list.levels.map((level) => (
          <button
            key={level.id}
            type='button'
            aria-pressed={level.isActive}
            onClick={level.onPick}
            className={cn(
              'h-11 min-w-20 rounded-full px-5 font-heading text-base font-semibold ring-1 transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/40',
              level.isActive ? LEVEL_SWITCH_STYLES.on : LEVEL_SWITCH_STYLES.off,
            )}
          >
            {level.label}
          </button>
        ))}
      </div>
      {list.groups.length === 0 && (
        <div className='flex items-center gap-5 rounded-4xl bg-card p-6 ring-1 ring-foreground/5 dark:ring-foreground/10'>
          <Mascot mood='calme' className='w-16 shrink-0' />
          <p className='max-w-[52ch] text-[1.02rem] leading-7 text-foreground/90'>
            {list.emptyText}
          </p>
        </div>
      )}
      {list.groups.map((group) => (
        <section key={group.subject} aria-labelledby={`ev-${group.subject}`}>
          <h2
            id={`ev-${group.subject}`}
            className='mb-3 flex items-center gap-2.5 font-heading text-2xl font-semibold tracking-tight'
          >
            <HugeiconsIcon
              icon={SUBJECTS[group.subject].icon}
              strokeWidth={2}
              className={cn('size-6', SUBJECT_STYLES[group.subject].text)}
            />
            {group.title}
          </h2>
          <ul className='flex flex-col gap-2.5'>
            {group.rows.map((row) => (
              <li key={row.id}>
                <Link
                  href={row.href}
                  className='group flex items-center gap-4 rounded-3xl bg-card px-4 py-3.5 ring-1 ring-foreground/5 transition-shadow hover:shadow-md sm:px-5 dark:ring-foreground/10'
                >
                  <span className='min-w-0 flex-1'>
                    <span className='block font-mono text-[11px] tracking-widest text-muted-foreground uppercase'>
                      {row.kind}
                    </span>
                    <span className='mt-0.5 block font-heading text-[1.05rem] font-semibold text-balance'>
                      {row.title}
                    </span>
                    <span className='mt-0.5 block text-sm leading-5 text-muted-foreground'>
                      {row.meta}
                    </span>
                    <span className='mt-0.5 block text-sm leading-5 text-muted-foreground'>
                      {row.status}
                    </span>
                  </span>
                  {row.best && (
                    <span className='flex shrink-0 flex-col items-end'>
                      <span className='text-[11px] text-muted-foreground'>
                        {row.bestLabel}
                      </span>
                      <span className='font-heading text-2xl font-semibold tracking-tight tabular-nums'>
                        {row.best}
                      </span>
                    </span>
                  )}
                  <HugeiconsIcon
                    icon={ArrowRight01Icon}
                    strokeWidth={2}
                    className='size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 max-sm:hidden'
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
