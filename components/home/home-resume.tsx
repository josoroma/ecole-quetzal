'use client'

import { FireIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import Link from 'next/link'

import { Mascot } from '@/components/mascot/mascot'
import { buttonVariants } from '@/components/ui/button'
import { useHomeResume } from '@/hooks/use-home-resume'
import type { HomeResumeProps } from '@/lib/content/types'
import { UI } from '@/lib/i18n/constants'
import { tx } from '@/lib/i18n/utils'

/** The pupil's corner of the home page: the streak and the next lesson. */
export const HomeResume = ({ lessons }: HomeResumeProps) => {
  const resume = useHomeResume(lessons)

  return (
    <section className='flex flex-col gap-5 rounded-4xl bg-card p-6 shadow-md ring-1 ring-foreground/5 sm:flex-row sm:items-center dark:ring-foreground/10'>
      <Mascot
        mood={resume.hasStarted ? 'content' : 'calme'}
        tone={resume.avatar}
        className='w-20 shrink-0'
      />
      <div className='flex min-w-0 flex-1 flex-col gap-2'>
        <p className='font-heading text-2xl font-semibold tracking-tight'>
          {tx(UI.hello, resume.locale)}, {resume.name}
        </p>
        <p className='flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground'>
          {resume.isReady && (
            <span className='inline-flex items-center gap-1.5'>
              <HugeiconsIcon
                icon={FireIcon}
                strokeWidth={2}
                className='size-4 text-ruby'
              />
              {resume.streak} {resume.streakLabel}
            </span>
          )}
          <span>{resume.doneLabel}</span>
        </p>
        {resume.next ? (
          <p className='text-[1.02rem] leading-7'>
            <span className='text-muted-foreground'>
              {resume.next.subject} ·{' '}
            </span>
            <span className='font-medium'>{resume.next.title}</span>
          </p>
        ) : (
          <p className='text-[1.02rem] leading-7'>
            {tx(UI.allDone, resume.locale)}
          </p>
        )}
      </div>
      {resume.next && (
        <Link
          href={resume.next.href}
          className={buttonVariants({ size: 'lg', className: 'shrink-0' })}
        >
          {tx(
            resume.hasStarted ? UI.continueLesson : UI.startHere,
            resume.locale,
          )}
        </Link>
      )}
    </section>
  )
}
