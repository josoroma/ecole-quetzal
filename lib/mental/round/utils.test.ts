import { describe, expect, it, vi } from 'vitest'

import { tx } from '@/lib/i18n/utils'
import {
  MENTAL_FREE_COUNT,
  MENTAL_MAX_INPUT,
  MENTAL_PAD_KEYS,
  MENTAL_POOL_SIZE,
  MENTAL_RING,
  MENTAL_RING_TONES,
  MENTAL_ROUND_SECONDS,
  MENTAL_SKILLS,
} from '@/lib/mental/constants'
import {
  buildMentalRound,
  buildMentalTrainer,
  countRight,
  currentQuestion,
  initialMentalRound,
  initialMentalTrainer,
  isKeyTaken,
  keyFromKeyboard,
  missedItems,
  needsSaving,
  pressMentalKey,
  resultMessage,
  resultMood,
  rightText,
  ringArc,
  roundsText,
  saveMentalStep,
  skillCards,
  startMentalRound,
  stopMentalRound,
  tickMentalRound,
  typeMentalKey,
} from '@/lib/mental/round/utils'
import type {
  MentalMode,
  MentalRoundContext,
  MentalRoundState,
  MentalTrainerState,
} from '@/lib/mental/types'
import { EMPTY_PROGRESS } from '@/lib/progress/constants'
import type { MentalRecord } from '@/lib/progress/schema'

const NO_RECORD: MentalRecord = { best: 0, rounds: 0 }
const DAY = '2026-12-12'

const start = (mode: MentalMode = 'chrono', record = NO_RECORD) =>
  startMentalRound(initialMentalRound(), 'tables', mode, record)

/** Types a whole number on the pad, digit by digit. */
const typeNumber = (state: MentalRoundState, value: number) =>
  [...String(value)].reduce(
    (current, digit) =>
      MENTAL_PAD_KEYS.filter((key) => key === digit).reduce(
        (typed, key) => pressMentalKey(typed, key),
        current,
      ),
    state,
  )

const answerRight = (state: MentalRoundState) =>
  pressMentalKey(typeNumber(state, currentQuestion(state).answer), 'valider')

const answerWrong = (state: MentalRoundState) =>
  pressMentalKey(
    typeNumber(state, currentQuestion(state).answer + 1),
    'valider',
  )

const repeat = (
  state: MentalRoundState,
  times: number,
  step: (current: MentalRoundState) => MentalRoundState,
) => Array.from({ length: times }).reduce<MentalRoundState>(step, state)

/** Runs the clock down to the end of the minute. */
const timeOut = (state: MentalRoundState) =>
  repeat(state, MENTAL_ROUND_SECONDS, tickMentalRound)

const context = (
  mode: MentalMode = 'chrono',
  record = NO_RECORD,
): MentalRoundContext => ({ skill: 'tables', mode, record, tone: 'jade' })

const noActions = { onKey: () => {}, onStart: () => {}, onStop: () => {} }

describe('starting a round', () => {
  it('deals the questions and starts the minute', () => {
    const state = start('chrono', { best: 9, rounds: 4 })
    expect(state.phase).toBe('running')
    expect(state.secondsLeft).toBe(MENTAL_ROUND_SECONDS)
    expect(state.questions).toHaveLength(MENTAL_POOL_SIZE)
    expect(state.plays).toBe(1)
    expect(state.bestBefore).toBe(9)
    expect(start('libre').questions).toHaveLength(MENTAL_FREE_COUNT)
  })

  it('deals the same series for the same counter and another on replay', () => {
    const first = start()
    expect(start().questions).toEqual(first.questions)
    const replay = startMentalRound(first, 'tables', 'chrono', NO_RECORD)
    expect(replay.plays).toBe(2)
    expect(replay.questions).not.toEqual(first.questions)
    expect(start('chrono', { best: 0, rounds: 1 }).questions).not.toEqual(
      first.questions,
    )
  })

  it('goes back to the start when the pupil stops', () => {
    const stopped = stopMentalRound(answerRight(start()))
    expect(stopped.phase).toBe('ready')
    expect(stopped.answers).toEqual([])
    expect(stopped.plays).toBe(1)
  })
})

describe('the number pad', () => {
  it('types digits and one decimal comma', () => {
    expect(typeMentalKey('', '7')).toBe('7')
    expect(typeMentalKey('7', ',')).toBe('7,')
    expect(typeMentalKey('7,', '5')).toBe('7,5')
    expect(typeMentalKey('7,5', ',')).toBe('7,5')
    expect(typeMentalKey('', ',')).toBe('0,')
    expect(typeMentalKey('0', '7')).toBe('7')
    expect(typeMentalKey('0', '0')).toBe('0')
  })

  it('erases the last character and stops at the longest answer', () => {
    expect(typeMentalKey('7,5', 'effacer')).toBe('7,')
    expect(typeMentalKey('', 'effacer')).toBe('')
    const full = '1'.repeat(MENTAL_MAX_INPUT)
    expect(typeMentalKey(full, '2')).toBe(full)
    expect(typeMentalKey(full, 'effacer')).toHaveLength(MENTAL_MAX_INPUT - 1)
  })

  it('does nothing before the round starts or after it ends', () => {
    const ready = initialMentalRound()
    expect(pressMentalKey(ready, '7')).toBe(ready)
    expect(pressMentalKey(ready, 'passer')).toBe(ready)
    const done = timeOut(start())
    expect(pressMentalKey(done, '7')).toBe(done)
  })
})

describe('answering', () => {
  it('counts a right answer and moves to the next question', () => {
    const state = start()
    const next = answerRight(state)
    expect(next.answers).toHaveLength(1)
    expect(next.answers[0].isRight).toBe(true)
    expect(next.index).toBe(1)
    expect(next.input).toBe('')
    expect(currentQuestion(next)).not.toEqual(currentQuestion(state))
  })

  it('keeps a wrong answer with what was typed', () => {
    const state = start()
    const next = answerWrong(state)
    expect(next.answers[0].isRight).toBe(false)
    expect(next.answers[0].given).toBe(
      String(currentQuestion(state).answer + 1),
    )
    expect(next.index).toBe(1)
  })

  it('ignores OK on an empty answer and lets the pupil pass', () => {
    const state = start()
    expect(pressMentalKey(state, 'valider')).toBe(state)
    const passed = pressMentalKey(state, 'passer')
    expect(passed.answers[0]).toMatchObject({ given: '', isRight: false })
  })

  it('reads an answer left with a trailing comma', () => {
    const state = start()
    const typed = pressMentalKey(
      typeNumber(state, currentQuestion(state).answer),
      ',',
    )
    const next = pressMentalKey(typed, 'valider')
    expect(next.answers[0].isRight).toBe(true)
    expect(next.answers[0].given).not.toContain(',')
  })

  it('ends a round without the clock after ten answers', () => {
    const nine = repeat(start('libre'), MENTAL_FREE_COUNT - 1, answerRight)
    expect(nine.phase).toBe('running')
    const ten = answerWrong(nine)
    expect(ten.phase).toBe('done')
    expect(countRight(ten.answers)).toBe(MENTAL_FREE_COUNT - 1)
    expect(start().questions.length).toBeGreaterThan(MENTAL_FREE_COUNT)
  })
})

describe('the clock', () => {
  it('counts down one second at a time and ends the round at zero', () => {
    const state = start()
    expect(tickMentalRound(state).secondsLeft).toBe(MENTAL_ROUND_SECONDS - 1)
    const almost = repeat(state, MENTAL_ROUND_SECONDS - 1, tickMentalRound)
    expect(almost.phase).toBe('running')
    expect(almost.secondsLeft).toBe(1)
    const done = tickMentalRound(almost)
    expect(done.phase).toBe('done')
    expect(done.secondsLeft).toBe(0)
    expect(tickMentalRound(done)).toBe(done)
  })

  it('does not run before the start nor without the clock', () => {
    const ready = initialMentalRound()
    expect(tickMentalRound(ready)).toBe(ready)
    const free = start('libre')
    expect(tickMentalRound(free)).toBe(free)
  })

  it('counts a right answer already typed when the time runs out', () => {
    const almost = repeat(start(), MENTAL_ROUND_SECONDS - 1, tickMentalRound)
    const typed = typeNumber(almost, currentQuestion(almost).answer)
    expect(countRight(tickMentalRound(typed).answers)).toBe(1)
    const wrong = typeNumber(almost, currentQuestion(almost).answer + 1)
    const done = tickMentalRound(wrong)
    expect(done.answers).toEqual([])
    expect(done.input).toBe('')
  })
})

describe('what goes to the vault', () => {
  it('logs each answer in the day', () => {
    const before = start()
    const after = answerRight(before)
    expect(needsSaving(before, after)).toBe(true)
    const saved = saveMentalStep(EMPTY_PROGRESS, 'tables', before, after, DAY)
    expect(saved.days[DAY]).toEqual({ answers: 1, correct: 1 })
    expect(saved.mental).toEqual({})
    const wrong = answerWrong(after)
    const again = saveMentalStep(saved, 'tables', after, wrong, DAY)
    expect(again.days[DAY]).toEqual({ answers: 2, correct: 1 })
  })

  it('saves nothing for a key that only types', () => {
    const before = start()
    expect(needsSaving(before, pressMentalKey(before, '7'))).toBe(false)
    expect(needsSaving(initialMentalRound(), before)).toBe(false)
    expect(needsSaving(before, stopMentalRound(before))).toBe(false)
    const done = timeOut(answerRight(before))
    expect(
      needsSaving(done, startMentalRound(done, 'tables', 'chrono', NO_RECORD)),
    ).toBe(false)
  })

  it('keeps the best minute and counts the round when the time runs out', () => {
    const played = repeat(start(), 3, answerRight)
    const almost = repeat(played, MENTAL_ROUND_SECONDS - 1, tickMentalRound)
    const done = tickMentalRound(almost)
    expect(needsSaving(almost, done)).toBe(true)
    const saved = saveMentalStep(EMPTY_PROGRESS, 'tables', almost, done, DAY)
    expect(saved.mental.tables).toEqual({ best: 3, rounds: 1 })
    expect(saved.days).toEqual({})
  })

  it('counts a round without the clock but leaves the record alone', () => {
    const nine = repeat(start('libre'), MENTAL_FREE_COUNT - 1, answerRight)
    const done = answerRight(nine)
    const saved = saveMentalStep(EMPTY_PROGRESS, 'tables', nine, done, DAY)
    expect(saved.mental.tables).toEqual({ best: 0, rounds: 1 })
    expect(saved.days[DAY]).toEqual({ answers: 1, correct: 1 })
  })

  it('does not count a minute with no answer at all', () => {
    const almost = repeat(start(), MENTAL_ROUND_SECONDS - 1, tickMentalRound)
    const done = tickMentalRound(almost)
    expect(
      saveMentalStep(EMPTY_PROGRESS, 'tables', almost, done, DAY).mental,
    ).toEqual({})
  })
})

describe('the keyboard', () => {
  const press = (key: string, modifiers = {}) =>
    keyFromKeyboard({
      key,
      ctrlKey: false,
      metaKey: false,
      altKey: false,
      ...modifiers,
    })

  it('maps digits, both decimal marks, Backspace and Enter', () => {
    expect(press('7')).toBe('7')
    expect(press(',')).toBe(',')
    expect(press('.')).toBe(',')
    expect(press('Backspace')).toBe('effacer')
    expect(press('Enter')).toBe('valider')
  })

  it('leaves other keys and shortcuts alone', () => {
    expect(press('a')).toBeNull()
    expect(press('effacer')).toBeNull()
    expect(press(' ')).toBeNull()
    expect(press('1', { metaKey: true })).toBeNull()
    expect(press('1', { ctrlKey: true })).toBeNull()
  })

  it('does not take keys typed in a field nor Enter on another button', () => {
    const inside = (matches: string[]) => ({
      closest: (selector: string) =>
        matches.some((match) => selector.includes(match)) ? {} : null,
    })
    expect(isKeyTaken(null, '7')).toBe(false)
    expect(isKeyTaken(inside([]), 'valider')).toBe(false)
    expect(isKeyTaken(inside(['textarea']), '7')).toBe(true)
    expect(isKeyTaken(inside(['button']), 'valider')).toBe(true)
    expect(isKeyTaken(inside(['button']), '7')).toBe(false)
    expect(isKeyTaken(inside(['button', 'data-mental-pad']), 'valider')).toBe(
      false,
    )
  })
})

describe('the ring', () => {
  it('goes from a full circle to nothing and never past either', () => {
    const { length } = ringArc(1)
    expect(length).toBeCloseTo(2 * Math.PI * MENTAL_RING.radius)
    expect(ringArc(1).offset).toBe(0)
    expect(ringArc(0).offset).toBe(length)
    expect(ringArc(0.5).offset).toBeCloseTo(length / 2)
    expect(ringArc(2).offset).toBe(0)
    expect(ringArc(-1).offset).toBe(length)
  })

  it('fits in its viewBox', () => {
    const [left, top, width, height] = MENTAL_RING.viewBox
      .split(' ')
      .map(Number)
    const reach = MENTAL_RING.radius + MENTAL_RING.stroke / 2
    expect(MENTAL_RING.center - reach).toBeGreaterThanOrEqual(left)
    expect(MENTAL_RING.center - reach).toBeGreaterThanOrEqual(top)
    expect(MENTAL_RING.center + reach).toBeLessThanOrEqual(left + width)
    expect(MENTAL_RING.center + reach).toBeLessThanOrEqual(top + height)
    expect(MENTAL_RING.turn).toBe(
      `rotate(-90 ${MENTAL_RING.center} ${MENTAL_RING.center})`,
    )
  })
})

describe('the view of a round', () => {
  it('waits for the pupil: pad locked, an example, a start button', () => {
    const onStart = vi.fn()
    const view = buildMentalRound(initialMentalRound(), context(), 'fr', {
      ...noActions,
      onStart,
    })
    expect(view.phase).toBe('ready')
    expect(view.pad.isLocked).toBe(true)
    expect(view.pad.startLabel).toBe('Démarrer le chrono')
    expect(view.board.prompt).toContain('7 × 8')
    expect(view.board.hint).toContain('une minute')
    expect(view.board.ring.label).toBe('60')
    expect(view.board.ring.offset).toBe(0)
    expect(view.result).toBeNull()
    view.pad.onStart()
    expect(onStart).toHaveBeenCalledOnce()
  })

  it('announces a round without the clock in the chosen language', () => {
    const view = buildMentalRound(
      initialMentalRound(),
      context('libre'),
      'es',
      noActions,
    )
    expect(view.mode).toBe('libre')
    expect(view.pad.startLabel).toBe('Empezar')
    expect(view.board.hint).toContain('sin cronómetro')
    expect(view.board.ring.label).toBe(`1/${MENTAL_FREE_COUNT}`)
    expect(view.board.prompt).toContain('Ejemplo')
  })

  it('shows the question and sends each key to the round', () => {
    const onKey = vi.fn()
    const state = start()
    const view = buildMentalRound(state, context(), 'fr', {
      ...noActions,
      onKey,
    })
    expect(view.board.prompt).toBe(tx(currentQuestion(state).prompt, 'fr'))
    expect(view.board.caption).toBe('Calcul 1')
    expect(view.board.hint).toBe('')
    expect(view.pad.isLocked).toBe(false)
    expect(view.pad.canValidate).toBe(false)
    expect(view.pad.buttons.map((button) => button.key)).toEqual(
      MENTAL_PAD_KEYS,
    )
    view.pad.buttons[0].onPress()
    view.pad.onValidate()
    view.pad.onSkip()
    expect(onKey.mock.calls).toEqual([['1'], ['valider'], ['passer']])
    const typed = buildMentalRound(
      pressMentalKey(state, '4'),
      context(),
      'fr',
      noActions,
    )
    expect(typed.board.answer).toBe('4')
    expect(typed.pad.canValidate).toBe(true)
  })

  it('says at once whether the answer was right, with the calculation', () => {
    const state = start()
    const right = buildMentalRound(
      answerRight(state),
      context(),
      'fr',
      noActions,
    )
    expect(right.board.feedback).toMatchObject({
      state: 'right',
      solved: tx(currentQuestion(state).solved, 'fr'),
      detail: '',
    })
    expect(right.board.score).toBe('1')
    const wrong = buildMentalRound(
      answerWrong(state),
      context(),
      'fr',
      noActions,
    )
    expect(wrong.board.feedback?.state).toBe('wrong')
    expect(wrong.board.feedback?.solved).toBe(
      tx(currentQuestion(state).solved, 'fr'),
    )
    expect(wrong.board.feedback?.detail).toContain(
      String(currentQuestion(state).answer + 1),
    )
    const passed = buildMentalRound(
      pressMentalKey(state, 'passer'),
      context(),
      'es',
      noActions,
    )
    expect(passed.board.feedback?.detail).toBe('Cálculo sin responder')
  })

  it('warns with the colour of the ring in the last seconds', () => {
    const calm = buildMentalRound(start(), context(), 'fr', noActions)
    expect(calm.board.ring.tone).toBe(MENTAL_RING_TONES.calm)
    const late = repeat(start(), MENTAL_ROUND_SECONDS - 5, tickMentalRound)
    const hurry = buildMentalRound(late, context(), 'fr', noActions)
    expect(hurry.board.ring.tone).toBe(MENTAL_RING_TONES.hurry)
    expect(hurry.board.ring.label).toBe('5')
    expect(hurry.board.ring.offset).toBeGreaterThan(0)
    expect(hurry.board.ring.offset).toBeLessThan(hurry.board.ring.length)
  })

  it('ends with the score and the calculations to look at again', () => {
    const onStart = vi.fn()
    const state = start()
    const played = answerWrong(repeat(state, 4, answerRight))
    const view = buildMentalRound(timeOut(played), context(), 'fr', {
      ...noActions,
      onStart,
    })
    expect(view.phase).toBe('done')
    expect(view.right).toBe(4)
    expect(view.answered).toBe(5)
    expect(view.result?.score).toBe('4')
    expect(view.result?.unit).toBe('réponses justes en une minute')
    expect(view.result?.mood).toBe('bravo')
    expect(view.result?.message).toContain('record')
    expect(view.result?.missed).toHaveLength(1)
    expect(view.result?.missed[0].solved).toBe(
      tx(played.answers[4].question.solved, 'fr'),
    )
    view.result?.onReplay()
    expect(onStart).toHaveBeenCalledOnce()
  })
})

describe('the words of the result', () => {
  const finished = (right: number, best: number) =>
    timeOut(repeat(start('chrono', { best, rounds: 3 }), right, answerRight))

  it('tells a new record from a round below it', () => {
    expect(resultMessage(finished(6, 5), 'fr')).toContain('nouveau record')
    expect(resultMood(finished(6, 5))).toBe('bravo')
    expect(resultMessage(finished(5, 5), 'fr')).toContain('égales')
    expect(resultMood(finished(5, 5))).toBe('content')
    expect(resultMessage(finished(3, 5), 'es')).toContain('sigue en 5')
    expect(resultMessage(finished(0, 5), 'fr')).toContain('sans chrono')
    expect(resultMood(finished(0, 5))).toBe('calme')
  })

  it('sends a faultless series towards the clock', () => {
    const all = repeat(start('libre'), MENTAL_FREE_COUNT, answerRight)
    expect(resultMessage(all, 'fr')).toContain('avec le chrono')
    expect(resultMood(all)).toBe('bravo')
    const some = repeat(repeat(start('libre'), 6, answerRight), 4, answerWrong)
    expect(resultMessage(some, 'es')).toContain('otra serie')
    expect(resultMood(some)).toBe('content')
    expect(missedItems(some.answers, 'fr')).toHaveLength(4)
    const few = repeat(repeat(start('libre'), 2, answerRight), 8, answerWrong)
    expect(resultMood(few)).toBe('calme')
    const view = buildMentalRound(some, context('libre'), 'fr', noActions)
    expect(view.result?.outOf).toBe(`/ ${MENTAL_FREE_COUNT}`)
    expect(view.result?.unit).toBe('réponses justes')
  })

  it('agrees the noun with the count in each language', () => {
    expect(rightText(0, 'fr')).toBe('réponse juste')
    expect(rightText(1, 'fr')).toBe('réponse juste')
    expect(rightText(2, 'fr')).toBe('réponses justes')
    expect(rightText(0, 'es')).toBe('respuestas correctas')
    expect(rightText(1, 'es')).toBe('respuesta correcta')
    expect(roundsText(0, 'fr')).toBe('')
    expect(roundsText(1, 'fr')).toBe('1 série')
    expect(roundsText(3, 'es')).toBe('3 series')
  })
})

describe('the trainer page', () => {
  const drive = () => {
    const box = { state: initialMentalTrainer() }
    const update = (
      change: (current: MentalTrainerState) => MentalTrainerState,
    ) => {
      box.state = change(box.state)
    }
    const view = () => buildMentalTrainer(box.state, {}, 'fr', update)
    return { box, view }
  }

  it('shows one card per skill with the record of each', () => {
    const cards = skillCards(
      { tables: { best: 12, rounds: 3 } },
      'fr',
      () => {},
    )
    expect(cards.map((card) => card.skill)).toEqual(MENTAL_SKILLS)
    expect(cards[0].hasRecord).toBe(true)
    expect(cards[0].recordText).toContain('12')
    expect(cards[0].roundsText).toBe('3 séries')
    expect(cards[1].hasRecord).toBe(false)
    expect(cards[1].recordText).toBe('Pas encore de record')
    expect(cards[1].roundsText).toBe('')
  })

  it('opens a game on the chosen skill and comes back', () => {
    const { box, view } = drive()
    expect(view().skill).toBeNull()
    view().cards[3].onPick()
    expect(box.state.skill).toBe(MENTAL_SKILLS[3])
    expect(view().frameTitle.length).toBeGreaterThan(0)
    expect(view().frameKind).toContain('Une minute')
    view().onBack()
    expect(box.state.skill).toBeNull()
  })

  it('switches between the clock and no clock', () => {
    const { box, view } = drive()
    const firstKey = view().gameKey
    view().onMode(['libre'])
    expect(box.state.mode).toBe('libre')
    expect(view().gameKey).not.toBe(firstKey)
    expect(view().switchLabel).toContain('avec le chrono')
    view().onMode([])
    expect(box.state.mode).toBe('libre')
    view().onSwitchMode()
    expect(box.state.mode).toBe('chrono')
    expect(view().modeHint).toContain('une minute')
  })
})
