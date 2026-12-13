import { describe, expect, it } from 'vitest'

import type {
  VocabCard,
  VocabCardsState,
  VocabSpeech,
} from '@/lib/labs/vocab-cards/types'
import {
  buildVocabCards,
  distinctCards,
  enterActivity,
  initialVocabCards,
  listenRound,
  matchRound,
  pickMatch,
  pickPicture,
} from '@/lib/labs/vocab-cards/utils'

const WORDS = ['cat', 'dog', 'fish', 'bird', 'horse', 'cow', 'pig', 'duck']
const PICTURES = ['🐱', '🐶', '🐟', '🐦', '🐴', '🐮', '🐷', '🦆']

const cards: VocabCard[] = WORDS.map((word, index) => ({
  word,
  translation: { fr: `fr-${word}`, es: `es-${word}` },
  picture: PICTURES[index],
}))

const spec = { id: 'vocab-cards', language: 'en', cards } as const

const voice = (isSupported: boolean): VocabSpeech => ({
  isSupported,
  speaking: null,
  isSlow: false,
  onSpeak: () => undefined,
  onToggleSlow: () => undefined,
})

const run = (state: VocabCardsState, isSupported = true) => {
  const box = { state }
  const view = buildVocabCards(
    spec,
    state,
    'fr',
    (change) => {
      box.state = change(box.state)
    },
    voice(isSupported),
  )
  return { view, box }
}

describe('distinctCards', () => {
  it('drops cards that repeat a word or a picture', () => {
    const twin: VocabCard[] = [
      ...cards.slice(0, 4),
      { ...cards[0], translation: 'again' },
      { ...cards[1], word: 'puppy' },
    ]
    const kept = distinctCards(twin, 3)
    expect(kept).toHaveLength(4)
    expect(new Set(kept.map((index) => twin[index].word)).size).toBe(4)
  })
})

describe('matchRound', () => {
  it('grows with the round and never repeats a pair', () => {
    const sizes = [0, 1, 2, 3].map(
      (round) => matchRound(cards, round).words.length,
    )
    expect(sizes).toEqual([3, 4, 5, 6])
    const round = matchRound(cards, 1)
    expect(new Set(round.words).size).toBe(4)
    expect([...round.pictures].sort()).toEqual([...round.words].sort())
  })

  it('does not put the columns in the same order', () => {
    for (let round = 0; round < 8; round += 1) {
      const { words, pictures } = matchRound(cards, round)
      expect(pictures.every((card, row) => card === words[row])).toBe(false)
    }
  })
})

describe('pickMatch', () => {
  it('joins a word and its picture', () => {
    const held = pickMatch(initialVocabCards(), 'word', 2)
    const joined = pickMatch(held, 'picture', 2)
    expect(joined.matched).toEqual([2])
    expect(joined.picked).toBeNull()
  })

  it('records a miss and keeps nothing held', () => {
    const missed = pickMatch(
      pickMatch(initialVocabCards(), 'word', 2),
      'picture',
      3,
    )
    expect(missed.matched).toEqual([])
    expect(missed.miss).toEqual({ word: 2, picture: 3 })
  })

  it('replaces the held tile when the same column is tapped again', () => {
    const next = pickMatch(pickMatch(initialVocabCards(), 'word', 1), 'word', 4)
    expect(next.picked).toEqual({ side: 'word', card: 4 })
  })
})

describe('listenRound and pickPicture', () => {
  it('offers the target among distinct pictures', () => {
    const round = listenRound(cards, 0)
    expect(round.targets).toHaveLength(4)
    round.targets.forEach((target, step) => {
      expect(round.choices[step]).toHaveLength(3)
      expect(round.choices[step]).toContain(target)
      expect(new Set(round.choices[step]).size).toBe(3)
    })
  })

  it('finds the target, and remembers wrong tries', () => {
    const wrong = pickPicture(initialVocabCards(), 1, 5)
    expect(wrong.isFound).toBe(false)
    expect(wrong.tried).toEqual([5])
    expect(pickPicture(wrong, 1, 1).isFound).toBe(true)
  })
})

describe('buildVocabCards', () => {
  it('opens a card once and counts it', () => {
    const { view, box } = run(initialVocabCards())
    view.cards[2].onOpen()
    view.cards[2].onOpen()
    expect(box.state.seen).toEqual([2])
    expect(view.cards[2].translation).toBeNull()
    const after = run(box.state).view
    expect(after.cards[2].translation).toBe('fr-fish')
    expect(after.stats[0].value).toBe('1 / 8')
  })

  it('finishes a matching round when every pair is joined', () => {
    let state = enterActivity(initialVocabCards(), 'match')
    const round = matchRound(cards, 0)
    round.words.forEach((card) => {
      state = pickMatch(pickMatch(state, 'word', card), 'picture', card)
    })
    const { view } = run(state)
    expect(view.mission.isDone).toBe(true)
    expect(view.words.every((tile) => tile.isLocked)).toBe(true)
  })

  it('stays usable without a voice', () => {
    const look = run(initialVocabCards(), false).view
    expect(look.slow).toBeNull()
    const listen = run(enterActivity(initialVocabCards(), 'listen'), false).view
    expect(listen.listen?.listen).toBeNull()
    expect(listen.listen?.word).not.toBeNull()
  })
})
