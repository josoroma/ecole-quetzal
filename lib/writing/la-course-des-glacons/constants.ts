import type { WritingSubject } from '@/lib/writing/schema'

export const WRITING_LA_COURSE_DES_GLACONS: WritingSubject = {
  slug: 'la-course-des-glacons',
  title: {
    fr: 'La course des glaçons',
    es: 'La carrera de los cubitos de hielo',
  },
  level: 'cm2',
  genre: 'compte-rendu',
  instruction: {
    fr: 'Fais l’expérience. Pose trois glaçons pareils, chacun sur une soucoupe : le premier au soleil, le deuxième à l’ombre, le troisième à l’ombre aussi, mais enveloppé dans un torchon. Regarde lequel fond le premier, puis écris le compte rendu de ton expérience.',
    es: 'Haz el experimento. Pon tres cubitos de hielo iguales, cada uno en un platito: el primero al sol, el segundo a la sombra, el tercero también a la sombra, pero envuelto en un paño. Observa cuál se derrite primero y luego escribe el informe de tu experimento.',
  },
  length: { min: 100, max: 160 },
  ideas: [
    {
      fr: 'Quelle question te poses-tu avant de commencer ?',
      es: '¿Qué pregunta te haces antes de empezar?',
    },
    {
      fr: 'Qu’as-tu prévu, avant de regarder le résultat ?',
      es: '¿Qué predijiste antes de ver el resultado?',
    },
    {
      fr: 'De quoi as-tu besoin, et comment as-tu installé les glaçons ?',
      es: '¿Qué necesitas y cómo colocaste los cubitos?',
    },
    {
      fr: 'Toutes les combien de minutes as-tu regardé ? Qu’as-tu vu à chaque fois ?',
      es: '¿Cada cuántos minutos miraste? ¿Qué viste cada vez?',
    },
    {
      fr: 'Ta prévision était-elle juste ? Comment l’expliques-tu ?',
      es: '¿Tu predicción era correcta? ¿Cómo lo explicas?',
    },
  ],
  words: [
    {
      label: { fr: 'Le matériel', es: 'Los materiales' },
      words: [
        { fr: 'un glaçon', es: 'un cubito de hielo' },
        { fr: 'une soucoupe', es: 'un platito' },
        { fr: 'un torchon', es: 'un paño de cocina' },
        { fr: 'un chronomètre', es: 'un cronómetro' },
        { fr: 'une montre', es: 'un reloj' },
      ],
    },
    {
      label: { fr: 'Observer et mesurer', es: 'Observar y medir' },
      words: [
        { fr: 'fondre', es: 'derretirse' },
        { fr: 'une flaque', es: 'un charco' },
        { fr: 'au bout de dix minutes', es: 'al cabo de diez minutos' },
        { fr: 'plus vite que', es: 'más rápido que' },
        { fr: 'la chaleur', es: 'el calor' },
        { fr: 'comparer', es: 'comparar' },
      ],
    },
    {
      label: {
        fr: 'Les parties du compte rendu',
        es: 'Las partes del informe',
      },
      words: [
        { fr: 'la question', es: 'la pregunta' },
        { fr: 'l’hypothèse', es: 'la hipótesis' },
        { fr: 'le protocole', es: 'el protocolo, los pasos' },
        { fr: 'les observations', es: 'las observaciones' },
        { fr: 'la conclusion', es: 'la conclusión' },
      ],
    },
  ],
  plan: [
    {
      title: {
        fr: 'La question et l’hypothèse',
        es: 'La pregunta y la hipótesis',
      },
      hint: {
        fr: 'Écris la question, puis ce que tu pensais avant l’expérience : « Je pense que… ».',
        es: 'Escribe la pregunta y luego lo que pensabas antes del experimento: « Je pense que… ».',
      },
    },
    {
      title: {
        fr: 'Le matériel et le protocole',
        es: 'Los materiales y el protocolo',
      },
      hint: {
        fr: 'La liste du matériel, puis les étapes dans l’ordre, avec des verbes d’action.',
        es: 'La lista de materiales y luego los pasos en orden, con verbos de acción.',
      },
    },
    {
      title: { fr: 'Les observations', es: 'Las observaciones' },
      hint: {
        fr: 'Ce que tu as vu au fil du temps : au bout de dix minutes, au bout de vingt minutes…',
        es: 'Lo que viste a medida que pasaba el tiempo: al cabo de diez minutos, al cabo de veinte…',
      },
    },
    {
      title: { fr: 'La conclusion', es: 'La conclusión' },
      hint: {
        fr: 'Réponds à la question de départ et dis si ton hypothèse était juste.',
        es: 'Responde a la pregunta inicial y di si tu hipótesis era correcta.',
      },
    },
  ],
  criteria: [
    {
      id: 'question',
      label: {
        fr: 'La question de départ est écrite au début.',
        es: 'La pregunta inicial está escrita al comienzo.',
      },
    },
    {
      id: 'hypothese',
      label: {
        fr: 'L’hypothèse est écrite avant les résultats.',
        es: 'La hipótesis está escrita antes de los resultados.',
      },
    },
    {
      id: 'protocole',
      label: {
        fr: 'Le protocole permet à quelqu’un d’autre de refaire l’expérience.',
        es: 'El protocolo permite que otra persona repita el experimento.',
      },
    },
    {
      id: 'mesures',
      label: {
        fr: 'Les observations donnent des durées ou des heures.',
        es: 'Las observaciones dan duraciones u horas.',
      },
    },
    {
      id: 'conclusion',
      label: {
        fr: 'La conclusion répond à la question et dit si l’hypothèse était juste.',
        es: 'La conclusión responde a la pregunta y dice si la hipótesis era correcta.',
      },
    },
    {
      id: 'mots-precis',
      label: {
        fr: 'Les mots sont précis : « fondre » plutôt que « partir », des minutes plutôt que « longtemps ».',
        es: 'Las palabras son precisas: « fondre » en lugar de « partir », minutos en lugar de « longtemps ».',
      },
    },
  ],
  examples: [
    {
      fr: 'Je pense que le glaçon au soleil fondra le premier, parce que le soleil chauffe la soucoupe.',
      es: 'Creo que el cubito al sol se derretirá primero, porque el sol calienta el platito.',
    },
    {
      fr: 'Au bout de vingt minutes, il ne restait qu’une flaque dans la soucoupe placée au soleil.',
      es: 'Al cabo de veinte minutos, solo quedaba un charco en el platito puesto al sol.',
    },
  ],
}
