import { describe, expect, it } from 'vitest'

import type { SubjectCourse } from '@/lib/content/schema'
import { EMPTY_PROGRESS } from '@/lib/progress/constants'
import type { Progress } from '@/lib/progress/schema'
import { INITIAL_SESSION } from '@/lib/revisions/constants'
import type { RevisionCard } from '@/lib/revisions/types'
import {
  afterAnswer,
  boxCounts,
  cardsInScope,
  dueQueue,
  gradeCard,
  nextReturn,
  recordCard,
  revisionCards,
  returnText,
} from '@/lib/revisions/utils'

const card = (lesson: string, id: string, level = 'cm2'): RevisionCard => ({
  key: `${level}/mathematiques/${lesson}#${id}`,
  front: 'q',
  back: 'a',
  subject: 'mathematiques',
  level: level as RevisionCard['level'],
  lessonTitle: 'T',
  lessonPath: `/${level}/mathematiques/${lesson}`,
})

const withCards = (cards: Progress['cards']): Progress => ({
  ...EMPTY_PROGRESS,
  cards,
})

describe('gradeCard', () => {
  it('moves a known card one box up with the right delay', () => {
    expect(gradeCard(undefined, true, '2026-01-01')).toEqual({
      box: 2,
      due: '2026-01-03',
    })
    expect(
      gradeCard({ box: 3, due: '2026-01-01' }, true, '2026-01-01'),
    ).toEqual({ box: 4, due: '2026-01-09' })
  })

  it('stops at box 5 with sixteen days', () => {
    expect(
      gradeCard({ box: 5, due: '2026-01-01' }, true, '2026-01-01'),
    ).toEqual({ box: 5, due: '2026-01-17' })
  })

  it('sends a missed card to box 1 for tomorrow', () => {
    expect(
      gradeCard({ box: 4, due: '2026-01-01' }, false, '2026-01-31'),
    ).toEqual({ box: 1, due: '2026-02-01' })
  })
})

describe('dueQueue', () => {
  const cards = [card('a', '1'), card('a', '2'), card('a', '3')]

  it('puts due reviews first and new cards after, skips future cards', () => {
    const states = {
      [cards[1].key]: { box: 2, due: '2026-01-01' },
      [cards[2].key]: { box: 2, due: '2026-02-01' },
    }
    const queue = dueQueue(cards, states, '2026-01-05')
    expect(queue.map((item) => item.key)).toEqual([cards[1].key, cards[0].key])
  })
})

describe('recordCard', () => {
  it('stores the new box and ignores a card that is not due', () => {
    const progress = recordCard(EMPTY_PROGRESS, 'k#1', true, '2026-01-01')
    expect(progress.cards['k#1']).toEqual({ box: 2, due: '2026-01-03' })
    expect(recordCard(progress, 'k#1', false, '2026-01-01')).toBe(progress)
  })
})

describe('cardsInScope', () => {
  const cards = [card('a', '1'), card('b', '1'), card('c', '1', '6e')]

  it('keeps the cards of started lessons, or the whole level', () => {
    const progress = {
      ...EMPTY_PROGRESS,
      lessons: { 'cm2/mathematiques/a': { best: 1, done: false } },
    } as unknown as Progress
    expect(cardsInScope(cards, progress, 'cm2', 'started')).toHaveLength(1)
    expect(cardsInScope(cards, progress, 'cm2', 'level')).toHaveLength(2)
    expect(cardsInScope(cards, EMPTY_PROGRESS, 'cm2', 'started')).toHaveLength(
      0,
    )
  })

  it('keeps a card already in a box', () => {
    const progress = withCards({
      [cards[2].key]: { box: 1, due: '2026-01-02' },
    })
    expect(cardsInScope(cards, progress, 'cm2', 'started')).toHaveLength(1)
  })
})

describe('counts and returns', () => {
  const cards = [card('a', '1'), card('a', '2'), card('a', '3')]
  const states = {
    [cards[0].key]: { box: 2, due: '2026-01-04' },
    [cards[1].key]: { box: 2, due: '2026-01-04' },
  }

  it('counts the boxes', () => {
    expect(boxCounts(cards, states)).toEqual([0, 2, 0, 0, 0])
  })

  it('finds the next day cards come back', () => {
    const next = nextReturn(cards, states, '2026-01-03')
    expect(next).toEqual({ day: '2026-01-04', count: 2 })
    expect(returnText(next, '2026-01-03', 'fr')).toContain('demain')
    expect(returnText(null, '2026-01-03', 'fr')).toBe('')
  })
})

describe('afterAnswer', () => {
  it('counts an answer only on a turned card', () => {
    expect(afterAnswer(INITIAL_SESSION, true)).toBe(INITIAL_SESSION)
    expect(afterAnswer({ ...INITIAL_SESSION, isFlipped: true }, true)).toEqual({
      ...INITIAL_SESSION,
      seen: 1,
      known: 1,
    })
  })
})

describe('revisionCards', () => {
  it('keys cards by lesson and card id', () => {
    const course = {
      level: 'cm2',
      subject: 'mathematiques',
      chapters: [
        {
          lessons: [
            {
              slug: 'x',
              title: 'X',
              flashcards: [{ id: 'c1', front: 'f', back: 'b' }],
            },
          ],
        },
      ],
    } as unknown as SubjectCourse
    expect(revisionCards([course])[0].key).toBe('cm2/mathematiques/x#c1')
  })
})
