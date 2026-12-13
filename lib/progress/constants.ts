import type { L10n } from '@/lib/i18n/types'
import type { Profile, Progress, Vault } from '@/lib/progress/schema'

export const STORAGE_KEY = 'quetzal:vault:v1'

export const DEFAULT_PROFILE: Profile = {
  id: 'eleve-1',
  name: 'Élève',
  avatar: 'jade',
  level: 'cm2',
}

export const EMPTY_PROGRESS: Progress = {
  lessons: {},
  days: {},
  cards: {},
  evaluations: {},
  dictations: {},
  mental: {},
  writings: {},
  experiments: {},
  tasks: {},
}

export const EMPTY_VAULT: Vault = {
  version: 1,
  activeId: DEFAULT_PROFILE.id,
  profiles: [DEFAULT_PROFILE],
  data: {},
}

/** Share of right answers in the quiz that counts the lesson as understood. */
export const PASS_SHARE = 0.6

/** Share that earns the third star. */
export const MASTERY_SHARE = 0.85

export const MAX_PROFILES = 6

export const AVATARS: Profile['avatar'][] = [
  'jade',
  'ruby',
  'sun',
  'water',
  'anglais',
]

/** Fill class of each avatar colour. Literal so Tailwind finds them. */
export const AVATAR_FILL: Record<Profile['avatar'], string> = {
  jade: 'fill-jade',
  ruby: 'fill-ruby',
  sun: 'fill-sun',
  water: 'fill-water',
  anglais: 'fill-anglais',
}

export const AVATAR_BG: Record<Profile['avatar'], string> = {
  jade: 'bg-jade',
  ruby: 'bg-ruby',
  sun: 'bg-sun',
  water: 'bg-water',
  anglais: 'bg-anglais',
}

export const STAR_LABELS: L10n[] = [
  { fr: 'Pas commencée', es: 'Sin empezar' },
  { fr: 'Commencée', es: 'Empezada' },
  { fr: 'Comprise', es: 'Comprendida' },
  { fr: 'Maîtrisée', es: 'Dominada' },
]

export const STAR_SLOTS = [1, 2, 3]
