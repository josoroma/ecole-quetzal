import { describe, expect, it } from 'vitest'

import { formatNumber } from '@/lib/format/utils'
import {
  MENTAL_NO_REPEAT,
  MENTAL_SKILL_INFO,
  MENTAL_SKILLS,
} from '@/lib/mental/constants'
import { MentalSkillSchema } from '@/lib/mental/schema'
import type { MentalQuestion } from '@/lib/mental/types'
import {
  fillText,
  isRightAnswer,
  makeQuestions,
  mentalRecord,
  parseAnswer,
  recordMentalRound,
  roundSeed,
  sameQuestion,
} from '@/lib/mental/utils'
import { EMPTY_PROGRESS } from '@/lib/progress/constants'

const SEEDS = [1, 2, 3, 20261212, 4294967295]
const SERIES = 300

/** A number as the prompts write it: "1 250,5" with any kind of space. */
const NUMBER = '(\\d[\\d\\s]*(?:,\\d+)?)'

const toNumber = (text: string) =>
  Number(text.replace(/\s/g, '').replace(',', '.'))

const SIGNS: Record<string, (left: number, right: number) => number> = {
  '×': (left, right) => left * right,
  '÷': (left, right) => left / right,
  '+': (left, right) => left + right,
  '−': (left, right) => left - right,
}

const PHRASES: [RegExp, (quantity: number) => number][] = [
  [new RegExp(`^Le double de ${NUMBER}$`), (quantity) => 2 * quantity],
  [new RegExp(`^El doble de ${NUMBER}$`), (quantity) => 2 * quantity],
  [new RegExp(`^La moitié de ${NUMBER}$`), (quantity) => quantity / 2],
  [new RegExp(`^La mitad de ${NUMBER}$`), (quantity) => quantity / 2],
  [new RegExp(`^Le tiers de ${NUMBER}$`), (quantity) => quantity / 3],
  [new RegExp(`^Un tercio de ${NUMBER}$`), (quantity) => quantity / 3],
  [new RegExp(`^Le quart de ${NUMBER}$`), (quantity) => quantity / 4],
  [new RegExp(`^Un cuarto de ${NUMBER}$`), (quantity) => quantity / 4],
  [
    new RegExp(`^Les trois quarts de ${NUMBER}$`),
    (quantity) => (3 * quantity) / 4,
  ],
  [new RegExp(`^Tres cuartos de ${NUMBER}$`), (quantity) => (3 * quantity) / 4],
  [new RegExp(`^Le dixième de ${NUMBER}$`), (quantity) => quantity / 10],
  [new RegExp(`^Un décimo de ${NUMBER}$`), (quantity) => quantity / 10],
]

const PERCENT = new RegExp(`^(?:El )?(\\d+) % de ${NUMBER}$`)
const GAP = new RegExp(`^${NUMBER} ([×+]) \\? = ${NUMBER}$`)
const EXPRESSION = new RegExp(`^${NUMBER} ([×÷+−]) ${NUMBER}$`)

/**
 * Works a prompt out again from what the pupil reads, without the generator:
 * the answer stored with the question must agree with this.
 */
const evaluate = (prompt: string) => {
  const gap = prompt.match(GAP)
  if (gap) {
    const left = toNumber(gap[1])
    const total = toNumber(gap[3])
    return gap[2] === '+' ? total - left : total / left
  }
  const expression = prompt.match(EXPRESSION)
  if (expression)
    return SIGNS[expression[2]](
      toNumber(expression[1]),
      toNumber(expression[3]),
    )
  const percent = prompt.match(PERCENT)
  if (percent) return (Number(percent[1]) * toNumber(percent[2])) / 100
  for (const [pattern, compute] of PHRASES) {
    const found = prompt.match(pattern)
    if (found) return compute(toNumber(found[1]))
  }
  return Number.NaN
}

const series = (seed: number) =>
  MENTAL_SKILLS.flatMap((skill) =>
    makeQuestions(skill, seed, SERIES).map((question) => ({ skill, question })),
  )

const everything = SEEDS.flatMap(series)

const operands = (question: MentalQuestion) =>
  (question.prompt.fr.match(/\d[\d\s]*(?:,\d+)?/g) ?? []).map(toNumber)

describe('the evaluator of the tests', () => {
  it('reads each kind of prompt', () => {
    expect(evaluate('7 × 8')).toBe(56)
    expect(evaluate('56 ÷ 7')).toBe(8)
    expect(evaluate('1 000 − 375')).toBe(625)
    expect(evaluate('37 + ? = 100')).toBe(63)
    expect(evaluate('7 × ? = 56')).toBe(8)
    expect(evaluate('La moitié de 15')).toBe(7.5)
    expect(evaluate('Tres cuartos de 20')).toBe(15)
    expect(evaluate('El 25 % de 60')).toBe(15)
    expect(evaluate('25 % de 60')).toBe(15)
    expect(evaluate('Combien font 2 et 2 ?')).toBeNaN()
  })
})

describe('the skills', () => {
  it('are the nine of the schema, each with its texts', () => {
    expect([...MENTAL_SKILLS].sort()).toEqual(
      [...MentalSkillSchema.options].sort(),
    )
    for (const skill of MENTAL_SKILLS) {
      const info = MENTAL_SKILL_INFO[skill]
      for (const text of [info.title, info.summary, info.tip, info.example]) {
        expect(text.fr.length).toBeGreaterThan(0)
        expect(text.es.length).toBeGreaterThan(0)
      }
      expect(evaluate(info.example.fr)).not.toBeNaN()
      expect(evaluate(info.example.es)).toBe(evaluate(info.example.fr))
    }
  })
})

describe('the question generators', () => {
  it('state the right answer, worked out again from the French prompt', () => {
    for (const { question } of everything)
      expect(evaluate(question.prompt.fr)).toBeCloseTo(question.answer, 9)
  })

  it('ask the same thing in Spanish', () => {
    for (const { question } of everything)
      expect(evaluate(question.prompt.es)).toBeCloseTo(question.answer, 9)
  })

  it('show the answer in the solved form, in both languages', () => {
    for (const { question } of everything) {
      const answer = formatNumber(question.answer, 'fr')
      expect(question.solved.fr).toContain(answer)
      expect(question.solved.es).toContain(answer)
      expect(question.solved.fr).not.toContain('?')
      expect(question.solved.fr).not.toContain('{')
      expect(question.prompt.es).not.toContain('{')
    }
  })

  it('give answers a pupil can type: positive, three decimals at most', () => {
    for (const { question } of everything) {
      expect(question.answer).toBeGreaterThanOrEqual(0)
      expect(Math.round(question.answer * 1000) / 1000).toBe(question.answer)
      expect(
        isRightAnswer(formatNumber(question.answer, 'fr'), question.answer),
      ).toBe(true)
      expect(
        formatNumber(question.answer, 'fr').replace(/\s/g, '').length,
      ).toBeLessThanOrEqual(7)
    }
  })

  it('never repeat a question in a row, nor among the few before', () => {
    for (const seed of SEEDS)
      for (const skill of MENTAL_SKILLS) {
        const questions = makeQuestions(skill, seed, SERIES)
        questions.forEach((question, index) => {
          const recent = questions.slice(
            Math.max(0, index - MENTAL_NO_REPEAT),
            index,
          )
          expect(recent.some((other) => sameQuestion(other, question))).toBe(
            false,
          )
        })
      }
  })

  it('deal the same series for the same seed, another for another seed', () => {
    for (const skill of MENTAL_SKILLS) {
      expect(makeQuestions(skill, 7, 40)).toEqual(makeQuestions(skill, 7, 40))
      expect(makeQuestions(skill, 7, 40)).not.toEqual(
        makeQuestions(skill, 8, 40),
      )
    }
  })

  it('vary: a series holds many different questions', () => {
    for (const skill of MENTAL_SKILLS) {
      const prompts = new Set(
        makeQuestions(skill, 11, SERIES).map((question) => question.prompt.fr),
      )
      expect(prompts.size).toBeGreaterThan(60)
    }
  })

  it('keep the tables up to 12, with products, quotients and missing factors', () => {
    const questions = everything
      .filter(({ skill }) => skill === 'tables')
      .map(({ question }) => question)
    for (const question of questions) {
      expect(Number.isInteger(question.answer)).toBe(true)
      const [first, second] = operands(question)
      const small = question.prompt.fr.includes('÷')
        ? [second, question.answer]
        : question.prompt.fr.includes('?')
          ? [first, question.answer]
          : [first, second]
      for (const factor of small) {
        expect(factor).toBeGreaterThanOrEqual(2)
        expect(factor).toBeLessThanOrEqual(12)
      }
    }
    expect(questions.some((question) => question.prompt.fr.includes('÷'))).toBe(
      true,
    )
    expect(questions.some((question) => question.prompt.fr.includes('?'))).toBe(
      true,
    )
  })

  it('complete to 10, 100, 1 000 or to the next whole number', () => {
    const questions = everything
      .filter(({ skill }) => skill === 'complements')
      .map(({ question }) => question)
    for (const question of questions) {
      const [part, total] = operands(question)
      expect(question.answer).toBeGreaterThan(0)
      if (Number.isInteger(part)) expect([10, 100, 1000]).toContain(total)
      else expect(total).toBe(Math.floor(part) + 1)
    }
    const totals = new Set(questions.map((question) => operands(question)[1]))
    expect(totals.has(10) && totals.has(100) && totals.has(1000)).toBe(true)
    expect(
      questions.some((question) => !Number.isInteger(question.answer)),
    ).toBe(true)
  })

  it('double and halve whole numbers and decimals such as 7,5', () => {
    const questions = everything
      .filter(({ skill }) => skill === 'doubles-moities')
      .map(({ question }) => question)
    const halves = questions.filter((question) =>
      question.prompt.fr.startsWith('La moitié'),
    )
    expect(halves.length).toBeGreaterThan(0)
    expect(halves.length).toBeLessThan(questions.length)
    expect(questions.some((question) => question.prompt.fr.includes(','))).toBe(
      true,
    )
    expect(halves.some((question) => !Number.isInteger(question.answer))).toBe(
      true,
    )
  })

  it('multiply by 10, 100, 1 000 and divide by 10, 100', () => {
    const questions = everything
      .filter(({ skill }) => skill === 'fois-10-100-1000')
      .map(({ question }) => question)
    for (const question of questions) {
      const second = operands(question)[1]
      if (question.prompt.fr.includes('×'))
        expect([10, 100, 1000]).toContain(second)
      else expect([10, 100]).toContain(second)
    }
    expect(questions.some((question) => question.prompt.fr.includes('÷'))).toBe(
      true,
    )
  })

  it('add and subtract within reach of a mental strategy', () => {
    for (const { skill, question } of everything) {
      if (skill !== 'additions' && skill !== 'soustractions') continue
      const [first, second] = operands(question)
      expect(Number.isInteger(question.answer)).toBe(true)
      expect(question.answer).toBeGreaterThan(0)
      expect(second).toBeGreaterThanOrEqual(9)
      expect(second).toBeLessThan(skill === 'additions' ? 100 : 130)
      expect(first).toBeLessThan(900)
    }
  })

  it('keep decimal sums and differences to tenths and hundredths', () => {
    for (const { skill, question } of everything) {
      if (skill !== 'decimaux') continue
      expect(question.answer).toBeGreaterThan(0)
      expect(Math.round(question.answer * 100) / 100).toBe(question.answer)
      expect(question.prompt.fr).toContain(',')
    }
  })

  it('give whole answers for fractions and percentages of a quantity', () => {
    const shares = new Set<string>()
    for (const { skill, question } of everything) {
      if (skill !== 'fractions' && skill !== 'pourcentages') continue
      expect(Number.isInteger(question.answer)).toBe(true)
      expect(question.answer).toBeGreaterThan(0)
      if (skill === 'pourcentages')
        shares.add(question.prompt.fr.split(' %')[0])
    }
    expect([...shares].sort()).toEqual(['10', '20', '25', '50', '75'])
  })
})

describe('typed answers', () => {
  it('read the decimal comma', () => {
    expect(parseAnswer('7,5')).toBe(7.5)
    expect(parseAnswer('1 250')).toBe(1250)
    expect(parseAnswer('3,')).toBe(3)
    expect(parseAnswer('')).toBeNaN()
    expect(parseAnswer(',')).toBeNaN()
  })

  it('compare with a tolerance, not digit by digit', () => {
    expect(isRightAnswer('0,3', 0.1 + 0.2)).toBe(true)
    expect(isRightAnswer('7,50', 7.5)).toBe(true)
    expect(isRightAnswer('07', 7)).toBe(true)
    expect(isRightAnswer('7,4', 7.5)).toBe(false)
    expect(isRightAnswer('0,301', 0.3)).toBe(false)
    expect(isRightAnswer('', 0)).toBe(false)
  })

  it('fills the slots of a sentence', () => {
    expect(fillText('{a} sur {b}', { a: 3, b: 10 })).toBe('3 sur 10')
    expect(fillText('{a} {missing}', { a: 'x' })).toBe('x ')
  })
})

describe('records', () => {
  it('start at zero for a skill never played', () => {
    expect(mentalRecord({}, 'tables')).toEqual({ best: 0, rounds: 0 })
  })

  it('keep the best round against the clock and count every round', () => {
    const first = recordMentalRound(EMPTY_PROGRESS, 'tables', 12, true)
    expect(first.mental.tables).toEqual({ best: 12, rounds: 1 })
    const lower = recordMentalRound(first, 'tables', 9, true)
    expect(lower.mental.tables).toEqual({ best: 12, rounds: 2 })
    const untimed = recordMentalRound(lower, 'tables', 10, false)
    expect(untimed.mental.tables).toEqual({ best: 12, rounds: 3 })
    const other = recordMentalRound(untimed, 'fractions', 10, false)
    expect(other.mental.fractions).toEqual({ best: 0, rounds: 1 })
    expect(other.mental.tables).toEqual({ best: 12, rounds: 3 })
    expect(EMPTY_PROGRESS.mental).toEqual({})
  })

  it('seed each round differently', () => {
    const seeds = new Set([
      roundSeed('tables', 0, 1),
      roundSeed('tables', 0, 2),
      roundSeed('tables', 1, 1),
      roundSeed('additions', 0, 1),
    ])
    expect(seeds.size).toBe(4)
  })
})
