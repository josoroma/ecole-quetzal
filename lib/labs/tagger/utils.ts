import type { StatItem } from '@/lib/controls/types'
import { GRAMMAR_TAGS } from '@/lib/grammar/constants'
import type { GrammarTag } from '@/lib/grammar/schema'
import type { L10n, Locale } from '@/lib/i18n/types'
import { typeset } from '@/lib/i18n/utils'
import { TAG_HINTS, TAGGER_TEXT } from '@/lib/labs/tagger/constants'
import type {
  MissingTag,
  StepState,
  TaggerLabels,
  TaggerState,
  TaggerToken,
  TaggerUpdate,
  TaggerView,
  TagTone,
  TokenGrade,
  TokenMark,
} from '@/lib/labs/tagger/types'
import type { LabSpecOf } from '@/lib/labs/types'

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

/** A sentence of the lab in the reader's language, with its blanks filled. */
const say = (
  text: L10n,
  locale: Locale,
  values: Record<string, string | number> = {},
) => typeset(fill(text[locale], values))

const toneOf = (tag: GrammarTag): TagTone => ({
  text: GRAMMAR_TAGS[tag].text,
  bg: GRAMMAR_TAGS[tag].bg,
  line: GRAMMAR_TAGS[tag].line,
})

/**
 * A token the pupil can tap. Punctuation written as its own token is only
 * text, unless the lesson gave it a tag.
 */
export const isTaggable = (token: TaggerToken) =>
  token.tag !== undefined || /[\p{L}\p{N}]/u.test(token.text)

export const gradeToken = (
  token: TaggerToken,
  label: GrammarTag | undefined,
): TokenGrade => {
  if (label === undefined) return token.tag === undefined ? 'none' : 'missed'
  return label === token.tag ? 'right' : 'wrong'
}

export const gradeSentence = (
  tokens: TaggerToken[],
  labels: TaggerLabels,
): TokenGrade[] =>
  tokens.map((token, index) => gradeToken(token, labels[index]))

/** Solved: every expected label is there, and nothing else is labelled. */
export const isSolved = (grades: TokenGrade[]) =>
  grades.every((grade) => grade === 'right' || grade === 'none')

/** The labels still to put down, in the order of the palette. */
export const missingTags = (
  tokens: TaggerToken[],
  labels: TaggerLabels,
  palette: GrammarTag[],
): MissingTag[] =>
  palette
    .map((tag) => ({
      tag,
      count: tokens.filter(
        (token, index) => token.tag === tag && labels[index] === undefined,
      ).length,
    }))
    .filter((entry) => entry.count > 0)

/** The palette without repeats. */
export const paletteTags = (spec: LabSpecOf<'tagger'>): GrammarTag[] => [
  ...new Set(spec.tags),
]

export const activeTag = (
  spec: LabSpecOf<'tagger'>,
  state: TaggerState,
): GrammarTag =>
  state.active !== null && spec.tags.includes(state.active)
    ? state.active
    : spec.tags[0]

/** Tapping puts the label in hand on a token; tapping again takes it off. */
export const tapToken = (
  state: TaggerState,
  index: number,
  tag: GrammarTag,
): TaggerState => {
  const others = Object.fromEntries(
    Object.entries(state.labels).filter(([key]) => Number(key) !== index),
  )
  return {
    ...state,
    labels: state.labels[index] === tag ? others : { ...others, [index]: tag },
    isChecked: false,
  }
}

export const sentenceIndex = (spec: LabSpecOf<'tagger'>, state: TaggerState) =>
  state.sentence % spec.sentences.length

export const checkSentence = (
  spec: LabSpecOf<'tagger'>,
  state: TaggerState,
): TaggerState => {
  const index = sentenceIndex(spec, state)
  const solved = isSolved(
    gradeSentence(spec.sentences[index].tokens, state.labels),
  )
  return {
    ...state,
    isChecked: true,
    solved:
      solved && !state.solved.includes(index)
        ? [...state.solved, index]
        : state.solved,
  }
}

/** The next sentence, bare. Coming back to the first one starts a new round. */
export const nextSentence = (
  spec: LabSpecOf<'tagger'>,
  state: TaggerState,
): TaggerState => {
  const sentence = (sentenceIndex(spec, state) + 1) % spec.sentences.length
  return {
    ...state,
    sentence,
    labels: {},
    isChecked: false,
    solved: sentence === 0 ? [] : state.solved,
  }
}

export const initialTagger = (): TaggerState => ({
  sentence: 0,
  active: null,
  labels: {},
  isChecked: false,
  solved: [],
})

const markOf = (grade: TokenGrade, isChecked: boolean): TokenMark =>
  isChecked && (grade === 'right' || grade === 'wrong') ? grade : 'none'

const stepOf = (index: number, current: number, solved: number[]): StepState =>
  solved.includes(index) ? 'done' : index === current ? 'current' : 'todo'

/**
 * Everything the tagger draws for one sentence, one state and one language,
 * with the handlers bound to `update`.
 */
export const buildTagger = (
  spec: LabSpecOf<'tagger'>,
  state: TaggerState,
  locale: Locale,
  update: TaggerUpdate,
): TaggerView => {
  const text = (key: keyof typeof TAGGER_TEXT) => say(TAGGER_TEXT[key], locale)
  const total = spec.sentences.length
  const index = sentenceIndex(spec, state)
  const tokens = spec.sentences[index].tokens
  const palette = paletteTags(spec)
  const active = activeTag(spec, state)
  const grades = gradeSentence(tokens, state.labels)
  const isDone = state.isChecked && isSolved(grades)
  const hasSpare = tokens.some(
    (token) => isTaggable(token) && token.tag === undefined,
  )
  const placed = Object.keys(state.labels).length
  const expected = tokens.filter((token) => token.tag !== undefined).length
  const wrong = grades.filter((grade) => grade === 'wrong').length
  const missing = missingTags(tokens, state.labels, palette)
  const nameOf = (tag: GrammarTag) => typeset(GRAMMAR_TAGS[tag].label[locale])

  const feedback = [
    wrong === 1
      ? text('wrongOne')
      : wrong > 1
        ? say(TAGGER_TEXT.wrongMany, locale, { count: wrong })
        : '',
    missing.length > 0
      ? say(TAGGER_TEXT.missing, locale, {
          list: missing
            .map(({ tag, count }) =>
              count > 1 ? `${nameOf(tag)} × ${count}` : nameOf(tag),
            )
            .join(', '),
        })
      : '',
  ]
    .filter((part) => part !== '')
    .join(' ')

  const instruction = hasSpare
    ? `${text(spec.mode)} ${text('spare')}`
    : text(spec.mode)

  return {
    paletteLabel: text('palette'),
    palette: palette.map((tag) => ({
      tag,
      label: nameOf(tag),
      short: GRAMMAR_TAGS[tag].short,
      tone: toneOf(tag),
      isActive: tag === active,
      onPick: () => update((current) => ({ ...current, active: tag })),
    })),
    counter: say(TAGGER_TEXT.counter, locale, { current: index + 1, total }),
    steps: spec.sentences.map((_sentence, step) => ({
      key: `s${step}`,
      state: stepOf(step, index, state.solved),
    })),
    sentenceLabel: text('sentence'),
    tokens: tokens.map((token, position) => {
      const label = state.labels[position]
      const mark = markOf(grades[position], state.isChecked)
      const verdict = mark === 'none' ? '' : `, ${text(mark)}`
      return {
        key: `t${index}-${position}`,
        text: typeset(token.text),
        isTaggable: isTaggable(token),
        isLocked: isDone,
        tone: label === undefined ? null : toneOf(label),
        short: label === undefined ? '' : GRAMMAR_TAGS[label].short,
        mark,
        ariaLabel: `${token.text}, ${
          label === undefined ? text('noLabel') : nameOf(label)
        }${verdict}`,
        onTap: () => update((current) => tapToken(current, position, active)),
      }
    }),
    check: {
      label: text('check'),
      isDisabled: placed === 0 || state.isChecked,
      onCheck: () => update((current) => checkSentence(spec, current)),
    },
    clear: {
      label: text('clear'),
      isDisabled: placed === 0 || isDone,
      onClear: () =>
        update((current) => ({ ...current, labels: {}, isChecked: false })),
    },
    mission: {
      text: state.isChecked && feedback !== '' ? feedback : instruction,
      doneText: text(hasSpare ? 'doneSpare' : 'done'),
      isDone,
      nextLabel: text(
        isDone
          ? index === total - 1
            ? 'restart'
            : 'next'
          : total === 1
            ? 'restart'
            : 'skip',
      ),
      onNext: () => update((current) => nextSentence(spec, current)),
    },
    stats: [
      {
        id: 'placed',
        label: text('placed'),
        value: `${placed} / ${expected}`,
        tone: isDone ? 'good' : 'accent',
      },
      {
        id: 'solved',
        label: text('solved'),
        value: `${state.solved.length} / ${total}`,
        tone: state.solved.length === total ? 'good' : 'default',
      },
    ] satisfies StatItem[],
    reading: say(TAG_HINTS[active], locale),
  }
}
