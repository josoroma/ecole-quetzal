'use client'

import { ExerciseCard } from '@/components/exercises/exercise-card'
import { RunSteps } from '@/components/exercises/run-steps'
import { RunSummary } from '@/components/exercises/run-summary'
import { Button } from '@/components/ui/button'
import { useExerciseRun } from '@/hooks/use-exercise-run'
import type { ExerciseRunProps } from '@/lib/exercises/types'
import { UI } from '@/lib/i18n/constants'
import { tx } from '@/lib/i18n/utils'

/** A series of questions, one at a time, ending with a result. */
export const ExerciseRun = ({
  lessonKey,
  exercises,
  mode,
  scope,
}: ExerciseRunProps) => {
  const run = useExerciseRun({ lessonKey, exercises, mode, scope })

  return (
    <div className='flex flex-col gap-5 px-5 pb-5'>
      <RunSteps steps={run.steps} />
      {!run.isStarted && (
        <div className='flex flex-col items-start gap-4 py-2'>
          <p className='max-w-[58ch] text-[1.02rem] leading-7 text-foreground/90'>
            <strong>
              {run.total} {tx(UI.questions, run.locale)}.
            </strong>{' '}
            {tx(UI.quizRule, run.locale)}
          </p>
          <Button size='lg' onClick={run.onStart}>
            {tx(UI.start, run.locale)}
          </Button>
        </div>
      )}
      {run.isStarted && !run.isFinished && (
        <ExerciseCard
          key={run.cardKey}
          exercise={run.exercise}
          mode={mode}
          counter={run.counter}
          onResult={run.onResult}
          onContinue={run.onContinue}
          continueLabel={run.isLast ? tx(UI.seeResult, run.locale) : undefined}
        />
      )}
      {run.isStarted && run.isFinished && (
        <RunSummary
          mode={mode}
          correct={run.correct}
          total={run.total}
          onRestart={run.onRestart}
        />
      )}
    </div>
  )
}
