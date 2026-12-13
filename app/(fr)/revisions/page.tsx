import type { Metadata } from 'next'

import { RevisionsView } from '@/components/revisions/revisions-view'
import { COURSES } from '@/lib/catalog/constants'
import { REVISIONS_TEXT } from '@/lib/revisions/constants'
import { revisionCards } from '@/lib/revisions/utils'

export const metadata: Metadata = {
  title: REVISIONS_TEXT.eyebrow.fr,
  description: REVISIONS_TEXT.summary.fr,
}

const RevisionsPage = () => (
  <RevisionsView cards={revisionCards(COURSES)} locale='fr' />
)

export default RevisionsPage
