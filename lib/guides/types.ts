import type { Guide } from '@/lib/guides/schema'
import type { Locale } from '@/lib/i18n/types'
import type { Source } from '@/lib/sources/types'

export type GuideViewProps = {
  guide: Guide
  sources: Source[]
  locale: Locale
}

export type GuideHubProps = {
  guides: Guide[]
  locale: Locale
}

export type GuideParams = {
  params: Promise<{ guide: string }>
}

export type SourcesViewProps = {
  locale: Locale
}
