import type { StatItem } from '@/lib/controls/types'
import type { L10n, Locale } from '@/lib/i18n/types'
import { tx, typeset } from '@/lib/i18n/utils'
import {
  BUILDER_MARGIN,
  BUILDER_VIEW_HEIGHT,
  BUILDER_VIEW_WIDTH,
  PIECE_CHAR,
  PIECE_FONT,
  PIECE_GAP,
  PIECE_HEIGHT,
  PIECE_KNOB,
  PIECE_MIN_FONT,
  PIECE_MIN_WIDTH,
  PIECE_PADDING,
  PIECE_TOP,
  WORD_BUILDER_TEXT,
} from '@/lib/labs/word-builder/constants'
import type {
  BuilderResult,
  BuilderSelection,
  BuilderSpec,
  BuilderWord,
  FamilyWordState,
  PieceInput,
  PieceLayout,
  PieceView,
  TileRowView,
  WordBuilderState,
  WordBuilderUpdate,
  WordBuilderView,
  WordParts,
} from '@/lib/labs/word-builder/types'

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

const sum = (values: number[]) =>
  values.reduce((total, value) => total + value, 0)

const unique = (values: string[]) => [...new Set(values)]

/** The name of one word in the list of found words. */
export const wordKey = (base: number, prefix: string, suffix: string) =>
  `${base}|${prefix}|${suffix}`

export const baseIndex = (spec: BuilderSpec, state: WordBuilderState) =>
  state.base % spec.bases.length

/** The real word these three pieces make, if the lesson lists one. */
export const findWord = (
  spec: BuilderSpec,
  base: number,
  prefix: string,
  suffix: string,
): BuilderWord | undefined =>
  spec.bases[base % spec.bases.length].words.find(
    (word) => word.prefix === prefix && word.suffix === suffix,
  )

export const familyKeys = (spec: BuilderSpec, base: number) =>
  unique(
    spec.bases[base].words.map((word) =>
      wordKey(base, word.prefix, word.suffix),
    ),
  )

/** What is found so far: the list kept in the state, plus the word on the table. */
export const foundKeys = (spec: BuilderSpec, state: WordBuilderState) => {
  const base = baseIndex(spec, state)
  const onTable = findWord(spec, base, state.prefix, state.suffix)
  return unique([
    ...state.found,
    ...(onTable ? [wordKey(base, state.prefix, state.suffix)] : []),
  ])
}

export const isFamilyComplete = (
  spec: BuilderSpec,
  found: string[],
  base: number,
) => familyKeys(spec, base).every((key) => found.includes(key))

export const initialWordBuilder = (): WordBuilderState => ({
  base: 0,
  prefix: '',
  suffix: '',
  found: [],
})

/** Puts pieces on the table and keeps every real word seen on the way. */
export const selectPieces = (
  spec: BuilderSpec,
  state: WordBuilderState,
  change: Partial<BuilderSelection>,
): WordBuilderState => {
  const next = { ...state, ...change, found: foundKeys(spec, state) }
  return { ...next, found: foundKeys(spec, next) }
}

/** A tile already in place comes off when it is tapped again. */
export const togglePiece = (current: string, tapped: string) =>
  current === tapped ? '' : tapped

/**
 * The next family: the first one still open after this one. When every family
 * is complete, or when there is only one, the lab starts again from nothing.
 */
export const advanceFamily = (
  spec: BuilderSpec,
  state: WordBuilderState,
): WordBuilderState => {
  const total = spec.bases.length
  const found = foundKeys(spec, state)
  const base = baseIndex(spec, state)
  const isOpen = (index: number) => !isFamilyComplete(spec, found, index)
  const others = Array.from(
    { length: total - 1 },
    (_unused, step) => (base + 1 + step) % total,
  )
  if (others.length === 0 || !spec.bases.some((_base, index) => isOpen(index)))
    return initialWordBuilder()
  const target = isOpen(base) ? others[0] : (others.find(isOpen) ?? others[0])
  return selectPieces(spec, state, { base: target, prefix: '', suffix: '' })
}

/**
 * Cuts a real word where its prefix ends and its suffix starts, so each part
 * can take its colour. A part that the spelling has changed stays in the middle.
 */
export const wordParts = (
  word: string,
  prefix: string,
  suffix: string,
): WordParts => {
  const lower = word.toLowerCase()
  const head = prefix.replace(/-/g, '').toLowerCase()
  const tail = suffix.replace(/-/g, '').toLowerCase()
  const start = head !== '' && lower.startsWith(head) ? head.length : 0
  const end =
    tail !== '' && lower.endsWith(tail) && word.length - tail.length >= start
      ? tail.length
      : 0
  return {
    start: word.slice(0, start),
    middle: word.slice(start, word.length - end),
    end: word.slice(word.length - end),
  }
}

export const pieceWidth = (text: string, fontSize: number) =>
  Math.max(
    PIECE_MIN_WIDTH,
    Math.ceil([...text].length * fontSize * PIECE_CHAR) + PIECE_PADDING,
  )

/**
 * Places the pieces in a row, centred. Two real pieces touch when they make a
 * word; an empty place always keeps its distance. Long tiles shrink the font,
 * and past the smallest font the pieces themselves, so nothing leaves the view.
 */
export const layoutPieces = (
  pieces: PieceInput[],
  isWord: boolean,
): PieceLayout => {
  const gaps = pieces
    .slice(1)
    .map((piece, index) =>
      isWord && !piece.isGhost && !pieces[index].isGhost ? 0 : PIECE_GAP,
    )
  const room = BUILDER_VIEW_WIDTH - 2 * BUILDER_MARGIN - sum(gaps)
  const widthsAt = (size: number) =>
    pieces.map((piece) => pieceWidth(piece.text, size))
  const sizes = Array.from(
    { length: PIECE_FONT - PIECE_MIN_FONT + 1 },
    (_unused, step) => PIECE_FONT - step,
  )
  const fontSize =
    sizes.find((size) => sum(widthsAt(size)) <= room) ?? PIECE_MIN_FONT
  const natural = widthsAt(fontSize)
  const shrink = Math.min(1, room / sum(natural))
  const widths = natural.map((width) => width * shrink)
  const start = (BUILDER_VIEW_WIDTH - sum(widths) - sum(gaps)) / 2

  return {
    fontSize,
    boxes: pieces.map((piece, index) => {
      const width = widths[index]
      const inner = Math.max(width - PIECE_KNOB - 8, 8)
      return {
        slot: piece.slot,
        x: start + sum(widths.slice(0, index)) + sum(gaps.slice(0, index)),
        width,
        textLength:
          [...piece.text].length * fontSize * PIECE_CHAR > inner
            ? inner
            : undefined,
      }
    }),
  }
}

/**
 * The outline of a puzzle piece drawn from its own left edge: a socket on the
 * left takes the knob of the piece before, a knob on the right enters the next.
 */
export const piecePath = (
  width: number,
  hasSocket: boolean,
  hasKnob: boolean,
) => {
  const top = PIECE_TOP
  const bottom = PIECE_TOP + PIECE_HEIGHT
  const middle = PIECE_TOP + PIECE_HEIGHT / 2
  const knob = hasKnob
    ? ` V ${middle - PIECE_KNOB} A ${PIECE_KNOB} ${PIECE_KNOB} 0 0 1 ${width} ${middle + PIECE_KNOB}`
    : ''
  const socket = hasSocket
    ? ` V ${middle + PIECE_KNOB} A ${PIECE_KNOB} ${PIECE_KNOB} 0 0 0 0 ${middle - PIECE_KNOB}`
    : ''
  return `M 0 ${top} H ${width}${knob} V ${bottom} H 0${socket} Z`
}

export const builderViewBox = () =>
  `0 0 ${BUILDER_VIEW_WIDTH} ${BUILDER_VIEW_HEIGHT}`

const familyState = (isFound: boolean, isCurrent: boolean): FamilyWordState =>
  isCurrent ? 'current' : isFound ? 'found' : 'hidden'

/**
 * Everything the word builder draws for one state and one language, with the
 * handlers bound to `update`.
 */
export const buildWordBuilder = (
  spec: BuilderSpec,
  state: WordBuilderState,
  locale: Locale,
  update: WordBuilderUpdate,
): WordBuilderView => {
  const text = (key: keyof typeof WORD_BUILDER_TEXT) =>
    say(WORD_BUILDER_TEXT[key], locale)
  const base = baseIndex(spec, state)
  const family = spec.bases[base]
  const hasPrefixes = spec.prefixes.length > 0
  const hasSuffixes = spec.suffixes.length > 0
  const word = findWord(spec, base, state.prefix, state.suffix)
  const isWord = word !== undefined
  const isBare = state.prefix === '' && state.suffix === ''
  const found = foundKeys(spec, state)
  const keys = familyKeys(spec, base)
  const total = keys.length
  const left = keys.filter((key) => !found.includes(key)).length
  const isDone = left === 0
  const complete = spec.bases.filter((_base, index) =>
    isFamilyComplete(spec, found, index),
  ).length
  const isAllDone = complete === spec.bases.length
  const names = { base: family.base, total, left }

  const prefixPiece: PieceInput[] = hasPrefixes
    ? [{ slot: 'prefix', text: state.prefix, isGhost: state.prefix === '' }]
    : []
  const suffixPiece: PieceInput[] = hasSuffixes
    ? [{ slot: 'suffix', text: state.suffix, isGhost: state.suffix === '' }]
    : []
  const inputs: PieceInput[] = [
    ...prefixPiece,
    { slot: 'base', text: family.base, isGhost: false },
    ...suffixPiece,
  ]
  const layout = layoutPieces(inputs, isWord)
  const pieces: PieceView[] = layout.boxes.map((box, index) => {
    const input = inputs[index]
    const hasSocket =
      box.slot === 'suffix' || (box.slot === 'base' && hasPrefixes)
    const hasKnob =
      box.slot === 'prefix' || (box.slot === 'base' && hasSuffixes)
    return {
      ...box,
      state: input.isGhost ? 'ghost' : isWord ? 'joined' : 'loose',
      path: piecePath(box.width, hasSocket, hasKnob),
      text: input.text,
      textX: box.width / 2 + (hasSocket ? PIECE_KNOB / 2 : 0),
      textY: PIECE_TOP + PIECE_HEIGHT / 2 + layout.fontSize * 0.35,
      fontSize: layout.fontSize,
      caption: text(box.slot),
      captionX: box.width / 2,
    }
  })

  const assembled = [state.prefix, family.base, state.suffix]
    .filter((piece) => piece !== '')
    .join(' + ')
  const result: BuilderResult = word
    ? {
        kind: 'word',
        key: wordKey(base, state.prefix, state.suffix),
        parts: wordParts(word.word, state.prefix, state.suffix),
        text: tx(word.meaning, locale),
      }
    : isBare
      ? {
          kind: 'bare',
          key: `bare-${base}`,
          parts: null,
          text: say(
            WORD_BUILDER_TEXT[
              hasPrefixes && hasSuffixes
                ? 'bareBoth'
                : hasPrefixes
                  ? 'barePrefix'
                  : 'bareSuffix'
            ],
            locale,
            names,
          ),
        }
      : {
          kind: 'none',
          key: `none-${assembled}`,
          parts: null,
          text: say(WORD_BUILDER_TEXT.notWord, locale, { pieces: assembled }),
        }

  const select = (change: Partial<BuilderSelection>) => () =>
    update((current) => selectPieces(spec, current, change))
  const affixRow = (
    slot: 'prefix' | 'suffix',
    options: string[],
  ): TileRowView => ({
    slot,
    label: text(slot === 'prefix' ? 'prefixRow' : 'suffixRow'),
    tiles: [
      ...unique(options).map((option) => ({
        key: `${slot}-${option}`,
        label: option,
        isActive: state[slot] === option,
        isNone: false,
        onPick: () =>
          update((current) =>
            selectPieces(
              spec,
              current,
              slot === 'prefix'
                ? { prefix: togglePiece(current.prefix, option) }
                : { suffix: togglePiece(current.suffix, option) },
            ),
          ),
      })),
      {
        key: `${slot}-none`,
        label: text('none'),
        isActive: state[slot] === '',
        isNone: true,
        onPick: select(slot === 'prefix' ? { prefix: '' } : { suffix: '' }),
      },
    ],
  })
  const baseRow: TileRowView = {
    slot: 'base',
    label: text('baseRow'),
    tiles: spec.bases.map((entry, index) => ({
      key: `base-${index}`,
      label: entry.base,
      isActive: index === base,
      isNone: false,
      onPick: select(
        index === base ? {} : { base: index, prefix: '', suffix: '' },
      ),
    })),
  }
  const rows: TileRowView[] = [
    ...(hasPrefixes ? [affixRow('prefix', spec.prefixes)] : []),
    baseRow,
    ...(hasSuffixes ? [affixRow('suffix', spec.suffixes)] : []),
  ]

  const listed = keys.map((key) => {
    const entry = family.words.find(
      (item) => wordKey(base, item.prefix, item.suffix) === key,
    )
    const isCurrent = isWord && key === result.key
    return {
      key,
      word: entry && found.includes(key) ? entry.word : text('hidden'),
      meaning: entry ? tx(entry.meaning, locale) : '',
      state: familyState(found.includes(key), isCurrent),
    }
  })

  const mission = `${say(
    WORD_BUILDER_TEXT[total === 1 ? 'missionOne' : 'missionMany'],
    locale,
    names,
  )}${
    total === 1 || left === total
      ? ''
      : ` ${say(WORD_BUILDER_TEXT[left === 1 ? 'leftOne' : 'leftMany'], locale, names)}`
  }`

  return {
    viewBox: builderViewBox(),
    stageLabel: `${text('stage')}, ${word ? word.word : assembled}`,
    pieces,
    result,
    rows,
    family: { title: text('family'), words: listed },
    mission: {
      text: mission,
      doneText:
        isAllDone && spec.bases.length > 1
          ? say(WORD_BUILDER_TEXT.allDone, locale, { count: found.length })
          : say(
              WORD_BUILDER_TEXT[total === 1 ? 'doneOne' : 'doneMany'],
              locale,
              names,
            ),
      isDone,
      nextLabel: text(
        isAllDone || spec.bases.length === 1
          ? 'restart'
          : isDone
            ? 'nextFamily'
            : 'otherFamily',
      ),
      onNext: () => update((current) => advanceFamily(spec, current)),
    },
    stats: [
      {
        id: 'found',
        label: text('found'),
        value: `${total - left} / ${total}`,
        tone: isDone ? 'good' : 'accent',
      },
      {
        id: 'families',
        label: text('families'),
        value: `${complete} / ${spec.bases.length}`,
        tone: isAllDone ? 'good' : 'default',
      },
    ] satisfies StatItem[],
    reading: text('reading'),
  }
}
