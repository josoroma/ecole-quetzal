import { GUIDES } from '@/lib/guides/constants'

export const findGuide = (slug: string) =>
  GUIDES.find((guide) => guide.slug === slug) ?? null

/** Route params of every guide. */
export const guideParams = () => GUIDES.map((guide) => ({ guide: guide.slug }))
