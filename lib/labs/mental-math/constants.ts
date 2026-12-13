import type { L10n } from '@/lib/i18n/types'

/** Right answers to reach in one minute: each challenge met opens the next. */
export const MENTAL_MATH_TARGETS = [5, 8, 12, 16, 20, 25, 30]

/** Right answers to reach out of ten without the clock. */
export const MENTAL_MATH_FREE_TARGET = 8

export const MENTAL_MATH_TEXT = {
  mission: {
    fr: 'Défi : {target} réponses justes en une minute.',
    es: 'Reto: {target} respuestas correctas en un minuto.',
  },
  missionMissed: {
    fr: '{right} sur les {target} du défi. Regarde les calculs à revoir, puis rejoue.',
    es: '{right} de las {target} del reto. Mira los cálculos para repasar y juega otra vez.',
  },
  missionDone: {
    fr: 'Défi réussi : {right} en une minute. Le prochain défi en demande {next}.',
    es: 'Reto logrado: {right} en un minuto. El próximo reto pide {next}.',
  },
  missionFree: {
    fr: 'Défi sans chrono : au moins {target} réponses justes sur {total}.',
    es: 'Reto sin cronómetro: al menos {target} respuestas correctas de {total}.',
  },
  missionFreeMissed: {
    fr: '{right} sur {total}, le défi en demande {target}. Regarde les calculs à revoir, puis refais une série.',
    es: '{right} de {total}, el reto pide {target}. Mira los cálculos para repasar y haz otra serie.',
  },
  missionFreeDone: {
    fr: 'Défi réussi : {right} sur {total}. Tu peux essayer avec le chrono.',
    es: 'Reto logrado: {right} de {total}. Puedes probar con el cronómetro.',
  },
  start: { fr: 'Démarrer', es: 'Empezar' },
  right: { fr: 'Justes', es: 'Correctas' },
  missed: { fr: 'À revoir', es: 'Para repasar' },
  best: { fr: 'Record en une minute', es: 'Récord en un minuto' },
  rounds: { fr: 'Séries jouées', es: 'Series jugadas' },
} satisfies Record<string, L10n>
