import type { WritingSubject } from '@/lib/writing/schema'

export const WRITING_LETTRE_A_UN_CORRESPONDANT: WritingSubject = {
  slug: 'lettre-a-un-correspondant',
  title: {
    fr: 'Lettre à un correspondant',
    es: 'Carta a un amigo de otro país',
  },
  level: '6e',
  genre: 'lettre',
  instruction: {
    fr: 'Tu commences à écrire à un enfant de ton âge qui vit dans un autre pays. Écris-lui ta première lettre : présente-toi, raconte une de tes journées et pose-lui des questions.',
    es: 'Empiezas a escribirte con un niño de tu edad que vive en otro país. Escríbele en francés tu primera carta: preséntate, cuenta uno de tus días y hazle preguntas.',
  },
  length: { min: 120, max: 200 },
  ideas: [
    {
      fr: 'Où vis-tu ? Qu’est-ce qui rend ta ville ou ton village différent des autres ?',
      es: '¿Dónde vives? ¿Qué hace diferente a tu ciudad o a tu pueblo?',
    },
    {
      fr: 'Comment se passe une de tes journées, du réveil au coucher ?',
      es: '¿Cómo es uno de tus días, desde que te levantas hasta que te acuestas?',
    },
    {
      fr: 'Que fais-tu quand ton travail de la journée est fini ?',
      es: '¿Qué haces cuando terminas tu trabajo del día?',
    },
    {
      fr: 'Que voudrais-tu savoir sur sa vie à lui ou à elle ?',
      es: '¿Qué te gustaría saber sobre su vida?',
    },
    {
      fr: 'Comment finir pour qu’il ou elle ait envie de te répondre ?',
      es: '¿Cómo terminar para que tenga ganas de responderte?',
    },
  ],
  words: [
    {
      label: {
        fr: 'Ouvrir et fermer une lettre',
        es: 'Abrir y cerrar una carta',
      },
      words: [
        { fr: 'Cher Paul, Chère Awa,', es: 'Querido Paul, Querida Awa:' },
        { fr: 'Comment vas-tu ?', es: '¿Cómo estás?' },
        { fr: 'J’attends ta réponse.', es: 'Espero tu respuesta.' },
        { fr: 'À bientôt', es: 'Hasta pronto' },
        { fr: 'Amitiés', es: 'Un saludo con cariño' },
      ],
    },
    {
      label: { fr: 'Se présenter', es: 'Presentarse' },
      words: [
        { fr: 'j’ai onze ans', es: 'tengo once años' },
        { fr: 'j’habite à', es: 'vivo en' },
        { fr: 'ma famille', es: 'mi familia' },
        { fr: 'mon plat préféré', es: 'mi comida favorita' },
        { fr: 'je suis passionné de', es: 'me apasiona' },
      ],
    },
    {
      label: { fr: 'Poser des questions', es: 'Hacer preguntas' },
      words: [
        { fr: 'Est-ce que… ?', es: 'pregunta de sí o no' },
        { fr: 'Comment… ?', es: '¿Cómo…?' },
        { fr: 'Pourquoi… ?', es: '¿Por qué…?' },
        { fr: 'Qu’est-ce que tu… ?', es: '¿Qué… tú?' },
        { fr: 'Et toi ?', es: '¿Y tú?' },
      ],
    },
  ],
  plan: [
    {
      title: {
        fr: 'Le lieu, la date et la formule d’appel',
        es: 'El lugar, la fecha y el saludo',
      },
      hint: {
        fr: 'En haut à droite, ta ville et la date. Puis « Cher… » ou « Chère… », suivi d’une virgule.',
        es: 'Arriba a la derecha, tu ciudad y la fecha. Luego « Cher… » o « Chère… », seguido de una coma.',
      },
    },
    {
      title: { fr: 'Je me présente', es: 'Me presento' },
      hint: {
        fr: 'Ton âge, ta famille, l’endroit où tu vis, ce que tu aimes.',
        es: 'Tu edad, tu familia, el lugar donde vives, lo que te gusta.',
      },
    },
    {
      title: { fr: 'Une de mes journées', es: 'Uno de mis días' },
      hint: {
        fr: 'Raconte une journée dans l’ordre, au présent.',
        es: 'Cuenta un día en orden, en presente.',
      },
    },
    {
      title: { fr: 'Mes questions', es: 'Mis preguntas' },
      hint: {
        fr: 'Au moins trois questions sur sa vie.',
        es: 'Al menos tres preguntas sobre su vida.',
      },
    },
    {
      title: {
        fr: 'La formule finale et la signature',
        es: 'La despedida y la firma',
      },
      hint: {
        fr: 'Une phrase pour finir, une formule, ton prénom.',
        es: 'Una oración para cerrar, una despedida, tu nombre.',
      },
    },
  ],
  criteria: [
    {
      id: 'disposition',
      label: {
        fr: 'Le lieu et la date sont en haut, la signature en bas.',
        es: 'El lugar y la fecha están arriba; la firma, abajo.',
      },
    },
    {
      id: 'formules',
      label: {
        fr: 'La lettre commence par une formule d’appel et finit par une formule finale.',
        es: 'La carta empieza con un saludo y termina con una despedida.',
      },
    },
    {
      id: 'presentation',
      label: {
        fr: 'Le lecteur apprend au moins trois choses sur toi.',
        es: 'El lector se entera de al menos tres cosas sobre ti.',
      },
    },
    {
      id: 'journee',
      label: {
        fr: 'La journée est racontée dans l’ordre, au présent.',
        es: 'El día se cuenta en orden, en presente.',
      },
    },
    {
      id: 'questions',
      label: {
        fr: 'La lettre pose au moins trois questions, chacune avec un point d’interrogation.',
        es: 'La carta hace al menos tres preguntas, cada una con signo de interrogación.',
      },
    },
    {
      id: 'tutoiement',
      label: {
        fr: 'Tu dis « tu » à ton correspondant du début à la fin.',
        es: 'Tuteas a tu amigo (le dices « tu ») de principio a fin.',
      },
    },
  ],
  examples: [
    {
      fr: 'Ici, la saison des pluies vient de commencer : chaque après-midi, l’orage arrive vers quatre heures.',
      es: 'Aquí acaba de empezar la temporada de lluvias: cada tarde, la tormenta llega hacia las cuatro.',
    },
    {
      fr: 'Et toi, qu’est-ce que tu manges le matin avant de commencer ta journée ?',
      es: 'Y tú, ¿qué comes en la mañana antes de empezar el día?',
    },
  ],
}
