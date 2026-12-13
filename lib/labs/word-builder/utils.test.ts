import { describe, expect, it } from 'vitest'

import type { LabSpecOf } from '@/lib/labs/types'
import {
  BUILDER_MARGIN,
  BUILDER_VIEW_HEIGHT,
  BUILDER_VIEW_WIDTH,
  CAPTION_Y,
  PIECE_GAP,
  PIECE_HEIGHT,
  PIECE_MIN_FONT,
  PIECE_TOP,
} from '@/lib/labs/word-builder/constants'
import type { WordBuilderState } from '@/lib/labs/word-builder/types'
import {
  advanceFamily,
  buildWordBuilder,
  findWord,
  foundKeys,
  initialWordBuilder,
  isFamilyComplete,
  layoutPieces,
  piecePath,
  selectPieces,
  togglePiece,
  wordKey,
  wordParts,
} from '@/lib/labs/word-builder/utils'

const SPEC: LabSpecOf<'word-builder'> = {
  id: 'word-builder',
  prefixes: ['re', 'dé'],
  suffixes: ['er', 'age', 'able'],
  bases: [
    {
      base: 'coll',
      words: [
        { prefix: '', suffix: 'er', word: 'coller', meaning: 'fixer' },
        { prefix: 'dé', suffix: 'er', word: 'décoller', meaning: 'détacher' },
        {
          prefix: 'dé',
          suffix: 'age',
          word: 'décollage',
          meaning: { fr: 'départ d’un avion', es: 'despegue de un avión' },
        },
      ],
    },
    {
      base: 'charg',
      words: [
        {
          prefix: 're',
          suffix: 'able',
          word: 'rechargeable',
          meaning: 'que l’on peut recharger',
        },
      ],
    },
  ],
}

/** Runs the changes a view asks for, as the hook's setState would. */
const play = (
  start: WordBuilderState,
  act: (view: ReturnType<typeof buildWordBuilder>) => void,
) => {
  let state = start
  act(
    buildWordBuilder(SPEC, state, 'fr', (change) => {
      state = change(state)
    }),
  )
  return state
}

describe('word builder rules', () => {
  it('knows the real words of the lesson and nothing else', () => {
    expect(findWord(SPEC, 0, 'dé', 'er')?.word).toBe('décoller')
    expect(findWord(SPEC, 0, 're', 'er')).toBeUndefined()
    expect(findWord(SPEC, 0, '', '')).toBeUndefined()
    expect(findWord(SPEC, 1, 're', 'able')?.word).toBe('rechargeable')
  })

  it('keeps every real word that was on the table', () => {
    const first = selectPieces(SPEC, initialWordBuilder(), { suffix: 'er' })
    expect(first.found).toEqual([wordKey(0, '', 'er')])
    const wrong = selectPieces(SPEC, first, { prefix: 're' })
    expect(wrong.found).toEqual([wordKey(0, '', 'er')])
    const second = selectPieces(SPEC, wrong, { prefix: 'dé' })
    expect(second.found).toEqual([wordKey(0, '', 'er'), wordKey(0, 'dé', 'er')])
    expect(selectPieces(SPEC, second, { prefix: 'dé' }).found).toHaveLength(2)
  })

  it('takes a tile off when it is tapped twice', () => {
    expect(togglePiece('', 're')).toBe('re')
    expect(togglePiece('re', 're')).toBe('')
    expect(togglePiece('re', 'dé')).toBe('dé')
  })

  it('completes a family, moves to the next open one, then starts again', () => {
    const all = [
      wordKey(0, '', 'er'),
      wordKey(0, 'dé', 'er'),
      wordKey(0, 'dé', 'age'),
    ]
    const done: WordBuilderState = {
      base: 0,
      prefix: 'dé',
      suffix: 'age',
      found: all,
    }
    expect(isFamilyComplete(SPEC, all, 0)).toBe(true)
    expect(isFamilyComplete(SPEC, all, 1)).toBe(false)
    const next = advanceFamily(SPEC, done)
    expect(next).toMatchObject({ base: 1, prefix: '', suffix: '' })
    expect(next.found).toEqual(all)
    const last = selectPieces(SPEC, next, { prefix: 're', suffix: 'able' })
    expect(foundKeys(SPEC, last)).toHaveLength(4)
    expect(advanceFamily(SPEC, last)).toEqual(initialWordBuilder())
  })

  it('cuts a real word at its prefix and its suffix, even when the spelling moves', () => {
    expect(wordParts('décollage', 'dé', 'age')).toEqual({
      start: 'dé',
      middle: 'coll',
      end: 'age',
    })
    expect(wordParts('rechargeable', 're', 'able')).toEqual({
      start: 're',
      middle: 'charge',
      end: 'able',
    })
    expect(wordParts('coller', '', 'er')).toEqual({
      start: '',
      middle: 'coll',
      end: 'er',
    })
    expect(wordParts('illisible', 'in', 'ible')).toEqual({
      start: '',
      middle: 'illis',
      end: 'ible',
    })
    expect(wordParts('Refaire', 're-', '')).toEqual({
      start: 'Re',
      middle: 'faire',
      end: '',
    })
  })
})

describe('word builder geometry', () => {
  const pieces = (prefix: string, base: string, suffix: string) => [
    { slot: 'prefix' as const, text: prefix, isGhost: prefix === '' },
    { slot: 'base' as const, text: base, isGhost: false },
    { slot: 'suffix' as const, text: suffix, isGhost: suffix === '' },
  ]

  it('keeps every piece inside the view, whatever the length of the tiles', () => {
    const cases = [
      pieces('', 'coll', ''),
      pieces('dé', 'coll', 'age'),
      pieces('trans', 'port', 'ation'),
      pieces('anticonstitu', 'tionnellement', 'issimement'),
    ]
    for (const input of cases)
      for (const isWord of [true, false]) {
        const layout = layoutPieces(input, isWord)
        const first = layout.boxes[0]
        const last = layout.boxes[layout.boxes.length - 1]
        expect(first.x).toBeGreaterThanOrEqual(BUILDER_MARGIN - 0.001)
        expect(last.x + last.width).toBeLessThanOrEqual(
          BUILDER_VIEW_WIDTH - BUILDER_MARGIN + 0.001,
        )
        expect(layout.fontSize).toBeGreaterThanOrEqual(PIECE_MIN_FONT)
      }
    expect(PIECE_TOP + PIECE_HEIGHT).toBeLessThan(CAPTION_Y)
    expect(CAPTION_Y).toBeLessThan(BUILDER_VIEW_HEIGHT)
  })

  it('makes real pieces touch in a word and keeps them apart otherwise', () => {
    const joined = layoutPieces(pieces('dé', 'coll', 'age'), true).boxes
    expect(joined[1].x).toBeCloseTo(joined[0].x + joined[0].width)
    expect(joined[2].x).toBeCloseTo(joined[1].x + joined[1].width)
    const loose = layoutPieces(pieces('re', 'coll', 'age'), false).boxes
    expect(loose[1].x - (loose[0].x + loose[0].width)).toBeCloseTo(PIECE_GAP)
    const half = layoutPieces(pieces('', 'coll', 'er'), true).boxes
    expect(half[1].x - (half[0].x + half[0].width)).toBeCloseTo(PIECE_GAP)
    expect(half[2].x).toBeCloseTo(half[1].x + half[1].width)
  })

  it('squeezes the text only when a tile is too long for its piece', () => {
    const usual = layoutPieces(pieces('dé', 'coll', 'age'), true)
    expect(usual.boxes.every((box) => box.textLength === undefined)).toBe(true)
    const long = layoutPieces(
      pieces('a'.repeat(20), 'b'.repeat(25), 'c'.repeat(20)),
      false,
    )
    const last = long.boxes[2]
    expect(long.boxes[1].textLength).toBeLessThan(long.boxes[1].width)
    expect(last.x + last.width).toBeLessThanOrEqual(BUILDER_VIEW_WIDTH)
  })

  it('draws a knob on the right and a socket on the left', () => {
    expect(piecePath(80, false, false)).toBe('M 0 10 H 80 V 66 H 0 Z')
    expect(piecePath(80, false, true)).toContain('A 9 9 0 0 1 80 47')
    expect(piecePath(80, true, false)).toContain('A 9 9 0 0 0 0 29')
  })
})

describe('word builder view', () => {
  it('asks for a piece when the base stands alone', () => {
    const view = buildWordBuilder(SPEC, initialWordBuilder(), 'fr', () => {})
    expect(view.result.kind).toBe('bare')
    expect(view.pieces.map((piece) => piece.state)).toEqual([
      'ghost',
      'loose',
      'ghost',
    ])
    expect(view.rows.map((row) => row.slot)).toEqual([
      'prefix',
      'base',
      'suffix',
    ])
    expect(view.family.words.map((item) => item.word)).toEqual(['?', '?', '?'])
    expect(view.mission.isDone).toBe(false)
  })

  it('lights a real word with its meaning, in the language of the reader', () => {
    const state = play(initialWordBuilder(), (view) =>
      view.rows[0].tiles[1].onPick(),
    )
    const built = play(state, (view) => view.rows[2].tiles[1].onPick())
    expect(built).toMatchObject({ prefix: 'dé', suffix: 'age' })
    const french = buildWordBuilder(SPEC, built, 'fr', () => {})
    expect(french.result.kind).toBe('word')
    expect(french.result.parts).toEqual({
      start: 'dé',
      middle: 'coll',
      end: 'age',
    })
    expect(french.result.text).toBe('départ d’un avion')
    expect(french.pieces.every((piece) => piece.state === 'joined')).toBe(true)
    expect(french.family.words[2]).toMatchObject({
      word: 'décollage',
      state: 'current',
    })
    const spanish = buildWordBuilder(SPEC, built, 'es', () => {})
    expect(spanish.result.text).toBe('despegue de un avión')
    expect(spanish.pieces[1].text).toBe('coll')
  })

  it('says a wrong assembly is not a word of the list', () => {
    const view = buildWordBuilder(
      SPEC,
      { ...initialWordBuilder(), prefix: 're', suffix: 'age' },
      'fr',
      () => {},
    )
    expect(view.result.kind).toBe('none')
    expect(view.result.text).toContain('re + coll + age')
    expect(view.pieces.every((piece) => piece.state === 'loose')).toBe(true)
  })

  it('ends the challenge when the whole family is found', () => {
    const state: WordBuilderState = {
      base: 0,
      prefix: 'dé',
      suffix: 'age',
      found: [wordKey(0, '', 'er'), wordKey(0, 'dé', 'er')],
    }
    const view = buildWordBuilder(SPEC, state, 'fr', () => {})
    expect(view.mission.isDone).toBe(true)
    expect(view.mission.nextLabel).toBe('Famille suivante')
    expect(view.stats[0].value).toBe('3 / 3')
    const next = play(state, (current) => current.mission.onNext())
    expect(next.base).toBe(1)
  })

  it('hides a row of tiles the lesson does not offer', () => {
    const view = buildWordBuilder(
      { ...SPEC, prefixes: [] },
      initialWordBuilder(),
      'fr',
      () => {},
    )
    expect(view.rows.map((row) => row.slot)).toEqual(['base', 'suffix'])
    expect(view.pieces.map((piece) => piece.slot)).toEqual(['base', 'suffix'])
    expect(view.pieces[0].path).not.toContain('0 0 0 0')
  })
})
