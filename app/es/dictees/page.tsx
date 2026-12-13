import type { Metadata } from 'next'

import { DictationIndex } from '@/components/dictations/dictation-index'
import { DICTATIONS, DICTATION_TEXT } from '@/lib/dictations/constants'
import { dictationRefs } from '@/lib/dictations/utils'

export const metadata: Metadata = {
  title: DICTATION_TEXT.title.es,
  description: DICTATION_TEXT.summary.es,
}

const DictationsPage = () => (
  <DictationIndex dictations={dictationRefs(DICTATIONS)} />
)

export default DictationsPage
