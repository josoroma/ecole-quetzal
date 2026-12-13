import { describe, expect, it } from 'vitest'

import type { Exercise } from '@/lib/exercises/schema'
import {
  answerText,
  buildRunSteps,
  clozeParts,
  dealOrder,
  emptyResponse,
  gradeOutOf20,
  isComplete,
  isCorrect,
  normalizeText,
  parseNumber,
} from '@/lib/exercises/utils'

const choice: Exercise = {
  id: 'q-choice',
  kind: 'choice',
  prompt: 'Combien font 3 × 4 ?',
  explanation: '3 × 4 = 12.',
  options: [
    { id: 'a', text: '7' },
    { id: 'b', text: '12' },
  ],
  answer: 'b',
}

const multi: Exercise = {
  id: 'q-multi',
  kind: 'multi',
  prompt: 'Quels nombres sont pairs ?',
  explanation: 'Un nombre pair se termine par 0, 2, 4, 6 ou 8.',
  options: [
    { id: 'a', text: '4' },
    { id: 'b', text: '7' },
    { id: 'c', text: '10' },
  ],
  answers: ['a', 'c'],
}

const input: Exercise = {
  id: 'q-input',
  kind: 'input',
  mode: 'number',
  prompt: 'Combien font 2,5 + 1,25 ?',
  explanation: '2,50 + 1,25 = 3,75.',
  answers: ['3,75'],
}

const spelling: Exercise = {
  id: 'q-spelling',
  kind: 'input',
  mode: 'text',
  prompt: 'Écris le verbe être à la 3e personne du pluriel du présent.',
  explanation: 'Ils sont.',
  answers: ['ils sont', 'elles sont'],
}

const order: Exercise = {
  id: 'q-order',
  kind: 'order',
  prompt: 'Range du plus petit au plus grand.',
  explanation: '0,5 < 1,2 < 3.',
  items: [
    { id: 'a', text: '0,5' },
    { id: 'b', text: '1,2' },
    { id: 'c', text: '3' },
  ],
}

const match: Exercise = {
  id: 'q-match',
  kind: 'match',
  prompt: 'Relie.',
  explanation: 'Chaque fraction a son écriture décimale.',
  pairs: [
    { id: 'a', left: '1/2', right: '0,5' },
    { id: 'b', left: '1/4', right: '0,25' },
    { id: 'c', left: '3/4', right: '0,75' },
  ],
}

const classify: Exercise = {
  id: 'q-classify',
  kind: 'classify',
  prompt: 'Nom ou verbe ?',
  explanation: 'Un verbe se conjugue.',
  categories: [
    { id: 'nom', label: 'Nom' },
    { id: 'verbe', label: 'Verbe' },
  ],
  items: [
    { id: 'a', text: 'chat', category: 'nom' },
    { id: 'b', text: 'courir', category: 'verbe' },
    { id: 'c', text: 'maison', category: 'nom' },
    { id: 'd', text: 'chanter', category: 'verbe' },
  ],
}

const cloze: Exercise = {
  id: 'q-cloze',
  kind: 'cloze',
  prompt: 'Complète.',
  explanation: '« a » est le verbe avoir ; « à » est une préposition.',
  text: 'Elle {1} un vélo et va {2} l’école.',
  gaps: [
    { id: '1', options: ['a', 'à'], answer: 0 },
    { id: '2', options: ['a', 'à'], answer: 1 },
  ],
}

describe('parseNumber', () => {
  it('reads French and plain decimals, spaces and fractions', () => {
    expect(parseNumber('3,75')).toBe(3.75)
    expect(parseNumber('3.75')).toBe(3.75)
    expect(parseNumber(' 1 250 ')).toBe(1250)
    expect(parseNumber('1\u00a0250,5')).toBe(1250.5)
    expect(parseNumber('3/4')).toBe(0.75)
    expect(parseNumber('-2')).toBe(-2)
  })

  it('rejects text', () => {
    expect(parseNumber('')).toBeNaN()
    expect(parseNumber('douze')).toBeNaN()
    expect(parseNumber('1,2,3')).toBeNaN()
  })
})

describe('normalizeText', () => {
  it('ignores case, spaces and a final full stop in text mode', () => {
    expect(normalizeText('  Ils   SONT. ', 'text')).toBe('ils sont')
    expect(normalizeText('l’école', 'text')).toBe("l'école")
  })

  it('keeps accents and, in exact mode, capitals', () => {
    expect(normalizeText('été', 'text')).not.toBe('ete')
    expect(normalizeText('Paris', 'exact')).toBe('Paris')
  })
})

describe('isComplete and isCorrect', () => {
  it('grades a single choice', () => {
    expect(isComplete(choice, emptyResponse(choice))).toBe(false)
    expect(isCorrect(choice, { kind: 'choice', value: 'b' })).toBe(true)
    expect(isCorrect(choice, { kind: 'choice', value: 'a' })).toBe(false)
  })

  it('needs every right option and no wrong one', () => {
    expect(isCorrect(multi, { kind: 'multi', value: ['c', 'a'] })).toBe(true)
    expect(isCorrect(multi, { kind: 'multi', value: ['a'] })).toBe(false)
    expect(isCorrect(multi, { kind: 'multi', value: ['a', 'b', 'c'] })).toBe(
      false,
    )
  })

  it('accepts a comma or a point in a number', () => {
    expect(isCorrect(input, { kind: 'input', value: '3.75' })).toBe(true)
    expect(isCorrect(input, { kind: 'input', value: ' 3,750 ' })).toBe(true)
    expect(isCorrect(input, { kind: 'input', value: '3,7' })).toBe(false)
    expect(isCorrect(input, { kind: 'input', value: 'abc' })).toBe(false)
  })

  it('accepts any listed spelling, whatever the case', () => {
    expect(isCorrect(spelling, { kind: 'input', value: 'Elles sont' })).toBe(
      true,
    )
    expect(isCorrect(spelling, { kind: 'input', value: 'ils son' })).toBe(false)
  })

  it('grades an order', () => {
    expect(dealOrder(order)).not.toEqual(['a', 'b', 'c'])
    expect(isCorrect(order, { kind: 'order', value: ['a', 'b', 'c'] })).toBe(
      true,
    )
    expect(isCorrect(order, { kind: 'order', value: ['b', 'a', 'c'] })).toBe(
      false,
    )
    expect(isComplete(order, { kind: 'order', value: ['a'] })).toBe(false)
  })

  it('grades pairs', () => {
    expect(
      isCorrect(match, { kind: 'match', value: { a: 'a', b: 'b', c: 'c' } }),
    ).toBe(true)
    expect(
      isCorrect(match, { kind: 'match', value: { a: 'b', b: 'a', c: 'c' } }),
    ).toBe(false)
    expect(isComplete(match, { kind: 'match', value: { a: 'a' } })).toBe(false)
  })

  it('grades a sorting', () => {
    const value = { a: 'nom', b: 'verbe', c: 'nom', d: 'verbe' }
    expect(isCorrect(classify, { kind: 'classify', value })).toBe(true)
    expect(
      isCorrect(classify, {
        kind: 'classify',
        value: { ...value, a: 'verbe' },
      }),
    ).toBe(false)
  })

  it('grades a text with gaps', () => {
    expect(isCorrect(cloze, { kind: 'cloze', value: { 1: 0, 2: 1 } })).toBe(
      true,
    )
    expect(isCorrect(cloze, { kind: 'cloze', value: { 1: 1, 2: 1 } })).toBe(
      false,
    )
    expect(isComplete(cloze, { kind: 'cloze', value: { 1: 0 } })).toBe(false)
  })

  it('never grades a response of another kind as right', () => {
    expect(isCorrect(choice, { kind: 'input', value: 'b' })).toBe(false)
  })
})

describe('answerText', () => {
  it('writes the right answer out', () => {
    expect(answerText(choice, 'fr')).toBe('12')
    expect(answerText(multi, 'fr')).toBe('4 · 10')
    expect(answerText(order, 'fr')).toBe('0,5 → 1,2 → 3')
    expect(answerText(cloze, 'fr')).toBe('Elle a un vélo et va à l’école.')
    expect(answerText(classify, 'es')).toBe(
      'Nom : chat, maison · Verbe : courir, chanter',
    )
  })
})

describe('clozeParts', () => {
  it('cuts a sentence around its gaps', () => {
    expect(clozeParts('Elle {1} un vélo.')).toEqual([
      { text: 'Elle ', gapId: null },
      { text: '', gapId: '1' },
      { text: ' un vélo.', gapId: null },
    ])
  })
})

describe('gradeOutOf20', () => {
  it('rounds to the nearest half point', () => {
    expect(gradeOutOf20(5, 5)).toBe(20)
    expect(gradeOutOf20(4, 5)).toBe(16)
    expect(gradeOutOf20(5, 6)).toBe(16.5)
    expect(gradeOutOf20(0, 0)).toBe(0)
  })
})

describe('buildRunSteps', () => {
  it('marks done, current and waiting questions', () => {
    const steps = buildRunSteps([choice, multi, input], { 'q-choice': true }, 1)
    expect(steps.map((step) => step.state)).toEqual([
      'right',
      'current',
      'todo',
    ])
  })
})
