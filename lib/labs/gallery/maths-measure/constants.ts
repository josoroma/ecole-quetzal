import type { LabGalleryItem } from '@/lib/labs/types'

/** The labs of this group as they appear on the laboratory page. A lab listed here counts as built. */
export const MATHS_MEASURE_GALLERY: LabGalleryItem[] = [
  {
    spec: {
      id: 'bar-chart',
      title: {
        fr: 'Les moyens pour aller à l’école',
        es: 'Cómo van los alumnos a la escuela',
      },
      unit: { fr: 'élèves', es: 'alumnos' },
      data: [
        { label: { fr: 'À pied', es: 'A pie' }, value: 9 },
        { label: { fr: 'À vélo', es: 'En bicicleta' }, value: 4 },
        { label: { fr: 'En bus', es: 'En bus' }, value: 6 },
        { label: { fr: 'En voiture', es: 'En carro' }, value: 7 },
      ],
    },
    title: {
      fr: 'Construis un diagramme en barres',
      es: 'Construye un gráfico de barras',
    },
    summary: {
      fr: 'Monte chaque barre jusqu’à la valeur du tableau, puis réponds à des questions sur le graphique.',
      es: 'Sube cada barra hasta el valor de la tabla y responde preguntas sobre el gráfico.',
    },
    subject: 'mathematiques',
    levels: ['cm2', '6e'],
  },
  {
    spec: { id: 'clock', mode: 'lire' },
    title: { fr: 'L’horloge à aiguilles', es: 'El reloj de agujas' },
    summary: {
      fr: 'Déplace les aiguilles pour afficher une heure, ou lis l’heure et dis-la avec des mots.',
      es: 'Mueve las agujas para marcar una hora, o lee la hora y dila con palabras.',
    },
    subject: 'mathematiques',
    levels: ['cm2'],
  },
  {
    spec: { id: 'clock', mode: 'duree' },
    title: { fr: 'Calcule une durée', es: 'Calcula una duración' },
    summary: {
      fr: 'Avance par sauts sur la ligne du temps, du départ jusqu’à l’arrivée, même après minuit.',
      es: 'Avanza con saltos en la línea del tiempo, de la salida a la llegada, incluso pasada la medianoche.',
    },
    subject: 'mathematiques',
    levels: ['cm2'],
  },
  {
    spec: { id: 'clock', mode: 'lire', language: 'en' },
    title: { fr: 'What time is it?', es: 'What time is it?' },
    summary: {
      fr: 'Dis l’heure en anglais : « past », « to », « a quarter ».',
      es: 'Di la hora en inglés: «past», «to», «a quarter».',
    },
    subject: 'anglais',
    levels: ['cm2', '6e'],
  },
  {
    spec: {
      id: 'unit-converter',
      quantity: 'aire',
    },
    title: {
      fr: 'Le tableau de conversion des aires',
      es: 'La tabla de conversión de áreas',
    },
    summary: {
      fr: 'Place une mesure dans le tableau de conversion et regarde la virgule se déplacer.',
      es: 'Coloca una medida en la tabla de conversión y mira cómo se desplaza la coma.',
    },
    subject: 'mathematiques',
    levels: ['6e'],
  },
  {
    spec: {
      id: 'unit-converter',
      quantity: 'masse',
    },
    title: {
      fr: 'Convertis des masses',
      es: 'Convierte masas',
    },
    summary: {
      fr: 'Place une mesure dans le tableau de conversion et regarde la virgule se déplacer.',
      es: 'Coloca una medida en la tabla de conversión y mira cómo se desplaza la coma.',
    },
    subject: 'mathematiques',
    levels: ['6e'],
  },
  {
    spec: {
      id: 'unit-converter',
      quantity: 'contenance',
    },
    title: {
      fr: 'Convertis des volumes de liquide',
      es: 'Convierte volúmenes de líquido',
    },
    summary: {
      fr: 'Place une mesure dans le tableau de conversion et regarde la virgule se déplacer.',
      es: 'Coloca una medida en la tabla de conversión y mira cómo se desplaza la coma.',
    },
    subject: 'mathematiques',
    levels: ['6e'],
  },
  {
    spec: {
      id: 'unit-converter',
      quantity: 'longueur',
    },
    title: {
      fr: 'Convertis des longueurs',
      es: 'Convierte longitudes',
    },
    summary: {
      fr: 'Place une mesure dans le tableau de conversion et regarde la virgule se déplacer.',
      es: 'Coloca una medida en la tabla de conversión y mira cómo se desplaza la coma.',
    },
    subject: 'mathematiques',
    levels: ['cm2'],
  },
]
