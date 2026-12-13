import type { LabGalleryItem } from '@/lib/labs/types'

/** The labs of this group as they appear on the laboratory page. A lab listed here counts as built. */
export const METHODE_GALLERY: LabGalleryItem[] = [
  {
    spec: { id: 'timetable' },
    title: { fr: 'Ma semaine de travail', es: 'Mi semana de trabajo' },
    summary: {
      fr: 'Place tes matières et tes pauses du lundi au vendredi, puis compare ta semaine avec la semaine d’école.',
      es: 'Coloca tus materias y tus pausas de lunes a viernes y compara tu semana con la semana de la escuela.',
    },
    subject: 'methodologie',
    levels: ['cm2', '6e'],
  },
  {
    spec: { id: 'memory-curve' },
    title: { fr: 'La courbe de l’oubli', es: 'La curva del olvido' },
    summary: {
      fr: 'Place tes révisions sur 30 jours et regarde, sur un modèle simplifié, combien de temps le souvenir tient.',
      es: 'Coloca tus repasos a lo largo de 30 días y mira, en un modelo simplificado, cuánto tiempo aguanta el recuerdo.',
    },
    subject: 'methodologie',
    levels: ['cm2', '6e'],
  },
]
