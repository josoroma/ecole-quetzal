import { CM2_ANGLAIS_PARTIE_1 } from '@/lib/content/cm2/anglais/partie-1/constants'
import type { SubjectCourse } from '@/lib/content/schema'

export const CM2_ANGLAIS: SubjectCourse = {
  level: 'cm2',
  subject: 'anglais',
  intro: {
    fr: 'Les premiers pas en anglais : se présenter, compter, parler de sa famille, de sa journée et de ce qu’on aime. Tu écoutes, tu répètes à voix haute, puis tu lis et tu écris.',
    es: 'Los primeros pasos en inglés: presentarse, contar, hablar de la familia, del día y de lo que nos gusta. Escuchas, repites en voz alta y luego lees y escribes.',
  },
  chapters: [...CM2_ANGLAIS_PARTIE_1],
}
