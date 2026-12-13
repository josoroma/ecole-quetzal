import { SubjectCard } from '@/components/course/subject-card'
import { PageHero } from '@/components/lesson/page-hero'
import type { LevelViewProps } from '@/lib/content/types'
import { lessonsOfSubject } from '@/lib/content/utils'
import { LEVELS } from '@/lib/course/constants'
import { UI } from '@/lib/i18n/constants'
import { tx } from '@/lib/i18n/utils'

/** The page of a level: its subjects, with the pupil's progress in each. */
export const LevelView = ({
  level,
  courses,
  lessons,
  locale,
}: LevelViewProps) => (
  <div className='mx-auto max-w-6xl pb-16'>
    <PageHero
      eyebrow={`${tx(UI.level, locale)} · ${tx(LEVELS[level].age, locale)}`}
      title={`${LEVELS[level].label} · ${tx(LEVELS[level].title, locale)}`}
      summary={tx(LEVELS[level].summary, locale)}
    />
    <h2 className='sr-only'>{tx(UI.subjects, locale)}</h2>
    <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
      {courses.map((course) => (
        <SubjectCard
          key={course.subject}
          level={level}
          subject={course.subject}
          lessons={lessonsOfSubject(lessons, course.subject)}
          locale={locale}
        />
      ))}
    </div>
  </div>
)
