import type { Locale } from '@/lib/i18n/types'

const NUMBER_LOCALE: Record<Locale, string> = { fr: 'fr-FR', es: 'es-ES' }

const MONTHS: Record<Locale, string[]> = {
  fr: [
    'janvier',
    'février',
    'mars',
    'avril',
    'mai',
    'juin',
    'juillet',
    'août',
    'septembre',
    'octobre',
    'novembre',
    'décembre',
  ],
  es: [
    'enero',
    'febrero',
    'marzo',
    'abril',
    'mayo',
    'junio',
    'julio',
    'agosto',
    'septiembre',
    'octubre',
    'noviembre',
    'diciembre',
  ],
}

const WEEKDAYS: Record<Locale, string[]> = {
  fr: ['dim', 'lun', 'mar', 'mer', 'jeu', 'ven', 'sam'],
  es: ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'],
}

/**
 * A number as both editions write it: a comma for decimals and a no-break
 * space between thousands (1 250,5). `digits` fixes the decimal places.
 */
export const formatNumber = (value: number, locale: Locale, digits?: number) =>
  new Intl.NumberFormat(NUMBER_LOCALE[locale], {
    minimumFractionDigits: digits ?? 0,
    maximumFractionDigits: digits ?? 6,
    useGrouping: 'always',
  })
    .format(value)
    .replace(/[\u202f\u00a0.]/g, '\u00a0')

/** A mark out of 20: "16,5/20". */
export const formatGrade = (score: number, locale: Locale) =>
  `${formatNumber(score, locale)}/20`

export const formatPercent = (share: number, locale: Locale) =>
  `${formatNumber(Math.round(share * 100), locale)}\u00a0%`

/** "12 décembre 2026" / "12 de diciembre de 2026" from an ISO day. */
export const formatDate = (day: string, locale: Locale) => {
  const [year, month, date] = day.split('-').map(Number)
  const name = MONTHS[locale][month - 1]
  return locale === 'fr'
    ? `${date === 1 ? '1er' : date} ${name} ${year}`
    : `${date} de ${name} de ${year}`
}

/** "lun", "mar"… for an ISO day. */
export const weekdayShort = (day: string, locale: Locale) => {
  const [year, month, date] = day.split('-').map(Number)
  return WEEKDAYS[locale][new Date(year, month - 1, date).getDay()]
}

/** "45 min" or "1 h 30". */
export const formatMinutes = (minutes: number) => {
  if (minutes < 60) return `${minutes}\u00a0min`
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return rest === 0
    ? `${hours}\u00a0h`
    : `${hours}\u00a0h\u00a0${String(rest).padStart(2, '0')}`
}
