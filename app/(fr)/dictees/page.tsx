import type { Metadata } from 'next'

import { DictationIndex } from '@/components/dictations/dictation-index'
import { DICTATIONS, DICTATION_TEXT } from '@/lib/dictations/constants'
import { dictationRefs } from '@/lib/dictations/utils'

export const metadata: Metadata = {
  title: DICTATION_TEXT.title.fr,
  description: DICTATION_TEXT.summary.fr,
}

const DictationsPage = () => (
  <DictationIndex dictations={dictationRefs(DICTATIONS)} />
)

export default DictationsPage
