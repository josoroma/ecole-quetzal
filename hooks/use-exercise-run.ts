import { useSetAtom } from 'jotai'
import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import type { ExerciseResult, ExerciseRunProps } from '@/lib/exercises/types'
import {
  buildRunSteps,
  gradeOutOf20,
  shareCorrect,
} from '@/lib/exercises/utils'
import { progressAtom } from '@/lib/progress/atoms'
import {
  addAttempt,
  readToday,
  recordAnswer,
  recordPractice,
  recordQuiz,
} from '@/lib/progress/utils'

/** A series of questions, one at a time, with the results kept for the pupil. */
export const useExerciseRun = ({
  lessonKey,
  exercises,
  mode,
  scope = 'lesson',
}: ExerciseRunProps) => {
  const locale = useLocale()
  const setProgress = useSetAtom(progressAtom)
  const [index, setIndex] = useState(0)
  const [results, setResults] = useState<Record<string, boolean>>({})
  const [round, setRound] = useState(0)
  const [isStarted, setStarted] = useState(mode === 'practice')

  const total = exercises.length
  const correct = Object.values(results).filter(Boolean).length

  const onResult = (result: ExerciseResult) => {
    const day = readToday()
    setResults((current) => ({ ...current, [result.id]: result.isCorrect }))
    setProgress((progress) =>
      scope === 'lesson' && mode === 'practice'
        ? recordPractice(progress, lessonKey, result.id, result.isCorrect, day)
        : recordAnswer(progress, result.isCorrect, day),
    )
  }

  const onContinue = () => {
    const next = index + 1
    setIndex(next)
    if (next < total || mode !== 'quiz') return
    const day = readToday()
    setProgress((progress) =>
      scope === 'lesson'
        ? recordQuiz(progress, lessonKey, shareCorrect(results, total), day)
        : scope === 'evaluation'
          ? {
              ...progress,
              evaluations: addAttempt(progress.evaluations, lessonKey, {
                day,
                score: gradeOutOf20(correct, total),
              }),
            }
          : progress,
    )
  }

  const onRestart = () => {
    setIndex(0)
    setResults({})
    setRound((current) => current + 1)
  }

  return {
    locale,
    isStarted,
    isFinished: index >= total,
    exercise: exercises[Math.min(index, total - 1)],
    cardKey: `${round}-${index}`,
    counter: `${Math.min(index + 1, total)} / ${total}`,
    isLast: index === total - 1,
    steps: buildRunSteps(exercises, results, index),
    correct,
    total,
    onResult,
    onContinue,
    onRestart,
    onStart: () => setStarted(true),
  }
}
