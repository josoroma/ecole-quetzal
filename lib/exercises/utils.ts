import type { ChangeEvent, KeyboardEvent } from 'react'

import type { Exercise } from '@/lib/exercises/schema'
import type {
  BinView,
  ChipView,
  ClozeSegmentView,
  ExerciseBodyView,
  ExerciseResponse,
  ExerciseStatus,
  ItemState,
  MatchItemView,
  OptionView,
  OrderItemView,
  ResponseUpdate,
  RunStep,
} from '@/lib/exercises/types'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import { RUN_MESSAGES } from '@/lib/lesson/constants'
import { MASTERY_SHARE, PASS_SHARE } from '@/lib/progress/constants'
import { hashString, scramble, shuffle } from '@/lib/random/utils'

const SPACES = /[\s\u00a0\u202f]+/g
const GAP = /\{([1-9])\}/g

/** "1 250,5" or "1250.5" → 1250.5; "3/4" → 0.75; anything else → NaN. */
export const parseNumber = (text: string) => {
  const compact = text.replace(SPACES, '').replace(',', '.')
  if (compact === '') return Number.NaN
  const fraction = /^(-?\d+)\/(\d+)$/.exec(compact)
  if (fraction) return Number(fraction[1]) / Number(fraction[2])
  return /^-?\d+(\.\d+)?$/.test(compact) ? Number(compact) : Number.NaN
}

/** Trims, collapses spaces and unifies apostrophes; `text` also ignores case and a final full stop. */
export const normalizeText = (text: string, mode: 'text' | 'exact') => {
  const tidy = text.replace(/[’`´]/g, "'").replace(SPACES, ' ').trim()
  return mode === 'exact'
    ? tidy
    : tidy
        .toLocaleLowerCase('fr')
        .replace(/[.!?]+$/, '')
        .trim()
}

export const sameNumber = (left: number, right: number) =>
  Number.isFinite(left) &&
  Number.isFinite(right) &&
  Math.abs(left - right) < 1e-9

/** The options of a choice question in the order the page deals them. */
export const dealOptions = <Option extends { id: string }>(
  exerciseId: string,
  options: Option[],
) => shuffle(options, hashString(exerciseId))

/** The starting order of an ordering question: never the right one. */
export const dealOrder = (exercise: Extract<Exercise, { kind: 'order' }>) =>
  scramble(
    exercise.items.map((item) => item.id),
    hashString(exercise.id),
  )

export const emptyResponse = (exercise: Exercise): ExerciseResponse => {
  switch (exercise.kind) {
    case 'choice':
      return { kind: 'choice', value: null }
    case 'multi':
      return { kind: 'multi', value: [] }
    case 'truefalse':
      return { kind: 'truefalse', value: null }
    case 'input':
      return { kind: 'input', value: '' }
    case 'order':
      return {
        kind: 'order',
        value: exercise.layout === 'ligne' ? [] : dealOrder(exercise),
      }
    case 'match':
      return { kind: 'match', value: {} }
    case 'classify':
      return { kind: 'classify', value: {} }
    case 'cloze':
      return { kind: 'cloze', value: {} }
  }
}

/** True when there is enough on the page to grade. */
export const isComplete = (exercise: Exercise, response: ExerciseResponse) => {
  switch (response.kind) {
    case 'choice':
    case 'truefalse':
      return response.value !== null
    case 'multi':
      return response.value.length > 0
    case 'input':
      return response.value.trim() !== ''
    case 'order':
      return (
        exercise.kind === 'order' &&
        response.value.length === exercise.items.length
      )
    case 'match':
      return (
        exercise.kind === 'match' &&
        Object.keys(response.value).length === exercise.pairs.length
      )
    case 'classify':
      return (
        exercise.kind === 'classify' &&
        Object.keys(response.value).length === exercise.items.length
      )
    case 'cloze':
      return (
        exercise.kind === 'cloze' &&
        exercise.gaps.every((gap) => response.value[gap.id] !== undefined)
      )
  }
}

export const isCorrect = (exercise: Exercise, response: ExerciseResponse) => {
  if (exercise.kind === 'choice' && response.kind === 'choice')
    return response.value === exercise.answer
  if (exercise.kind === 'truefalse' && response.kind === 'truefalse')
    return response.value === exercise.answer
  if (exercise.kind === 'multi' && response.kind === 'multi')
    return (
      response.value.length === exercise.answers.length &&
      exercise.answers.every((id) => response.value.includes(id))
    )
  if (exercise.kind === 'input' && response.kind === 'input') {
    if (exercise.mode === 'number') {
      const given = parseNumber(response.value)
      return exercise.answers.some((answer) =>
        sameNumber(parseNumber(answer), given),
      )
    }
    const mode = exercise.mode
    const given = normalizeText(response.value, mode)
    return exercise.answers.some(
      (answer) => normalizeText(answer, mode) === given,
    )
  }
  if (exercise.kind === 'order' && response.kind === 'order')
    return (
      response.value.length === exercise.items.length &&
      exercise.items.every((item, index) => response.value[index] === item.id)
    )
  if (exercise.kind === 'match' && response.kind === 'match')
    return exercise.pairs.every((pair) => response.value[pair.id] === pair.id)
  if (exercise.kind === 'classify' && response.kind === 'classify')
    return exercise.items.every(
      (item) => response.value[item.id] === item.category,
    )
  if (exercise.kind === 'cloze' && response.kind === 'cloze')
    return exercise.gaps.every((gap) => response.value[gap.id] === gap.answer)
  return false
}

/** The right answer in words, for the feedback after a miss. */
export const answerText = (exercise: Exercise, locale: Locale): string => {
  switch (exercise.kind) {
    case 'choice':
      return tx(
        exercise.options.find((option) => option.id === exercise.answer)
          ?.text ?? '',
        locale,
      )
    case 'multi':
      return exercise.options
        .filter((option) => exercise.answers.includes(option.id))
        .map((option) => tx(option.text, locale))
        .join(' · ')
    case 'truefalse':
      return exercise.answer
        ? { fr: 'Vrai', es: 'Verdadero' }[locale]
        : { fr: 'Faux', es: 'Falso' }[locale]
    case 'input':
      return exercise.suffix
        ? `${exercise.answers[0]} ${tx(exercise.suffix, locale)}`
        : exercise.answers[0]
    case 'order':
      return exercise.items
        .map((item) => tx(item.text, locale))
        .join(exercise.layout === 'ligne' ? ' ' : ' → ')
    case 'match':
      return exercise.pairs
        .map((pair) => `${tx(pair.left, locale)} → ${tx(pair.right, locale)}`)
        .join(' · ')
    case 'classify':
      return exercise.categories
        .map(
          (category) =>
            `${tx(category.label, locale)} : ${exercise.items
              .filter((item) => item.category === category.id)
              .map((item) => tx(item.text, locale))
              .join(', ')}`,
        )
        .join(' · ')
    case 'cloze':
      return tx(exercise.text, locale).replace(GAP, (_match, id: string) => {
        const gap = exercise.gaps.find((item) => item.id === id)
        return gap ? tx(gap.options[gap.answer], locale) : ''
      })
  }
}

/** Cuts "Il {1} à l’école." into text and gap ids, in reading order. */
export const clozeParts = (text: string) => {
  const parts: { text: string; gapId: string | null }[] = []
  let cursor = 0
  for (const match of text.matchAll(GAP)) {
    if (match.index > cursor)
      parts.push({ text: text.slice(cursor, match.index), gapId: null })
    parts.push({ text: '', gapId: match[1] })
    cursor = match.index + match[0].length
  }
  if (cursor < text.length)
    parts.push({ text: text.slice(cursor), gapId: null })
  return parts
}

/** French marks out of 20, to the nearest half point. */
export const gradeOutOf20 = (correct: number, total: number) =>
  total === 0 ? 0 : Math.round((correct / total) * 40) / 2

export const shareCorrect = (
  results: Record<string, boolean>,
  total: number,
) => (total === 0 ? 0 : Object.values(results).filter(Boolean).length / total)

/** The sentence under the result: the strongest message the share has earned. */
export const runMessage = (share: number, locale: Locale) =>
  tx(
    RUN_MESSAGES.reduce(
      (kept, message) => (share >= message.from ? message : kept),
      RUN_MESSAGES[0],
    ).text,
    locale,
  )

/** Stars shown at the end of a run: 1 for trying, 2 passed, 3 mastered. */
export const starsForShare = (share: number) =>
  share >= MASTERY_SHARE ? 3 : share >= PASS_SHARE ? 2 : 1

export const moodForShare = (share: number) =>
  share >= MASTERY_SHARE ? 'bravo' : share >= PASS_SHARE ? 'content' : 'calme'

/** One dot per question for the progress strip of a run. */
export const buildRunSteps = (
  exercises: Exercise[],
  results: Record<string, boolean>,
  currentIndex: number,
): RunStep[] =>
  exercises.map((exercise, index) => ({
    id: exercise.id,
    state:
      results[exercise.id] === undefined
        ? index === currentIndex
          ? 'current'
          : 'todo'
        : results[exercise.id]
          ? 'right'
          : 'wrong',
  }))

const chosenState = (
  isChecked: boolean,
  isRight: boolean,
  status: ExerciseStatus,
): ItemState => {
  if (status === 'idle') return isChecked ? 'checked' : 'idle'
  if (isChecked) return isRight ? 'right' : 'wrong'
  return isRight && status === 'correct' ? 'right' : 'idle'
}

const moved = (ids: string[], from: number, to: number) => {
  if (to < 0 || to >= ids.length) return ids
  const next = [...ids]
  const [held] = next.splice(from, 1)
  next.splice(to, 0, held)
  return next
}

/**
 * Turns an exercise, the pupil's response and the grading status into what the
 * body component draws, with every handler already bound.
 */
export const buildBody = (
  exercise: Exercise,
  response: ExerciseResponse,
  status: ExerciseStatus,
  active: string | null,
  locale: Locale,
  update: ResponseUpdate,
  setActive: (id: string | null) => void,
  onSubmit: () => void,
): ExerciseBodyView => {
  const isLocked = status !== 'idle'

  if (exercise.kind === 'choice' || exercise.kind === 'multi') {
    const picked =
      response.kind === 'multi'
        ? response.value
        : response.kind === 'choice' && response.value
          ? [response.value]
          : []
    const right =
      exercise.kind === 'multi' ? exercise.answers : [exercise.answer]
    const isMulti = exercise.kind === 'multi'
    const options: OptionView[] = dealOptions(
      exercise.id,
      exercise.options,
    ).map((option) => ({
      id: option.id,
      text: tx(option.text, locale),
      isChecked: picked.includes(option.id),
      state: chosenState(
        picked.includes(option.id),
        right.includes(option.id),
        status,
      ),
      isDisabled: isLocked,
      onSelect: () =>
        update((current) => {
          if (current.kind === 'multi')
            return {
              kind: 'multi',
              value: current.value.includes(option.id)
                ? current.value.filter((id) => id !== option.id)
                : [...current.value, option.id],
            }
          return { kind: 'choice', value: option.id }
        }),
    }))
    return { kind: 'choice', isMulti, options }
  }

  if (exercise.kind === 'truefalse') {
    const picked = response.kind === 'truefalse' ? response.value : null
    const options: OptionView[] = [true, false].map((value) => ({
      id: String(value),
      text: value
        ? { fr: 'Vrai', es: 'Verdadero' }[locale]
        : { fr: 'Faux', es: 'Falso' }[locale],
      isChecked: picked === value,
      state: chosenState(picked === value, exercise.answer === value, status),
      isDisabled: isLocked,
      onSelect: () => update(() => ({ kind: 'truefalse', value })),
    }))
    return { kind: 'choice', isMulti: false, options }
  }

  if (exercise.kind === 'input')
    return {
      kind: 'input',
      value: response.kind === 'input' ? response.value : '',
      suffix: exercise.suffix ? tx(exercise.suffix, locale) : '',
      inputMode: exercise.mode === 'number' ? 'decimal' : 'text',
      state:
        status === 'idle' ? 'idle' : status === 'correct' ? 'right' : 'wrong',
      isDisabled: isLocked,
      onChange: (event: ChangeEvent<HTMLInputElement>) => {
        const { value } = event.target
        update(() => ({ kind: 'input', value }))
      },
      onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') onSubmit()
      },
    }

  if (exercise.kind === 'order') {
    const layout = exercise.layout ?? 'liste'
    const ids = response.kind === 'order' ? response.value : []
    const textOf = (id: string) =>
      tx(exercise.items.find((item) => item.id === id)?.text ?? '', locale)
    const toItem = (
      id: string,
      index: number,
      total: number,
    ): OrderItemView => ({
      id,
      text: textOf(id),
      state:
        status === 'idle'
          ? 'idle'
          : exercise.items[index]?.id === id
            ? 'right'
            : 'wrong',
      isFirst: index === 0,
      isLast: index === total - 1,
      isDisabled: isLocked,
      onUp: () =>
        update((current) =>
          current.kind === 'order'
            ? { kind: 'order', value: moved(current.value, index, index - 1) }
            : current,
        ),
      onDown: () =>
        update((current) =>
          current.kind === 'order'
            ? { kind: 'order', value: moved(current.value, index, index + 1) }
            : current,
        ),
      onToggle: () =>
        update((current) =>
          current.kind === 'order'
            ? {
                kind: 'order',
                value: current.value.includes(id)
                  ? current.value.filter((item) => item !== id)
                  : [...current.value, id],
              }
            : current,
        ),
    })
    const bankIds =
      layout === 'ligne'
        ? dealOrder(exercise).filter((id) => !ids.includes(id))
        : []
    return {
      kind: 'order',
      layout,
      ids,
      items: ids.map((id, index) => toItem(id, index, ids.length)),
      bank: bankIds.map((id, index) => ({
        ...toItem(id, index, bankIds.length),
        state: 'idle',
      })),
      isDisabled: isLocked,
      onReorder: (next: string[]) =>
        update(() => ({ kind: 'order', value: next })),
    }
  }

  if (exercise.kind === 'match') {
    const links = response.kind === 'match' ? response.value : {}
    const leftIds = exercise.pairs.map((pair) => pair.id)
    const pairNumber = (leftId: string) =>
      links[leftId] === undefined ? 0 : leftIds.indexOf(leftId) + 1
    const leftOfRight = (rightId: string) =>
      leftIds.find((leftId) => links[leftId] === rightId)
    const left: MatchItemView[] = exercise.pairs.map((pair) => ({
      id: pair.id,
      text: tx(pair.left, locale),
      isActive: active === pair.id,
      pair: pairNumber(pair.id),
      state:
        status === 'idle'
          ? links[pair.id] === undefined
            ? 'idle'
            : 'checked'
          : links[pair.id] === pair.id
            ? 'right'
            : 'wrong',
      isDisabled: isLocked,
      onPick: () => setActive(active === pair.id ? null : pair.id),
    }))
    const right: MatchItemView[] = shuffle(
      exercise.pairs,
      hashString(`${exercise.id}:right`),
    ).map((pair) => {
      const owner = leftOfRight(pair.id)
      return {
        id: pair.id,
        text: tx(pair.right, locale),
        isActive: false,
        pair: owner ? pairNumber(owner) : 0,
        state:
          status === 'idle'
            ? owner
              ? 'checked'
              : 'idle'
            : owner === pair.id
              ? 'right'
              : 'wrong',
        isDisabled: isLocked || active === null,
        onPick: () => {
          if (active === null) return
          const chosen = active
          update((current) => {
            if (current.kind !== 'match') return current
            const kept = Object.fromEntries(
              Object.entries(current.value).filter(
                ([leftId, rightId]) => leftId !== chosen && rightId !== pair.id,
              ),
            )
            return { kind: 'match', value: { ...kept, [chosen]: pair.id } }
          })
          setActive(null)
        },
      }
    })
    return { kind: 'match', left, right }
  }

  if (exercise.kind === 'classify') {
    const placed = response.kind === 'classify' ? response.value : {}
    const toChip = (item: (typeof exercise.items)[number]): ChipView => ({
      id: item.id,
      text: tx(item.text, locale),
      isActive: active === item.id,
      state:
        status === 'idle' || placed[item.id] === undefined
          ? 'idle'
          : placed[item.id] === item.category
            ? 'right'
            : 'wrong',
      isDisabled: isLocked,
      onPick: () => setActive(active === item.id ? null : item.id),
    })
    const dealt = shuffle(exercise.items, hashString(exercise.id))
    const bins: BinView[] = exercise.categories.map((category) => ({
      id: category.id,
      label: tx(category.label, locale),
      chips: dealt
        .filter((item) => placed[item.id] === category.id)
        .map(toChip),
      isTarget: active !== null && !isLocked,
      onDrop: () => {
        if (active === null) return
        const chosen = active
        update((current) =>
          current.kind === 'classify'
            ? {
                kind: 'classify',
                value: { ...current.value, [chosen]: category.id },
              }
            : current,
        )
        setActive(null)
      },
    }))
    return {
      kind: 'classify',
      pool: dealt.filter((item) => placed[item.id] === undefined).map(toChip),
      bins,
    }
  }

  const values = response.kind === 'cloze' ? response.value : {}
  const segments: ClozeSegmentView[] = clozeParts(
    tx(exercise.text, locale),
  ).map((part, index) => {
    const gap = exercise.gaps.find((item) => item.id === part.gapId)
    if (!gap) return { key: `t${index}`, text: part.text, gap: null }
    const value = values[gap.id] ?? -1
    return {
      key: `g${gap.id}`,
      text: '',
      gap: {
        id: gap.id,
        options: gap.options.map((option) => tx(option, locale)),
        value,
        state:
          status === 'idle'
            ? value >= 0
              ? 'checked'
              : 'idle'
            : value === gap.answer
              ? 'right'
              : 'wrong',
        isDisabled: isLocked,
        onChange: (event: ChangeEvent<HTMLSelectElement>) => {
          const picked = Number(event.target.value)
          update((current) =>
            current.kind === 'cloze'
              ? { kind: 'cloze', value: { ...current.value, [gap.id]: picked } }
              : current,
          )
        },
      },
    }
  })
  return { kind: 'cloze', segments }
}
