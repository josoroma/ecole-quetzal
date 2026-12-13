import { SIXIEME_SCIENCES_CELLULE_ET_CLASSIFICATION } from '@/lib/content/6e/sciences/cellule-et-classification/constants'
import { SIXIEME_SCIENCES_CIRCUIT_ELECTRIQUE } from '@/lib/content/6e/sciences/circuit-electrique/constants'
import { SIXIEME_SCIENCES_MASSE_ET_VOLUME } from '@/lib/content/6e/sciences/masse-et-volume/constants'
import { SIXIEME_SCIENCES_MOUVEMENTS_DE_LA_TERRE } from '@/lib/content/6e/sciences/mouvements-de-la-terre/constants'
import type { Chapter } from '@/lib/content/schema'

/** Grouped as in the 2026 programme: matter, movements and signals, then living things. */
export const SIXIEME_SCIENCES_PARTIE_1: Chapter[] = [
  {
    id: 'matiere-mouvements-signaux',
    title: {
      fr: 'La matière, les mouvements et les signaux',
      es: 'La materia, los movimientos y las señales',
    },
    lessons: [
      SIXIEME_SCIENCES_MASSE_ET_VOLUME,
      SIXIEME_SCIENCES_MOUVEMENTS_DE_LA_TERRE,
      SIXIEME_SCIENCES_CIRCUIT_ELECTRIQUE,
    ],
  },
  {
    id: 'vivant-cellules-classification',
    title: {
      fr: 'Observer et classer le vivant',
      es: 'Observar y clasificar a los seres vivos',
    },
    lessons: [SIXIEME_SCIENCES_CELLULE_ET_CLASSIFICATION],
  },
]
