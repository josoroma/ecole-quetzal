'use client'

import Link from 'next/link'

import { PageHero } from '@/components/lesson/page-hero'
import { useDictationList } from '@/hooks/use-dictation-list'
import { DICTATION_TEXT } from '@/lib/dictations/constants'
import type { DictationIndexProps } from '@/lib/dictations/types'
import { localizePath, tx } from '@/lib/i18n/utils'

/** The dictations by level, with their spelling points, best mark and tries. */
export const DictationIndex = ({ dictations }: DictationIndexProps) => {
  const list = useDictationList(dictations)

  return (
    <div className='mx-auto max-w-4xl pb-16'>
      <PageHero
        eyebrow={tx(DICTATION_TEXT.eyebrow, list.locale)}
        title={tx(DICTATION_TEXT.title, list.locale)}
        summary={tx(DICTATION_TEXT.summary, list.locale)}
      />
      {list.levels.map((level) => (
        <section key={level.id} className='mb-10'>
          <h2 className='mb-4 font-heading text-2xl font-semibold'>
            {level.title}
          </h2>
          <ul className='grid gap-3 sm:grid-cols-2'>
            {level.rows.map((row) => (
              <li key={row.slug}>
                <Link
                  href={localizePath(row.href, list.locale)}
                  className='flex h-full flex-col gap-2 rounded-3xl bg-card px-5 py-4 ring-1 ring-foreground/5 transition-shadow hover:shadow-md dark:ring-foreground/10'
                >
                  <span
                    lang='fr'
                    className='font-heading text-lg font-semibold'
                  >
                    {tx(row.title, list.locale)}
                  </span>
                  <span className='flex flex-wrap gap-1.5'>
                    {row.points.map((point) => (
                      <span
                        key={point}
                        className='rounded-full bg-francais/12 px-2.5 py-0.5 text-xs text-francais'
                      >
                        {point}
                      </span>
                    ))}
                  </span>
                  <span className='mt-auto font-mono text-xs text-muted-foreground'>
                    {row.best === null
                      ? tx(DICTATION_TEXT.notTried, list.locale)
                      : `${tx(DICTATION_TEXT.best, list.locale)} : ${row.best} · ${row.tries}`}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
