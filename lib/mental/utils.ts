import { formatNumber } from '@/lib/format/utils'
import type { L10n } from '@/lib/i18n/types'
import {
  MENTAL_NO_REPEAT,
  MENTAL_PHRASES,
  MENTAL_TOLERANCE,
} from '@/lib/mental/constants'
import type { MentalSkill } from '@/lib/mental/schema'
import type {
  MentalPhraseKind,
  MentalQuestion,
  MentalRandom,
} from '@/lib/mental/types'
import type { MentalRecord, Progress } from '@/lib/progress/schema'
import { hashString, pick, randomInt, seeded } from '@/lib/random/utils'

/** Both editions write numbers the same way: 1 250,5. */
const num = (value: number) => formatNumber(value, 'fr')

const same = (text: string): L10n => ({ fr: text, es: text })

/** Puts values in the `{name}` slots of a sentence. */
export const fillText = (
  template: string,
  values: Record<string, string | number>,
) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

/** "7 × 8", answered by a number that is not on screen. */
const expression = (
  left: number,
  sign: '×' | '÷' | '+' | '−',
  right: number,
  answer: number,
): MentalQuestion => {
  const prompt = `${num(left)} ${sign} ${num(right)}`
  return {
    prompt: same(prompt),
    solved: same(`${prompt} = ${num(answer)}`),
    answer,
  }
}

/** "37 + ? = 100": the answer is the number that fills the gap. */
const gap = (
  left: number,
  sign: '×' | '+',
  total: number,
  answer: number,
): MentalQuestion => ({
  prompt: same(`${num(left)} ${sign} ? = ${num(total)}`),
  solved: same(`${num(left)} ${sign} ${num(answer)} = ${num(total)}`),
  answer,
})

/** "Le tiers de 27": a sentence, different in each edition. */
const phrase = (
  kind: MentalPhraseKind,
  quantity: number,
  answer: number,
  share = 0,
): MentalQuestion => {
  const values = { n: num(quantity), r: num(answer), p: share }
  const { prompt, solved } = MENTAL_PHRASES[kind]
  return {
    prompt: {
      fr: fillText(prompt.fr, values),
      es: fillText(prompt.es, values),
    },
    solved: {
      fr: fillText(solved.fr, values),
      es: fillText(solved.es, values),
    },
    answer,
  }
}

/** A number that is not a multiple of ten, so its last digit shows. */
const notRound = (value: number) => (value % 10 === 0 ? value + 1 : value)

const tables = (random: MentalRandom) => {
  const left = randomInt(random, 2, 12)
  const right = randomInt(random, 2, 12)
  const roll = random()
  if (roll < 0.5) return expression(left, '×', right, left * right)
  if (roll < 0.8) return expression(left * right, '÷', left, right)
  return gap(left, '×', left * right, right)
}

const complements = (random: MentalRandom) => {
  const roll = random()
  if (roll < 0.15) {
    const part = randomInt(random, 1, 9)
    return gap(part, '+', 10, 10 - part)
  }
  if (roll < 0.5) {
    const part = randomInt(random, 11, 99)
    return gap(part, '+', 100, 100 - part)
  }
  if (roll < 0.7) {
    const part = 5 * randomInt(random, 1, 199)
    return gap(part, '+', 1000, 1000 - part)
  }
  const whole = randomInt(random, 0, 9)
  if (roll < 0.9) {
    const tenths = randomInt(random, 1, 9)
    return gap((whole * 10 + tenths) / 10, '+', whole + 1, (10 - tenths) / 10)
  }
  const hundredths = 5 * randomInt(random, 1, 19)
  return gap(
    (whole * 100 + hundredths) / 100,
    '+',
    whole + 1,
    (100 - hundredths) / 100,
  )
}

const doublesHalves = (random: MentalRandom) => {
  const roll = random()
  if (roll < 0.18) {
    const whole = randomInt(random, 6, 60)
    return phrase('double', whole, 2 * whole)
  }
  if (roll < 0.28) {
    const tens = randomInt(random, 7, 45)
    return phrase('double', 10 * tens, 20 * tens)
  }
  if (roll < 0.4) {
    const odd = 2 * randomInt(random, 1, 24) + 1
    return phrase('double', odd / 2, odd)
  }
  if (roll < 0.5) {
    const tenths = notRound(randomInt(random, 11, 49))
    return phrase('double', tenths / 10, (2 * tenths) / 10)
  }
  if (roll < 0.68) {
    const half = randomInt(random, 6, 60)
    return phrase('half', 2 * half, half)
  }
  if (roll < 0.82) {
    const odd = 2 * randomInt(random, 1, 25) + 1
    return phrase('half', odd, odd / 2)
  }
  if (roll < 0.92) {
    const tens = randomInt(random, 3, 99)
    return phrase('half', 10 * tens, 5 * tens)
  }
  const tenths = notRound(randomInt(random, 11, 49))
  return phrase('half', (2 * tenths) / 10, tenths / 10)
}

const powersOfTen = (random: MentalRandom) => {
  const roll = random()
  if (roll < 0.25) {
    const factor = pick(random, [10, 100, 1000])
    const whole = randomInt(random, 2, 250)
    return expression(whole, '×', factor, whole * factor)
  }
  if (roll < 0.55) {
    const factor = pick(random, [10, 100, 1000])
    const scale = pick(random, [10, 100])
    const units = notRound(randomInt(random, 1, 999))
    return expression(units / scale, '×', factor, (units * factor) / scale)
  }
  const divisor = pick(random, [10, 100])
  if (roll < 0.7) {
    const quotient = randomInt(random, 2, 99)
    return expression(quotient * divisor, '÷', divisor, quotient)
  }
  if (roll < 0.85) {
    const whole = notRound(randomInt(random, 1, 999))
    return expression(whole, '÷', divisor, whole / divisor)
  }
  const tenths = notRound(randomInt(random, 11, 999))
  return expression(tenths / 10, '÷', divisor, tenths / (10 * divisor))
}

const additions = (random: MentalRandom) => {
  const roll = random()
  if (roll < 0.35) {
    const left = randomInt(random, 12, 89)
    const right = randomInt(random, 12, 89)
    return expression(left, '+', right, left + right)
  }
  if (roll < 0.65) {
    const left = randomInt(random, 14, 88)
    const right = pick(random, [9, 19, 29, 39, 11, 21, 31, 41])
    return expression(left, '+', right, left + right)
  }
  if (roll < 0.85) {
    const units = randomInt(random, 1, 9)
    const left = 10 * randomInt(random, 1, 8) + units
    const right = 10 * randomInt(random, 1, 8) + 10 - units
    return expression(left, '+', right, left + right)
  }
  const left = randomInt(random, 105, 895)
  const right = 10 * randomInt(random, 2, 9)
  return expression(left, '+', right, left + right)
}

const subtractions = (random: MentalRandom) => {
  const roll = random()
  if (roll < 0.3) {
    const taken = randomInt(random, 11, 79)
    const whole = taken + randomInt(random, 2, 99 - taken)
    return expression(whole, '−', taken, whole - taken)
  }
  if (roll < 0.55) {
    const taken = pick(random, [9, 19, 29, 39, 11, 21, 31])
    const whole = taken + randomInt(random, 12, 55)
    return expression(whole, '−', taken, whole - taken)
  }
  if (roll < 0.75) {
    const ten = 10 * randomInt(random, 3, 12)
    const above = randomInt(random, 1, 5)
    const below = randomInt(random, 1, 5)
    return expression(ten + above, '−', ten - below, above + below)
  }
  const whole = pick(random, [50, 60, 70, 80, 90, 100, 100, 200])
  const taken = notRound(randomInt(random, 11, 49))
  return expression(whole, '−', taken, whole - taken)
}

const decimals = (random: MentalRandom) => {
  const roll = random()
  if (roll < 0.3) {
    const left = notRound(randomInt(random, 2, 95))
    const right = randomInt(random, 2, 95)
    return expression(left / 10, '+', right / 10, (left + right) / 10)
  }
  if (roll < 0.55) {
    const taken = notRound(randomInt(random, 2, 60))
    const whole = taken + randomInt(random, 1, 39)
    return expression(whole / 10, '−', taken / 10, (whole - taken) / 10)
  }
  if (roll < 0.7) {
    const left = notRound(randomInt(random, 1, 299))
    const right = 10 * randomInt(random, 1, 9)
    return expression(left / 100, '+', right / 100, (left + right) / 100)
  }
  if (roll < 0.85) {
    const left = 5 * (2 * randomInt(random, 0, 19) + 1)
    const right = 5 * randomInt(random, 1, 39)
    return expression(left / 100, '+', right / 100, (left + right) / 100)
  }
  const taken = 5 * randomInt(random, 1, 19)
  const whole = taken + 5 * randomInt(random, 1, 40)
  return expression(whole / 100, '−', taken / 100, (whole - taken) / 100)
}

const fractions = (random: MentalRandom) => {
  const kind = pick(random, [
    'half',
    'third',
    'quarter',
    'threeQuarters',
    'tenth',
  ] as const)
  if (kind === 'half') {
    const part = randomInt(random, 6, 60)
    return phrase(kind, 2 * part, part)
  }
  if (kind === 'third') {
    const part = randomInt(random, 2, 33)
    return phrase(kind, 3 * part, part)
  }
  if (kind === 'quarter') {
    const part = randomInt(random, 2, 25)
    return phrase(kind, 4 * part, part)
  }
  if (kind === 'threeQuarters') {
    const part = randomInt(random, 1, 25)
    return phrase(kind, 4 * part, 3 * part)
  }
  const part = randomInt(random, 1, 99)
  return phrase(kind, 10 * part, part)
}

const percentages = (random: MentalRandom) => {
  const share = pick(random, [50, 25, 10, 75, 20])
  if (share === 50) {
    const part = randomInt(random, 2, 100)
    return phrase('percent', 2 * part, part, share)
  }
  if (share === 25) {
    const part = randomInt(random, 1, 50)
    return phrase('percent', 4 * part, part, share)
  }
  if (share === 10) {
    const part = randomInt(random, 1, 90)
    return phrase('percent', 10 * part, part, share)
  }
  if (share === 75) {
    const part = randomInt(random, 1, 25)
    return phrase('percent', 4 * part, 3 * part, share)
  }
  const part = randomInt(random, 1, 40)
  return phrase('percent', 5 * part, part, share)
}

const GENERATORS: Record<
  MentalSkill,
  (random: MentalRandom) => MentalQuestion
> = {
  tables,
  complements,
  'doubles-moities': doublesHalves,
  'fois-10-100-1000': powersOfTen,
  additions,
  soustractions: subtractions,
  decimaux: decimals,
  fractions,
  pourcentages: percentages,
}

/** One question of a skill, drawn with the given random generator. */
export const drawQuestion = (skill: MentalSkill, random: MentalRandom) =>
  GENERATORS[skill](random)

/** Two questions are the same when the pupil reads the same thing. */
export const sameQuestion = (left: MentalQuestion, right: MentalQuestion) =>
  left.prompt.fr === right.prompt.fr

/**
 * A series of questions for a skill: the same seed gives the same series, and
 * a question never comes back among the few that follow it.
 */
export const makeQuestions = (
  skill: MentalSkill,
  seed: number,
  count: number,
): MentalQuestion[] => {
  const random = seeded(seed)
  const questions: MentalQuestion[] = []
  while (questions.length < count) {
    const recent = questions.slice(-MENTAL_NO_REPEAT)
    const candidate = drawQuestion(skill, random)
    if (!recent.some((question) => sameQuestion(question, candidate)))
      questions.push(candidate)
  }
  return questions
}

/** The seed of a round: changes with each round started and each one saved. */
export const roundSeed = (skill: MentalSkill, rounds: number, plays: number) =>
  hashString(`${skill}:${rounds}:${plays}`)

/** "7,5" → 7.5. Not a number when nothing readable was typed. */
export const parseAnswer = (input: string) => {
  const text = input.replace(/\s/g, '').replace(',', '.')
  return text === '' ? Number.NaN : Number(text)
}

/** Compares what was typed with the answer, forgiving floating-point dust. */
export const isRightAnswer = (input: string, answer: number) =>
  Math.abs(parseAnswer(input) - answer) < MENTAL_TOLERANCE

export const mentalRecord = (
  records: Progress['mental'],
  skill: MentalSkill,
): MentalRecord => records[skill] ?? { best: 0, rounds: 0 }

/**
 * A finished round: one more in the count, and a new best when it was played
 * against the clock and beat the old one.
 */
export const recordMentalRound = (
  progress: Progress,
  skill: MentalSkill,
  right: number,
  isTimed: boolean,
): Progress => {
  const record = mentalRecord(progress.mental, skill)
  return {
    ...progress,
    mental: {
      ...progress.mental,
      [skill]: {
        best: isTimed ? Math.max(record.best, right) : record.best,
        rounds: record.rounds + 1,
      },
    },
  }
}
