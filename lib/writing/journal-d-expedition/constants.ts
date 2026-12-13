import type { WritingSubject } from '@/lib/writing/schema'

export const WRITING_JOURNAL_D_EXPEDITION: WritingSubject = {
  slug: 'journal-d-expedition',
  title: { fr: 'Journal d’expédition', es: 'Diario de expedición' },
  level: '6e',
  genre: 'journal',
  instruction: {
    fr: 'Tu participes à une expédition de trois jours, en forêt, en montagne, sur un fleuve ou dans le désert. Écris la page de ton journal du deuxième soir : raconte ta journée et dis ce que tu as ressenti.',
    es: 'Participas en una expedición de tres días, en el bosque, en la montaña, en un río o en el desierto. Escribe en francés la página de tu diario de la segunda noche: cuenta tu día y di lo que sentiste.',
  },
  length: { min: 120, max: 200 },
  ideas: [
    {
      fr: 'Où se passe l’expédition, et avec qui es-tu ?',
      es: '¿Dónde es la expedición y con quién estás?',
    },
    {
      fr: 'Qu’as-tu fait ce matin, cet après-midi, ce soir ?',
      es: '¿Qué hiciste esta mañana, esta tarde, esta noche?',
    },
    {
      fr: 'Qu’as-tu vu aujourd’hui que tu n’avais jamais vu ?',
      es: '¿Qué viste hoy que nunca habías visto?',
    },
    {
      fr: 'Qu’est-ce qui a été difficile ? Qu’est-ce qui t’a fait plaisir ?',
      es: '¿Qué fue difícil? ¿Qué te dio gusto?',
    },
    {
      fr: 'Qu’attends-tu de demain, le dernier jour ?',
      es: '¿Qué esperas de mañana, el último día?',
    },
  ],
  words: [
    {
      label: { fr: 'Les moments', es: 'Los momentos' },
      words: [
        { fr: 'ce matin', es: 'esta mañana' },
        { fr: 'vers midi', es: 'hacia el mediodía' },
        { fr: 'en fin d’après-midi', es: 'al final de la tarde' },
        { fr: 'ce soir', es: 'esta noche' },
        { fr: 'hier', es: 'ayer' },
        { fr: 'demain', es: 'mañana' },
      ],
    },
    {
      label: { fr: 'L’expédition', es: 'La expedición' },
      words: [
        { fr: 'le campement', es: 'el campamento' },
        { fr: 'la tente', es: 'la carpa' },
        { fr: 'le sac à dos', es: 'la mochila' },
        { fr: 'la boussole', es: 'la brújula' },
        { fr: 'le sentier', es: 'el sendero' },
        { fr: 'la pirogue, la pagaie', es: 'la piragua, el remo' },
      ],
    },
    {
      label: { fr: 'Ce que je ressens', es: 'Lo que siento' },
      words: [
        { fr: 'épuisé, épuisée', es: 'agotado, agotada' },
        { fr: 'fier, fière', es: 'orgulloso, orgullosa' },
        { fr: 'émerveillé', es: 'maravillado' },
        { fr: 'j’ai eu peur de', es: 'tuve miedo de' },
        { fr: 'j’ai hâte de', es: 'tengo muchas ganas de' },
      ],
    },
  ],
  plan: [
    {
      title: { fr: 'L’en-tête', es: 'El encabezado' },
      hint: {
        fr: 'Le jour et le lieu en haut de la page.',
        es: 'El día y el lugar en la parte de arriba de la página.',
      },
    },
    {
      title: { fr: 'Ma journée', es: 'Mi día' },
      hint: {
        fr: 'Les moments de la journée dans l’ordre, au passé composé.',
        es: 'Los momentos del día en orden, en passé composé.',
      },
    },
    {
      title: { fr: 'Un moment fort', es: 'Un momento especial' },
      hint: {
        fr: 'Raconte en détail un moment qui t’a marqué.',
        es: 'Cuenta con detalle un momento que te impresionó.',
      },
    },
    {
      title: {
        fr: 'Ce que je ressens ce soir',
        es: 'Lo que siento esta noche',
      },
      hint: {
        fr: 'Tes émotions de ce soir, au présent, et leur raison.',
        es: 'Tus emociones de esta noche, en presente, y su razón.',
      },
    },
    {
      title: { fr: 'Demain', es: 'Mañana' },
      hint: {
        fr: 'Une ou deux phrases sur ce que tu attends du dernier jour.',
        es: 'Una o dos oraciones sobre lo que esperas del último día.',
      },
    },
  ],
  criteria: [
    {
      id: 'en-tete',
      label: {
        fr: 'La page commence par le jour et le lieu.',
        es: 'La página empieza con el día y el lugar.',
      },
    },
    {
      id: 'je',
      label: {
        fr: 'Le texte est écrit à la première personne, avec « je ».',
        es: 'El texto está escrito en primera persona, con « je ».',
      },
    },
    {
      id: 'ordre',
      label: {
        fr: 'Les moments de la journée sont racontés dans l’ordre.',
        es: 'Los momentos del día se cuentan en orden.',
      },
    },
    {
      id: 'temps',
      label: {
        fr: 'Le passé composé raconte la journée, le présent dit ce soir, le futur parle de demain.',
        es: 'El passé composé cuenta el día, el presente habla de esta noche, el futuro habla de mañana.',
      },
    },
    {
      id: 'emotions',
      label: {
        fr: 'Au moins deux émotions sont nommées et expliquées.',
        es: 'Al menos dos emociones se nombran y se explican.',
      },
    },
    {
      id: 'details',
      label: {
        fr: 'Un moment est raconté avec des détails précis.',
        es: 'Un momento se cuenta con detalles precisos.',
      },
    },
  ],
  examples: [
    {
      fr: 'Ce matin, nous avons remonté le fleuve en pirogue pendant trois heures sans voir une seule maison.',
      es: 'Esta mañana remontamos el río en piragua durante tres horas sin ver una sola casa.',
    },
    {
      fr: 'Ce soir, j’ai mal aux bras, mais je suis fière d’avoir tenu la pagaie jusqu’au bout.',
      es: 'Esta noche me duelen los brazos, pero estoy orgullosa de haber aguantado con el remo hasta el final.',
    },
  ],
}
