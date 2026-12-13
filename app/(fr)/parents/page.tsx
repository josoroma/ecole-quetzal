import type { Metadata } from 'next'

import { GuideHub } from '@/components/guides/guide-hub'
import { GUIDES, GUIDES_TEXT } from '@/lib/guides/constants'

export const metadata: Metadata = {
  title: GUIDES_TEXT.eyebrow.fr,
  description: GUIDES_TEXT.summary.fr,
}

const ParentsPage = () => <GuideHub guides={GUIDES} locale='fr' />

export default ParentsPage
