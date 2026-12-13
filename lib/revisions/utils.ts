import type { SubjectCourse } from '@/lib/content/schema'
import { lessonKey, lessonPath } from '@/lib/content/utils'
import { LEVELS, SUBJECTS } from '@/lib/course/constants'
import type { LevelId } from '@/lib/course/types'
import type { Locale } from '@/lib/i18n/types'
import { localizePath, plural, tx } from '@/lib/i18n/utils'
import type { CardState, Profile, Progress } from '@/lib/progress/schema'
import { addDays, daysBetween, recordAnswer } from '@/lib/progress/utils'
import {
  BOX_DRAWING,
  BOX_INKS,
  BOX_INTERVALS,
  BOXES,
  REVISIONS_TEXT,
  SESSION_SIZE,
} from '@/lib/revisions/constants'
import type {
  BoxesView,
  BoxView,
  NextReturn,
  NoticeView,
  RevisionCard,
  RevisionPhase,
  RevisionScope,
  RevisionSession,
  RevisionsView,
  SessionUpdate,
} from '@/lib/revisions/types'

const LAST_BOX = BOXES[BOXES.length - 1]

const stateOf = (
  states: Progress['cards'],
  key: string,
): CardState | undefined => states[key]

const countCards = (count: number, locale: Locale) =>
  plural(
    count,
    tx(REVISIONS_TEXT.card, locale),
    tx(REVISIONS_TEXT.cards, locale),
  )

/** `cm2/mathematiques/fractions#role-numerateur`. */
export const cardKey = (lesson: string, cardId: string) => `${lesson}#${cardId}`

export const lessonKeyOfCard = (key: string) => key.split('#')[0]

/** Every flashcard of the course with only what a revision needs, in teaching order. */
export const revisionCards = (courses: SubjectCourse[]): RevisionCard[] =>
  courses.flatMap((course) =>
    course.chapters.flatMap((chapter) =>
      chapter.lessons.flatMap((lesson) =>
        lesson.flashcards.map((card) => ({
          key: cardKey(
            lessonKey(course.level, course.subject, lesson.slug),
            card.id,
          ),
          front: card.front,
          back: card.back,
          subject: course.subject,
          level: course.level,
          lessonTitle: lesson.title,
          lessonPath: lessonPath(course.level, course.subject, lesson.slug),
        })),
      ),
    ),
  )

/**
 * The cards the pupil revises: those of the lessons they have started, and
 * with `level` every lesson of their level. A card already in a box stays in
 * the rotation whatever the choice, so the boxes never lose cards.
 */
export const cardsInScope = (
  cards: RevisionCard[],
  progress: Progress,
  level: LevelId,
  scope: RevisionScope,
) =>
  cards.filter(
    (card) =>
      stateOf(progress.cards, card.key) !== undefined ||
      progress.lessons[lessonKeyOfCard(card.key)] !== undefined ||
      (scope === 'level' && card.level === level),
  )

/** A card never seen waits in box 1 and is due at once. */
export const isDue = (state: CardState | undefined, today: string) =>
  state === undefined || state.due <= today

/** Today's cards: the reviews that have waited longest first, then the new cards in teaching order. */
export const dueQueue = (
  cards: RevisionCard[],
  states: Progress['cards'],
  today: string,
): RevisionCard[] => {
  const reviews = cards
    .flatMap((card) => {
      const state = stateOf(states, card.key)
      return state && state.due <= today ? [{ card, state }] : []
    })
    .sort((left, right) =>
      left.state.due === right.state.due
        ? left.state.box - right.state.box
        : left.state.due < right.state.due
          ? -1
          : 1,
    )
    .map(({ card }) => card)
  return [
    ...reviews,
    ...cards.filter((card) => stateOf(states, card.key) === undefined),
  ]
}

/** Where a card goes after an answer: one box up when known, back to box 1 when not. */
export const gradeCard = (
  state: CardState | undefined,
  isKnown: boolean,
  today: string,
): CardState => {
  const box = isKnown ? Math.min(LAST_BOX, (state?.box ?? 1) + 1) : 1
  return { box, due: addDays(today, BOX_INTERVALS[box - 1]) }
}

/**
 * One answer on a card: its new box, and one more answer in the day's log so
 * a day of revision counts as a day of work. A card that is not due is left
 * alone, which also makes a double tap harmless.
 */
export const recordCard = (
  progress: Progress,
  key: string,
  isKnown: boolean,
  today: string,
): Progress => {
  const state = stateOf(progress.cards, key)
  if (!isDue(state, today)) return progress
  return {
    ...recordAnswer(progress, isKnown, today),
    cards: { ...progress.cards, [key]: gradeCard(state, isKnown, today) },
  }
}

/** How many of the cards sit in each box. Cards never seen are in none. */
export const boxCounts = (cards: RevisionCard[], states: Progress['cards']) =>
  BOXES.map(
    (box) =>
      cards.filter((card) => stateOf(states, card.key)?.box === box).length,
  )

export const freshCount = (cards: RevisionCard[], states: Progress['cards']) =>
  cards.filter((card) => stateOf(states, card.key) === undefined).length

/** The first day after today when cards come back, and how many come back that day. */
export const nextReturn = (
  cards: RevisionCard[],
  states: Progress['cards'],
  today: string,
): NextReturn | null => {
  const days = cards
    .flatMap((card) => {
      const state = stateOf(states, card.key)
      return state && state.due > today ? [state.due] : []
    })
    .sort()
  return days.length === 0
    ? null
    : { day: days[0], count: days.filter((day) => day === days[0]).length }
}

/** "Prochain retour : dans 3 jours, 4 cartes." or '' when no card is waiting. */
export const returnText = (
  next: NextReturn | null,
  today: string,
  locale: Locale,
) => {
  if (!next) return ''
  const wait = daysBetween(today, next.day)
  const when =
    wait <= 1
      ? tx(REVISIONS_TEXT.tomorrow, locale)
      : `${tx(REVISIONS_TEXT.inDays, locale)} ${plural(
          wait,
          tx(REVISIONS_TEXT.day, locale),
          tx(REVISIONS_TEXT.days, locale),
        )}`
  return `${tx(REVISIONS_TEXT.nextReturn, locale)} ${when}, ${countCards(next.count, locale)}.`
}

/** "À revoir aujourd’hui : 9 cartes (6 nouvelles)." */
export const dueText = (due: number, fresh: number, locale: Locale) =>
  `${tx(REVISIONS_TEXT.dueToday, locale)} ${countCards(due, locale)}${
    fresh > 0
      ? ` (${plural(
          fresh,
          tx(REVISIONS_TEXT.fresh, locale),
          tx(REVISIONS_TEXT.freshMany, locale),
        )})`
      : ''
  }.`

/** The five boxes of the drawing, each with its pile of at most five sheets, top sheet first. */
export const boxViews = (counts: number[], locale: Locale): BoxView[] =>
  BOXES.map((box, index) => {
    const x = BOX_DRAWING.left + index * BOX_DRAWING.slot
    const count = counts[index] ?? 0
    const sheets = Math.min(count, BOX_DRAWING.maxSheets)
    return {
      box,
      x,
      centre: x + BOX_DRAWING.boxWidth / 2,
      count,
      interval: plural(
        BOX_INTERVALS[index],
        tx(REVISIONS_TEXT.day, locale),
        tx(REVISIONS_TEXT.days, locale),
      ),
      ink: BOX_INKS[index],
      sheets: Array.from({ length: sheets }, (_unused, sheet) => ({
        key: `${box}-${sheets - sheet}`,
        x: x + BOX_DRAWING.sheetInset,
        y: BOX_DRAWING.sheetTop - (sheets - 1 - sheet) * BOX_DRAWING.sheetStep,
      })),
    }
  })

export const buildBoxes = (
  cards: RevisionCard[],
  states: Progress['cards'],
  due: number,
  nextLine: string,
  locale: Locale,
): BoxesView => {
  const items = boxViews(boxCounts(cards, states), locale)
  return {
    kind: tx(REVISIONS_TEXT.boxesKind, locale),
    title: tx(REVISIONS_TEXT.boxesTitle, locale),
    caption: tx(REVISIONS_TEXT.boxesCaption, locale),
    viewBox: `0 0 ${BOX_DRAWING.width} ${BOX_DRAWING.height}`,
    label: `${items
      .map(
        (item) =>
          `${tx(REVISIONS_TEXT.box, locale)} ${item.box}, ${countCards(item.count, locale)}`,
      )
      .join('. ')}.`,
    items,
    dueLine: dueText(due, freshCount(cards, states), locale),
    nextLine,
  }
}

/** The session after an answer. Only a card turned over can be answered. */
export const afterAnswer = (
  session: RevisionSession,
  isKnown: boolean,
): RevisionSession =>
  session.isFlipped
    ? {
        ...session,
        seen: session.seen + 1,
        known: session.known + (isKnown ? 1 : 0),
        isFlipped: false,
      }
    : session

/** Which screen the pupil is on. */
export const revisionPhase = (
  today: string,
  hasCard: boolean,
  session: RevisionSession,
  inScope: number,
): RevisionPhase => {
  if (today === '') return 'loading'
  if (hasCard) return 'card'
  if (session.seen > 0) return 'done'
  if (inScope > 0) return 'rest'
  return session.scope === 'level' ? 'empty' : 'unstarted'
}

/**
 * The revision page for one pupil on one day: the card that is up, the boxes,
 * and what to say when no card is up. `today` is '' until the page knows the
 * date; nothing is due before that.
 */
export const buildRevisions = (
  cards: RevisionCard[],
  progress: Progress,
  profile: Profile,
  today: string,
  session: RevisionSession,
  locale: Locale,
  setSession: SessionUpdate,
): RevisionsView => {
  const scoped = cardsInScope(cards, progress, profile.level, session.scope)
  const queue = today === '' ? [] : dueQueue(scoped, progress.cards, today)
  const left = Math.min(queue.length, Math.max(0, SESSION_SIZE - session.seen))
  const current = left > 0 ? queue[0] : null
  const phase = revisionPhase(today, current !== null, session, scoped.length)
  const nextLine =
    today === ''
      ? ''
      : returnText(nextReturn(scoped, progress.cards, today), today, locale)
  const levelLabel = LEVELS[profile.level].label

  const notices: Record<RevisionPhase, Omit<NoticeView, 'tone'> | null> = {
    loading: null,
    card: null,
    unstarted: {
      mood: 'calme',
      title: tx(REVISIONS_TEXT.unstartedTitle, locale),
      body: tx(REVISIONS_TEXT.unstartedBody, locale),
      link: {
        href: localizePath(`/${profile.level}`, locale),
        label: `${tx(REVISIONS_TEXT.seeLessons, locale)} ${levelLabel}`,
      },
      action: null,
    },
    empty: {
      mood: 'calme',
      title: tx(REVISIONS_TEXT.noCardsTitle, locale),
      body: tx(REVISIONS_TEXT.noCardsBody, locale),
      link: null,
      action: null,
    },
    rest: {
      mood: 'content',
      title: tx(REVISIONS_TEXT.restTitle, locale),
      body: nextLine === '' ? tx(REVISIONS_TEXT.noReturn, locale) : nextLine,
      link: null,
      action: null,
    },
    done: {
      mood: 'bravo',
      title: tx(REVISIONS_TEXT.doneTitle, locale),
      body: [
        `${tx(REVISIONS_TEXT.doneSeen, locale)} ${countCards(session.seen, locale)} ${tx(REVISIONS_TEXT.doneKnown, locale)} ${session.known}.`,
        queue.length > 0
          ? `${tx(REVISIONS_TEXT.moreLeft, locale)} ${countCards(queue.length, locale)}.`
          : nextLine,
      ]
        .filter((sentence) => sentence !== '')
        .join(' '),
      link: null,
      action:
        queue.length > 0
          ? {
              label: tx(REVISIONS_TEXT.goOn, locale),
              onPick: () =>
                setSession((now) => ({
                  ...now,
                  seen: 0,
                  known: 0,
                  isFlipped: false,
                })),
            }
          : null,
    },
  }
  const notice = notices[phase]
  const scopes: { id: RevisionScope; label: string }[] = [
    { id: 'started', label: tx(REVISIONS_TEXT.scopeStarted, locale) },
    {
      id: 'level',
      label: `${tx(REVISIONS_TEXT.scopeLevel, locale)} ${levelLabel}`,
    },
  ]

  return {
    phase,
    scopeLabel: tx(REVISIONS_TEXT.scopeLabel, locale),
    scopes: scopes.map((scope) => ({
      ...scope,
      isActive: scope.id === session.scope,
      onPick: () =>
        setSession((now) => ({ ...now, scope: scope.id, isFlipped: false })),
    })),
    card: current
      ? {
          key: current.key,
          front: tx(current.front, locale),
          back: tx(current.back, locale),
          subject: current.subject,
          subjectLabel: tx(SUBJECTS[current.subject].short, locale),
          lessonTitle: tx(current.lessonTitle, locale),
          lessonHref: localizePath(current.lessonPath, locale),
          counter: `${tx(REVISIONS_TEXT.cardLabel, locale)} ${session.seen + 1} / ${session.seen + left}`,
          box: `${tx(REVISIONS_TEXT.box, locale)} ${stateOf(progress.cards, current.key)?.box ?? 1}`,
        }
      : null,
    isFlipped: session.isFlipped,
    labels: {
      question: tx(REVISIONS_TEXT.question, locale),
      answer: tx(REVISIONS_TEXT.answer, locale),
      flipHint: tx(REVISIONS_TEXT.flipHint, locale),
      flipBack: tx(REVISIONS_TEXT.flipBack, locale),
      known: tx(REVISIONS_TEXT.known, locale),
      notYet: tx(REVISIONS_TEXT.notYet, locale),
      gradeHelp: tx(REVISIONS_TEXT.gradeHelp, locale),
      keyboard: tx(REVISIONS_TEXT.keyboard, locale),
      lesson: tx(REVISIONS_TEXT.lesson, locale),
    },
    notice: notice ? { ...notice, tone: profile.avatar } : null,
    boxes: buildBoxes(scoped, progress.cards, queue.length, nextLine, locale),
    onFlip: () => setSession((now) => ({ ...now, isFlipped: !now.isFlipped })),
  }
}
