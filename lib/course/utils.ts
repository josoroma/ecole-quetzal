import { LEVELS, NAV_GROUPS, SUBJECTS } from '@/lib/course/constants'
import type { LevelId, NavSection, SubjectId } from '@/lib/course/types'
import type { Locale } from '@/lib/i18n/types'
import { localizePath, tx } from '@/lib/i18n/utils'

/** '/cm2/' → '/cm2'; the root stays '/'. */
export const trimSlash = (pathname: string) =>
  pathname.length > 1 && pathname.endsWith('/')
    ? pathname.slice(0, -1)
    : pathname

export const isLevelId = (value: string): value is LevelId => value in LEVELS

export const isSubjectId = (value: string): value is SubjectId =>
  value in SUBJECTS

/** True when the route is this menu entry or a page under it. */
export const isUnder = (pathname: string, href: string, homeHref: string) => {
  const current = trimSlash(pathname)
  if (href === homeHref) return current === homeHref
  return current === href || current.startsWith(`${href}/`)
}

/** The sidebar with the current route marked. */
export const buildNav = (pathname: string, locale: Locale): NavSection[] => {
  const homeHref = localizePath('/', locale)
  return NAV_GROUPS.map((group) => ({
    id: group.id,
    label: tx(group.title, locale),
    links: group.items.map((item) => {
      const href = localizePath(item.path, locale)
      return {
        ...item,
        href,
        label: tx(item.title, locale),
        isActive: isUnder(pathname, href, homeHref),
      }
    }),
  }))
}
