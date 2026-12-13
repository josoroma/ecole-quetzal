'use client'

import { ExerciseBody } from '@/components/exercises/exercise-body'
import { FeedbackPanel } from '@/components/exercises/feedback-panel'
import { RichInline } from '@/components/lesson/rich-inline'
import { Button } from '@/components/ui/button'
import { VisualView } from '@/components/visuals/visual-view'
import { useExercise } from '@/hooks/use-exercise'
import type { ExerciseCardProps } from '@/lib/exercises/types'
import { UI } from '@/lib/i18n/constants'
import { tx } from '@/lib/i18n/utils'

/** One question with its answering area, hint, grading and explanation. */
export const ExerciseCard = ({
  exercise,
  mode,
  onResult,
  counter,
  onContinue,
  continueLabel,
}: ExerciseCardProps) => {
  const item = useExercise({ exercise, mode, onResult })

  return (
    <div className='flex flex-col gap-5'>
      <div>
        {counter && (
          <p className='mb-1.5 font-mono text-xs tracking-widest text-muted-foreground uppercase'>
            {tx(UI.question, item.locale)} {counter}
          </p>
        )}
        <p className='max-w-[62ch] text-[1.15rem] leading-8 font-medium text-pretty'>
          <RichInline text={item.prompt} />
        </p>
      </div>
      {item.visual && <VisualView visual={item.visual} locale={item.locale} />}
      <ExerciseBody view={item.body} locale={item.locale} />
      {item.status === 'idle' && item.isHintOpen && item.hint !== '' && (
        <p className='max-w-[62ch] rounded-2xl bg-warn/8 px-4 py-2.5 text-[0.98rem] leading-7 text-foreground/90'>
          <RichInline text={item.hint} />
        </p>
      )}
      {item.status === 'idle' ? (
        <div className='flex flex-wrap gap-2'>
          <Button size='lg' disabled={!item.canSubmit} onClick={item.onSubmit}>
            {tx(UI.check, item.locale)}
          </Button>
          {mode === 'practice' && item.hint !== '' && (
            <Button size='lg' variant='ghost' onClick={item.onToggleHint}>
              {tx(UI.hint, item.locale)}
            </Button>
          )}
        </div>
      ) : (
        <>
          <FeedbackPanel
            status={item.status}
            feedback={item.feedback}
            canRetry={item.canRetry}
            hint={item.hint}
          />
          <div className='flex flex-wrap gap-2'>
            {item.canRetry && (
              <Button size='lg' onClick={item.onRetry}>
                {tx(UI.tryAgain, item.locale)}
              </Button>
            )}
            {!item.canRetry && onContinue && (
              <Button size='lg' onClick={onContinue}>
                {continueLabel ?? tx(UI.continue, item.locale)}
              </Button>
            )}
          </div>
        </>
      )}
    </div>
  )
}
