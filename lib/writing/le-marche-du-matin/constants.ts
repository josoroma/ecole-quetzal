import type { WritingSubject } from '@/lib/writing/schema'

export const WRITING_LE_MARCHE_DU_MATIN: WritingSubject = {
  slug: 'le-marche-du-matin',
  title: {
    fr: 'Le marché, tôt le matin',
    es: 'El mercado, temprano en la mañana',
  },
  level: 'cm2',
  genre: 'description',
  instruction: {
    fr: 'Décris un marché tôt le matin, quand les marchands s’installent. Fais voir, entendre et sentir ce lieu à quelqu’un qui n’y est jamais allé.',
    es: 'Describe un mercado temprano en la mañana, cuando los vendedores se instalan. Haz ver, oír y oler ese lugar a alguien que nunca ha ido.',
  },
  length: { min: 100, max: 150 },
  ideas: [
    {
      fr: 'Par où entre-t-on, et que voit-on en premier ?',
      es: '¿Por dónde se entra y qué se ve primero?',
    },
    {
      fr: 'Quelles couleurs y a-t-il sur les étals ?',
      es: '¿Qué colores hay en los puestos?',
    },
    {
      fr: 'Quels bruits entend-on : des voix, des caisses, une radio ?',
      es: '¿Qué ruidos se oyen: voces, cajas, una radio?',
    },
    {
      fr: 'Quelles odeurs se mélangent ?',
      es: '¿Qué olores se mezclan?',
    },
    {
      fr: 'Qu’y a-t-il tout au fond ?',
      es: '¿Qué hay al fondo?',
    },
  ],
  words: [
    {
      label: { fr: 'Pour situer', es: 'Para situar' },
      words: [
        { fr: 'à l’entrée', es: 'en la entrada' },
        { fr: 'au centre', es: 'en el centro' },
        { fr: 'de chaque côté', es: 'a cada lado' },
        { fr: 'un peu plus loin', es: 'un poco más lejos' },
        { fr: 'tout au fond', es: 'al fondo' },
        { fr: 'au-dessus', es: 'encima' },
      ],
    },
    {
      label: { fr: 'Les cinq sens', es: 'Los cinco sentidos' },
      words: [
        { fr: 'apercevoir', es: 'divisar' },
        { fr: 'briller', es: 'brillar' },
        { fr: 'résonner', es: 'resonar' },
        { fr: 'sentir', es: 'oler' },
        { fr: 'une odeur sucrée', es: 'un olor dulce' },
        { fr: 'rugueux, rugueuse', es: 'áspero, áspera' },
      ],
    },
    {
      label: {
        fr: 'Le vocabulaire du marché',
        es: 'El vocabulario del mercado',
      },
      words: [
        { fr: 'un étal', es: 'un puesto' },
        { fr: 'une allée', es: 'un pasillo' },
        { fr: 'un cageot', es: 'una caja de frutas' },
        { fr: 'une bâche', es: 'una lona' },
        { fr: 'la balance', es: 'la balanza' },
        { fr: 'les marchands', es: 'los vendedores' },
      ],
    },
  ],
  plan: [
    {
      title: { fr: 'Le lieu et le moment', es: 'El lugar y el momento' },
      hint: {
        fr: 'Une phrase pour dire où l’on est et quelle heure il est.',
        es: 'Una oración para decir dónde estamos y qué hora es.',
      },
    },
    {
      title: { fr: 'Ce que l’on voit', es: 'Lo que se ve' },
      hint: {
        fr: 'Avance comme si tu marchais : l’entrée, le centre, le fond.',
        es: 'Avanza como si caminaras: la entrada, el centro, el fondo.',
      },
    },
    {
      title: {
        fr: 'Ce que l’on entend et ce que l’on sent',
        es: 'Lo que se oye y lo que se huele',
      },
      hint: {
        fr: 'Un bruit et une odeur, chacun avec un mot précis.',
        es: 'Un ruido y un olor, cada uno con una palabra precisa.',
      },
    },
    {
      title: { fr: 'L’impression qui reste', es: 'La impresión que queda' },
      hint: {
        fr: 'Termine par ce que l’on ressent dans ce lieu.',
        es: 'Termina con lo que se siente en ese lugar.',
      },
    },
  ],
  criteria: [
    {
      id: 'lieu',
      label: {
        fr: 'Le lieu et le moment sont dits au début.',
        es: 'El lugar y el momento se dicen al comienzo.',
      },
    },
    {
      id: 'ordre',
      label: {
        fr: 'La description suit un chemin, par exemple de l’entrée vers le fond.',
        es: 'La descripción sigue un recorrido, por ejemplo de la entrada hacia el fondo.',
      },
    },
    {
      id: 'sens',
      label: {
        fr: 'On trouve au moins trois sens : la vue, l’ouïe, l’odorat ou le toucher.',
        es: 'Aparecen al menos tres sentidos: la vista, el oído, el olfato o el tacto.',
      },
    },
    {
      id: 'situer',
      label: {
        fr: 'Au moins trois mots situent les choses (à l’entrée, au fond, de chaque côté…).',
        es: 'Al menos tres palabras sitúan las cosas (à l’entrée, au fond, de chaque côté…).',
      },
    },
    {
      id: 'temps',
      label: {
        fr: 'Les verbes restent au même temps du début à la fin.',
        es: 'Los verbos se mantienen en el mismo tiempo de principio a fin.',
      },
    },
    {
      id: 'il-y-a',
      label: {
        fr: '« Il y a » apparaît deux fois au plus.',
        es: '«Il y a» aparece dos veces como máximo.',
      },
    },
  ],
  examples: [
    {
      fr: 'À l’entrée, les mangues forment une pyramide jaune qui brille sous la bâche.',
      es: 'En la entrada, los mangos forman una pirámide amarilla que brilla bajo la lona.',
    },
    {
      fr: 'Plus loin, une radio grésille entre deux sacs de riz.',
      es: 'Más lejos, una radio chisporrotea entre dos sacos de arroz.',
    },
  ],
}
