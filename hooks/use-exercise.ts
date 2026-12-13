import { useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import type {
  ExerciseResponse,
  ExerciseStatus,
  UseExerciseOptions,
} from '@/lib/exercises/types'
import {
  answerText,
  buildBody,
  emptyResponse,
  isComplete,
  isCorrect,
} from '@/lib/exercises/utils'
import { tx } from '@/lib/i18n/utils'

/** One question: what the pupil has entered, the grading, hints and retries. */
export const useExercise = ({
  exercise,
  mode,
  onResult,
}: UseExerciseOptions) => {
  const locale = useLocale()
  const [response, setResponse] = useState<ExerciseResponse>(() =>
    emptyResponse(exercise),
  )
  const [status, setStatus] = useState<ExerciseStatus>('idle')
  const [active, setActive] = useState<string | null>(null)
  const [tries, setTries] = useState(0)
  const [isHintOpen, setHintOpen] = useState(false)

  const canSubmit = status === 'idle' && isComplete(exercise, response)
  const canRetry = mode === 'practice' && status === 'wrong' && tries < 2

  const onSubmit = () => {
    if (!canSubmit) return
    const isRight = isCorrect(exercise, response)
    const count = tries + 1
    setTries(count)
    setActive(null)
    setStatus(isRight ? 'correct' : 'wrong')
    if (isRight || mode === 'quiz' || count >= 2)
      onResult?.({ id: exercise.id, isCorrect: isRight, tries: count })
  }

  const onRetry = () => {
    setStatus('idle')
    setHintOpen(true)
  }

  return {
    locale,
    prompt: tx(exercise.prompt, locale),
    hint: exercise.hint ? tx(exercise.hint, locale) : '',
    visual: exercise.visual,
    body: buildBody(
      exercise,
      response,
      status,
      active,
      locale,
      setResponse,
      setActive,
      onSubmit,
    ),
    status,
    canSubmit,
    canRetry,
    isHintOpen,
    feedback: {
      isCorrect: status === 'correct',
      explanation: tx(exercise.explanation, locale),
      answer: answerText(exercise, locale),
    },
    onSubmit,
    onRetry,
    onToggleHint: () => setHintOpen((isOpen) => !isOpen),
  }
}
