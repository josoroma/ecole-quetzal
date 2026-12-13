import type { WritingSubject } from '@/lib/writing/schema'

export const WRITING_RESUMER_LE_PONT_DE_CORDES: WritingSubject = {
  slug: 'resumer-le-pont-de-cordes',
  title: {
    fr: 'Résumer « Le pont de cordes »',
    es: 'Resumir «Le pont de cordes» (El puente de cuerdas)',
  },
  level: '6e',
  genre: 'resume',
  instruction: {
    fr: 'Lis le texte « Le pont de cordes ». Résume-le en quelques phrases : garde le personnage principal et les événements importants, dans l’ordre, avec tes propres mots.',
    es: 'Lee el texto «Le pont de cordes». Resúmelo en francés en pocas oraciones: conserva al personaje principal y los hechos importantes, en orden, con tus propias palabras.',
  },
  length: { min: 40, max: 70 },
  source: {
    title: 'Le pont de cordes',
    text: 'Dans la vallée, une rivière séparait deux villages. Pour aller au marché, les gens d’en haut devaient marcher une demi-journée jusqu’au pont de pierre, loin en aval.\n\nUn été, Nayra, une fille de douze ans, proposa de tendre un pont de cordes entre les deux rives, à l’endroit le plus étroit de la rivière. Les anciens se moquèrent d’elle : personne n’avait jamais essayé.\n\nNayra ne se découragea pas. Avec son cousin Tomás, elle tressa des cordes en fibres d’agave pendant des semaines. Le premier essai échoua : la corde, trop courte, tomba dans l’eau. Ils recommencèrent en mesurant d’abord la distance avec une ficelle et une pierre.\n\nÀ la fin de l’été, deux cordes solides reliaient les rives, et des planches attachées entre elles formaient un passage. Le chef du village le traversa le premier, lentement, sous les yeux de tous.\n\nDepuis, on va au marché en une heure. Et chaque année, à la fin de l’été, les deux villages réparent le pont ensemble.',
    gloss:
      'Un río separa dos pueblos; para ir al mercado hay que caminar medio día hasta un puente de piedra. Nayra, una niña de doce años, propone tender un puente de cuerdas en el punto más estrecho del río, y los mayores se burlan de ella. Con su primo Tomás trenza cuerdas durante semanas. El primer intento falla porque la cuerda es demasiado corta; vuelven a empezar midiendo antes la distancia. Al final del verano el puente está listo y el jefe del pueblo lo cruza primero. Desde entonces se llega al mercado en una hora, y cada año los dos pueblos reparan juntos el puente.',
  },
  ideas: [
    {
      fr: 'Qui est le personnage principal ? Que veut-elle faire ?',
      es: '¿Quién es el personaje principal? ¿Qué quiere hacer?',
    },
    {
      fr: 'Quel est le problème au début de l’histoire ?',
      es: '¿Cuál es el problema al comienzo de la historia?',
    },
    {
      fr: 'Quels événements faut-il garder pour que l’histoire reste compréhensible ?',
      es: '¿Qué hechos hay que conservar para que la historia se siga entendiendo?',
    },
    {
      fr: 'Comment l’histoire se termine-t-elle ?',
      es: '¿Cómo termina la historia?',
    },
    {
      fr: 'Quels détails peux-tu laisser de côté ?',
      es: '¿Qué detalles puedes dejar de lado?',
    },
  ],
  words: [
    {
      label: { fr: 'Résumer', es: 'Resumir' },
      words: [
        { fr: 'le personnage principal', es: 'el personaje principal' },
        { fr: 'au début', es: 'al comienzo' },
        { fr: 'un obstacle', es: 'un obstáculo' },
        { fr: 'grâce à', es: 'gracias a' },
        { fr: 'malgré', es: 'a pesar de' },
        { fr: 'finalement', es: 'finalmente' },
      ],
    },
    {
      label: { fr: 'Dire en un mot', es: 'Decirlo en una palabra' },
      words: [
        { fr: 'construire', es: 'construir' },
        { fr: 'échouer', es: 'fracasar' },
        { fr: 'persévérer', es: 'perseverar' },
        { fr: 'relier', es: 'unir' },
        { fr: 'les habitants', es: 'los habitantes' },
      ],
    },
    {
      label: { fr: 'Les liens logiques', es: 'Los enlaces lógicos' },
      words: [
        { fr: 'mais', es: 'pero' },
        { fr: 'alors', es: 'entonces' },
        { fr: 'car', es: 'porque' },
        { fr: 'donc', es: 'por lo tanto' },
        { fr: 'puis', es: 'después' },
      ],
    },
  ],
  plan: [
    {
      title: { fr: 'Repérer l’essentiel', es: 'Encontrar lo esencial' },
      hint: {
        fr: 'Relis le texte et note au brouillon une idée par paragraphe.',
        es: 'Relee el texto y anota en un borrador una idea por párrafo.',
      },
    },
    {
      title: { fr: 'La situation de départ', es: 'La situación inicial' },
      hint: {
        fr: 'Où, qui, et quel problème, en une phrase.',
        es: 'Dónde, quién y qué problema, en una oración.',
      },
    },
    {
      title: { fr: 'Les événements', es: 'Los hechos' },
      hint: {
        fr: 'Les étapes principales dans l’ordre, reliées par des mots de liaison.',
        es: 'Las etapas principales en orden, unidas por palabras de enlace.',
      },
    },
    {
      title: { fr: 'La situation finale', es: 'La situación final' },
      hint: {
        fr: 'Une phrase pour dire comment les choses ont changé.',
        es: 'Una oración para decir cómo cambiaron las cosas.',
      },
    },
  ],
  criteria: [
    {
      id: 'essentiel',
      label: {
        fr: 'Le résumé dit qui est Nayra, quel est le problème et comment il est résolu.',
        es: 'El resumen dice quién es Nayra, cuál es el problema y cómo se resuelve.',
      },
    },
    {
      id: 'ordre',
      label: {
        fr: 'Les événements sont dans l’ordre du texte.',
        es: 'Los hechos están en el orden del texto.',
      },
    },
    {
      id: 'court',
      label: {
        fr: 'Le résumé est bien plus court que le texte : les détails sont laissés de côté.',
        es: 'El resumen es mucho más corto que el texto: los detalles se dejan de lado.',
      },
    },
    {
      id: 'mes-mots',
      label: {
        fr: 'Le résumé est écrit avec tes mots, sans phrase recopiée.',
        es: 'El resumen está escrito con tus palabras, sin oraciones copiadas.',
      },
    },
    {
      id: 'fidele',
      label: {
        fr: 'Le résumé n’ajoute rien au texte et ne donne pas ton avis.',
        es: 'El resumen no agrega nada al texto ni da tu opinión.',
      },
    },
    {
      id: 'present',
      label: {
        fr: 'Le résumé est écrit au présent.',
        es: 'El resumen está escrito en presente.',
      },
    },
  ],
  examples: [
    {
      fr: 'Au début, un jeune berger vit seul avec son troupeau dans la montagne.',
      es: 'Al comienzo, un joven pastor vive solo con su rebaño en la montaña.',
    },
    {
      fr: 'Malgré la tempête, il retrouve le chemin du village grâce à son chien.',
      es: 'A pesar de la tormenta, encuentra el camino al pueblo gracias a su perro.',
    },
  ],
}
