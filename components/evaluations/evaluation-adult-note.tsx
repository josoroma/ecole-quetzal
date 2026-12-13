import { EVALUATIONS_TEXT } from '@/lib/evaluations/constants'
import type { EvaluationGuideProps } from '@/lib/evaluations/types'
import { tx } from '@/lib/i18n/utils'

/** One line for the adult beside the pupil: what the mark is for. */
export const EvaluationAdultNote = ({ locale }: EvaluationGuideProps) => (
  <p className='max-w-[66ch] text-sm leading-6 text-muted-foreground'>
    <strong className='font-semibold text-foreground'>
      {tx(EVALUATIONS_TEXT.adultLabel, locale)}
    </strong>{' '}
    {tx(EVALUATIONS_TEXT.adultNote, locale)}
  </p>
)
