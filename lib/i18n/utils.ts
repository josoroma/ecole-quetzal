import { LANGUAGE_NAMES, LOCALES, SPANISH_PREFIX } from '@/lib/i18n/constants'
import type { LanguageLink, Locale, Txt } from '@/lib/i18n/types'

const SPANISH_PATH = /^\/es(?=\/|$)/

/**
 * French typography, applied when a text is shown: a no-break space before
 * ; : ! ? » and after «, and a curly apostrophe between letters. Authors type
 * plain spaces and either apostrophe.
 */
export const typeset = (text: string) =>
  text
    .replace(/ ([;:!?»])/g, '\u00a0$1')
    .replace(/« /g, '«\u00a0')
    .replace(/(\p{L})'(?=\p{L})/gu, '$1’')

/** The text of the reader's edition. */
export const tx = (text: Txt, locale: Locale) =>
  typeset(typeof text === 'string' ? text : text[locale])

/** The locale a route belongs to: /es and everything under it is Spanish. */
export const localeFromPath = (pathname: string): Locale =>
  SPANISH_PATH.test(pathname) ? 'es' : 'fr'

/** A root-relative French path ('/cm2') in the given locale ('/es/cm2'). */
export const localizePath = (path: string, locale: Locale) => {
  if (locale === 'fr') return path
  return path === '/' ? SPANISH_PREFIX : `${SPANISH_PREFIX}${path}`
}

/** The French path a route stands for: '/es/cm2/' → '/cm2'. */
export const basePathOf = (pathname: string) => {
  const bare = pathname.replace(SPANISH_PATH, '') || '/'
  return bare.length > 1 && bare.endsWith('/') ? bare.slice(0, -1) : bare
}

/** The same page in the other language. Both editions share their slugs. */
export const switchLocalePath = (pathname: string, locale: Locale) =>
  localizePath(basePathOf(pathname), locale)

/** The export writes folder/index.html, so '/es/cm2/' is served without a redirect. */
export const withTrailingSlash = (path: string) =>
  path.endsWith('/') ? path : `${path}/`

export const languageLinks = (pathname: string): LanguageLink[] =>
  LOCALES.map((locale) => ({
    locale,
    ...LANGUAGE_NAMES[locale],
    href: withTrailingSlash(switchLocalePath(pathname, locale)),
    isActive: localeFromPath(pathname) === locale,
  }))

/** "3 leçons", "1 leçon": picks the singular or plural word for a count. */
export const plural = (count: number, one: string, many: string) =>
  `${count} ${count === 1 ? one : many}`
