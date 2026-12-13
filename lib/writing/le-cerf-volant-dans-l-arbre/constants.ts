import type { WritingSubject } from '@/lib/writing/schema'

export const WRITING_LE_CERF_VOLANT_DANS_L_ARBRE: WritingSubject = {
  slug: 'le-cerf-volant-dans-l-arbre',
  title: {
    fr: 'Le cerf-volant dans l’arbre',
    es: 'La cometa en el árbol',
  },
  level: 'cm2',
  genre: 'dialogue',
  instruction: {
    fr: 'Le cerf-volant de deux amis reste coincé en haut d’un arbre. Écris leur dialogue : ils ne sont pas d’accord sur la façon de le récupérer, puis ils trouvent une solution.',
    es: 'La cometa de dos amigos queda atrapada en lo alto de un árbol. Escribe su diálogo: no están de acuerdo sobre cómo recuperarla y luego encuentran una solución.',
  },
  length: { min: 100, max: 150 },
  ideas: [
    {
      fr: 'Comment s’appellent les deux amis ? L’un est-il calme, l’autre pressé ?',
      es: '¿Cómo se llaman los dos amigos? ¿Uno es tranquilo y el otro impaciente?',
    },
    {
      fr: 'Que propose le premier ? Pourquoi l’autre n’est-il pas d’accord ?',
      es: '¿Qué propone el primero? ¿Por qué el otro no está de acuerdo?',
    },
    {
      fr: 'Qui ou quoi pourrait les aider : un voisin, un bâton, une échelle ?',
      es: '¿Quién o qué podría ayudarlos: un vecino, un palo, una escalera?',
    },
    {
      fr: 'Que font les deux amis pendant qu’ils parlent ?',
      es: '¿Qué hacen los dos amigos mientras hablan?',
    },
    {
      fr: 'Comment la discussion se termine-t-elle ?',
      es: '¿Cómo termina la conversación?',
    },
  ],
  words: [
    {
      label: { fr: 'Verbes de parole', es: 'Verbos para introducir lo dicho' },
      words: [
        { fr: 'demander', es: 'preguntar' },
        { fr: 'répondre', es: 'responder' },
        { fr: 's’écrier', es: 'exclamar' },
        { fr: 'proposer', es: 'proponer' },
        { fr: 'protester', es: 'protestar' },
        { fr: 'soupirer', es: 'suspirar' },
        { fr: 'murmurer', es: 'murmurar' },
      ],
    },
    {
      label: {
        fr: 'La ponctuation du dialogue',
        es: 'La puntuación del diálogo',
      },
      words: [
        { fr: 'les guillemets « »', es: 'las comillas « »' },
        { fr: 'le tiret –', es: 'la raya –' },
        { fr: 'une réplique', es: 'una intervención en el diálogo' },
        { fr: 'une incise : « dit-il »', es: 'un inciso: « dijo él »' },
        { fr: 'aller à la ligne', es: 'cambiar de línea' },
      ],
    },
    {
      label: { fr: 'L’arbre et le cerf-volant', es: 'El árbol y la cometa' },
      words: [
        { fr: 'une branche', es: 'una rama' },
        { fr: 'le tronc', es: 'el tronco' },
        { fr: 'la ficelle', es: 'el hilo' },
        { fr: 'grimper', es: 'trepar' },
        { fr: 'secouer', es: 'sacudir' },
        { fr: 'une échelle', es: 'una escalera de mano' },
      ],
    },
  ],
  plan: [
    {
      title: { fr: 'La situation', es: 'La situación' },
      hint: {
        fr: 'Deux phrases de récit : où sont les amis et ce qui vient d’arriver.',
        es: 'Dos oraciones de relato: dónde están los amigos y qué acaba de pasar.',
      },
    },
    {
      title: { fr: 'Le désaccord', es: 'El desacuerdo' },
      hint: {
        fr: 'Chacun propose une idée. Va à la ligne à chaque nouvelle réplique.',
        es: 'Cada uno propone una idea. Cambia de línea en cada nueva intervención.',
      },
    },
    {
      title: { fr: 'La solution', es: 'La solución' },
      hint: {
        fr: 'Les deux amis trouvent une idée ensemble, ou quelqu’un les aide.',
        es: 'Los dos amigos encuentran una idea juntos, o alguien los ayuda.',
      },
    },
    {
      title: { fr: 'La fin', es: 'El final' },
      hint: {
        fr: 'Une phrase de récit pour dire ce que devient le cerf-volant.',
        es: 'Una oración de relato para decir qué pasa con la cometa.',
      },
    },
  ],
  criteria: [
    {
      id: 'situation',
      label: {
        fr: 'Le début dit qui parle, où, et ce qui s’est passé.',
        es: 'El comienzo dice quién habla, dónde y qué pasó.',
      },
    },
    {
      id: 'desaccord',
      label: {
        fr: 'Les deux amis ne sont pas d’accord, puis ils trouvent une solution.',
        es: 'Los dos amigos no están de acuerdo y luego encuentran una solución.',
      },
    },
    {
      id: 'repliques',
      label: {
        fr: 'Chaque nouvelle réplique commence à la ligne, par un tiret.',
        es: 'Cada nueva intervención empieza en otra línea, con una raya.',
      },
    },
    {
      id: 'verbes',
      label: {
        fr: 'On trouve au moins quatre verbes de parole différents.',
        es: 'Aparecen al menos cuatro verbos diferentes para introducir lo dicho (demander, répondre…).',
      },
    },
    {
      id: 'incises',
      label: {
        fr: 'Dans une incise, le sujet est après le verbe : « proposa Malik », « répondit-elle ».',
        es: 'En un inciso, el sujeto va después del verbo: « proposa Malik », « répondit-elle ».',
      },
    },
    {
      id: 'ponctuation',
      label: {
        fr: 'Les questions finissent par un point d’interrogation.',
        es: 'Las preguntas terminan con signo de interrogación.',
      },
    },
  ],
  examples: [
    {
      fr: '– Si on secoue le tronc, il va tomber tout seul, proposa Malik.',
      es: '—Si sacudimos el tronco, se va a caer sola —propuso Malik.',
    },
    {
      fr: '– Et s’il se déchire dans les branches ? protesta Inès en croisant les bras.',
      es: '—¿Y si se rompe entre las ramas? —protestó Inès cruzando los brazos.',
    },
  ],
}
