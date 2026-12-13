import { FRAMEWORK_SOURCES } from '@/lib/sources/cadre/constants'
import { SOURCES } from '@/lib/sources/constants'
import { FAMILY_SOURCES } from '@/lib/sources/famille/constants'
import type { Source } from '@/lib/sources/types'

/** Every source of the course: programmes, rules, research and data. */
export const allSources = (): Source[] => [
  ...SOURCES,
  ...FRAMEWORK_SOURCES,
  ...FAMILY_SOURCES,
]

export const sourceIds = () => allSources().map((source) => source.id)

/** The sources behind a list of ids, in the order asked; unknown ids are dropped. */
export const sourcesFor = (ids: string[]): Source[] =>
  ids.flatMap((id) => {
    const source = allSources().find((item) => item.id === id)
    return source ? [source] : []
  })

export const sourcesOfGroup = (group: Source['group']) =>
  allSources().filter((source) => source.group === group)
