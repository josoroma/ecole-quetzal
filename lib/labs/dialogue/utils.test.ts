import { describe, expect, it } from 'vitest'

import type {
  DialogueLine,
  DialogueSpeech,
  DialogueState,
} from '@/lib/labs/dialogue/types'
import {
  buildDialogue,
  enterMode,
  initialDialogue,
  orderSize,
  orderTray,
  pickOrder,
  speakersOf,
} from '@/lib/labs/dialogue/utils'

const lines: DialogueLine[] = [
  { speaker: 'Ana', text: 'Hello!', translation: { fr: 'Salut', es: 'Hola' } },
  {
    speaker: 'Ben',
    text: 'Hi, Ana.',
    translation: { fr: 'Coucou', es: 'Hola' },
  },
  { speaker: 'Ana', text: 'How are you?', translation: 'a' },
  { speaker: 'Ben', text: 'I am fine.', translation: 'b' },
  { speaker: 'Ana', text: 'Bye!', translation: 'c' },
]
const spec = { id: 'dialogue', language: 'en', lines } as const

const voice = (isSupported: boolean): DialogueSpeech => ({
  isSupported,
  speaking: null,
  isSlow: false,
  onSpeak: () => undefined,
  onToggleSlow: () => undefined,
})

const run = (state: DialogueState, isSupported = true) => {
  const box = { state }
  const view = buildDialogue(
    spec,
    state,
    'es',
    (change) => {
      box.state = change(box.state)
    },
    voice(isSupported),
  )
  return { view, box }
}

describe('helpers', () => {
  it('lists speakers in order of appearance', () => {
    expect(speakersOf(lines)).toEqual(['Ana', 'Ben'])
  })

  it('grows the ordering game with the round, up to all the lines', () => {
    expect([0, 1, 2, 3, 9].map((round) => orderSize(lines, round))).toEqual([
      3, 4, 5, 5, 5,
    ])
  })

  it('shuffles the tray without keeping the right order', () => {
    for (let round = 0; round < 6; round += 1) {
      const tray = orderTray(lines, round)
      const size = orderSize(lines, round)
      expect([...tray].sort()).toEqual(
        Array.from({ length: size }, (_, i) => i),
      )
      expect(tray.every((line, position) => line === position)).toBe(false)
    }
  })
})

describe('pickOrder', () => {
  it('places lines only in the right order', () => {
    const wrong = pickOrder(initialDialogue(), lines, 2)
    expect(wrong.placed).toEqual([])
    expect(wrong.miss).toBe(2)
    const first = pickOrder(wrong, lines, 0)
    expect(first.placed).toEqual([0])
    expect(first.miss).toBeNull()
  })

  it('accepts an identical line in its place', () => {
    const twins: DialogueLine[] = [
      { speaker: 'A', text: 'Yes.', translation: 'x' },
      { speaker: 'B', text: 'Oh!', translation: 'x' },
      { speaker: 'A', text: 'Yes.', translation: 'x' },
    ]
    expect(pickOrder(initialDialogue(), twins, 2).placed).toEqual([2])
  })
})

describe('read mode', () => {
  it('counts lines heard and finishes when all are', () => {
    let state = initialDialogue()
    for (let index = 0; index < lines.length; index += 1) {
      const { view, box } = run(state)
      view.bubbles[index].listen?.onClick()
      state = box.state
    }
    const { view } = run(state)
    expect(view.mission.isDone).toBe(true)
    expect(view.stats[0].value).toBe('5 / 5')
  })

  it('keeps translations hidden until asked', () => {
    const { view, box } = run(initialDialogue())
    expect(view.bubbles.every((bubble) => bubble.translation === null)).toBe(
      true,
    )
    view.bubbles[1].translate?.onClick()
    expect(run(box.state).view.bubbles[1].translation).toBe('Hola')
    view.translateAll?.onClick()
    expect(
      run(box.state).view.bubbles.every((bubble) => bubble.translation),
    ).toBe(true)
  })

  it('stays usable without a voice', () => {
    const { view } = run(initialDialogue(), false)
    expect(view.playAll).toBeNull()
    expect(view.slow).toBeNull()
    expect(view.bubbles[0].listen?.label).toBe('Leído')
  })
})

describe('role mode', () => {
  it('hides the lines of the pupil until they are shown', () => {
    let state = enterMode(initialDialogue(), 'role', { role: 0 })
    expect(run(state).view.bubbles).toHaveLength(1)
    expect(run(state).view.bubbles[0].text).toBeNull()
    expect(run(state).view.bubbles[0].cue).toBe('Hola')
    const first = run(state)
    first.view.advance?.onClick()
    state = first.box.state
    const second = run(state)
    expect(second.view.bubbles[0].text).toBe('Hello!')
    expect(second.view.bubbles).toHaveLength(1)
    expect(second.view.advance?.label).toBe('Frase siguiente')
  })

  it('is done when every line has come', () => {
    const state = enterMode(initialDialogue(), 'role', { role: 1, turn: 5 })
    const { view } = run(state)
    expect(view.mission.isDone).toBe(true)
    expect(view.advance).toBeNull()
    expect(view.stats[0].value).toBe('2 / 2')
  })
})

describe('order mode', () => {
  it('finishes when the window is placed, and explains a miss', () => {
    let state = enterMode(initialDialogue(), 'order')
    const miss = run(pickOrder(state, lines, 1))
    expect(miss.view.mission.text).toContain('primera')
    for (let index = 0; index < 3; index += 1) {
      state = pickOrder(state, lines, index)
    }
    const { view } = run(state)
    expect(view.mission.isDone).toBe(true)
    expect(view.tray).toHaveLength(0)
    expect(view.bubbles.map((bubble) => bubble.text)).toEqual([
      'Hello!',
      'Hi, Ana.',
      'How are you?',
    ])
  })
})
