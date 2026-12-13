import type { Metadata } from 'next'

import { SourcesView } from '@/components/sources/sources-view'
import { GUIDES_TEXT } from '@/lib/guides/constants'

export const metadata: Metadata = {
  title: GUIDES_TEXT.sourcesTitle.fr,
  description: GUIDES_TEXT.sourcesSummary.fr,
}

const SourcesPage = () => <SourcesView locale='fr' />

export default SourcesPage
