import { ExerciseRun } from '@/components/exercises/exercise-run'
import { BlockView } from '@/components/lesson/block-view'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { KeyPoints } from '@/components/lesson/key-points'
import { LessonComplete } from '@/components/lesson/lesson-complete'
import { LessonHero } from '@/components/lesson/lesson-hero'
import { LessonPager } from '@/components/lesson/lesson-pager'
import { LessonSection } from '@/components/lesson/lesson-section'
import { SectionToc } from '@/components/lesson/section-toc'
import { TermList } from '@/components/lesson/term-list'
import { SourceList } from '@/components/sources/source-list'
import type { LessonViewProps } from '@/lib/content/types'
import { lessonToc, subjectPath } from '@/lib/content/utils'
import { UI } from '@/lib/i18n/constants'
import { localizePath, tx } from '@/lib/i18n/utils'

/** A whole lesson page, drawn from the lesson's data. */
export const LessonView = ({ location, sources, locale }: LessonViewProps) => (
  <div className='flex gap-10'>
    <article className='min-w-0 flex-1'>
      <LessonHero
        lessonRef={location.ref}
        objectives={location.lesson.objectives}
        locale={locale}
      />
      {location.lesson.sections.map((section, index) => (
        <LessonSection
          key={section.id}
          id={section.id}
          eyebrow={`${index + 1} / ${location.lesson.sections.length}`}
          title={tx(section.title, locale)}
        >
          {section.blocks.map((block, blockIndex) => (
            <BlockView
              key={`${section.id}-${blockIndex}`}
              block={block}
              subject={location.ref.subject}
              locale={locale}
            />
          ))}
        </LessonSection>
      ))}
      <LessonSection id='a-retenir' title={tx(UI.keyPoints, locale)}>
        <KeyPoints
          title={tx(UI.keyPoints, locale)}
          items={location.lesson.keyPoints.map((item) => tx(item, locale))}
        />
        {location.lesson.terms && location.lesson.terms.length > 0 && (
          <TermList terms={location.lesson.terms} locale={locale} />
        )}
      </LessonSection>
      <LessonSection id='entrainement' title={tx(UI.practice, locale)}>
        <FigureFrame
          kind={tx(UI.practiceKind, locale)}
          title={tx(location.ref.title, locale)}
          subject={location.ref.subject}
          className='max-w-3xl'
        >
          <ExerciseRun
            lessonKey={location.ref.key}
            exercises={location.lesson.practice}
            mode='practice'
          />
        </FigureFrame>
      </LessonSection>
      <LessonSection id='quiz' title={tx(UI.quiz, locale)}>
        <FigureFrame
          kind={tx(UI.quizKind, locale)}
          title={tx(location.ref.title, locale)}
          subject={location.ref.subject}
          className='max-w-3xl'
        >
          <ExerciseRun
            lessonKey={location.ref.key}
            exercises={location.lesson.quiz}
            mode='quiz'
          />
        </FigureFrame>
      </LessonSection>
      <LessonComplete
        lessonKey={location.ref.key}
        subjectHref={localizePath(
          subjectPath(location.ref.level, location.ref.subject),
          locale,
        )}
      />
      {sources.length > 0 && (
        <section className='border-t py-10'>
          <h2 className='mb-3 font-mono text-xs tracking-widest text-muted-foreground uppercase'>
            {tx(UI.sourcesTitle, locale)}
          </h2>
          <SourceList sources={sources} locale={locale} />
        </section>
      )}
      <LessonPager
        previous={location.previous}
        next={location.next}
        locale={locale}
      />
    </article>
    <SectionToc sections={lessonToc(location.lesson, locale)} />
  </div>
)
