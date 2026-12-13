/** French is the language of the curriculum and the default; Spanish lives under /es. */
export type Locale = 'fr' | 'es'

/** A text written once per edition. */
export type L10n = { fr: string; es: string }

/**
 * Reader-facing text. A plain string reads the same in both editions: a French
 * sentence to analyse, an English word, a number.
 */
export type Txt = string | L10n

export type LocaleProps = {
  locale: Locale
}

/** One entry of the language switch. */
export type LanguageLink = {
  locale: Locale
  short: string
  name: string
  href: string
  isActive: boolean
}
