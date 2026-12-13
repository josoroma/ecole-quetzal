import type { WritingSubject } from '@/lib/writing/schema'

export const WRITING_LA_CARTE_DANS_LE_LIVRE: WritingSubject = {
  slug: 'la-carte-dans-le-livre',
  title: {
    fr: 'La carte dans le livre',
    es: 'El mapa dentro del libro',
  },
  level: '6e',
  genre: 'suite',
  instruction: {
    fr: 'Lis le début de l’histoire, puis écris la suite : Yanis décide de suivre la carte. Garde les mêmes personnages, les mêmes lieux et les temps du passé.',
    es: 'Lee el comienzo de la historia y escribe la continuación en francés: Yanis decide seguir el mapa. Mantén los mismos personajes, los mismos lugares y los tiempos del pasado.',
  },
  length: { min: 150, max: 250 },
  source: {
    title: 'La carte dans le livre',
    text: 'Le samedi, Yanis aidait sa grand-mère à ranger la bibliothèque du quartier. Il aimait l’odeur des vieux livres et le silence des rayons, que seul le tic-tac de l’horloge venait troubler.\n\nCe jour-là, en époussetant un gros atlas à la couverture verte, il sentit quelque chose glisser entre les pages. Une feuille pliée en quatre tomba à ses pieds. Il la ramassa et la déplia avec précaution.\n\nC’était une carte dessinée à la main. On y reconnaissait la rivière, le vieux pont et la colline derrière l’école. Une croix rouge était tracée près d’un arbre, et quelqu’un avait écrit en bas, d’une écriture penchée : « Pour celui qui trouvera ceci. Ne viens pas seul. »\n\nYanis leva les yeux. Au bout du rayon, sa grand-mère ne l’avait pas vu.',
    gloss:
      'Los sábados, Yanis ayuda a su abuela a ordenar la biblioteca del barrio. Un día, al limpiar un atlas viejo, cae de entre sus páginas un mapa dibujado a mano: muestra el río, el puente viejo y la colina detrás de la escuela, con una cruz roja cerca de un árbol. Abajo alguien escribió: «Para quien encuentre esto. No vengas solo». Su abuela no se ha dado cuenta. El texto está en pasado: passé simple para las acciones, imparfait para las descripciones.',
  },
  ideas: [
    {
      fr: 'Yanis parle-t-il de la carte à sa grand-mère, ou la garde-t-il secrète ?',
      es: '¿Yanis le habla del mapa a su abuela o lo mantiene en secreto?',
    },
    {
      fr: '« Ne viens pas seul » : avec qui part-il ?',
      es: '« Ne viens pas seul » (no vengas solo): ¿con quién va?',
    },
    {
      fr: 'Que se passe-t-il sur le chemin, près du pont ou sur la colline ?',
      es: '¿Qué pasa en el camino, cerca del puente o en la colina?',
    },
    {
      fr: 'Que trouve-t-il près de l’arbre ? Qui a dessiné la carte, et pourquoi ?',
      es: '¿Qué encuentra cerca del árbol? ¿Quién dibujó el mapa y por qué?',
    },
    {
      fr: 'Que ressent Yanis à la fin ?',
      es: '¿Qué siente Yanis al final?',
    },
  ],
  words: [
    {
      label: { fr: 'Les temps du récit', es: 'Los tiempos del relato' },
      words: [
        { fr: 'il marcha', es: 'caminó (passé simple, una acción)' },
        { fr: 'il marchait', es: 'caminaba (imparfait, el fondo)' },
        { fr: 'soudain', es: 'de repente' },
        { fr: 'au même instant', es: 'en ese mismo momento' },
        { fr: 'quelques minutes plus tard', es: 'unos minutos más tarde' },
        { fr: 'enfin', es: 'por fin' },
      ],
    },
    {
      label: { fr: 'Le lieu de la carte', es: 'El lugar del mapa' },
      words: [
        { fr: 'la rive', es: 'la orilla' },
        { fr: 'la pente', es: 'la pendiente' },
        { fr: 'les racines', es: 'las raíces' },
        { fr: 'creuser', es: 'cavar' },
        { fr: 'une boîte en fer', es: 'una caja de metal' },
      ],
    },
    {
      label: { fr: 'Les émotions', es: 'Las emociones' },
      words: [
        { fr: 'hésiter', es: 'dudar' },
        { fr: 'le cœur battant', es: 'con el corazón acelerado' },
        { fr: 'inquiet, inquiète', es: 'preocupado, preocupada' },
        { fr: 'intrigué', es: 'intrigado' },
        { fr: 'soulagé', es: 'aliviado' },
      ],
    },
  ],
  plan: [
    {
      title: { fr: 'La décision', es: 'La decisión' },
      hint: {
        fr: 'Yanis décide quoi faire de la carte, et avec qui il part.',
        es: 'Yanis decide qué hacer con el mapa y con quién va.',
      },
    },
    {
      title: { fr: 'Le chemin', es: 'El camino' },
      hint: {
        fr: 'Raconte le trajet en suivant la carte : la rivière, le pont, la colline.',
        es: 'Cuenta el trayecto siguiendo el mapa: el río, el puente, la colina.',
      },
    },
    {
      title: { fr: 'L’obstacle', es: 'El obstáculo' },
      hint: {
        fr: 'Quelque chose arrive et complique la recherche.',
        es: 'Algo pasa y complica la búsqueda.',
      },
    },
    {
      title: { fr: 'La découverte', es: 'El descubrimiento' },
      hint: {
        fr: 'Ce que Yanis trouve près de l’arbre.',
        es: 'Lo que Yanis encuentra cerca del árbol.',
      },
    },
    {
      title: { fr: 'La fin', es: 'El final' },
      hint: {
        fr: 'Une fin qui explique la phrase « Ne viens pas seul ».',
        es: 'Un final que explica la frase « Ne viens pas seul ».',
      },
    },
  ],
  criteria: [
    {
      id: 'coherence',
      label: {
        fr: 'La suite garde les personnages et les lieux du début.',
        es: 'La continuación mantiene los personajes y los lugares del comienzo.',
      },
    },
    {
      id: 'temps',
      label: {
        fr: 'Le récit reste au passé : passé simple pour les actions, imparfait pour les descriptions.',
        es: 'El relato sigue en pasado: passé simple para las acciones, imparfait para las descripciones.',
      },
    },
    {
      id: 'carte',
      label: {
        fr: 'La suite reprend des détails de la carte : la rivière, le pont, la colline, l’arbre.',
        es: 'La continuación retoma detalles del mapa: el río, el puente, la colina, el árbol.',
      },
    },
    {
      id: 'etapes',
      label: {
        fr: 'On suit des étapes claires, jusqu’à une découverte.',
        es: 'Se siguen etapas claras, hasta un descubrimiento.',
      },
    },
    {
      id: 'paragraphes',
      label: {
        fr: 'Le texte compte au moins trois paragraphes.',
        es: 'El texto tiene al menos tres párrafos.',
      },
    },
    {
      id: 'fin',
      label: {
        fr: 'La fin donne un sens à la phrase « Ne viens pas seul ».',
        es: 'El final le da sentido a la frase « Ne viens pas seul ».',
      },
    },
  ],
  examples: [
    {
      fr: 'Le lendemain, Yanis montra la carte à Lou, qui habitait de l’autre côté du pont.',
      es: 'Al día siguiente, Yanis le mostró el mapa a Lou, que vivía al otro lado del puente.',
    },
    {
      fr: 'Sous les racines, la terre était plus sombre, comme si quelqu’un l’avait déjà retournée.',
      es: 'Bajo las raíces, la tierra era más oscura, como si alguien ya la hubiera removido.',
    },
  ],
}
