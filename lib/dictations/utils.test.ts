import { describe, expect, it } from 'vitest'

import { DICTATIONS, SPOKEN_MARKS } from '@/lib/dictations/constants'
import { DictationSchema } from '@/lib/dictations/schema'
import {
  acceptVariants,
  alignDictation,
  alignTokens,
  buildDictationLevels,
  buildDiffItems,
  countOps,
  dictationRefs,
  gradeOps,
  insertAt,
  isRetypeRight,
  normalizeTypography,
  markBand,
  missedWords,
  retypeTargets,
  spokenGroup,
  spokenTwice,
  tokenize,
} from '@/lib/dictations/utils'
import { EMPTY_PROGRESS } from '@/lib/progress/constants'

const align = (model: string, written: string) =>
  alignTokens(tokenize(model), tokenize(written))

describe('acceptVariants', () => {
  it('counts another correct spelling as the word of the text', () => {
    const variants = { sandwichs: ['sandwiches'] }
    expect(acceptVariants(['les', 'sandwiches', '.'], variants)).toEqual([
      'les',
      'sandwichs',
      '.',
    ])
    const ops = alignDictation(['les sandwichs.'], 'les sandwiches.', variants)
    expect(gradeOps(ops).mark).toBe(20)
    expect(
      gradeOps(alignDictation(['les sandwichs.'], 'les sandwiches.')).mark,
    ).toBeLessThan(20)
  })
})

describe('tokenize', () => {
  it('keeps apostrophes and hyphens inside a word and splits marks', () => {
    expect(tokenize("L’eau, au-dessus de l'arbre !")).toEqual([
      "L'eau",
      ',',
      'au-dessus',
      'de',
      "l'arbre",
      '!',
    ])
  })

  it('ignores spaces before ; : ! ? and curly or straight quotes', () => {
    expect(tokenize('Voici : « un mot ».')).toEqual(
      tokenize('Voici: «un mot».'),
    )
  })
})

describe('alignTokens', () => {
  it('marks a perfect copy as all ok', () => {
    const ops = align('Le chat dort.', 'Le chat dort.')
    expect(ops.every((op) => op.kind === 'ok')).toBe(true)
    expect(gradeOps(ops).mark).toBe(20)
  })

  it('finds a wrong word, a missing word and an extra word', () => {
    const ops = align('Le petit chat dort', 'Le chat dore bien')
    expect(ops.map((op) => op.kind)).toEqual([
      'ok',
      'missing',
      'ok',
      'wrong',
      'extra',
    ])
    expect(ops[3]).toMatchObject({ expected: 'dort', written: 'dore' })
  })

  it('is strict on accents, capitals and hyphens', () => {
    expect(countOps(align('été', 'ete')).wrong).toBe(1)
    expect(countOps(align('Hier', 'hier')).wrong).toBe(1)
    expect(countOps(align('au-dessus', 'au dessus')).extra).toBe(1)
  })

  it('does not punish apostrophe shapes or spacing', () => {
    const ops = align('Il dit : « oui ! »', 'Il dit: «oui!»')
    expect(ops.every((op) => op.kind === 'ok')).toBe(true)
  })

  it('counts a forgotten comma as a missing sign', () => {
    const ops = align('Hier soir, il pleuvait.', 'Hier soir il pleuvait.')
    expect(countOps(ops)).toEqual({ wrong: 0, missing: 1, extra: 0 })
  })

  it('aligns an empty text as all missing', () => {
    const ops = align('Un deux', '')
    expect(ops.map((op) => op.kind)).toEqual(['missing', 'missing'])
    expect(gradeOps(ops).mark).toBe(0)
  })
})

describe('gradeOps', () => {
  it('rounds to the half point and ignores extra words', () => {
    const ops = align('a b c d e f g h i j k l', 'a b c d e f g h i j k x y')
    expect(gradeOps(ops)).toEqual({ correct: 11, total: 12, mark: 18.5 })
  })

  it('gives bands of messages', () => {
    expect([9.5, 10, 14, 18].map(markBand)).toEqual([0, 1, 2, 3])
  })
})

describe('missedWords and retypeTargets', () => {
  const words = [
    { word: 'éclairs', reason: 'x' },
    { word: 'bougie', reason: 'y' },
  ]
  const ops = align(
    'Ils ont vu les éclairs et une bougie',
    'Ils ont vu les eclairs et une bougie',
  )

  it('lists the prepared words that were missed', () => {
    expect(missedWords(ops, words).map((entry) => entry.word)).toEqual([
      'éclairs',
    ])
  })

  it('lists each wrong or missing word once', () => {
    expect(retypeTargets(ops)).toEqual(['éclairs'])
    expect(isRetypeRight('éclairs', ' éclairs ')).toBe(true)
    expect(isRetypeRight('éclairs', 'eclairs')).toBe(false)
  })
})

describe('buildDiffItems', () => {
  it('draws each token in place', () => {
    const items = buildDiffItems(
      align('Un petit chat, noir', 'Un chat dore noir'),
    )
    expect(items.map((item) => item.plain)).toEqual([
      'Un',
      '',
      'chat',
      '',
      'noir',
    ])
    expect(items[1].fixed).toBe('petit')
    expect(items[3]).toMatchObject({ struck: 'dore', fixed: ',' })
  })
})

describe('speech', () => {
  it('says the punctuation', () => {
    expect(spokenGroup('Hier soir,')).toBe('Hier soir virgule')
    expect(spokenGroup('« Si j’avais un pont,')).toBe(
      "ouvrez les guillemets Si j'avais un pont virgule",
    )
  })

  it('says a group twice', () => {
    expect(spokenTwice('Il pleut.')).toBe('Il pleut point.\nIl pleut point.')
  })
})

describe('insertAt', () => {
  it('replaces the selection and moves the caret', () => {
    expect(insertAt('cafe', 3, 3, 'é')).toEqual({ text: 'cafée', caret: 4 })
    expect(insertAt('abc', 1, 2, 'é')).toEqual({ text: 'aéc', caret: 2 })
  })
})

describe('the dictations', () => {
  it('are valid and unique', () => {
    expect(DICTATIONS).toHaveLength(14)
    expect(new Set(DICTATIONS.map((item) => item.slug)).size).toBe(14)
    for (const item of DICTATIONS) {
      expect(() => DictationSchema.parse(item)).not.toThrow()
    }
  })

  it('have prepared words that appear in the text, and speakable marks', () => {
    for (const item of DICTATIONS) {
      const tokens = tokenize(item.groups.join(' ')).map((token) =>
        token.toLowerCase(),
      )
      for (const entry of item.words.map((word) => ({
        word: normalizeTypography(word.word),
      }))) {
        expect(
          tokens.some(
            (token) => token === entry.word || token.endsWith(`'${entry.word}`),
          ),
          `${item.slug}: ${entry.word}`,
        ).toBe(true)
      }
      for (const token of tokens) {
        if (!/[\p{L}\p{N}]/u.test(token)) {
          expect(SPOKEN_MARKS[token], `${item.slug}: ${token}`).toBeDefined()
        }
      }
      const ops = alignDictation(item.groups, item.groups.join(' '))
      expect(gradeOps(ops).mark).toBe(20)
      for (const [word, others] of Object.entries(item.variants ?? {})) {
        expect(tokens, `${item.slug}: variant of ${word}`).toContain(word)
        const swapped = others.reduce(
          (text, other) => text.replace(word, other),
          item.groups.join(' '),
        )
        const full = alignDictation(item.groups, swapped, item.variants)
        expect(gradeOps(full).mark, `${item.slug}: ${others}`).toBe(20)
      }
    }
  })

  it('build the index by level with marks and tries', () => {
    const progress = {
      ...EMPTY_PROGRESS,
      dictations: {
        'l-orage': [
          { day: '2026-12-01', score: 12 },
          { day: '2026-12-02', score: 15.5 },
        ],
      },
    }
    const levels = buildDictationLevels(
      dictationRefs(DICTATIONS),
      progress,
      'fr',
    )
    expect(levels.map((level) => level.id)).toEqual(['cm2', '6e'])
    const row = levels[0].rows.find((item) => item.slug === 'l-orage')
    expect(row?.tries).toBe('2 essais')
    expect(row?.best).toContain('15,5')
    expect(levels[1].rows.every((item) => item.best === null)).toBe(true)
  })
})
