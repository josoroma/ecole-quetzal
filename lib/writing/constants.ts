import { WRITING_JOURNAL_D_EXPEDITION } from '@/lib/writing/journal-d-expedition/constants'
import { WRITING_LA_CARTE_DANS_LE_LIVRE } from '@/lib/writing/la-carte-dans-le-livre/constants'
import { WRITING_LA_COURSE_DES_GLACONS } from '@/lib/writing/la-course-des-glacons/constants'
import { WRITING_LA_REGLE_DU_JEU } from '@/lib/writing/la-regle-du-jeu/constants'
import { WRITING_LA_VALISE_DEVANT_LA_PORTE } from '@/lib/writing/la-valise-devant-la-porte/constants'
import { WRITING_LE_CERF_VOLANT_DANS_L_ARBRE } from '@/lib/writing/le-cerf-volant-dans-l-arbre/constants'
import { WRITING_LE_MARCHE_DU_MATIN } from '@/lib/writing/le-marche-du-matin/constants'
import { WRITING_LETTRE_A_UN_CORRESPONDANT } from '@/lib/writing/lettre-a-un-correspondant/constants'
import { WRITING_QUAND_IL_PLEUT } from '@/lib/writing/quand-il-pleut/constants'
import { WRITING_QUELQU_UN_QUE_J_ADMIRE } from '@/lib/writing/quelqu-un-que-j-admire/constants'
import { WRITING_RESUMER_LE_PONT_DE_CORDES } from '@/lib/writing/resumer-le-pont-de-cordes/constants'
import type { WritingSubject } from '@/lib/writing/schema'
import { WRITING_UN_TELEPHONE_A_ONZE_ANS } from '@/lib/writing/un-telephone-a-onze-ans/constants'

/** Every subject of the workshop, CM2 first, in the order of the index. */
export const WRITING_SUBJECTS: WritingSubject[] = [
  WRITING_LA_VALISE_DEVANT_LA_PORTE,
  WRITING_LE_CERF_VOLANT_DANS_L_ARBRE,
  WRITING_QUELQU_UN_QUE_J_ADMIRE,
  WRITING_LE_MARCHE_DU_MATIN,
  WRITING_LA_COURSE_DES_GLACONS,
  WRITING_QUAND_IL_PLEUT,
  WRITING_LA_CARTE_DANS_LE_LIVRE,
  WRITING_JOURNAL_D_EXPEDITION,
  WRITING_LETTRE_A_UN_CORRESPONDANT,
  WRITING_UN_TELEPHONE_A_ONZE_ANS,
  WRITING_LA_REGLE_DU_JEU,
  WRITING_RESUMER_LE_PONT_DE_CORDES,
]
