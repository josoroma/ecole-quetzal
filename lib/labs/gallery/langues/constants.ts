import type { LabGalleryItem } from '@/lib/labs/types'

/** The labs of this group as they appear on the laboratory page. A lab listed here counts as built. */
export const LANGUES_GALLERY: LabGalleryItem[] = [
  {
    spec: {
      id: 'conjugator',
      verbs: ['chanter', 'finir', 'partir', 'prendre', 'dire', 'mettre'],
      tenses: ['futur'],
    },
    title: {
      fr: 'Conjugue au futur simple',
      es: 'Conjuga en futur simple',
    },
    summary: {
      fr: 'Choisis un verbe et un temps : le radical et la terminaison s’affichent en deux couleurs, puis à toi de conjuguer.',
      es: 'Elige un verbo y un tiempo: la raíz y la terminación aparecen en dos colores; luego te toca conjugar.',
    },
    subject: 'francais',
    levels: ['cm2'],
  },
  {
    spec: {
      id: 'conjugator',
      verbs: ['jouer', 'crier', 'oublier', 'nettoyer'],
      tenses: ['futur'],
    },
    title: {
      fr: 'Garde le e de l’infinitif',
      es: 'Conserva la e del infinitivo',
    },
    summary: {
      fr: 'Choisis un verbe et un temps : le radical et la terminaison s’affichent en deux couleurs, puis à toi de conjuguer.',
      es: 'Elige un verbo y un tiempo: la raíz y la terminación aparecen en dos colores; luego te toca conjugar.',
    },
    subject: 'francais',
    levels: ['cm2'],
  },
  {
    spec: {
      id: 'vocab-cards',
      language: 'en',
      cards: [
        {
          word: 'cat',
          translation: { fr: 'le chat', es: 'el gato' },
          picture: '🐱',
        },
        {
          word: 'dog',
          translation: { fr: 'le chien', es: 'el perro' },
          picture: '🐶',
        },
        {
          word: 'fish',
          translation: { fr: 'le poisson', es: 'el pez' },
          picture: '🐟',
        },
        {
          word: 'bird',
          translation: { fr: 'l’oiseau', es: 'el pájaro' },
          picture: '🐦',
        },
        {
          word: 'horse',
          translation: { fr: 'le cheval', es: 'el caballo' },
          picture: '🐴',
        },
        {
          word: 'duck',
          translation: { fr: 'le canard', es: 'el pato' },
          picture: '🦆',
        },
      ],
    },
    title: {
      fr: 'Les animaux en anglais',
      es: 'Los animales en inglés',
    },
    summary: {
      fr: 'Regarde les cartes, écoute chaque mot, associe-le à son image, puis reconnais-le à l’oreille.',
      es: 'Mira las tarjetas, escucha cada palabra, asóciala con su imagen y luego reconócela de oído.',
    },
    subject: 'anglais',
    levels: ['cm2', '6e'],
  },
  {
    spec: {
      id: 'vocab-cards',
      language: 'fr',
      cards: [
        {
          word: 'bondir',
          translation: { fr: 'sauter d’un coup', es: 'saltar de golpe' },
          picture: '🐸',
        },
        {
          word: 'murmurer',
          translation: { fr: 'parler tout bas', es: 'susurrar' },
          picture: '🤫',
        },
        {
          word: 'dévorer',
          translation: {
            fr: 'manger vite, avec grand appétit',
            es: 'devorar, comer con mucha hambre',
          },
          picture: '🦁',
        },
        {
          word: 'scintiller',
          translation: { fr: 'briller par éclats', es: 'centellear' },
          picture: '✨',
        },
      ],
    },
    title: {
      fr: 'Des mots plus précis',
      es: 'Palabras más precisas',
    },
    summary: {
      fr: 'Regarde les cartes, écoute chaque mot, associe-le à son image, puis reconnais-le à l’oreille.',
      es: 'Mira las tarjetas, escucha cada palabra, asóciala con su imagen y luego reconócela de oído.',
    },
    subject: 'francais',
    levels: ['cm2', '6e'],
  },
  {
    spec: {
      id: 'dialogue',
      language: 'en',
      lines: [
        {
          speaker: 'Lina',
          text: 'Hello! My name is Lina.',
          translation: {
            fr: 'Bonjour ! Je m’appelle Lina.',
            es: '¡Hola! Me llamo Lina.',
          },
        },
        {
          speaker: 'Kofi',
          text: 'Hi, Lina. I am Kofi.',
          translation: {
            fr: 'Salut, Lina. Moi, c’est Kofi.',
            es: 'Hola, Lina. Yo soy Kofi.',
          },
        },
        {
          speaker: 'Lina',
          text: 'How are you today?',
          translation: {
            fr: 'Comment vas-tu aujourd’hui ?',
            es: '¿Cómo estás hoy?',
          },
        },
        {
          speaker: 'Kofi',
          text: 'I am fine, thank you.',
          translation: {
            fr: 'Je vais bien, merci.',
            es: 'Estoy bien, gracias.',
          },
        },
        {
          speaker: 'Lina',
          text: 'See you tomorrow!',
          translation: {
            fr: 'À demain !',
            es: '¡Hasta mañana!',
          },
        },
      ],
    },
    title: {
      fr: 'Un dialogue en anglais',
      es: 'Un diálogo en inglés',
    },
    summary: {
      fr: 'Écoute les répliques, joue un rôle à voix haute, puis remets le dialogue dans l’ordre.',
      es: 'Escucha las frases, haz un papel en voz alta y luego ordena el diálogo.',
    },
    subject: 'anglais',
    levels: ['cm2', '6e'],
  },
]
