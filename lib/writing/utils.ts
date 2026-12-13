import { LEVEL_IDS, LEVELS } from '@/lib/course/constants'
import { formatDate, formatNumber } from '@/lib/format/utils'
import type { L10n, Locale } from '@/lib/i18n/types'
import { localizePath, tx } from '@/lib/i18n/utils'
import type { Progress, WritingDraft } from '@/lib/progress/schema'
import type { Criterion, WordRange, WritingSubject } from '@/lib/writing/schema'
import type {
  DraftStatus,
  HighlightView,
  LengthState,
  RemarkView,
  RepeatedWord,
  ReviewHighlights,
  Sentence,
  TextObservations,
  WorkshopActions,
  WorkshopState,
  WorkshopView,
  WritingGroupView,
  WritingRef,
} from '@/lib/writing/types'
import {
  ADULT_STEPS,
  EXCERPT_COUNT,
  EXCERPT_WORDS,
  LONG_SENTENCE_WORDS,
  MAX_TEXT_LENGTH,
  MOMENT_TEXT,
  REPEAT_MIN,
  REPEAT_TOP,
  REVIEW_LEVELS,
  SHORT_LINE_WORDS,
  STATUS_TEXT,
  STOP_WORDS,
  STRENGTH_LEVEL,
  TOP_LEVEL,
  VERSE_GENRES,
  WRITING_GENRES,
  WRITING_MOMENTS,
  WRITING_TEXT,
} from '@/lib/writing/workshop/constants'

const WORD = /aujourd['’]hui|[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*/giu
const LIST_MARK = /^(?:\d{1,2}\s?[.)]|[-–—•*])\s*/
const OPENING = /^[\s«"“‘'’([—–-]+/
const CLOSING = /[\s»"”’')\]]+$/
const END_MARKS = /[.!?…]+/g
/** A closing quote or bracket right after the full stop: « Viens. » */
const CLOSING_AFTER = /^(?:\s?»|["”)\]])+/

/**
 * The words of a text as a teacher counts them: « l'arbre » is two words,
 * « peut-être » and « aujourd'hui » are one.
 */
export const wordsOf = (text: string): string[] => text.match(WORD) ?? []

export const countWords = (text: string) => wordsOf(text).length

/**
 * Cuts one line into sentences. A full stop always ends a sentence. A question
 * mark, an exclamation mark or an ellipsis does not when a small letter
 * follows: « Viens ! dit-elle. » is one sentence.
 */
const cutLine = (line: string) => {
  const pieces: string[] = []
  let start = 0
  for (const mark of line.matchAll(END_MARKS)) {
    const stop = mark.index + mark[0].length
    const closing = line.slice(stop).match(CLOSING_AFTER)
    const end = stop + (closing?.[0].length ?? 0)
    const after = line.slice(end)
    if (end <= start || (after !== '' && !/^\s/.test(after))) continue
    const isFirm =
      mark[0] === '.' &&
      !closing &&
      !/(?:^|\s)etc$/i.test(line.slice(0, mark.index))
    if (!isFirm && /^\p{Ll}/u.test(after.replace(OPENING, ''))) continue
    pieces.push(line.slice(start, end).trim())
    start = end
  }
  const rest = line.slice(start).trim()
  return rest === '' ? pieces : [...pieces, rest]
}

const startsWithCapital = (sentence: string) => {
  const first = sentence.replace(OPENING, '').match(/[\p{L}\p{N}]/u)?.[0]
  return first === undefined || /[\p{Lu}\p{N}]/u.test(first)
}

const endsWithMark = (sentence: string) =>
  /[.!?…]$/.test(sentence.replace(CLOSING, ''))

/**
 * The sentences of a text, each with what the remarks look at. Lenient on
 * purpose, so that a remark is worth reading: a short line with no full stop
 * is taken for a title, a date or a signature; a line that ends with a comma
 * or a colon for a greeting or a heading; the items of a list announced by a
 * colon are not sentences.
 */
export const splitSentences = (text: string): Sentence[] => {
  const sentences: Sentence[] = []
  let isList = false
  let opensList = false
  for (const raw of text.split('\n')) {
    const line = raw.trim()
    if (line === '') continue
    const body = line.replace(LIST_MARK, '')
    isList = LIST_MARK.test(line) && (opensList || isList)
    opensList = body.endsWith(':')
    const pieces = cutLine(body).filter((piece) => countWords(piece) > 0)
    for (const piece of pieces) {
      const words = countWords(piece)
      const hasMark = endsWithMark(piece)
      const isLoose =
        pieces.length === 1 &&
        !hasMark &&
        (/[:,]$/.test(piece) || words <= SHORT_LINE_WORDS)
      sentences.push({
        text: piece,
        words,
        hasCapital: isList || startsWithCapital(piece),
        hasEnd: isList || hasMark || isLoose,
      })
    }
  }
  return sentences
}

/** The first words of a sentence, enough for the pupil to find it. */
export const excerptOf = (sentence: string) => {
  const words = sentence.split(/\s+/)
  return words.length > EXCERPT_WORDS
    ? `${words.slice(0, EXCERPT_WORDS).join(' ')}…`
    : sentence
}

/** The paragraphs of a source text, separated by a blank line. */
export const paragraphsOf = (text: string) =>
  text
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter((paragraph) => paragraph !== '')

export const lengthState = (words: number, range: WordRange): LengthState => {
  if (words === 0) return 'vide'
  if (words < range.min) return 'court'
  return words > range.max ? 'long' : 'cible'
}

/**
 * The most repeated words, grammatical words left out, most used first. Forms
 * are counted as written: « marche » and « marchait » are two words.
 */
export const repeatedWords = (text: string): RepeatedWord[] => {
  const counts = new Map<string, number>()
  for (const word of wordsOf(text.toLowerCase()).flatMap((entry) =>
    entry.split('-'),
  )) {
    if (word.length < 3 || STOP_WORDS.has(word)) continue
    counts.set(word, (counts.get(word) ?? 0) + 1)
  }
  return [...counts]
    .filter(([, count]) => count >= REPEAT_MIN)
    .sort(([, left], [, right]) => right - left)
    .slice(0, REPEAT_TOP)
    .map(([word, count]) => ({ word, count }))
}

/** Everything the remarks are built from. It counts; it does not judge. */
export const observeText = (
  text: string,
  range: WordRange,
): TextObservations => {
  const sentences = splitSentences(text)
  const words = countWords(text)
  return {
    words,
    lines: text.split('\n').filter((line) => countWords(line) > 0).length,
    sentences: sentences.length,
    length: lengthState(words, range),
    noCapital: sentences
      .filter((sentence) => !sentence.hasCapital)
      .map((sentence) => excerptOf(sentence.text)),
    noEnd: sentences
      .filter((sentence) => !sentence.hasEnd)
      .map((sentence) => excerptOf(sentence.text)),
    long: sentences
      .filter((sentence) => sentence.words > LONG_SENTENCE_WORDS)
      .map((sentence) => excerptOf(sentence.text)),
    repeated: repeatedWords(text),
  }
}

export const emptyDraft = (day: string): WritingDraft => ({
  text: '',
  checks: [],
  review: {},
  updated: day,
})

const draftOf = (progress: Progress, slug: string): WritingDraft | undefined =>
  progress.writings[slug]

const withDraft = (
  progress: Progress,
  slug: string,
  day: string,
  change: (draft: WritingDraft) => WritingDraft,
): Progress => ({
  ...progress,
  writings: {
    ...progress.writings,
    [slug]: {
      ...change(draftOf(progress, slug) ?? emptyDraft(day)),
      updated: day,
    },
  },
})

/** Stores the pupil's text. Nothing is written when the text has not changed. */
export const saveText = (
  progress: Progress,
  slug: string,
  text: string,
  day: string,
): Progress => {
  const next = text.slice(0, MAX_TEXT_LENGTH)
  if ((draftOf(progress, slug)?.text ?? '') === next) return progress
  return withDraft(progress, slug, day, (draft) => ({ ...draft, text: next }))
}

/** Ticks or unticks one line of the pupil's checklist. */
export const toggleCheck = (
  progress: Progress,
  slug: string,
  id: string,
  day: string,
): Progress =>
  withDraft(progress, slug, day, (draft) => ({
    ...draft,
    checks: draft.checks.includes(id)
      ? draft.checks.filter((check) => check !== id)
      : [...draft.checks, id],
  }))

/** The adult's level for one criterion; the same level a second time clears it. */
export const setLevel = (
  progress: Progress,
  slug: string,
  id: string,
  level: number,
  day: string,
): Progress =>
  withDraft(progress, slug, day, (draft) => ({
    ...draft,
    review:
      draft.review[id] === level
        ? Object.fromEntries(
            Object.entries(draft.review).filter(([key]) => key !== id),
          )
        : { ...draft.review, [id]: level },
  }))

export const draftStatus = (draft: WritingDraft | undefined): DraftStatus => {
  if (!draft) return 'vide'
  if (Object.keys(draft.review).length > 0) return 'lu'
  return draft.text.trim() !== '' || draft.checks.length > 0
    ? 'en-cours'
    : 'vide'
}

/**
 * One thing that works and one thing to improve, read from the grid: the
 * criterion with the highest level, then the lowest of the others. Ties go to
 * the first in the grid. A criterion at « pas encore » is never a strength,
 * and one at the top level is never a priority.
 */
export const reviewHighlights = (
  criteria: Criterion[],
  review: Record<string, number>,
): ReviewHighlights => {
  const levelOf = (criterion: Criterion): number | undefined =>
    review[criterion.id]
  const rated = criteria.filter((criterion) => levelOf(criterion) !== undefined)
  const best = rated.reduce<Criterion | null>(
    (top, criterion) =>
      top === null || (levelOf(criterion) ?? 0) > (levelOf(top) ?? 0)
        ? criterion
        : top,
    null,
  )
  const strength =
    best !== null && (levelOf(best) ?? 0) >= STRENGTH_LEVEL ? best : null
  const priority = rated
    .filter(
      (criterion) =>
        criterion.id !== strength?.id && (levelOf(criterion) ?? 0) < TOP_LEVEL,
    )
    .reduce<Criterion | null>(
      (low, criterion) =>
        low === null || (levelOf(criterion) ?? 0) < (levelOf(low) ?? 0)
          ? criterion
          : low,
      null,
    )
  return { strength: strength?.id ?? null, priority: priority?.id ?? null }
}

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

/** "87 mots", "1 mot". French keeps the singular for zero. */
const countLabel = (count: number, one: L10n, many: L10n, locale: Locale) => {
  const isOne = locale === 'fr' ? count < 2 : count === 1
  return `${formatNumber(count, locale)} ${tx(isOne ? one : many, locale)}`
}

export const wordsLabel = (count: number, locale: Locale) =>
  countLabel(count, WRITING_TEXT.wordOne, WRITING_TEXT.words, locale)

/** "100 à 150 mots". */
export const lengthLabel = (range: WordRange, locale: Locale) =>
  fill(tx(WRITING_TEXT.lengthRange, locale), range)

/** The subjects without their content, for the index. */
export const writingRefs = (subjects: WritingSubject[]): WritingRef[] =>
  subjects.map(({ slug, title, level, genre, length }) => ({
    slug,
    title,
    level,
    genre,
    length,
  }))

export const findWriting = (subjects: WritingSubject[], slug: string) =>
  subjects.find((subject) => subject.slug === slug) ?? null

/** Route params of every subject. */
export const writingParams = (subjects: WritingSubject[]) =>
  subjects.map((subject) => ({ sujet: subject.slug }))

/** "En cours · 87 mots", "Lu par un adulte · 132 mots", "Pas commencé". */
export const statusLabel = (
  draft: WritingDraft | undefined,
  locale: Locale,
) => {
  const label = tx(STATUS_TEXT[draftStatus(draft)], locale)
  const words = countWords(draft?.text ?? '')
  return words === 0 ? label : `${label} · ${wordsLabel(words, locale)}`
}

/** The index: the subjects of each level with the state of the pupil's draft. */
export const buildWritingList = (
  subjects: WritingRef[],
  progress: Progress,
  locale: Locale,
): WritingGroupView[] =>
  LEVEL_IDS.map((level) => ({
    level,
    heading: `${LEVELS[level].label} · ${tx(LEVELS[level].title, locale)}`,
    rows: subjects
      .filter((subject) => subject.level === level)
      .map((subject) => ({
        slug: subject.slug,
        href: localizePath(`/redactions/${subject.slug}`, locale),
        title: tx(subject.title, locale),
        genre: tx(WRITING_GENRES[subject.genre], locale),
        lengthLabel: lengthLabel(subject.length, locale),
        status: draftStatus(draftOf(progress, subject.slug)),
        statusLabel: statusLabel(draftOf(progress, subject.slug), locale),
      })),
  })).filter((group) => group.rows.length > 0)

const countedRemark = (
  id: string,
  title: string,
  found: string[],
  texts: { fine: string; one: string; many: string },
  values: Record<string, string | number>,
): RemarkView => ({
  id,
  title,
  text: fill(
    found.length === 0
      ? texts.fine
      : found.length === 1
        ? texts.one
        : texts.many,
    { ...values, count: found.length },
  ),
  isFine: found.length === 0,
  excerpts: [...new Set(found)].slice(0, EXCERPT_COUNT),
})

/**
 * The remarks of the reread panel, worded for the pupil. Empty until there is
 * a text. A poem only gets its length and its number of lines.
 */
export const buildRemarks = (
  subject: Pick<WritingSubject, 'genre' | 'length'>,
  text: string,
  locale: Locale,
): RemarkView[] => {
  const seen = observeText(text, subject.length)
  if (seen.words === 0) return []
  const say = (key: keyof typeof WRITING_TEXT) => tx(WRITING_TEXT[key], locale)
  const length: RemarkView = {
    id: 'longueur',
    title: say('lengthTitle'),
    text: fill(
      say(
        seen.length === 'court'
          ? 'lengthShort'
          : seen.length === 'long'
            ? 'lengthLong'
            : 'lengthRight',
      ),
      { ...subject.length, words: wordsLabel(seen.words, locale) },
    ),
    isFine: seen.length === 'cible',
    excerpts: [],
  }
  if (VERSE_GENRES.includes(subject.genre))
    return [
      length,
      {
        id: 'vers',
        title: say('linesTitle'),
        text: fill(say('linesText'), {
          lines: countLabel(
            seen.lines,
            WRITING_TEXT.verseOne,
            WRITING_TEXT.verse,
            locale,
          ),
        }),
        isFine: true,
        excerpts: [],
      },
    ]
  const limit = { limit: LONG_SENTENCE_WORDS }
  return [
    length,
    countedRemark(
      'majuscules',
      say('capitalTitle'),
      seen.noCapital,
      {
        fine: say('capitalFine'),
        one: say('capitalOne'),
        many: say('capitalMany'),
      },
      {},
    ),
    countedRemark(
      'points',
      say('endTitle'),
      seen.noEnd,
      { fine: say('endFine'), one: say('endOne'), many: say('endMany') },
      {},
    ),
    countedRemark(
      'longues',
      say('longTitle'),
      seen.long,
      { fine: say('longFine'), one: say('longOne'), many: say('longMany') },
      limit,
    ),
    {
      id: 'repetitions',
      title: say('repeatTitle'),
      text: say(seen.repeated.length === 0 ? 'repeatFine' : 'repeatLook'),
      isFine: seen.repeated.length === 0,
      excerpts: seen.repeated.map((entry) => `${entry.word} × ${entry.count}`),
    },
  ]
}

const highlight = (
  title: string,
  criterion: Criterion | undefined,
  fallback: string,
  locale: Locale,
): HighlightView => ({
  title,
  text: criterion ? tx(criterion.label, locale) : fallback,
  isFound: criterion !== undefined,
})

/**
 * Everything the workshop of one subject draws, for one state and one
 * language, with the handlers bound to `actions`.
 */
export const buildWorkshop = (
  subject: WritingSubject,
  state: WorkshopState,
  locale: Locale,
  actions: WorkshopActions,
): WorkshopView => {
  const say = (key: keyof typeof WRITING_TEXT) => tx(WRITING_TEXT[key], locale)
  const checks = state.draft?.checks ?? []
  const review = state.draft?.review ?? {}
  const levelOf = (id: string): number | undefined => review[id]
  const total = subject.criteria.length
  const isRead = subject.criteria.some(
    (criterion) => levelOf(criterion.id) !== undefined,
  )
  const picked = reviewHighlights(subject.criteria, review)
  const nextMoment: WorkshopState['moment'] | undefined =
    WRITING_MOMENTS[WRITING_MOMENTS.indexOf(state.moment) + 1]
  const nextText = MOMENT_TEXT[state.moment].next
  const hasText = state.text.trim() !== ''

  return {
    locale,
    moment: state.moment,
    moments: WRITING_MOMENTS.map((id, index) => ({
      id,
      number: index + 1,
      label: tx(MOMENT_TEXT[id].label, locale),
      hint: tx(MOMENT_TEXT[id].hint, locale),
      isCurrent: id === state.moment,
      onPick: () => actions.onMoment(id),
    })),
    lengthLabel: lengthLabel(subject.length, locale),
    wordsLabel: wordsLabel(countWords(state.text), locale),
    saveLabel:
      !hasText && !state.draft ? '' : say(state.isSaved ? 'saved' : 'saving'),
    hasText,
    checklist: subject.criteria.map((criterion) => ({
      id: criterion.id,
      label: tx(criterion.label, locale),
      isChecked: checks.includes(criterion.id),
      onToggle: () => actions.onCheck(criterion.id),
    })),
    checkSummary: fill(say('checkCount'), {
      done: subject.criteria.filter((criterion) =>
        checks.includes(criterion.id),
      ).length,
      total,
    }),
    remarks: buildRemarks(subject, state.text, locale),
    remarksNote: VERSE_GENRES.includes(subject.genre) ? say('verseNote') : null,
    grid: subject.criteria.map((criterion) => ({
      id: criterion.id,
      label: tx(criterion.label, locale),
      level: levelOf(criterion.id) ?? null,
      isChecked: checks.includes(criterion.id),
      pupilLabel: say(
        checks.includes(criterion.id) ? 'pupilTicked' : 'pupilNotTicked',
      ),
      choices: REVIEW_LEVELS.map((choice) => ({
        level: choice.level,
        label: tx(choice.label, locale),
        isPicked: levelOf(criterion.id) === choice.level,
        onPick: () => actions.onLevel(criterion.id, choice.level),
      })),
    })),
    gridSummary: fill(say('gridCount'), {
      done: subject.criteria.filter(
        (criterion) => levelOf(criterion.id) !== undefined,
      ).length,
      total,
    }),
    strength: highlight(
      say('strengthTitle'),
      subject.criteria.find((criterion) => criterion.id === picked.strength),
      say(isRead ? 'strengthNone' : 'strengthWaiting'),
      locale,
    ),
    priority: highlight(
      say('priorityTitle'),
      subject.criteria.find((criterion) => criterion.id === picked.priority),
      say(isRead ? 'priorityNone' : 'priorityWaiting'),
      locale,
    ),
    adultSteps: ADULT_STEPS[locale].map((step) => tx(step, locale)),
    next:
      nextMoment && nextText
        ? {
            label: tx(nextText, locale),
            onNext: () => actions.onMoment(nextMoment),
          }
        : null,
    sheet: {
      pupil: state.pupil,
      date: state.draft ? formatDate(state.draft.updated, locale) : '',
      levels: REVIEW_LEVELS.map((choice) => ({
        level: choice.level,
        label: tx(choice.label, locale),
      })),
    },
  }
}
