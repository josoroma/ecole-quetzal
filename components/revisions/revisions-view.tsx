import { PageHero } from '@/components/lesson/page-hero'
import { RevisionDeck } from '@/components/revisions/revision-deck'
import { tx } from '@/lib/i18n/utils'
import { REVISIONS_TEXT } from '@/lib/revisions/constants'
import type { RevisionsViewProps } from '@/lib/revisions/types'

/** The revisions page: a short session of cards, and the five boxes. */
export const RevisionsView = ({ cards, locale }: RevisionsViewProps) => (
  <div className='mx-auto max-w-3xl pb-16'>
    <PageHero
      eyebrow={tx(REVISIONS_TEXT.eyebrow, locale)}
      title={tx(REVISIONS_TEXT.title, locale)}
      summary={tx(REVISIONS_TEXT.summary, locale)}
    />
    <RevisionDeck cards={cards} />
  </div>
)
