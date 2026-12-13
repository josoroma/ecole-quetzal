import type { Source } from '@/lib/sources/types'

/** The day the pages below were opened and read. */
export const SOURCES_ACCESSED = '2026-12-12'

/**
 * Every page the course relies on. A lesson names the programme texts it
 * follows by id. Only pages that were opened and read are listed.
 */
export const SOURCES: Source[] = [
  {
    id: 'maths-cycle3-2025',
    short: 'Maths cycle 3 (2025)',
    title: 'Programme de mathématiques pour le cycle 3',
    publisher:
      'Ministère de l’Éducation nationale, BO n° 16 du 17 avril 2025, annexe 2',
    url: 'https://www.education.gouv.fr/sites/default/files/ensel620_annexe2-v2.pdf',
    published: '2025-04-16',
    accessed: '2026-12-12',
    group: 'programmes',
    note: {
      fr: 'S’applique en 6e depuis la rentrée 2025 et en CM2 depuis la rentrée 2026.',
      es: 'Se aplica en 6e desde septiembre de 2025 y en CM2 desde septiembre de 2026.',
    },
  },
  {
    id: 'francais-cycle3-2025',
    short: 'Français cycle 3 (2025)',
    title: 'Programme de français pour le cycle 3',
    publisher:
      'Ministère de l’Éducation nationale, BO n° 16 du 17 avril 2025, annexe 1',
    url: 'https://www.education.gouv.fr/sites/default/files/ensel620_annexe1.pdf',
    published: '2025-04-15',
    accessed: '2026-12-12',
    group: 'programmes',
    note: {
      fr: 'S’applique en 6e depuis la rentrée 2025 et en CM2 depuis la rentrée 2026.',
      es: 'Se aplica en 6e desde septiembre de 2025 y en CM2 desde septiembre de 2026.',
    },
  },
  {
    id: 'cycle3-2023',
    short: 'Cycle 3 (texte consolidé 2023)',
    title: 'Programme d’enseignement du cycle 3, en vigueur à la rentrée 2023',
    publisher:
      'Éduscol, d’après le BOEN n° 31 du 30 juillet 2020 et le BOEN n° 25 du 22 juin 2023',
    url: 'https://eduscol.education.gouv.fr/sites/default/files/document/programme-d-enseignement-du-cycle-3-2023-100806.pdf',
    published: '2023-06-20',
    accessed: '2026-12-12',
    group: 'programmes',
    note: {
      fr: 'Texte suivi en 2026-2027 pour l’histoire-géographie, les sciences et technologie et les langues vivantes en CM2 et en 6e.',
      es: 'Texto vigente en 2026-2027 para historia-geografía, ciencias y tecnología y lenguas vivas en CM2 y en 6e.',
    },
  },
  {
    id: 'emc-2024',
    short: 'EMC (2024)',
    title: 'Programme d’enseignement moral et civique',
    publisher: 'Ministère de l’Éducation nationale, BO n° 24 du 13 juin 2024',
    url: 'https://education.gouv.fr/sites/default/files/Bulletin_officiel_MENJS_2024_06_13_BO24-1718196134.pdf',
    published: '2024-06-13',
    accessed: '2026-12-12',
    group: 'programmes',
  },
  {
    id: 'anglais-college-2025',
    short: 'Anglais collège (2025)',
    title: 'Programme d’anglais pour les classes de collège',
    publisher:
      'Ministère de l’Éducation nationale, BO n° 22 du 29 mai 2025, annexe 3',
    url: 'https://www.education.gouv.fr/sites/default/files/ensel621_annexe3.pdf',
    published: '2025-05-29',
    accessed: '2026-12-12',
    group: 'programmes',
  },
  {
    id: 'histoire-geo-2026',
    short: 'Histoire-géographie (2026)',
    title: 'Programmes d’histoire-géographie et d’EPS des cycles 2 et 3',
    publisher: 'Ministère de l’Éducation nationale, BO n° 22 du 28 mai 2026',
    url: 'https://www.education.gouv.fr/sites/default/files/document/boenjs22pdf-516809.pdf',
    published: '2026-05-28',
    accessed: '2026-12-12',
    group: 'programmes',
    note: {
      fr: 'S’applique en CM2 et en 6e à partir de la rentrée 2027.',
      es: 'Se aplica en CM2 y en 6e a partir de septiembre de 2027.',
    },
  },
  {
    id: 'sciences-cycle3-2026',
    short: 'Sciences et technologie (2026)',
    title: 'Programme de sciences et technologie du cycle 3',
    publisher:
      'Ministère de l’Éducation nationale, BO n° 24 du 11 juin 2026, annexe 2',
    url: 'https://www.education.gouv.fr/sites/default/files/document/annexe-2-programme-de-sciences-et-technologie-du-cycle-3-519023.pdf',
    published: '2026-06-11',
    accessed: '2026-12-12',
    group: 'programmes',
    note: {
      fr: 'S’applique en CM2 et en 6e à partir de la rentrée 2027.',
      es: 'Se aplica en CM2 y en 6e a partir de septiembre de 2027.',
    },
  },
  {
    id: 'calendrier-programmes-2026',
    short: 'Calendrier des programmes',
    title: 'Calendrier de la mise en œuvre des nouveaux programmes',
    publisher: 'Éduscol',
    url: 'https://eduscol.education.gouv.fr/sites/default/files/document/calendriernouveauxprogrammes-129025.pdf',
    published: '2026-07',
    accessed: '2026-12-12',
    group: 'programmes',
  },
]
