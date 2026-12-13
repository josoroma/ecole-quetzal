import { PageHero } from '@/components/lesson/page-hero'
import { MentalTrainer } from '@/components/mental/mental-trainer'
import { tx } from '@/lib/i18n/utils'
import { MENTAL_TEXT } from '@/lib/mental/constants'
import type { MentalViewProps } from '@/lib/mental/types'

/** The mental-maths page of both editions. */
export const MentalView = ({ locale }: MentalViewProps) => (
  <div className='mx-auto max-w-4xl pb-16'>
    <PageHero
      eyebrow={tx(MENTAL_TEXT.eyebrow, locale)}
      title={tx(MENTAL_TEXT.title, locale)}
      summary={tx(MENTAL_TEXT.summary, locale)}
    />
    <MentalTrainer />
  </div>
)
