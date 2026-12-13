import type { ReactNode } from 'react'

import type {
  Block,
  Chapter,
  Lesson,
  Section,
  SubjectCourse,
  Term,
} from '@/lib/content/schema'
import type { LevelId, SubjectId } from '@/lib/course/types'
import type { Locale, Txt } from '@/lib/i18n/types'
import type { Source } from '@/lib/sources/types'

export type SectionLink = {
  id: string
  title: string
}

/** A lesson without its content: enough for menus, plans and progress pages. */
export type LessonRef = {
  /** `cm2/mathematiques/fractions`: the key progress is stored under. */
  key: string
  level: LevelId
  subject: SubjectId
  chapterId: string
  chapterTitle: Txt
  slug: string
  title: Txt
  summary: Txt
  minutes: number
  /** French path: `/cm2/mathematiques/fractions`. */
  path: string
  /** Position inside its subject, from 1. */
  number: number
}

export type LessonLocation = {
  course: SubjectCourse
  chapter: Chapter
  lesson: Lesson
  ref: LessonRef
  previous: LessonRef | null
  next: LessonRef | null
}

/** One problem found while checking the course data. */
export type ContentIssue = {
  where: string
  problem: string
}

export type LessonViewProps = {
  location: LessonLocation
  sources: Source[]
  locale: Locale
}

export type LessonHeroProps = {
  lessonRef: LessonRef
  objectives: Txt[]
  locale: Locale
}

export type LessonSectionProps = {
  id: string
  title: string
  eyebrow?: string
  children: ReactNode
}

export type SectionBlocksProps = {
  section: Section
  subject: SubjectId
  locale: Locale
}

export type BlockViewProps = {
  block: Block
  subject: SubjectId
  locale: Locale
}

export type SectionTocProps = {
  sections: SectionLink[]
}

export type LessonPagerProps = {
  previous: LessonRef | null
  next: LessonRef | null
  locale: Locale
}

export type LessonCompleteProps = {
  lessonKey: string
  /** Where "back to the subject" leads, already localised. */
  subjectHref: string
}

export type LessonStatusProps = {
  lessonKey: string
}

export type CalloutTone =
  'idee' | 'attention' | 'astuce' | 'methode' | 'exemple' | 'culture'

export type CalloutProps = {
  tone?: CalloutTone
  title: string
  children: ReactNode
}

export type KeyPointsProps = {
  title: string
  items: string[]
}

export type TermListProps = {
  terms: Term[]
  locale: Locale
}

export type FigureFrameProps = {
  title: string
  /** Small label above the title: "Laboratoire", "Schéma". */
  kind: string
  caption?: ReactNode
  subject?: SubjectId
  children: ReactNode
  className?: string
}

export type RevealProps = {
  children: ReactNode
  /** `load` for headers at the top of a page; `scroll` (default) for the rest. */
  trigger?: 'load' | 'scroll'
  className?: string
}

export type PageHeroProps = {
  eyebrow: string
  title: string
  summary: string
  children?: ReactNode
}

export type ProseProps = {
  children: ReactNode
  className?: string
}

export type StepsBlockProps = {
  block: Extract<Block, { kind: 'steps' }>
  locale: Locale
}

export type TableBlockProps = {
  block: Extract<Block, { kind: 'table' }>
  locale: Locale
}

export type ReadingBlockProps = {
  block: Extract<Block, { kind: 'reading' }>
  locale: Locale
}

export type StarsProps = {
  count: number
  label: string
  className?: string
}

export type SubjectBadgeProps = {
  subject: SubjectId
  locale: Locale
  className?: string
}

export type LessonListProps = {
  lessons: LessonRef[]
  locale: Locale
}

export type ChapterListProps = {
  course: SubjectCourse
  lessons: LessonRef[]
  locale: Locale
}

export type LessonRowView = LessonRef & {
  href: string
  label: string
  stars: number
  starsLabel: string
}

export type SubjectProgressView = {
  done: number
  total: number
  /** Share of the lessons passed, from 0 to 1. */
  share: number
  label: string
}

export type SubjectCardProps = {
  level: LevelId
  subject: SubjectId
  lessons: LessonRef[]
  locale: Locale
}

export type LevelViewProps = {
  level: LevelId
  courses: SubjectCourse[]
  lessons: LessonRef[]
  locale: Locale
}

export type SubjectViewProps = {
  course: SubjectCourse
  lessons: LessonRef[]
  locale: Locale
}

export type HomeViewProps = {
  lessons: LessonRef[]
  locale: Locale
}

export type HomeResumeProps = {
  lessons: LessonRef[]
}

export type LevelCardsProps = {
  lessons: LessonRef[]
  locale: Locale
}

export type LevelParams = {
  params: Promise<{ niveau: string }>
}

export type SubjectParams = {
  params: Promise<{ niveau: string; matiere: string }>
}

export type LessonParams = {
  params: Promise<{ niveau: string; matiere: string; lecon: string }>
}
