import { SOURCES } from '@/lib/sources/constants'
import type { Source } from '@/lib/sources/types'

export const sourceIds = () => SOURCES.map((source) => source.id)

/** The sources behind a list of ids, in the order asked; unknown ids are dropped. */
export const sourcesFor = (ids: string[]): Source[] =>
  ids.flatMap((id) => {
    const source = SOURCES.find((item) => item.id === id)
    return source ? [source] : []
  })
