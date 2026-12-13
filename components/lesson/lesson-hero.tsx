import { Clock01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import Link from 'next/link'

import { LessonStatus } from '@/components/lesson/lesson-status'
import { Reveal } from '@/components/lesson/reveal'
import { RichInline } from '@/components/lesson/rich-inline'
import { SubjectBadge } from '@/components/lesson/subject-badge'
import { LEVELS } from '@/lib/course/constants'
import type { LessonHeroProps } from '@/lib/content/types'
import { subjectPath } from '@/lib/content/utils'
import { formatMinutes } from '@/lib/format/utils'
import { UI } from '@/lib/i18n/constants'
import { localizePath, tx } from '@/lib/i18n/utils'

/** The top of a lesson: where it sits, what it is about, what the pupil will know. */
export const LessonHero = ({
  lessonRef,
  objectives,
  locale,
}: LessonHeroProps) => (
  <header className='pt-8 pb-10 sm:pt-12'>
    <Reveal trigger='load'>
      <div className='flex flex-wrap items-center gap-2 text-sm text-muted-foreground'>
        <Link
          href={localizePath(`/${lessonRef.level}`, locale)}
          className='font-mono text-xs tracking-widest uppercase hover:text-foreground'
        >
          {LEVELS[lessonRef.level].label}
        </Link>
        <span aria-hidden>›</span>
        <Link
          href={localizePath(
            subjectPath(lessonRef.level, lessonRef.subject),
            locale,
          )}
        >
          <SubjectBadge subject={lessonRef.subject} locale={locale} />
        </Link>
        <span aria-hidden>›</span>
        <span>{tx(lessonRef.chapterTitle, locale)}</span>
      </div>
      <h1 className='mt-4 font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl'>
        {tx(lessonRef.title, locale)}
      </h1>
      <p className='mt-4 max-w-[62ch] text-lg leading-8 text-pretty text-muted-foreground'>
        {tx(lessonRef.summary, locale)}
      </p>
      <div className='mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground'>
        <span className='inline-flex items-center gap-1.5'>
          <HugeiconsIcon
            icon={Clock01Icon}
            strokeWidth={2}
            className='size-4'
          />
          {formatMinutes(lessonRef.minutes)}
        </span>
        <LessonStatus lessonKey={lessonRef.key} />
      </div>
      <div className='mt-7 max-w-[66ch] rounded-3xl bg-card px-5 py-4 ring-1 ring-foreground/5 dark:ring-foreground/10'>
        <p className='mb-2 font-mono text-[11px] tracking-widest text-muted-foreground uppercase'>
          {tx(UI.objectives, locale)}
        </p>
        <ul className='flex list-disc flex-col gap-1.5 pl-5 text-[1rem] leading-7 marker:text-signal'>
          {objectives.map((objective, index) => (
            <li key={`o${index}`}>
              <RichInline text={tx(objective, locale)} />
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  </header>
)
