import {
  Atom01Icon,
  EarthIcon,
  FlashIcon,
  Plant01Icon,
  Wrench01Icon,
} from '@hugeicons/core-free-icons'

import { BALANCE_A_PIECES } from '@/lib/experiments/balance-a-pieces/constants'
import { COEUR_QUI_BAT } from '@/lib/experiments/coeur-qui-bat/constants'
import { EAU_BOUEUSE } from '@/lib/experiments/eau-boueuse/constants'
import { EAU_DOUCE_DU_SOLEIL } from '@/lib/experiments/eau-douce-du-soleil/constants'
import { GRAINES_QUI_GERMENT } from '@/lib/experiments/graines-qui-germent/constants'
import { HUILE_ET_EAU } from '@/lib/experiments/huile-et-eau/constants'
import { LEVURE_VIVANTE } from '@/lib/experiments/levure-vivante/constants'
import { OMBRE_DU_BATON } from '@/lib/experiments/ombre-du-baton/constants'
import { PHASES_DE_LA_LUNE } from '@/lib/experiments/phases-de-la-lune/constants'
import { REBOND_DE_LA_BALLE } from '@/lib/experiments/rebond-de-la-balle/constants'
import type { Experiment, ExperimentTheme } from '@/lib/experiments/schema'
import { TELEPHONE_A_FICELLE } from '@/lib/experiments/telephone-a-ficelle/constants'
import { VERRE_NOIR_VERRE_BLANC } from '@/lib/experiments/verre-noir-verre-blanc/constants'
import type { L10n } from '@/lib/i18n/types'

/** Every home experiment, in the order of the index page inside each theme. */
export const EXPERIMENTS: Experiment[] = [
  EAU_BOUEUSE,
  HUILE_ET_EAU,
  EAU_DOUCE_DU_SOLEIL,
  VERRE_NOIR_VERRE_BLANC,
  REBOND_DE_LA_BALLE,
  GRAINES_QUI_GERMENT,
  COEUR_QUI_BAT,
  LEVURE_VIVANTE,
  PHASES_DE_LA_LUNE,
  OMBRE_DU_BATON,
  BALANCE_A_PIECES,
  TELEPHONE_A_FICELLE,
]

export const THEME_ORDER: ExperimentTheme[] = [
  'matiere',
  'energie',
  'vivant',
  'terre',
  'objets',
]

export const THEMES = {
  matiere: {
    title: { fr: 'La matière', es: 'La materia' },
    icon: Atom01Icon,
  },
  energie: {
    title: { fr: 'L’énergie', es: 'La energía' },
    icon: FlashIcon,
  },
  vivant: {
    title: { fr: 'Le vivant', es: 'Los seres vivos' },
    icon: Plant01Icon,
  },
  terre: {
    title: { fr: 'La Terre et le ciel', es: 'La Tierra y el cielo' },
    icon: EarthIcon,
  },
  objets: {
    title: { fr: 'Les objets techniques', es: 'Los objetos técnicos' },
    icon: Wrench01Icon,
  },
} satisfies Record<ExperimentTheme, { title: L10n; icon: unknown }>
