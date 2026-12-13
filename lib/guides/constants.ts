import { GUIDE_ACCOMPAGNER_SANS_FAIRE_A_LA_PLACE } from '@/lib/guides/accompagner-sans-faire-a-la-place/constants'
import { GUIDE_COMMENT_ON_APPREND } from '@/lib/guides/comment-on-apprend/constants'
import { GUIDE_COMPRENDRE_L_ECOLE_FRANCAISE } from '@/lib/guides/comprendre-l-ecole-francaise/constants'
import { GUIDE_ENTRER_EN_SIXIEME } from '@/lib/guides/entrer-en-sixieme/constants'
import { GUIDE_ETUDIER_DEPUIS_L_ETRANGER } from '@/lib/guides/etudier-depuis-l-etranger/constants'
import { GUIDE_EVALUER_LES_PROGRES } from '@/lib/guides/evaluer-les-progres/constants'
import { GUIDE_LES_PROGRAMMES_CETTE_ANNEE } from '@/lib/guides/les-programmes-cette-annee/constants'
import { GUIDE_LIRE_ECRIRE_CHAQUE_JOUR } from '@/lib/guides/lire-ecrire-chaque-jour/constants'
import { GUIDE_ORGANISER_L_ANNEE_ET_LA_SEMAINE } from '@/lib/guides/organiser-l-annee-et-la-semaine/constants'
import { GUIDE_PREMIERS_PAS } from '@/lib/guides/premiers-pas/constants'
import type { Guide } from '@/lib/guides/schema'
import type { L10n } from '@/lib/i18n/types'

/** The guides for adults, in reading order. */
export const GUIDES: Guide[] = [
  GUIDE_PREMIERS_PAS,
  GUIDE_ORGANISER_L_ANNEE_ET_LA_SEMAINE,
  GUIDE_COMMENT_ON_APPREND,
  GUIDE_ACCOMPAGNER_SANS_FAIRE_A_LA_PLACE,
  GUIDE_LIRE_ECRIRE_CHAQUE_JOUR,
  GUIDE_COMPRENDRE_L_ECOLE_FRANCAISE,
  GUIDE_LES_PROGRAMMES_CETTE_ANNEE,
  GUIDE_EVALUER_LES_PROGRES,
  GUIDE_ENTRER_EN_SIXIEME,
  GUIDE_ETUDIER_DEPUIS_L_ETRANGER,
]

export const GUIDES_TEXT = {
  eyebrow: { fr: 'Espace parents', es: 'Espacio para padres' },
  title: {
    fr: 'Accompagner un enfant qui étudie à la maison',
    es: 'Acompañar a un niño que estudia en casa',
  },
  summary: {
    fr: 'Des guides courts pour l’adulte qui accompagne : organiser l’année, savoir quoi regarder, comprendre les programmes français et préparer l’entrée au collège. Chaque affirmation renvoie à sa source.',
    es: 'Guías cortas para el adulto que acompaña: organizar el año, saber qué mirar, entender los programas franceses y preparar la entrada al colegio. Cada afirmación remite a su fuente.',
  },
  minutes: { fr: 'min de lecture', es: 'min de lectura' },
  reviewed: { fr: 'Vérifié le', es: 'Verificado el' },
  actions: { fr: 'Cette semaine', es: 'Esta semana' },
  sources: { fr: 'Sources de ce guide', es: 'Fuentes de esta guía' },
  back: { fr: 'Tous les guides', es: 'Todas las guías' },
  notAdvice: {
    fr: 'Ces pages décrivent des règles et des résultats de recherche à la date indiquée. Elles ne remplacent ni un avis juridique ni la réponse de l’administration ou de l’établissement concerné.',
    es: 'Estas páginas describen normas y resultados de investigación a la fecha indicada. No sustituyen un consejo legal ni la respuesta de la administración o del centro educativo correspondiente.',
  },
  sourcesEyebrow: { fr: 'Transparence', es: 'Transparencia' },
  sourcesTitle: { fr: 'Les sources du cours', es: 'Las fuentes del curso' },
  sourcesSummary: {
    fr: 'Les programmes officiels suivis par les leçons, les règles citées dans les guides et les études sur l’apprentissage. Seules les pages réellement ouvertes et lues sont listées, avec la date de consultation.',
    es: 'Los programas oficiales que siguen las lecciones, las normas citadas en las guías y los estudios sobre el aprendizaje. Solo se listan las páginas realmente abiertas y leídas, con la fecha de consulta.',
  },
  groupProgrammes: { fr: 'Programmes officiels', es: 'Programas oficiales' },
  groupCadre: { fr: 'Règles de scolarité', es: 'Normas de escolaridad' },
  groupRecherche: {
    fr: 'Recherche sur l’apprentissage',
    es: 'Investigación sobre el aprendizaje',
  },
  groupDonnees: { fr: 'Données et statistiques', es: 'Datos y estadísticas' },
} satisfies Record<string, L10n>
