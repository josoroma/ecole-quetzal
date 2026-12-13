import type { L10n } from '@/lib/i18n/types'

export const LABORATORY_TEXT = {
  eyebrow: { fr: 'Le labo', es: 'El laboratorio' },
  title: {
    fr: 'Manipuler pour comprendre',
    es: 'Manipular para entender',
  },
  summary: {
    fr: 'Tous les laboratoires du cours au même endroit. Choisis-en un, essaie, trompe-toi, recommence : ici, rien n’est noté.',
    es: 'Todos los laboratorios del curso en un solo lugar. Elige uno, prueba, equivócate y vuelve a empezar: aquí nada lleva nota.',
  },
  count: { fr: 'ateliers', es: 'talleres' },
  open: { fr: 'Ouvrir', es: 'Abrir' },
  back: { fr: 'Tous les ateliers', es: 'Todos los talleres' },
  previous: { fr: 'Atelier précédent', es: 'Taller anterior' },
  next: { fr: 'Atelier suivant', es: 'Taller siguiente' },
  empty: {
    fr: 'Les premiers ateliers arrivent bientôt.',
    es: 'Los primeros talleres llegan pronto.',
  },
  tip: {
    fr: 'Avant de toucher, dis à voix haute ce que tu penses qu’il va se passer. Ensuite, vérifie.',
    es: 'Antes de tocar, di en voz alta lo que crees que va a pasar. Después, compruébalo.',
  },
} satisfies Record<string, L10n>
