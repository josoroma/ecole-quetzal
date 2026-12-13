import { describe, expect, it } from 'vitest'

import type { Lesson, SubjectCourse } from '@/lib/content/schema'
import type { EvaluationLesson, PaperProgress } from '@/lib/evaluations/types'
import {
  allEvaluations,
  attemptStatus,
  attemptViews,
  buildEvaluationList,
  buildEvaluationRun,
  courseEvaluations,
  drawPaper,
  evaluationParams,
  evaluationRefs,
  evaluationSummary,
  findEvaluation,
  missedLessons,
  nextRound,
  paperMeta,
  paperSeed,
  paperSize,
} from '@/lib/evaluations/utils'
import type { Exercise } from '@/lib/exercises/schema'
import { EMPTY_PROGRESS } from '@/lib/progress/constants'
import type { Progress } from '@/lib/progress/schema'

const question = (id: string): Exercise => ({
  id,
  kind: 'truefalse',
  prompt: `Question ${id}`,
  explanation: 'Parce que.',
  answer: true,
})

const lesson = (slug: string, quiz: number): Lesson => ({
  slug,
  title: { fr: `Leçon ${slug}`, es: `Lección ${slug}` },
  summary: '',
  minutes: 20,
  objectives: [],
  programme: [],
  sections: [],
  keyPoints: [],
  practice: [],
  // Every lesson numbers its questions q1, q2…, as real lessons may.
  quiz: Array.from({ length: quiz }, (_unused, index) =>
    question(`q${index + 1}`),
  ),
  flashcards: [],
})

const course = (
  level: SubjectCourse['level'],
  subject: SubjectCourse['subject'],
  chapters: Record<string, Lesson[]>,
): SubjectCourse => ({
  level,
  subject,
  intro: '',
  chapters: Object.entries(chapters).map(([id, lessons]) => ({
    id,
    title: { fr: `Chapitre ${id}`, es: `Capítulo ${id}` },
    lessons,
  })),
})

const MATHS = course('cm2', 'mathematiques', {
  nombres: [
    lesson('entiers', 6),
    lesson('fractions', 6),
    lesson('decimaux', 6),
  ],
  calcul: [lesson('addition', 5), lesson('division', 8)],
})
const HISTORY = course('cm2', 'histoire-geo', {
  'temps-de-la-republique': [lesson('ecole', 5)],
})
const ENGLISH = course('6e', 'anglais', {
  greetings: [lesson('hello', 5)],
  family: [lesson('my-family', 5)],
})
const COURSES = [MATHS, HISTORY, ENGLISH]

const poolOf = (id: string): EvaluationLesson[] =>
  findEvaluation(COURSES, id)?.pool ?? []

const lessonCounts = (keys: string[]) =>
  Object.values(
    keys.reduce<Record<string, number>>(
      (counts, key) => ({ ...counts, [key]: (counts[key] ?? 0) + 1 }),
      {},
    ),
  )

describe('the list of evaluations', () => {
  it('has one evaluation per chapter and a bilan from two chapters', () => {
    expect(allEvaluations(COURSES).map((item) => item.id)).toEqual([
      'cm2-mathematiques-nombres',
      'cm2-mathematiques-calcul',
      'cm2-mathematiques-bilan',
      'cm2-histoire-geo-temps-de-la-republique',
      '6e-anglais-greetings',
      '6e-anglais-family',
      '6e-anglais-bilan',
    ])
  })

  it('gives unique route params that all lead to an evaluation', () => {
    const ids = evaluationParams(COURSES).map((param) => param.evaluation)
    expect(new Set(ids).size).toBe(ids.length)
    expect(ids.every((id) => findEvaluation(COURSES, id) !== null)).toBe(true)
    expect(findEvaluation(COURSES, 'cm2-mathematiques-geometrie')).toBeNull()
  })

  it('skips a chapter without questions and does not count it for the bilan', () => {
    const thin = course('cm2', 'sciences', {
      matiere: [lesson('eau', 5)],
      vivant: [lesson('plantes', 0)],
      vide: [],
    })
    expect(courseEvaluations(thin).map((item) => item.id)).toEqual([
      'cm2-sciences-matiere',
    ])
  })

  it('leaves the id to a chapter that is itself called bilan', () => {
    const odd = course('cm2', 'francais', {
      verbes: [lesson('present', 5)],
      bilan: [lesson('relire', 5)],
    })
    const ids = courseEvaluations(odd).map((item) => item.id)
    expect(ids).toEqual(['cm2-francais-verbes', 'cm2-francais-bilan'])
    expect(courseEvaluations(odd)[1].kind).toBe('chapter')
  })

  it('puts the quiz of every lesson of the subject in the bilan', () => {
    const bilan = findEvaluation(COURSES, 'cm2-mathematiques-bilan')
    expect(bilan?.kind).toBe('bilan')
    expect(bilan?.pool.map((item) => item.key)).toEqual([
      'cm2/mathematiques/entiers',
      'cm2/mathematiques/fractions',
      'cm2/mathematiques/decimaux',
      'cm2/mathematiques/addition',
      'cm2/mathematiques/division',
    ])
    expect(bilan?.pool[1].path).toBe('/cm2/mathematiques/fractions')
    expect(bilan?.questions).toBe(20)
  })

  it('sizes a paper at 10 or 20 questions, or the whole pool when smaller', () => {
    expect(paperSize('chapter', poolOf('cm2-mathematiques-nombres'))).toBe(10)
    expect(paperSize('chapter', poolOf('6e-anglais-greetings'))).toBe(5)
    expect(paperSize('bilan', poolOf('cm2-mathematiques-bilan'))).toBe(20)
    expect(paperSize('bilan', poolOf('6e-anglais-bilan'))).toBe(10)
  })

  it('strips the questions from the index list', () => {
    const refs = evaluationRefs(COURSES)
    expect(refs).toHaveLength(7)
    expect(refs.every((ref) => !('pool' in ref))).toBe(true)
  })
})

describe('drawing a paper', () => {
  const pool = poolOf('cm2-mathematiques-nombres')
  const draw = (attempts: number) =>
    drawPaper(pool, 10, paperSeed('cm2-mathematiques-nombres', attempts))

  it('draws the asked number of different questions from the pool', () => {
    const paper = draw(0)
    const ids = paper.map((item) => item.exercise.id)
    expect(paper).toHaveLength(10)
    expect(new Set(ids).size).toBe(10)
    for (const item of paper) {
      const source = pool.find((entry) => entry.key === item.lessonKey)
      const own = item.exercise.id.split('#')[1]
      expect(item.exercise.id).toBe(`${item.lessonKey}#${own}`)
      expect(source?.exercises.some((entry) => entry.id === own)).toBe(true)
    }
  })

  it('spreads the questions across the lessons', () => {
    for (const attempts of [0, 1, 2, 3, 4]) {
      const counts = lessonCounts(draw(attempts).map((item) => item.lessonKey))
      expect(counts).toHaveLength(3)
      expect(Math.max(...counts) - Math.min(...counts)).toBeLessThanOrEqual(1)
    }
  })

  it('keeps giving one question per lesson once a short lesson is used up', () => {
    const uneven = poolOf('cm2-mathematiques-calcul')
    const paper = drawPaper(uneven, 10, 7)
    expect(lessonCounts(paper.map((item) => item.lessonKey)).sort()).toEqual([
      5, 5,
    ])
    const most = drawPaper(uneven, 12, 7)
    expect(lessonCounts(most.map((item) => item.lessonKey)).sort()).toEqual([
      5, 7,
    ])
  })

  it('picks different lessons when there are more lessons than questions', () => {
    const wide = Array.from({ length: 6 }, (_unused, index) => ({
      key: `cm2/sciences/l${index}`,
      title: `L${index}`,
      path: `/cm2/sciences/l${index}`,
      exercises: [question('q1'), question('q2')],
    }))
    const paper = drawPaper(wide, 4, 3)
    expect(new Set(paper.map((item) => item.lessonKey)).size).toBe(4)
  })

  it('is the same paper for the same try and another one for a later try', () => {
    expect(draw(2)).toEqual(draw(2))
    const first = draw(0).map((item) => item.exercise.id)
    const later = [1, 2, 3].map((attempts) =>
      draw(attempts).map((item) => item.exercise.id),
    )
    expect(later.some((ids) => ids.join() !== first.join())).toBe(true)
    expect(paperSeed('a', 0)).not.toBe(paperSeed('a', 1))
    expect(paperSeed('a', 1)).not.toBe(paperSeed('b', 1))
  })

  it('uses the whole pool when it is smaller than the paper', () => {
    const small = poolOf('6e-anglais-greetings')
    const paper = drawPaper(small, 10, 1)
    expect(paper.map((item) => item.exercise.id).sort()).toEqual(
      ['q1', 'q2', 'q3', 'q4', 'q5'].map((id) => `6e/anglais/hello#${id}`),
    )
    expect(drawPaper([], 10, 1)).toEqual([])
  })

  it('lists the questions in teaching order', () => {
    const order = pool.map((item) => item.key)
    const positions = draw(1).map((item) => order.indexOf(item.lessonKey))
    expect(positions).toEqual(
      [...positions].sort((left, right) => left - right),
    )
  })

  it('moves to a new paper at each restart, even when the marks stop piling up', () => {
    expect(nextRound(null, 0)).toBe(0)
    expect(nextRound(0, 1)).toBe(1)
    expect(nextRound(3, 3)).toBe(4)
    expect(nextRound(20, 20)).toBe(21)
    expect(nextRound(2, 7)).toBe(7)
  })
})

describe('after a paper', () => {
  const evaluation = findEvaluation(COURSES, 'cm2-mathematiques-nombres')
  if (!evaluation) throw new Error('the fake course lost its first chapter')
  const paper = drawPaper(evaluation.pool, evaluation.questions, 5)
  const idsOf = (key: string) =>
    paper
      .filter((item) => item.lessonKey === key)
      .map((item) => item.exercise.id)
  const missedIds = [
    idsOf('cm2/mathematiques/decimaux')[0],
    idsOf('cm2/mathematiques/entiers')[0],
    idsOf('cm2/mathematiques/decimaux')[1],
  ]
  const attempts = [
    { day: '2026-12-01', score: 9 },
    { day: '2026-12-05', score: 12.5 },
    { day: '2026-12-12', score: 14 },
  ]
  const run = (state: Partial<PaperProgress>): PaperProgress => ({
    steps: paper.map((item) => ({
      id: item.exercise.id,
      state: missedIds.includes(item.exercise.id) ? 'wrong' : 'right',
    })),
    correct: 7,
    total: 10,
    isStarted: true,
    isFinished: true,
    isLast: false,
    ...state,
  })

  it('names the lessons of the missed questions, in teaching order', () => {
    const missed = missedLessons(evaluation.pool, paper, missedIds)
    expect(missed.map((item) => item.lesson.key)).toEqual([
      'cm2/mathematiques/entiers',
      'cm2/mathematiques/decimaux',
    ])
    expect(missed.reduce((sum, item) => sum + item.missed, 0)).toBe(3)
    expect(missedLessons(evaluation.pool, paper, [])).toEqual([])
  })

  it('shows the mark, the lessons to study again and the earlier marks', () => {
    const view = buildEvaluationRun(
      evaluation,
      paper,
      attempts,
      run({}),
      'jade',
      'fr',
    )
    expect(view.phase).toBe('result')
    expect(view.result.mark).toBe('14')
    expect(view.result.rightAnswers).toBe('7 réponses justes sur 10')
    expect(view.result.review.map((link) => link.href)).toEqual([
      '/cm2/mathematiques/entiers',
      '/cm2/mathematiques/decimaux',
    ])
    expect(view.result.review[0].title).toBe('Leçon entiers')
    // The mark just earned is the last of the list: it is not an earlier one.
    expect(view.result.history.map((item) => item.grade)).toEqual([
      '12,5/20',
      '9/20',
    ])
    expect(view.result.backHref).toBe('/evaluations')
  })

  it('links to the Spanish edition from the Spanish edition', () => {
    const view = buildEvaluationRun(
      evaluation,
      paper,
      attempts,
      run({}),
      'jade',
      'es',
    )
    expect(view.result.review[0].href).toBe('/es/cm2/mathematiques/entiers')
    expect(view.result.review[0].title).toBe('Lección entiers')
    expect(view.result.backHref).toBe('/es/evaluations')
  })

  it('shows every earlier mark before the start', () => {
    const view = buildEvaluationRun(
      evaluation,
      paper,
      attempts,
      run({ isStarted: false, isFinished: false, correct: 0 }),
      'jade',
      'fr',
    )
    expect(view.phase).toBe('intro')
    expect(view.count).toBe('10 questions')
    expect(view.history.map((item) => item.grade)).toEqual([
      '14/20',
      '12,5/20',
      '9/20',
    ])
  })

  it('announces the result on the last question only', () => {
    const during = run({ isFinished: false })
    expect(
      buildEvaluationRun(evaluation, paper, [], during, 'jade', 'fr')
        .continueLabel,
    ).toBeUndefined()
    const view = buildEvaluationRun(
      evaluation,
      paper,
      [],
      { ...during, isLast: true },
      'jade',
      'fr',
    )
    expect(view.phase).toBe('questions')
    expect(view.continueLabel).toBe('Voir le résultat')
  })

  it('keeps the five most recent marks, most recent first', () => {
    const many = Array.from({ length: 8 }, (_unused, index) => ({
      day: `2026-11-0${index + 1}`,
      score: index,
    }))
    expect(attemptViews(many, 'fr').map((item) => item.grade)).toEqual([
      '7/20',
      '6/20',
      '5/20',
      '4/20',
      '3/20',
    ])
    expect(attemptViews(many, 'es')[0].date).toBe('8 de noviembre de 2026')
  })
})

describe('the index page', () => {
  const progress: Progress = {
    ...EMPTY_PROGRESS,
    evaluations: {
      'cm2-mathematiques-nombres': [
        { day: '2026-12-01', score: 15 },
        { day: '2026-12-03', score: 11.5 },
      ],
    },
  }
  const list = (level: 'cm2' | '6e', picked: string[] = []) =>
    buildEvaluationList(evaluationRefs(COURSES), progress, level, 'fr', (id) =>
      picked.push(id),
    )

  it('groups the evaluations of the level by subject, in menu order', () => {
    const view = list('cm2')
    expect(view.groups.map((group) => group.subject)).toEqual([
      'mathematiques',
      'histoire-geo',
    ])
    expect(view.groups[0].rows.map((row) => row.id)).toEqual([
      'cm2-mathematiques-nombres',
      'cm2-mathematiques-calcul',
      'cm2-mathematiques-bilan',
    ])
    expect(view.groups[0].rows[2].title).toBe('Bilan de fin de matière')
    expect(view.groups[0].rows[2].kind).toBe('Bilan')
  })

  it('shows the best mark, the last day and the number of tries', () => {
    const [done, fresh] = list('cm2').groups[0].rows
    expect(done.best).toBe('15/20')
    expect(done.status).toBe('2 essais · Dernier essai le 3 décembre 2026')
    expect(done.href).toBe('/evaluations/cm2-mathematiques-nombres')
    expect(fresh.best).toBeNull()
    expect(fresh.status).toBe('Pas encore faite')
    expect(attemptStatus([{ day: '2026-12-01', score: 8 }], 'es')).toBe(
      '1 intento · Último intento el 1 de diciembre de 2026',
    )
  })

  it('switches level and says so when a level has nothing yet', () => {
    const picked: string[] = []
    const view = list('6e', picked)
    expect(view.groups.map((group) => group.subject)).toEqual(['anglais'])
    expect(view.levels.map((level) => level.isActive)).toEqual([false, true])
    view.levels[0].onPick()
    expect(picked).toEqual(['cm2'])
    const empty = buildEvaluationList([], progress, '6e', 'es', () => {})
    expect(empty.groups).toEqual([])
    expect(empty.emptyText).toContain('Todavía no hay evaluaciones')
  })

  it('tells the size of a paper and the time to count', () => {
    expect(paperMeta(10, 'fr')).toBe('10 questions · environ 20\u00a0min')
    expect(paperMeta(20, 'es')).toBe('20 preguntas · unos 40\u00a0min')
    const [chapter, , bilan] = evaluationRefs(COURSES)
    expect(evaluationSummary(chapter, 'fr')).toBe(
      '10 questions tirées des leçons de ce chapitre. Compte environ 20\u00a0min.',
    )
    expect(evaluationSummary(bilan, 'es')).toBe(
      '20 preguntas tomadas de todas las lecciones de la materia. Calcula unos 40\u00a0min.',
    )
  })
})
