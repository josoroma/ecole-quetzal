import Link from 'next/link'

import { LessonList } from '@/components/course/lesson-list'
import { PageHero } from '@/components/lesson/page-hero'
import type { SubjectViewProps } from '@/lib/content/types'
import { lessonsOfChapter } from '@/lib/content/utils'
import { LEVELS, SUBJECTS } from '@/lib/course/constants'
import { localizePath, tx } from '@/lib/i18n/utils'

/** The page of a subject: its chapters and their lessons. */
export const SubjectView = ({ course, lessons, locale }: SubjectViewProps) => (
  <div className='mx-auto max-w-4xl pb-16'>
    <PageHero
      eyebrow={LEVELS[course.level].label}
      title={tx(SUBJECTS[course.subject].title, locale)}
      summary={tx(course.intro, locale)}
    >
      <p className='mt-4 text-sm'>
        <Link
          href={localizePath(`/${course.level}`, locale)}
          className='text-signal underline underline-offset-4'
        >
          ← {LEVELS[course.level].label} ·{' '}
          {tx(LEVELS[course.level].title, locale)}
        </Link>
      </p>
    </PageHero>
    <div className='flex flex-col gap-10'>
      {course.chapters.map((chapter) => (
        <section key={chapter.id} aria-labelledby={`ch-${chapter.id}`}>
          <h2
            id={`ch-${chapter.id}`}
            className='mb-4 font-heading text-2xl font-semibold tracking-tight'
          >
            {tx(chapter.title, locale)}
          </h2>
          <LessonList
            lessons={lessonsOfChapter(lessons, chapter.id)}
            locale={locale}
          />
        </section>
      ))}
    </div>
  </div>
)
