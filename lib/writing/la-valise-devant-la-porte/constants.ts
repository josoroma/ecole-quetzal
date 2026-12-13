import type { WritingSubject } from '@/lib/writing/schema'

export const WRITING_LA_VALISE_DEVANT_LA_PORTE: WritingSubject = {
  slug: 'la-valise-devant-la-porte',
  title: {
    fr: 'La valise devant la porte',
    es: 'La maleta frente a la puerta',
  },
  level: 'cm2',
  genre: 'recit',
  instruction: {
    fr: 'Un soir, en rentrant chez lui, un enfant trouve devant sa porte une valise que personne ne connaît. Raconte cette histoire au passé, jusqu’au moment où l’on apprend à qui est la valise.',
    es: 'Una tarde, al volver a su casa, un niño encuentra frente a la puerta una maleta que nadie conoce. Cuenta esta historia en pasado, hasta el momento en que se sabe de quién es la maleta.',
  },
  length: { min: 120, max: 180 },
  ideas: [
    {
      fr: 'À quoi ressemble la valise : sa couleur, sa taille, ses étiquettes ?',
      es: '¿Cómo es la maleta: su color, su tamaño, sus etiquetas?',
    },
    {
      fr: 'Que fait le personnage en premier : il l’ouvre, il appelle quelqu’un, il attend ?',
      es: '¿Qué hace primero el personaje: la abre, llama a alguien, espera?',
    },
    {
      fr: 'Qu’est-ce qui complique les choses ?',
      es: '¿Qué complica las cosas?',
    },
    {
      fr: 'À qui est la valise, et comment l’apprend-on ?',
      es: '¿De quién es la maleta y cómo se sabe?',
    },
    {
      fr: 'Que ressent le personnage à la fin ?',
      es: '¿Qué siente el personaje al final?',
    },
  ],
  words: [
    {
      label: {
        fr: 'Pour faire avancer le récit',
        es: 'Para hacer avanzar el relato',
      },
      words: [
        { fr: 'soudain', es: 'de repente' },
        { fr: 'à ce moment-là', es: 'en ese momento' },
        { fr: 'peu après', es: 'poco después' },
        { fr: 'tout à coup', es: 'de pronto' },
        { fr: 'le lendemain', es: 'al día siguiente' },
        { fr: 'finalement', es: 'finalmente' },
      ],
    },
    {
      label: { fr: 'Des verbes précis', es: 'Verbos precisos' },
      words: [
        { fr: 'apercevoir', es: 'divisar' },
        { fr: 's’approcher', es: 'acercarse' },
        { fr: 'soulever', es: 'levantar' },
        { fr: 'hésiter', es: 'dudar' },
        { fr: 'frapper à la porte', es: 'tocar la puerta' },
        { fr: 'reconnaître', es: 'reconocer' },
      ],
    },
    {
      label: {
        fr: 'Pour dire ce que l’on ressent',
        es: 'Para decir lo que se siente',
      },
      words: [
        { fr: 'intrigué', es: 'intrigado' },
        { fr: 'inquiet', es: 'inquieto' },
        { fr: 'soulagé', es: 'aliviado' },
        { fr: 'le cœur battant', es: 'con el corazón latiendo fuerte' },
      ],
    },
  ],
  plan: [
    {
      title: { fr: 'La situation de départ', es: 'La situación inicial' },
      hint: {
        fr: 'Dis qui est le personnage, où il est et à quel moment. Deux ou trois phrases.',
        es: 'Di quién es el personaje, dónde está y en qué momento. Dos o tres oraciones.',
      },
    },
    {
      title: { fr: 'La découverte', es: 'El descubrimiento' },
      hint: {
        fr: 'Montre la valise comme si le lecteur la voyait.',
        es: 'Muestra la maleta como si el lector la viera.',
      },
    },
    {
      title: {
        fr: 'Le problème et ce que le personnage essaie',
        es: 'El problema y lo que intenta el personaje',
      },
      hint: {
        fr: 'Une action par phrase. Ajoute ce que le personnage pense.',
        es: 'Una acción por oración. Añade lo que piensa el personaje.',
      },
    },
    {
      title: { fr: 'La fin', es: 'El final' },
      hint: {
        fr: 'Le lecteur apprend à qui est la valise. Termine par ce que ressent le personnage.',
        es: 'El lector se entera de quién es la maleta. Termina con lo que siente el personaje.',
      },
    },
  ],
  criteria: [
    {
      id: 'debut',
      label: {
        fr: 'Le début dit qui, où et quand.',
        es: 'El comienzo dice quién, dónde y cuándo.',
      },
    },
    {
      id: 'probleme',
      label: {
        fr: 'Un problème arrive, et le personnage essaie quelque chose.',
        es: 'Aparece un problema y el personaje intenta algo.',
      },
    },
    {
      id: 'fin',
      label: {
        fr: 'La fin dit à qui est la valise.',
        es: 'El final dice de quién es la maleta.',
      },
    },
    {
      id: 'passe',
      label: {
        fr: 'Le récit reste au passé du début à la fin.',
        es: 'El relato se mantiene en pasado de principio a fin.',
      },
    },
    {
      id: 'liens',
      label: {
        fr: 'Au moins trois mots relient les moments (soudain, peu après, finalement…).',
        es: 'Al menos tres palabras enlazan los momentos (soudain, peu après, finalement…).',
      },
    },
    {
      id: 'phrases',
      label: {
        fr: 'Chaque phrase commence par une majuscule et finit par un point.',
        es: 'Cada oración empieza con mayúscula y termina con punto.',
      },
    },
  ],
  examples: [
    {
      fr: 'Elle était posée là, bien droite, comme si elle attendait quelqu’un.',
      es: 'Estaba ahí, bien derecha, como si esperara a alguien.',
    },
    {
      fr: 'Karim fit un pas, puis deux, sans quitter la poignée des yeux.',
      es: 'Karim dio un paso, luego dos, sin apartar los ojos de la manija.',
    },
  ],
}
