import type { WritingSubject } from '@/lib/writing/schema'

export const WRITING_LA_REGLE_DU_JEU: WritingSubject = {
  slug: 'la-regle-du-jeu',
  title: { fr: 'La règle du jeu', es: 'Las reglas del juego' },
  level: '6e',
  genre: 'consignes',
  instruction: {
    fr: 'Choisis un jeu que tu connais bien : un jeu de cour, de cartes, de dés ou de ballon. Écris sa règle pour quelqu’un qui n’y a jamais joué.',
    es: 'Elige un juego que conozcas bien: un juego de patio, de cartas, de dados o de pelota. Escribe en francés sus reglas para alguien que nunca lo ha jugado.',
  },
  length: { min: 100, max: 180 },
  ideas: [
    {
      fr: 'Comment s’appelle le jeu, et combien faut-il de joueurs ?',
      es: '¿Cómo se llama el juego y cuántos jugadores hacen falta?',
    },
    {
      fr: 'De quel matériel a-t-on besoin ?',
      es: '¿Qué materiales se necesitan?',
    },
    {
      fr: 'Quel est le but du jeu : comment gagne-t-on ?',
      es: '¿Cuál es el objetivo del juego: cómo se gana?',
    },
    {
      fr: 'Que se passe-t-il au premier tour ? Et ensuite ?',
      es: '¿Qué pasa en la primera ronda? ¿Y después?',
    },
    {
      fr: 'Qu’est-ce qui est interdit ? Que se passe-t-il en cas d’égalité ?',
      es: '¿Qué está prohibido? ¿Qué pasa si hay empate?',
    },
  ],
  words: [
    {
      label: { fr: 'Le jeu', es: 'El juego' },
      words: [
        { fr: 'un joueur, une joueuse', es: 'un jugador, una jugadora' },
        { fr: 'une équipe', es: 'un equipo' },
        { fr: 'le tour', es: 'el turno' },
        { fr: 'marquer un point', es: 'ganar un punto' },
        { fr: 'le gagnant', es: 'el ganador' },
        { fr: 'un dé', es: 'un dado' },
      ],
    },
    {
      label: { fr: 'Les verbes de consigne', es: 'Los verbos de instrucción' },
      words: [
        { fr: 'placer', es: 'colocar' },
        { fr: 'lancer', es: 'lanzar' },
        { fr: 'piocher une carte', es: 'tomar una carta del mazo' },
        { fr: 'passer son tour', es: 'pasar el turno' },
        { fr: 'éliminer', es: 'eliminar' },
        { fr: 'compter', es: 'contar' },
      ],
    },
    {
      label: {
        fr: 'L’ordre et les conditions',
        es: 'El orden y las condiciones',
      },
      words: [
        { fr: 'd’abord', es: 'primero' },
        { fr: 'ensuite', es: 'luego' },
        { fr: 'chacun son tour', es: 'cada uno en su turno' },
        { fr: 'si', es: 'si' },
        { fr: 'dès que', es: 'en cuanto' },
        { fr: 'à la fin', es: 'al final' },
      ],
    },
  ],
  plan: [
    {
      title: { fr: 'Présenter le jeu', es: 'Presentar el juego' },
      hint: {
        fr: 'Le nom, le nombre de joueurs, la durée d’une partie.',
        es: 'El nombre, el número de jugadores, la duración de una partida.',
      },
    },
    {
      title: { fr: 'Le matériel', es: 'Los materiales' },
      hint: {
        fr: 'Une liste annoncée par deux-points, un objet par ligne.',
        es: 'Una lista anunciada con dos puntos, un objeto por línea.',
      },
    },
    {
      title: { fr: 'Le but du jeu', es: 'El objetivo del juego' },
      hint: {
        fr: 'Une phrase : comment gagne-t-on ?',
        es: 'Una oración: ¿cómo se gana?',
      },
    },
    {
      title: { fr: 'Le déroulement', es: 'El desarrollo' },
      hint: {
        fr: 'Les étapes dans l’ordre, toutes au présent ou toutes à l’impératif.',
        es: 'Los pasos en orden, todos en presente o todos en imperativo.',
      },
    },
    {
      title: { fr: 'Les cas particuliers', es: 'Los casos especiales' },
      hint: {
        fr: 'Ce qui se passe si… : une égalité, une faute, un joueur éliminé.',
        es: 'Lo que pasa si…: un empate, una falta, un jugador eliminado.',
      },
    },
  ],
  criteria: [
    {
      id: 'but',
      label: {
        fr: 'Le but du jeu est dit avant le déroulement.',
        es: 'El objetivo del juego se dice antes del desarrollo.',
      },
    },
    {
      id: 'materiel',
      label: {
        fr: 'Tout le matériel est donné, sous forme de liste.',
        es: 'Aparecen todos los materiales, en forma de lista.',
      },
    },
    {
      id: 'ordre',
      label: {
        fr: 'Les étapes suivent l’ordre du jeu, avec des mots comme « d’abord » et « ensuite ».',
        es: 'Los pasos siguen el orden del juego, con palabras como « d’abord » y « ensuite ».',
      },
    },
    {
      id: 'mode',
      label: {
        fr: 'Les consignes sont écrites d’une seule façon : toutes au présent, ou toutes à l’impératif.',
        es: 'Las instrucciones están escritas de una sola forma: todas en presente o todas en imperativo.',
      },
    },
    {
      id: 'cas',
      label: {
        fr: 'Au moins un cas particulier est prévu : égalité, faute…',
        es: 'Se prevé al menos un caso especial: empate, falta…',
      },
    },
    {
      id: 'essai',
      label: {
        fr: 'Quelqu’un qui lit la règle peut jouer sans poser de question.',
        es: 'Alguien que lee las reglas puede jugar sin hacer preguntas.',
      },
    },
  ],
  examples: [
    {
      fr: 'Chaque joueur lance le dé à son tour : celui qui fait le plus grand nombre commence.',
      es: 'Cada jugador lanza el dado en su turno: quien saque el número más alto empieza.',
    },
    {
      fr: 'Si deux joueurs ont le même nombre de points, ils jouent un dernier tour.',
      es: 'Si dos jugadores tienen el mismo número de puntos, juegan una última ronda.',
    },
  ],
}
