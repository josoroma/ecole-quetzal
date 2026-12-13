import { describe, expect, it } from 'vitest'

import type { TaggerState } from '@/lib/labs/tagger/types'
import {
  buildTagger,
  checkSentence,
  gradeSentence,
  initialTagger,
  isSolved,
  isTaggable,
  missingTags,
  nextSentence,
  tapToken,
} from '@/lib/labs/tagger/utils'
import type { LabSpecOf } from '@/lib/labs/types'

const SPEC: LabSpecOf<'tagger'> = {
  id: 'tagger',
  mode: 'classes',
  tags: ['nom', 'verbe'],
  sentences: [
    {
      tokens: [
        { text: 'Le' },
        { text: 'chat', tag: 'nom' },
        { text: 'dort', tag: 'verbe' },
        { text: '.' },
      ],
    },
    {
      tokens: [
        { text: 'Lina', tag: 'nom' },
        { text: 'chante', tag: 'verbe' },
      ],
    },
  ],
}

const TOKENS = SPEC.sentences[0].tokens

/** Runs the changes a view asks for, as the hook's setState would. */
const play = (
  start: TaggerState,
  act: (view: ReturnType<typeof buildTagger>) => void,
  locale: 'fr' | 'es' = 'fr',
) => {
  let state = start
  act(
    buildTagger(SPEC, state, locale, (change) => {
      state = change(state)
    }),
  )
  return state
}

describe('tagger rules', () => {
  it('lets words be tapped and leaves bare punctuation alone', () => {
    expect(isTaggable({ text: 'chat', tag: 'nom' })).toBe(true)
    expect(isTaggable({ text: 'Le' })).toBe(true)
    expect(isTaggable({ text: '.' })).toBe(false)
    expect(isTaggable({ text: ',' })).toBe(false)
    expect(isTaggable({ text: '!', tag: 'nom' })).toBe(true)
    expect(isTaggable({ text: 'l’étagère' })).toBe(true)
  })

  it('grades each token against the tag of the lesson', () => {
    expect(gradeSentence(TOKENS, { 1: 'nom', 2: 'nom' })).toEqual([
      'none',
      'right',
      'wrong',
      'none',
    ])
    expect(gradeSentence(TOKENS, {})).toEqual([
      'none',
      'missed',
      'missed',
      'none',
    ])
  })

  it('refuses a label on a word that must stay bare', () => {
    const grades = gradeSentence(TOKENS, { 0: 'nom', 1: 'nom', 2: 'verbe' })
    expect(grades[0]).toBe('wrong')
    expect(isSolved(grades)).toBe(false)
    expect(isSolved(gradeSentence(TOKENS, { 1: 'nom', 2: 'verbe' }))).toBe(true)
  })

  it('counts the labels still to put down, in palette order', () => {
    expect(missingTags(TOKENS, {}, ['nom', 'verbe'])).toEqual([
      { tag: 'nom', count: 1 },
      { tag: 'verbe', count: 1 },
    ])
    expect(missingTags(TOKENS, { 1: 'nom' }, ['nom', 'verbe'])).toEqual([
      { tag: 'verbe', count: 1 },
    ])
    expect(missingTags(TOKENS, { 2: 'nom' }, ['nom', 'verbe'])).toEqual([
      { tag: 'nom', count: 1 },
    ])
  })

  it('puts a label on a tap, replaces it, and removes it on a second tap', () => {
    const first = tapToken(initialTagger(), 1, 'nom')
    expect(first.labels).toEqual({ 1: 'nom' })
    expect(tapToken(first, 1, 'verbe').labels).toEqual({ 1: 'verbe' })
    expect(tapToken(first, 1, 'nom').labels).toEqual({})
    expect(tapToken({ ...first, isChecked: true }, 2, 'verbe').isChecked).toBe(
      false,
    )
  })

  it('records a solved sentence once and starts a new round after the last', () => {
    const solved = checkSentence(SPEC, {
      ...initialTagger(),
      labels: { 1: 'nom', 2: 'verbe' },
    })
    expect(solved.isChecked).toBe(true)
    expect(solved.solved).toEqual([0])
    expect(checkSentence(SPEC, solved).solved).toEqual([0])

    const second = nextSentence(SPEC, solved)
    expect(second).toMatchObject({ sentence: 1, labels: {}, solved: [0] })
    expect(nextSentence(SPEC, second)).toMatchObject({
      sentence: 0,
      solved: [],
    })
  })
})

describe('tagger view', () => {
  it('starts with the first label in hand and nothing to check', () => {
    const view = buildTagger(SPEC, initialTagger(), 'fr', () => {})
    expect(view.palette.map((item) => item.isActive)).toEqual([true, false])
    expect(view.counter).toBe('Phrase 1 / 2')
    expect(view.check.isDisabled).toBe(true)
    expect(view.tokens.map((token) => token.isTaggable)).toEqual([
      true,
      true,
      true,
      false,
    ])
    expect(view.mission.text).toContain('sans étiquette')
    expect(view.mission.isDone).toBe(false)
  })

  it('labels a token with the label in hand through the bound handlers', () => {
    const picked = play(initialTagger(), (view) => view.palette[1].onPick())
    expect(picked.active).toBe('verbe')
    const tapped = play(picked, (view) => view.tokens[2].onTap())
    expect(tapped.labels).toEqual({ 2: 'verbe' })
    const view = buildTagger(SPEC, tapped, 'fr', () => {})
    expect(view.tokens[2].short).toBe('V')
    expect(view.tokens[2].tone).not.toBeNull()
    expect(view.stats[0].value).toBe('1 / 2')
  })

  it('says what to look at after a wrong check, in both languages', () => {
    const state: TaggerState = {
      ...initialTagger(),
      labels: { 0: 'nom', 1: 'nom' },
      isChecked: true,
    }
    const french = buildTagger(SPEC, state, 'fr', () => {})
    expect(french.mission.isDone).toBe(false)
    expect(french.tokens.map((token) => token.mark)).toEqual([
      'wrong',
      'right',
      'none',
      'none',
    ])
    expect(french.mission.text).toContain('✗')
    expect(french.mission.text).toContain('verbe')
    const spanish = buildTagger(SPEC, state, 'es', () => {})
    expect(spanish.mission.text).toContain('verbo')
    expect(spanish.tokens[1].text).toBe('chat')
  })

  it('ends the sentence when every label is right, and locks it', () => {
    const state = play(
      { ...initialTagger(), labels: { 1: 'nom', 2: 'verbe' } },
      (view) => view.check.onCheck(),
    )
    const view = buildTagger(SPEC, state, 'fr', () => {})
    expect(view.mission.isDone).toBe(true)
    expect(view.mission.nextLabel).toBe('Phrase suivante')
    expect(view.tokens.every((token) => token.isLocked)).toBe(true)
    expect(view.steps.map((step) => step.state)).toEqual(['done', 'todo'])
    const next = play(state, (current) => current.mission.onNext())
    expect(next.sentence).toBe(1)
    expect(buildTagger(SPEC, next, 'fr', () => {}).counter).toBe('Phrase 2 / 2')
  })

  it('falls back to the first label when the one in hand is not offered', () => {
    const view = buildTagger(
      SPEC,
      { ...initialTagger(), active: 'adjectif' },
      'fr',
      () => {},
    )
    expect(view.palette[0].isActive).toBe(true)
  })
})
