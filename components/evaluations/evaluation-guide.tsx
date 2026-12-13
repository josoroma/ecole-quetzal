import { Callout } from '@/components/lesson/callout'
import { EVALUATION_STEPS, EVALUATIONS_TEXT } from '@/lib/evaluations/constants'
import type { EvaluationGuideProps } from '@/lib/evaluations/types'
import { tx } from '@/lib/i18n/utils'

/** How to take a paper, said to the pupil. */
export const EvaluationGuide = ({ locale }: EvaluationGuideProps) => (
  <Callout tone='methode' title={tx(EVALUATIONS_TEXT.howTitle, locale)}>
    <ol className='list-decimal space-y-1.5 pl-5 marker:text-muted-foreground'>
      {EVALUATION_STEPS.map((step) => (
        <li key={step.fr}>{tx(step, locale)}</li>
      ))}
    </ol>
  </Callout>
)
