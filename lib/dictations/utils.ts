import {
  DICTATION_LEVELS,
  DICTATION_POINTS,
  DICTATION_STYLES,
  DICTATION_TEXT,
  SPOKEN_MARKS,
} from '@/lib/dictations/constants'
import type {
  DiffOp,
  DictationDiffItem,
  DictationGrade,
  DictationLevelRows,
  DictationRef,
} from '@/lib/dictations/types'
import type { DictationWord } from '@/lib/dictations/schema'
import { formatGrade } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { plural, tx } from '@/lib/i18n/utils'
import type { Progress } from '@/lib/progress/schema'
import { hasVoiceFor } from '@/lib/speech/utils'
import { bestScore } from '@/lib/progress/utils'

const TOKEN = /[\p{L}\p{N}]+(?:['-][\p{L}\p{N}]+)*|[^\s\p{L}\p{N}]/gu

/**
 * Evens out what does not matter: curly or straight apostrophes and quotes,
 * three dots, no-break spaces. Accents, capitals and hyphens are kept.
 */
export const normalizeTypography = (text: string) =>
  text
    .normalize('NFC')
    .replace(/[’‘`´ʼ]/g, "'")
    .replace(/“/g, '«')
    .replace(/”/g, '»')
    .replace(/\.\.\./g, '…')
    .replace(/[  ]/g, ' ')

/** Words and marks of punctuation, in order. Spaces never count. */
export const tokenize = (text: string) =>
  normalizeTypography(text).match(TOKEN) ?? []

export const isWordToken = (token: string) => /[\p{L}\p{N}]/u.test(token)

/**
 * Lays the pupil's tokens against the model's with a longest common
 * subsequence, then pairs the leftovers of each gap: a model token and a
 * written token facing each other are one wrong word.
 */
export const alignTokens = (model: string[], written: string[]): DiffOp[] => {
  const rows = model.length
  const cols = written.length
  const table = Array.from({ length: rows + 1 }, () =>
    new Array<number>(cols + 1).fill(0),
  )
  for (let i = rows - 1; i >= 0; i -= 1) {
    for (let j = cols - 1; j >= 0; j -= 1) {
      table[i][j] =
        model[i] === written[j]
          ? table[i + 1][j + 1] + 1
          : Math.max(table[i + 1][j], table[i][j + 1])
    }
  }

  const ops: DiffOp[] = []
  let missing: string[] = []
  let extra: string[] = []
  const flush = () => {
    const pairs = Math.min(missing.length, extra.length)
    for (let k = 0; k < pairs; k += 1) {
      ops.push({ kind: 'wrong', expected: missing[k], written: extra[k] })
    }
    for (const expected of missing.slice(pairs)) {
      ops.push({ kind: 'missing', expected, written: '' })
    }
    for (const word of extra.slice(pairs)) {
      ops.push({ kind: 'extra', expected: '', written: word })
    }
    missing = []
    extra = []
  }

  let i = 0
  let j = 0
  while (i < rows || j < cols) {
    if (i < rows && j < cols && model[i] === written[j]) {
      flush()
      ops.push({ kind: 'ok', expected: model[i], written: written[j] })
      i += 1
      j += 1
    } else if (j >= cols || (i < rows && table[i + 1][j] >= table[i][j + 1])) {
      missing.push(model[i])
      i += 1
    } else {
      extra.push(written[j])
      j += 1
    }
  }
  flush()
  return ops
}

/** A written word that is another correct spelling counts as the text's word. */
export const acceptVariants = (
  written: string[],
  variants: Record<string, string[]> = {},
) => {
  const canonical = new Map(
    Object.entries(variants).flatMap(([word, others]) =>
      others.map((other) => [normalizeTypography(other), word] as const),
    ),
  )
  return written.map((token) => canonical.get(token) ?? token)
}

/** Aligns the pupil's text with the dictation's groups. */
export const alignDictation = (
  groups: string[],
  text: string,
  variants?: Record<string, string[]>,
) =>
  alignTokens(
    tokenize(groups.join(' ')),
    acceptVariants(tokenize(text), variants),
  )

export const countOps = (ops: DiffOp[]) => ({
  wrong: ops.filter((op) => op.kind === 'wrong').length,
  missing: ops.filter((op) => op.kind === 'missing').length,
  extra: ops.filter((op) => op.kind === 'extra').length,
})

/** The mark is the share of the model's tokens written right, to the half point. */
export const gradeOps = (ops: DiffOp[]): DictationGrade => {
  const total = ops.filter((op) => op.kind !== 'extra').length
  const correct = ops.filter((op) => op.kind === 'ok').length
  const mark = total === 0 ? 0 : Math.round((correct / total) * 40) / 2
  return { correct, total, mark }
}

/** Which of four messages goes with a mark. */
export const markBand = (mark: number) =>
  mark < 10 ? 0 : mark < 14 ? 1 : mark < 18 ? 2 : 3

/** 'l'eau' holds 'eau': a prepared word may follow an elision. */
const endsWithWord = (token: string, word: string) =>
  token === word || token.endsWith(`'${word}`)

/** The prepared words the pupil did not write right, once each. */
export const missedWords = (ops: DiffOp[], words: DictationWord[]) =>
  words.filter((entry) => {
    const wanted = normalizeTypography(entry.word).toLowerCase()
    return ops.some(
      (op) =>
        op.kind !== 'ok' &&
        op.kind !== 'extra' &&
        endsWithWord(op.expected.toLowerCase(), wanted),
    )
  })

/** The words to retype: each wrong or forgotten word of the model, once. */
export const retypeTargets = (ops: DiffOp[]) => {
  const seen = new Set<string>()
  const targets: string[] = []
  for (const op of ops) {
    if (
      (op.kind === 'wrong' || op.kind === 'missing') &&
      isWordToken(op.expected) &&
      !seen.has(op.expected)
    ) {
      seen.add(op.expected)
      targets.push(op.expected)
    }
  }
  return targets
}

export const isRetypeRight = (expected: string, typed: string) =>
  normalizeTypography(typed).trim() === expected

/** A group as a teacher says it: the marks of punctuation are spoken. */
export const spokenGroup = (group: string) =>
  normalizeTypography(group)
    .replace(/[,.;:!?…«»]/g, (mark) => ` ${SPOKEN_MARKS[mark]} `)
    .replace(/\s+/g, ' ')
    .trim()

/** A group said twice, with a stop between. */
export const spokenTwice = (group: string) => {
  const once = spokenGroup(group)
  return `${once}.\n${once}.`
}

/** The whole text for the first reading: no punctuation said aloud. */
export const wholeText = (groups: string[]) => groups.join(' ')

/** Puts a character where the cursor is, replacing the selection. */
export const insertAt = (
  text: string,
  start: number,
  end: number,
  char: string,
) => ({
  text: `${text.slice(0, start)}${char}${text.slice(end)}`,
  caret: start + char.length,
})

export const dictationRefs = <Item extends DictationRef>(
  dictations: Item[],
): DictationRef[] =>
  dictations.map(({ slug, title, level, points }) => ({
    slug,
    title,
    level,
    points,
  }))

/** The index: dictations by level, with spelling points, best mark and tries. */
export const buildDictationLevels = (
  refs: DictationRef[],
  progress: Progress,
  locale: Locale,
): DictationLevelRows[] =>
  DICTATION_LEVELS.map((level) => ({
    id: level.id,
    label: level.label,
    title: tx(level.title, locale),
    rows: refs
      .filter((ref) => ref.level === level.id)
      .map((ref) => {
        const attempts = progress.dictations[ref.slug]
        const best = bestScore(attempts)
        const tries = attempts?.length ?? 0
        return {
          slug: ref.slug,
          title: ref.title,
          href: `/dictees/${ref.slug}`,
          points: ref.points.map((point) =>
            tx(DICTATION_POINTS[point], locale),
          ),
          best: best === null ? null : formatGrade(best, locale),
          tries:
            tries === 0
              ? null
              : plural(
                  tries,
                  tx(DICTATION_TEXT.triesOne, locale),
                  tx(DICTATION_TEXT.triesMany, locale),
                ),
        }
      }),
  })).filter((level) => level.rows.length > 0)

/** True when the device has a French voice. Never call during render on the server. */
export const hasFrenchVoice = () => hasVoiceFor('fr-FR')

export const noFrenchVoice = () => false

/** The correction as a flow of tokens, each marked in place. */
export const buildDiffItems = (ops: DiffOp[]): DictationDiffItem[] =>
  ops.map((op, index) => {
    const previous = index > 0 ? ops[index - 1] : null
    const shown = op.kind === 'extra' ? op.written : op.expected
    const isGlued =
      /^[,.…]$/.test(shown) ||
      (previous !== null &&
        previous.kind !== 'extra' &&
        previous.expected === '«')
    return {
      key: `${index}-${op.kind}`,
      className:
        `${isGlued ? '' : DICTATION_STYLES.gap} ${DICTATION_STYLES[op.kind]}`.trim(),
      plain: op.kind === 'ok' ? op.expected : '',
      struck: op.kind === 'wrong' || op.kind === 'extra' ? op.written : '',
      fixed: op.kind === 'wrong' || op.kind === 'missing' ? op.expected : '',
    }
  })
