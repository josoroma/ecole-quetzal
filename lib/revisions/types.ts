import type { KeyboardEvent, RefObject } from 'react'

import type { LevelId, SubjectId } from '@/lib/course/types'
import type { Locale, Txt } from '@/lib/i18n/types'
import type { MascotMood } from '@/lib/mascot/types'
import type { Profile } from '@/lib/progress/schema'

/** A flashcard with only what a revision needs. */
export type RevisionCard = {
  /** `cm2/mathematiques/fractions#role-numerateur`: the key its box is stored under. */
  key: string
  front: Txt
  back: Txt
  subject: SubjectId
  level: LevelId
  lessonTitle: Txt
  /** French path of the lesson: `/cm2/mathematiques/fractions`. */
  lessonPath: string
}

/** `started`: the lessons the pupil has opened. `level`: every lesson of their level as well. */
export type RevisionScope = 'started' | 'level'

/** What changes while the pupil revises; the boxes themselves are in the progress. */
export type RevisionSession = {
  scope: RevisionScope
  /** Cards answered since the session began. */
  seen: number
  known: number
  isFlipped: boolean
}

export type SessionUpdate = (
  update: (current: RevisionSession) => RevisionSession,
) => void

/**
 * `loading` until the date is known, `card` while a card is up, `done` after
 * a session, `rest` when nothing is due, `unstarted` and `empty` when there
 * is no card to revise at all.
 */
export type RevisionPhase =
  'loading' | 'card' | 'done' | 'rest' | 'unstarted' | 'empty'

export type NextReturn = {
  day: string
  count: number
}

export type ScopeChoice = {
  id: RevisionScope
  label: string
  isActive: boolean
  onPick: () => void
}

export type CardView = {
  key: string
  front: string
  back: string
  subject: SubjectId
  subjectLabel: string
  lessonTitle: string
  lessonHref: string
  /** "Carte 3 / 14". */
  counter: string
  /** "Boîte 2". */
  box: string
}

export type CardLabels = {
  question: string
  answer: string
  flipHint: string
  flipBack: string
  known: string
  notYet: string
  gradeHelp: string
  keyboard: string
  lesson: string
}

export type SheetView = {
  key: string
  x: number
  y: number
}

export type BoxView = {
  box: number
  x: number
  centre: number
  count: number
  /** "4 jours": how long a card of this box waits. */
  interval: string
  ink: string
  sheets: SheetView[]
}

export type BoxesView = {
  kind: string
  title: string
  caption: string
  viewBox: string
  /** The drawing in words, for screen readers. */
  label: string
  items: BoxView[]
  /** "À revoir aujourd’hui : 9 cartes (6 nouvelles)". */
  dueLine: string
  /** "Prochain retour : demain, 4 cartes." or '' when no card is waiting. */
  nextLine: string
}

/** What the page says when no card is up. */
export type NoticeView = {
  mood: MascotMood
  tone: Profile['avatar']
  title: string
  body: string
  link: { href: string; label: string } | null
  action: { label: string; onPick: () => void } | null
}

export type RevisionsView = {
  phase: RevisionPhase
  scopeLabel: string
  scopes: ScopeChoice[]
  card: CardView | null
  isFlipped: boolean
  labels: CardLabels
  notice: NoticeView | null
  boxes: BoxesView
  onFlip: () => void
}

/** The view plus what the deck needs to answer: handlers and the card's focus target. */
export type RevisionDeckView = RevisionsView & {
  cardRef: RefObject<HTMLButtonElement | null>
  onKnown: () => void
  onNotYet: () => void
  onKeyDown: DeckKeyHandler
}

export type RevisionsViewProps = {
  cards: RevisionCard[]
  locale: Locale
}

export type RevisionDeckProps = {
  cards: RevisionCard[]
}

export type FlipCardProps = {
  card: CardView
  isFlipped: boolean
  labels: CardLabels
  cardRef: RefObject<HTMLButtonElement | null>
  onFlip: () => void
}

export type RevisionBoxesProps = {
  boxes: BoxesView
}

export type RevisionNoticeProps = {
  notice: NoticeView
}

export type DeckKeyHandler = (event: KeyboardEvent<HTMLDivElement>) => void
