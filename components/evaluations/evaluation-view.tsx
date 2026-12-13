import Link from 'next/link'

import { EvaluationAdultNote } from '@/components/evaluations/evaluation-adult-note'
import { EvaluationGuide } from '@/components/evaluations/evaluation-guide'
import { EvaluationRun } from '@/components/evaluations/evaluation-run'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { PageHero } from '@/components/lesson/page-hero'
import { EVALUATIONS_PATH, EVALUATIONS_TEXT } from '@/lib/evaluations/constants'
import type { EvaluationViewProps } from '@/lib/evaluations/types'
import { evaluationEyebrow, evaluationSummary } from '@/lib/evaluations/utils'
import { localizePath, tx } from '@/lib/i18n/utils'

/** The page of one evaluation: how to take it, the paper, the note for the adult. */
export const EvaluationView = ({ evaluation, locale }: EvaluationViewProps) => (
  <div className='mx-auto max-w-3xl pb-16'>
    <PageHero
      eyebrow={evaluationEyebrow(evaluation, locale)}
      title={tx(evaluation.title, locale)}
      summary={evaluationSummary(evaluation, locale)}
    >
      <p className='mt-4 text-sm'>
        <Link
          href={localizePath(EVALUATIONS_PATH, locale)}
          className='text-signal underline underline-offset-4'
        >
          ← {tx(EVALUATIONS_TEXT.back, locale)}
        </Link>
      </p>
    </PageHero>
    <div className='flex flex-col gap-8'>
      <EvaluationGuide locale={locale} />
      <FigureFrame
        kind={tx(EVALUATIONS_TEXT.kind, locale)}
        title={tx(evaluation.title, locale)}
        subject={evaluation.subject}
      >
        <EvaluationRun evaluation={evaluation} />
      </FigureFrame>
      <EvaluationAdultNote locale={locale} />
    </div>
  </div>
)
