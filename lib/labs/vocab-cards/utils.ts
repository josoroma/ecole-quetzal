import type { StatItem } from '@/lib/controls/types'
import { pickedValue } from '@/lib/controls/utils'
import type { ItemState } from '@/lib/exercises/types'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import type { LabSpecOf } from '@/lib/labs/types'
import {
  LISTEN_ROUNDS,
  MATCH_ROUNDS,
  VOCAB_ACTIVITIES,
  VOCAB_CARDS_TEXT,
  VOCAB_LANGUAGES,
} from '@/lib/labs/vocab-cards/constants'
import type {
  ListenPanelView,
  ListenRound,
  MatchRound,
  MatchTileView,
  VocabActivity,
  VocabCard,
  VocabCardsState,
  VocabCardsView,
  VocabSide,
  VocabSpeech,
} from '@/lib/labs/vocab-cards/types'
import { hashString, shuffle } from '@/lib/random/utils'

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

const cardSeed = (cards: VocabCard[]) =>
  hashString(cards.map((card) => card.word).join('|'))

const levelOf = <Level>(levels: readonly Level[], round: number) =>
  levels[Math.min(round, levels.length - 1)]

/**
 * Card positions in a shuffled order, dropping any card that shares its word
 * or its picture with one already kept: a picture then has a single answer.
 */
export const distinctCards = (cards: VocabCard[], seed: number) =>
  shuffle(
    cards.map((_card, index) => index),
    seed,
  ).reduce<number[]>(
    (kept, index) =>
      kept.some(
        (other) =>
          cards[other].word === cards[index].word ||
          cards[other].picture === cards[index].picture,
      )
        ? kept
        : [...kept, index],
    [],
  )

/** The pairs of a matching round. The two columns never come out in the same order. */
export const matchRound = (cards: VocabCard[], round: number): MatchRound => {
  const seed = cardSeed(cards) + round * 101
  const chosen = distinctCards(cards, seed).slice(
    0,
    levelOf(MATCH_ROUNDS, round),
  )
  const words = shuffle(chosen, seed + 1)
  const pictures = shuffle(chosen, seed + 2)
  const isAligned = pictures.every((card, row) => card === words[row])
  return {
    words,
    pictures: isAligned ? [...pictures.slice(1), pictures[0]] : pictures,
  }
}

/** The words of a listening series and, for each, the pictures to choose from. */
export const listenRound = (cards: VocabCard[], round: number): ListenRound => {
  const seed = cardSeed(cards) + round * 211 + 7
  const level = levelOf(LISTEN_ROUNDS, round)
  const pool = distinctCards(cards, seed)
  const targets = pool.slice(0, level.words)
  return {
    targets,
    choices: targets.map((target, step) =>
      shuffle(
        [
          target,
          ...shuffle(
            pool.filter((card) => card !== target),
            seed + step * 13 + 1,
          ).slice(0, level.choices - 1),
        ],
        seed + step * 13 + 2,
      ),
    ),
  }
}

export const initialVocabCards = (): VocabCardsState => ({
  activity: 'look',
  round: 0,
  seen: [],
  picked: null,
  matched: [],
  miss: null,
  step: 0,
  tried: [],
  isFound: false,
  isWordShown: false,
})

/** A fresh start in an activity. The cards already opened stay opened. */
export const enterActivity = (
  state: VocabCardsState,
  activity: VocabActivity,
  round = 0,
): VocabCardsState => ({
  ...initialVocabCards(),
  activity,
  round,
  seen: state.seen,
})

/**
 * A tap in the matching game. The first tap holds a tile; a tap in the other
 * column joins the pair or records the miss.
 */
export const pickMatch = (
  state: VocabCardsState,
  side: VocabSide,
  card: number,
): VocabCardsState => {
  if (state.matched.includes(card)) return state
  const held = state.picked
  if (!held || held.side === side)
    return { ...state, picked: { side, card }, miss: null }
  const word = side === 'word' ? card : held.card
  const picture = side === 'picture' ? card : held.card
  return word === picture
    ? {
        ...state,
        matched: [...state.matched, card],
        picked: null,
        miss: null,
      }
    : { ...state, picked: null, miss: { word, picture } }
}

/** A tap on a picture in the listening game. */
export const pickPicture = (
  state: VocabCardsState,
  target: number,
  card: number,
): VocabCardsState => {
  if (state.isFound || state.tried.includes(card)) return state
  return card === target
    ? { ...state, isFound: true }
    : { ...state, tried: [...state.tried, card] }
}

const nextWord = (state: VocabCardsState): VocabCardsState => ({
  ...state,
  step: state.step + 1,
  tried: [],
  isFound: false,
  isWordShown: false,
})

/**
 * Everything the vocabulary cards show for one activity and one state, with
 * the handlers bound to `update` and to the voice.
 */
export const buildVocabCards = (
  spec: LabSpecOf<'vocab-cards'>,
  state: VocabCardsState,
  locale: Locale,
  update: (change: (current: VocabCardsState) => VocabCardsState) => void,
  speech: VocabSpeech,
): VocabCardsView => {
  const text = (key: keyof typeof VOCAB_CARDS_TEXT) =>
    tx(VOCAB_CARDS_TEXT[key], locale)
  const { cards } = spec
  const wordOf = (card: number) => cards[card].word
  const meaningOf = (card: number) => tx(cards[card].translation, locale)
  const say = (id: string, card: number) => speech.onSpeak(id, cards[card].word)
  const isSilent = !speech.isSupported

  const base = {
    language: spec.language,
    activities: {
      label: text('activity'),
      options: VOCAB_ACTIVITIES.map((activity) => ({
        value: activity,
        label: text(activity),
      })),
      value: state.activity,
      onChange: (next: string[]) => {
        const picked = pickedValue(next, state.activity, VOCAB_ACTIVITIES)
        if (picked === state.activity) return
        update((current) => enterActivity(current, picked))
        if (picked === 'listen')
          say('say-0-0', listenRound(cards, 0).targets[0])
      },
    },
    cards: [],
    words: [],
    pictures: [],
    wordsLabel: text('words'),
    picturesLabel: text('pictures'),
    listen: null,
    slow: isSilent
      ? null
      : {
          label: text('slower'),
          isOn: speech.isSlow,
          onToggle: speech.onToggleSlow,
        },
  }

  if (state.activity === 'match') {
    const round = matchRound(cards, state.round)
    const total = round.words.length
    const found = round.words.filter((card) =>
      state.matched.includes(card),
    ).length
    const isDone = found === total
    const tile = (side: VocabSide, card: number): MatchTileView => {
      const isMatched = state.matched.includes(card)
      const tileState: ItemState = isMatched
        ? 'right'
        : state.miss?.[side] === card
          ? 'wrong'
          : state.picked?.side === side && state.picked.card === card
            ? 'checked'
            : 'idle'
      return {
        key: `${side}-${card}`,
        side,
        text: side === 'word' ? wordOf(card) : cards[card].picture,
        partner: !isMatched
          ? null
          : side === 'word'
            ? cards[card].picture
            : wordOf(card),
        label: side === 'word' ? cards[card].word : meaningOf(card),
        state: tileState,
        isLocked: isMatched,
        onPick: () => {
          if (side === 'word') say(`word-${card}`, card)
          update((current) => pickMatch(current, side, card))
        },
      }
    }
    const stats: StatItem[] = [
      {
        id: 'pairs',
        label: text('pairs'),
        value: `${found} / ${total}`,
        tone: isDone ? 'good' : 'default',
      },
      { id: 'round', label: text('round'), value: String(state.round + 1) },
    ]
    return {
      ...base,
      mission: {
        text: state.miss
          ? fill(text('matchWrong'), {
              word: wordOf(state.miss.word),
              translation: meaningOf(state.miss.word),
            })
          : text('matchMission'),
        doneText: fill(text('matchDone'), { total }),
        isDone,
        nextLabel: text(isDone ? 'nextRound' : 'skip'),
        onNext: () =>
          update((current) =>
            enterActivity(current, 'match', current.round + 1),
          ),
      },
      words: round.words.map((card) => tile('word', card)),
      pictures: round.pictures.map((card) => tile('picture', card)),
      stats,
      reading: text(isSilent ? 'readSilent' : 'readMatch'),
    }
  }

  if (state.activity === 'listen') {
    const round = listenRound(cards, state.round)
    const total = round.targets.length
    const step = Math.min(state.step, total - 1)
    const target = round.targets[step]
    const isLast = step === total - 1
    const isDone = state.isFound && isLast
    const lastTried = state.tried[state.tried.length - 1]
    const sayId = `say-${state.round}-${step}`
    const isWordShown = state.isFound || state.isWordShown || isSilent
    const choices = round.choices[step]
    const panel: ListenPanelView = {
      listen: isSilent
        ? null
        : {
            label: text('hear'),
            isSpeaking: speech.speaking === sayId,
            onClick: () => say(sayId, target),
          },
      word: isWordShown ? wordOf(target) : null,
      translation: state.isFound ? meaningOf(target) : null,
      reveal: isWordShown
        ? null
        : {
            label: text('showWord'),
            onClick: () =>
              update((current) => ({ ...current, isWordShown: true })),
          },
      columns: choices.length === 4 || choices.length === 2 ? 2 : 3,
      choices: choices.map((card) => ({
        key: `choice-${card}`,
        picture: cards[card].picture,
        label: meaningOf(card),
        state:
          card === target && state.isFound
            ? 'right'
            : state.tried.includes(card)
              ? 'wrong'
              : 'idle',
        isLocked: state.isFound || state.tried.includes(card),
        onPick: () => update((current) => pickPicture(current, target, card)),
      })),
      next:
        state.isFound && !isLast
          ? {
              label: text('nextWord'),
              onClick: () => {
                update(nextWord)
                say(`say-${state.round}-${step + 1}`, round.targets[step + 1])
              },
            }
          : null,
      mood: isDone
        ? 'bravo'
        : state.isFound
          ? 'content'
          : lastTried === undefined
            ? 'calme'
            : 'oups',
    }
    const counts = { step: step + 1, total }
    const stats: StatItem[] = [
      {
        id: 'recognised',
        label: text('recognised'),
        value: `${step + (state.isFound ? 1 : 0)} / ${total}`,
        tone: isDone ? 'good' : 'default',
      },
      { id: 'series', label: text('series'), value: String(state.round + 1) },
    ]
    return {
      ...base,
      mission: {
        text: state.isFound
          ? fill(text('listenFound'), {
              word: wordOf(target),
              translation: meaningOf(target),
            })
          : lastTried !== undefined
            ? fill(text(isSilent ? 'listenWrongSilent' : 'listenWrong'), {
                word: wordOf(lastTried),
              })
            : fill(
                text(isSilent ? 'listenMissionSilent' : 'listenMission'),
                counts,
              ),
        doneText: fill(text('listenDone'), counts),
        isDone,
        nextLabel: text(isDone ? 'nextSeries' : 'skip'),
        onNext: () => {
          update((current) =>
            enterActivity(current, 'listen', current.round + 1),
          )
          say(
            `say-${state.round + 1}-0`,
            listenRound(cards, state.round + 1).targets[0],
          )
        },
      },
      listen: panel,
      stats,
      reading: text(isSilent ? 'readSilent' : 'readListen'),
    }
  }

  const total = cards.length
  const seen = state.seen.length
  const counts = { seen, total }
  const stats: StatItem[] = [
    {
      id: 'opened',
      label: text('opened'),
      value: `${seen} / ${total}`,
      tone: seen === total ? 'good' : 'default',
    },
    {
      id: 'language',
      label: text('language'),
      value: tx(VOCAB_LANGUAGES[spec.language], locale),
    },
  ]
  return {
    ...base,
    mission: {
      text: fill(text(isSilent ? 'lookMissionSilent' : 'lookMission'), counts),
      doneText: fill(text('lookDone'), counts),
      isDone: seen === total,
      nextLabel: text('toMatch'),
      onNext: () => update((current) => enterActivity(current, 'match')),
    },
    cards: cards.map((card, index) => {
      const id = `card-${index}`
      const isSeen = state.seen.includes(index)
      return {
        key: id,
        picture: card.picture,
        word: wordOf(index),
        translation: isSeen ? meaningOf(index) : null,
        state: speech.speaking === id ? 'speaking' : isSeen ? 'seen' : 'idle',
        label: isSeen ? `${card.word} : ${meaningOf(index)}` : card.word,
        onOpen: () => {
          say(id, index)
          update((current) =>
            current.seen.includes(index)
              ? current
              : { ...current, seen: [...current.seen, index] },
          )
        },
      }
    }),
    stats,
    reading: isSilent
      ? text('readSilent')
      : fill(text('readLook'), {
          language: tx(VOCAB_LANGUAGES[spec.language], locale),
        }),
  }
}
