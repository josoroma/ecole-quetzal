import { EvaluationAdultNote } from '@/components/evaluations/evaluation-adult-note'
import { EvaluationGuide } from '@/components/evaluations/evaluation-guide'
import { EvaluationList } from '@/components/evaluations/evaluation-list'
import { PageHero } from '@/components/lesson/page-hero'
import { EVALUATIONS_TEXT } from '@/lib/evaluations/constants'
import type { EvaluationHubProps } from '@/lib/evaluations/types'
import { tx } from '@/lib/i18n/utils'

/** The evaluations page: every paper of the pupil's level, and how to take one. */
export const EvaluationHub = ({ evaluations, locale }: EvaluationHubProps) => (
  <div className='mx-auto max-w-4xl pb-16'>
    <PageHero
      eyebrow={tx(EVALUATIONS_TEXT.eyebrow, locale)}
      title={tx(EVALUATIONS_TEXT.title, locale)}
      summary={tx(EVALUATIONS_TEXT.summary, locale)}
    />
    <div className='flex flex-col gap-10'>
      <EvaluationList evaluations={evaluations} />
      <div className='flex flex-col gap-4'>
        <EvaluationGuide locale={locale} />
        <EvaluationAdultNote locale={locale} />
      </div>
    </div>
  </div>
)
