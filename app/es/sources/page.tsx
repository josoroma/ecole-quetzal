import type { Metadata } from 'next'

import { SourcesView } from '@/components/sources/sources-view'
import { GUIDES_TEXT } from '@/lib/guides/constants'

export const metadata: Metadata = {
  title: GUIDES_TEXT.sourcesTitle.es,
  description: GUIDES_TEXT.sourcesSummary.es,
}

const SourcesPage = () => <SourcesView locale='es' />

export default SourcesPage
