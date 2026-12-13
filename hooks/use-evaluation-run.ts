import { useAtomValue } from 'jotai'
import { useMemo, useState } from 'react'

import { useExerciseRun } from '@/hooks/use-exercise-run'
import type { Evaluation } from '@/lib/evaluations/types'
import {
  buildEvaluationRun,
  drawPaper,
  nextRound,
  paperSeed,
} from '@/lib/evaluations/utils'
import { profileAtom, progressAtom } from '@/lib/progress/atoms'

/**
 * One sitting of an evaluation. The paper is drawn from the number of earlier
 * tries, and that number is held from the start to the result so the questions
 * do not change when the mark is saved.
 */
export const useEvaluationRun = (evaluation: Evaluation) => {
  const profile = useAtomValue(profileAtom)
  const progress = useAtomValue(progressAtom)
  const [round, setRound] = useState<number | null>(null)
  const attempts = progress.evaluations[evaluation.id]
  const tries = attempts?.length ?? 0
  const seed = paperSeed(evaluation.id, round ?? tries)
  const paper = useMemo(
    () => drawPaper(evaluation.pool, evaluation.questions, seed),
    [evaluation, seed],
  )
  const exercises = useMemo(
    () => paper.map((question) => question.exercise),
    [paper],
  )
  const run = useExerciseRun({
    lessonKey: evaluation.id,
    exercises,
    mode: 'quiz',
    scope: 'evaluation',
  })

  return {
    ...buildEvaluationRun(
      evaluation,
      paper,
      attempts ?? [],
      run,
      profile.avatar,
      run.locale,
    ),
    exercise: run.exercise,
    cardKey: run.cardKey,
    counter: run.counter,
    onResult: run.onResult,
    onContinue: run.onContinue,
    onStart: () => {
      setRound(tries)
      run.onStart()
    },
    onRestart: () => {
      setRound((current) => nextRound(current, tries))
      run.onRestart()
    },
  }
}
