import { pickedValue } from '@/lib/controls/utils'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import type { MascotMood } from '@/lib/mascot/types'
import {
  MENTAL_BUTTON_SELECTOR,
  MENTAL_FIELD_SELECTOR,
  MENTAL_FREE_COUNT,
  MENTAL_HURRY_SECONDS,
  MENTAL_MAX_INPUT,
  MENTAL_MODES,
  MENTAL_PAD_KEYS,
  MENTAL_PAD_SELECTOR,
  MENTAL_POOL_SIZE,
  MENTAL_RING,
  MENTAL_RING_LABELS,
  MENTAL_RING_TONES,
  MENTAL_ROUND_SECONDS,
  MENTAL_SKILL_INFO,
  MENTAL_SKILLS,
  MENTAL_TEXT,
} from '@/lib/mental/constants'
import type { MentalSkill } from '@/lib/mental/schema'
import type {
  MentalAnswer,
  MentalFeedbackView,
  MentalKey,
  MentalMissedItem,
  MentalMode,
  MentalPadKey,
  MentalQuestion,
  MentalResultView,
  MentalRingView,
  MentalRoundActions,
  MentalRoundContext,
  MentalRoundState,
  MentalRoundView,
  MentalSkillCard,
  MentalTrainerState,
  MentalTrainerView,
} from '@/lib/mental/types'
import {
  fillText,
  isRightAnswer,
  makeQuestions,
  mentalRecord,
  recordMentalRound,
  roundSeed,
} from '@/lib/mental/utils'
import type { MentalRecord, Progress } from '@/lib/progress/schema'
import { recordAnswer } from '@/lib/progress/utils'

export const initialMentalRound = (): MentalRoundState => ({
  phase: 'ready',
  mode: 'chrono',
  plays: 0,
  questions: [],
  index: 0,
  input: '',
  secondsLeft: MENTAL_ROUND_SECONDS,
  answers: [],
  bestBefore: 0,
})

/**
 * A new round, dealt from a seed that moves with the count of rounds started.
 * Called from the handler of the start button, never while rendering.
 */
export const startMentalRound = (
  state: MentalRoundState,
  skill: MentalSkill,
  mode: MentalMode,
  record: MentalRecord,
): MentalRoundState => {
  const plays = state.plays + 1
  return {
    phase: 'running',
    mode,
    plays,
    questions: makeQuestions(
      skill,
      roundSeed(skill, record.rounds, plays),
      mode === 'chrono' ? MENTAL_POOL_SIZE : MENTAL_FREE_COUNT,
    ),
    index: 0,
    input: '',
    secondsLeft: MENTAL_ROUND_SECONDS,
    answers: [],
    bestBefore: record.best,
  }
}

/** Gives the round up: back to the start, nothing kept. */
export const stopMentalRound = (state: MentalRoundState): MentalRoundState => ({
  ...initialMentalRound(),
  plays: state.plays,
})

/** The question on screen. Only a running round has one. */
export const currentQuestion = (state: MentalRoundState): MentalQuestion =>
  state.questions[state.index % state.questions.length]

export const countRight = (answers: MentalAnswer[]) =>
  answers.filter((answer) => answer.isRight).length

/** What a key of the pad does to the digits typed so far. */
export const typeMentalKey = (input: string, key: MentalPadKey) => {
  if (key === 'effacer') return input.slice(0, -1)
  if (input.length >= MENTAL_MAX_INPUT) return input
  if (key === ',') return input.includes(',') ? input : `${input || '0'},`
  return input === '0' ? key : `${input}${key}`
}

const answerMental = (
  state: MentalRoundState,
  given: string,
): MentalRoundState => {
  const question = currentQuestion(state)
  const answers = [
    ...state.answers,
    { question, given, isRight: isRightAnswer(given, question.answer) },
  ]
  const isOver = state.mode === 'libre' && answers.length >= MENTAL_FREE_COUNT
  return {
    ...state,
    answers,
    input: '',
    index: state.index + 1,
    phase: isOver ? 'done' : 'running',
  }
}

/** One key, from the pad or the keyboard, while a round runs. */
export const pressMentalKey = (
  state: MentalRoundState,
  key: MentalKey,
): MentalRoundState => {
  if (state.phase !== 'running') return state
  if (key === 'passer') return answerMental(state, '')
  if (key === 'valider')
    return state.input === ''
      ? state
      : answerMental(state, state.input.replace(/,$/, ''))
  const input = typeMentalKey(state.input, key)
  return input === state.input ? state : { ...state, input }
}

/**
 * One second of the clock. On the last one, an answer already typed and right
 * still counts: the pupil had it before the time ran out.
 */
export const tickMentalRound = (state: MentalRoundState): MentalRoundState => {
  if (state.phase !== 'running' || state.mode !== 'chrono') return state
  if (state.secondsLeft > 1)
    return { ...state, secondsLeft: state.secondsLeft - 1 }
  const last = isRightAnswer(state.input, currentQuestion(state).answer)
    ? answerMental(state, state.input)
    : state
  return { ...last, phase: 'done', secondsLeft: 0, input: '' }
}

const isFinishing = (before: MentalRoundState, after: MentalRoundState) =>
  before.phase === 'running' && after.phase === 'done'

/** True when a step gave an answer or ended the round: both go to the vault. */
export const needsSaving = (
  before: MentalRoundState,
  after: MentalRoundState,
) => after.answers.length > before.answers.length || isFinishing(before, after)

/**
 * What a step adds to the pupil's progress: each new answer in the day's log
 * and, when the round ends with at least one answer, the round itself.
 */
export const saveMentalStep = (
  progress: Progress,
  skill: MentalSkill,
  before: MentalRoundState,
  after: MentalRoundState,
  day: string,
): Progress => {
  const logged = after.answers
    .slice(before.answers.length)
    .reduce(
      (current, answer) => recordAnswer(current, answer.isRight, day),
      progress,
    )
  return isFinishing(before, after) && after.answers.length > 0
    ? recordMentalRound(
        logged,
        skill,
        countRight(after.answers),
        after.mode === 'chrono',
      )
    : logged
}

/** The pad key a keyboard key stands for, or null when it is not for the pad. */
export const keyFromKeyboard = (event: {
  key: string
  ctrlKey: boolean
  metaKey: boolean
  altKey: boolean
}): MentalKey | null => {
  if (event.ctrlKey || event.metaKey || event.altKey) return null
  if (event.key === '.') return ','
  if (event.key === 'Backspace' || event.key === 'Delete') return 'effacer'
  if (event.key === 'Enter') return 'valider'
  return (
    MENTAL_PAD_KEYS.find((key) => key === event.key && key !== 'effacer') ??
    null
  )
}

const canLookUp = (
  target: unknown,
): target is { closest: (selector: string) => unknown } =>
  typeof target === 'object' &&
  target !== null &&
  'closest' in target &&
  typeof target.closest === 'function'

/**
 * True when a key press belongs to something else on the page: a text field,
 * or, for Enter, a button outside the pad that has the focus.
 */
export const isKeyTaken = (target: unknown, key: MentalKey) => {
  if (!canLookUp(target)) return false
  if (target.closest(MENTAL_FIELD_SELECTOR)) return true
  return (
    key === 'valider' &&
    Boolean(target.closest(MENTAL_BUTTON_SELECTOR)) &&
    !target.closest(MENTAL_PAD_SELECTOR)
  )
}

/** The arc of the ring for a share from 0 (empty) to 1 (full circle). */
export const ringArc = (share: number) => {
  const length = 2 * Math.PI * MENTAL_RING.radius
  return { length, offset: length * (1 - Math.min(1, Math.max(0, share))) }
}

/** "réponse juste" or "réponses justes": French keeps the singular for zero. */
export const rightText = (count: number, locale: Locale) =>
  tx(
    (locale === 'fr' ? count < 2 : count === 1)
      ? MENTAL_TEXT.rightOne
      : MENTAL_TEXT.rightMany,
    locale,
  )

const givenText = (answer: MentalAnswer, locale: Locale) =>
  answer.given === ''
    ? tx(MENTAL_TEXT.skipped, locale)
    : fillText(tx(MENTAL_TEXT.yourAnswer, locale), { given: answer.given })

/** The questions to look at again, each with its answer and what was typed. */
export const missedItems = (
  answers: MentalAnswer[],
  locale: Locale,
): MentalMissedItem[] =>
  answers.flatMap((answer, index) =>
    answer.isRight
      ? []
      : [
          {
            id: `m${index}`,
            solved: tx(answer.question.solved, locale),
            given: givenText(answer, locale),
          },
        ],
  )

/** The quetzal celebrates a new record, or a series with no mistake. */
export const resultMood = (state: MentalRoundState): MascotMood => {
  const right = countRight(state.answers)
  if (right === 0) return 'calme'
  if (state.mode === 'chrono')
    return right > state.bestBefore ? 'bravo' : 'content'
  if (right === state.answers.length) return 'bravo'
  return right * 10 >= state.answers.length * 6 ? 'content' : 'calme'
}

export const resultMessage = (state: MentalRoundState, locale: Locale) => {
  const right = countRight(state.answers)
  if (state.mode === 'libre')
    return tx(
      right === state.answers.length
        ? MENTAL_TEXT.freeAll
        : MENTAL_TEXT.freeSome,
      locale,
    )
  if (right === 0) return tx(MENTAL_TEXT.noneRight, locale)
  if (right > state.bestBefore) return tx(MENTAL_TEXT.newRecord, locale)
  if (right === state.bestBefore) return tx(MENTAL_TEXT.equalRecord, locale)
  return fillText(tx(MENTAL_TEXT.keepRecord, locale), {
    best: state.bestBefore,
  })
}

const ringView = (
  state: MentalRoundState,
  mode: MentalMode,
  locale: Locale,
): MentalRingView => {
  const isReady = state.phase === 'ready'
  const seconds = isReady ? MENTAL_ROUND_SECONDS : state.secondsLeft
  const answered = isReady ? 0 : state.answers.length
  const index = Math.min(answered + 1, MENTAL_FREE_COUNT)
  if (mode === 'libre')
    return {
      ...ringArc(answered / MENTAL_FREE_COUNT),
      label: `${index}/${MENTAL_FREE_COUNT}`,
      labelSize: MENTAL_RING_LABELS.count,
      ariaLabel: fillText(tx(MENTAL_TEXT.questionOf, locale), {
        index,
        total: MENTAL_FREE_COUNT,
      }),
      tone: MENTAL_RING_TONES.calm,
    }
  return {
    ...ringArc(seconds / MENTAL_ROUND_SECONDS),
    label: String(seconds),
    labelSize: MENTAL_RING_LABELS.seconds,
    ariaLabel: fillText(tx(MENTAL_TEXT.secondsLeft, locale), { seconds }),
    tone:
      state.phase === 'running' && seconds <= MENTAL_HURRY_SECONDS
        ? MENTAL_RING_TONES.hurry
        : MENTAL_RING_TONES.calm,
  }
}

const feedbackView = (
  state: MentalRoundState,
  locale: Locale,
): MentalFeedbackView | null => {
  const last = state.answers[state.answers.length - 1]
  if (state.phase !== 'running' || last === undefined) return null
  return {
    id: `${state.plays}-${state.answers.length}`,
    state: last.isRight ? 'right' : 'wrong',
    solved: tx(last.question.solved, locale),
    detail: last.isRight ? '' : givenText(last, locale),
  }
}

const captionText = (state: MentalRoundState, locale: Locale) => {
  if (state.phase !== 'running') return ''
  return fillText(
    tx(
      state.mode === 'chrono' ? MENTAL_TEXT.question : MENTAL_TEXT.questionOf,
      locale,
    ),
    { index: state.answers.length + 1, total: MENTAL_FREE_COUNT },
  )
}

const resultView = (
  state: MentalRoundState,
  context: MentalRoundContext,
  locale: Locale,
  onReplay: () => void,
): MentalResultView => {
  const right = countRight(state.answers)
  const isTimed = state.mode === 'chrono'
  const unit = rightText(right, locale)
  return {
    mood: resultMood(state),
    tone: context.tone,
    score: String(right),
    outOf: isTimed ? '' : `/ ${state.answers.length}`,
    unit: isTimed ? `${unit} ${tx(MENTAL_TEXT.inOneMinute, locale)}` : unit,
    message: resultMessage(state, locale),
    missedTitle: tx(MENTAL_TEXT.missedTitle, locale),
    noMissed: tx(MENTAL_TEXT.noMissed, locale),
    missed: missedItems(state.answers, locale),
    replayLabel: tx(MENTAL_TEXT.replay, locale),
    onReplay,
  }
}

/**
 * Everything a round draws, for one state and one language, with the handlers
 * bound. The same view serves the lab and the page.
 */
export const buildMentalRound = (
  state: MentalRoundState,
  context: MentalRoundContext,
  locale: Locale,
  actions: MentalRoundActions,
): MentalRoundView => {
  const text = (key: keyof typeof MENTAL_TEXT) => tx(MENTAL_TEXT[key], locale)
  const info = MENTAL_SKILL_INFO[context.skill]
  const isReady = state.phase === 'ready'
  const isRunning = state.phase === 'running'
  const mode = isReady ? context.mode : state.mode
  const right = countRight(state.answers)

  return {
    locale,
    skill: context.skill,
    phase: state.phase,
    mode,
    right,
    answered: state.answers.length,
    bestBefore: isReady ? context.record.best : state.bestBefore,
    record: context.record,
    tipTitle: text('tipTitle'),
    tip: tx(info.tip, locale),
    board: {
      ring: ringView(state, mode, locale),
      caption: captionText(state, locale),
      prompt: isRunning
        ? tx(currentQuestion(state).prompt, locale)
        : isReady
          ? fillText(text('exampleOf'), { example: tx(info.example, locale) })
          : '',
      promptKey: `${state.plays}-${state.phase}-${state.index}`,
      isRunning,
      answer: state.input,
      answerLabel: text('answer'),
      scoreLabel: text('right'),
      score: String(right),
      feedback: feedbackView(state, locale),
      hint: isReady ? text(mode === 'chrono' ? 'hintChrono' : 'hintLibre') : '',
      stopLabel: text('stop'),
      onStop: actions.onStop,
    },
    pad: {
      buttons: MENTAL_PAD_KEYS.map((key) => ({
        key,
        label: key === 'effacer' ? '' : key,
        ariaLabel:
          key === 'effacer' ? text('erase') : key === ',' ? text('comma') : key,
        onPress: () => actions.onKey(key),
      })),
      isLocked: !isRunning,
      okLabel: text('ok'),
      okAriaLabel: text('validate'),
      canValidate: isRunning && state.input !== '',
      onValidate: () => actions.onKey('valider'),
      skipLabel: text('skip'),
      onSkip: () => actions.onKey('passer'),
      startLabel: text(mode === 'chrono' ? 'startChrono' : 'startLibre'),
      onStart: actions.onStart,
    },
    result:
      state.phase === 'done'
        ? resultView(state, context, locale, actions.onStart)
        : null,
    onStart: actions.onStart,
    onStop: actions.onStop,
  }
}

export const initialMentalTrainer = (): MentalTrainerState => ({
  skill: null,
  mode: 'chrono',
})

/** "3 séries", or nothing before the first one. */
export const roundsText = (count: number, locale: Locale) => {
  if (count === 0) return ''
  return count === 1
    ? tx(MENTAL_TEXT.roundsOne, locale)
    : fillText(tx(MENTAL_TEXT.roundsMany, locale), { count })
}

/** One card per skill, with the pupil's record on it. */
export const skillCards = (
  records: Progress['mental'],
  locale: Locale,
  onPick: (skill: MentalSkill) => void,
): MentalSkillCard[] =>
  MENTAL_SKILLS.map((skill) => {
    const info = MENTAL_SKILL_INFO[skill]
    const record = mentalRecord(records, skill)
    return {
      skill,
      symbol: info.symbol,
      title: tx(info.title, locale),
      summary: tx(info.summary, locale),
      hasRecord: record.best > 0,
      recordText:
        record.best > 0
          ? fillText(tx(MENTAL_TEXT.record, locale), { best: record.best })
          : tx(MENTAL_TEXT.noRecord, locale),
      roundsText: roundsText(record.rounds, locale),
      onPick: () => onPick(skill),
    }
  })

/** The page: the choice of a mode and a skill, then the frame of the game. */
export const buildMentalTrainer = (
  state: MentalTrainerState,
  records: Progress['mental'],
  locale: Locale,
  update: (change: (current: MentalTrainerState) => MentalTrainerState) => void,
): MentalTrainerView => {
  const text = (key: keyof typeof MENTAL_TEXT) => tx(MENTAL_TEXT[key], locale)
  const isTimed = state.mode === 'chrono'
  const modeName = text(isTimed ? 'modeChrono' : 'modeLibre')

  return {
    skill: state.skill,
    mode: state.mode,
    gameKey: `${state.skill ?? 'none'}-${state.mode}`,
    modeLabel: text('modeLabel'),
    modeOptions: [
      { value: 'chrono', label: text('modeChrono') },
      { value: 'libre', label: text('modeLibre') },
    ],
    modeHint: text(isTimed ? 'hintChrono' : 'hintLibre'),
    onMode: (next: string[]) =>
      update((current) => ({
        ...current,
        mode: pickedValue(next, current.mode, MENTAL_MODES),
      })),
    pickTitle: text('pickTitle'),
    cards: skillCards(records, locale, (skill) =>
      update((current) => ({ ...current, skill })),
    ),
    frameKind: `${text('eyebrow')} · ${modeName}`,
    frameTitle:
      state.skill === null
        ? ''
        : tx(MENTAL_SKILL_INFO[state.skill].title, locale),
    backLabel: text('back'),
    switchLabel: text(isTimed ? 'toLibre' : 'toChrono'),
    onBack: () => update((current) => ({ ...current, skill: null })),
    onSwitchMode: () =>
      update((current) => ({
        ...current,
        mode: current.mode === 'chrono' ? 'libre' : 'chrono',
      })),
  }
}
