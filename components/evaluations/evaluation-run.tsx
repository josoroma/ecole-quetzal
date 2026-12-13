'use client'

import { EvaluationHistory } from '@/components/evaluations/evaluation-history'
import { EvaluationResult } from '@/components/evaluations/evaluation-result'
import { ExerciseCard } from '@/components/exercises/exercise-card'
import { Button } from '@/components/ui/button'
import { useEvaluationRun } from '@/hooks/use-evaluation-run'
import { PAPER_STEP_STYLES } from '@/lib/evaluations/constants'
import type { EvaluationRunProps } from '@/lib/evaluations/types'
import { cn } from '@/lib/utils'

/** One paper: the rule and the earlier marks, the questions one at a time, then the result. */
export const EvaluationRun = ({ evaluation }: EvaluationRunProps) => {
  const paper = useEvaluationRun(evaluation)

  return (
    <div className='flex flex-col gap-5 px-5 pb-5'>
      <ol aria-hidden className='flex gap-1.5'>
        {paper.steps.map((step) => (
          <li
            key={step.id}
            className={cn(
              'h-1.5 flex-1 rounded-full transition-colors duration-300',
              PAPER_STEP_STYLES[step.state],
            )}
          />
        ))}
      </ol>
      {paper.phase === 'intro' && (
        <div className='flex flex-col items-start gap-5 py-2'>
          <p className='max-w-[58ch] text-[1.02rem] leading-7 text-foreground/90'>
            <strong>{paper.count}.</strong> {paper.rule}
          </p>
          {paper.history.length > 0 && (
            <EvaluationHistory
              title={paper.historyTitle}
              attempts={paper.history}
            />
          )}
          <Button
            size='lg'
            className='h-12 px-6 text-base'
            onClick={paper.onStart}
          >
            {paper.startLabel}
          </Button>
        </div>
      )}
      {paper.phase === 'questions' && (
        <ExerciseCard
          key={paper.cardKey}
          exercise={paper.exercise}
          mode='quiz'
          counter={paper.counter}
          onResult={paper.onResult}
          onContinue={paper.onContinue}
          continueLabel={paper.continueLabel}
        />
      )}
      {paper.phase === 'result' && (
        <EvaluationResult result={paper.result} onRestart={paper.onRestart} />
      )}
    </div>
  )
}
