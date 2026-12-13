import type { Metadata } from 'next'

import { GuideHub } from '@/components/guides/guide-hub'
import { GUIDES, GUIDES_TEXT } from '@/lib/guides/constants'

export const metadata: Metadata = {
  title: GUIDES_TEXT.eyebrow.es,
  description: GUIDES_TEXT.summary.es,
}

const ParentsPage = () => <GuideHub guides={GUIDES} locale='es' />

export default ParentsPage
