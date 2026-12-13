import type { WritingSubject } from '@/lib/writing/schema'

export const WRITING_UN_TELEPHONE_A_ONZE_ANS: WritingSubject = {
  slug: 'un-telephone-a-onze-ans',
  title: {
    fr: 'Un téléphone à onze ans ?',
    es: '¿Un celular a los once años?',
  },
  level: '6e',
  genre: 'avis',
  instruction: {
    fr: 'Faut-il avoir son propre téléphone portable à onze ans ? Donne ton avis et défends-le avec au moins deux arguments, chacun appuyé par un exemple.',
    es: '¿Hay que tener un celular propio a los once años? Da tu opinión en francés y defiéndela con al menos dos argumentos, cada uno apoyado por un ejemplo.',
  },
  length: { min: 120, max: 200 },
  ideas: [
    {
      fr: 'Quelle est ta réponse, en une phrase ?',
      es: '¿Cuál es tu respuesta, en una oración?',
    },
    {
      fr: 'À quoi servirait ce téléphone : appeler, apprendre, jouer, se repérer ?',
      es: '¿Para qué serviría ese celular: llamar, aprender, jugar, orientarse?',
    },
    {
      fr: 'Quels problèmes pourrait-il poser : le temps passé devant l’écran, le sommeil, le prix ?',
      es: '¿Qué problemas podría causar: el tiempo frente a la pantalla, el sueño, el precio?',
    },
    {
      fr: 'Que pensent les adultes autour de toi ? Es-tu d’accord avec eux ?',
      es: '¿Qué piensan los adultos a tu alrededor? ¿Estás de acuerdo con ellos?',
    },
    {
      fr: 'Quel exemple tiré de ta vie, ou de celle d’un ami, montre ce que tu penses ?',
      es: '¿Qué ejemplo de tu vida, o de la de un amigo, muestra lo que piensas?',
    },
  ],
  words: [
    {
      label: { fr: 'Donner son avis', es: 'Dar la opinión' },
      words: [
        { fr: 'à mon avis', es: 'en mi opinión' },
        { fr: 'je pense que', es: 'pienso que' },
        { fr: 'selon moi', es: 'para mí' },
        { fr: 'je suis convaincu que', es: 'estoy convencido de que' },
        { fr: 'je ne suis pas d’accord', es: 'no estoy de acuerdo' },
      ],
    },
    {
      label: { fr: 'Relier les arguments', es: 'Unir los argumentos' },
      words: [
        { fr: 'd’abord', es: 'primero' },
        { fr: 'de plus', es: 'además' },
        { fr: 'par exemple', es: 'por ejemplo' },
        { fr: 'cependant', es: 'sin embargo' },
        { fr: 'enfin', es: 'por último' },
        { fr: 'c’est pourquoi', es: 'por eso' },
      ],
    },
    {
      label: { fr: 'Le sujet', es: 'El tema' },
      words: [
        { fr: 'un écran', es: 'una pantalla' },
        { fr: 'une application', es: 'una aplicación' },
        { fr: 'joindre quelqu’un', es: 'comunicarse con alguien' },
        { fr: 'la sécurité', es: 'la seguridad' },
        { fr: 'fixer des règles', es: 'poner reglas' },
      ],
    },
  ],
  plan: [
    {
      title: { fr: 'Mon avis', es: 'Mi opinión' },
      hint: {
        fr: 'Une phrase qui annonce clairement ta position.',
        es: 'Una oración que anuncia con claridad tu posición.',
      },
    },
    {
      title: { fr: 'Premier argument', es: 'Primer argumento' },
      hint: {
        fr: 'Un argument, puis un exemple qui le montre. Commence par « D’abord ».',
        es: 'Un argumento y luego un ejemplo que lo muestre. Empieza con « D’abord ».',
      },
    },
    {
      title: { fr: 'Deuxième argument', es: 'Segundo argumento' },
      hint: {
        fr: 'Un autre argument et son exemple. Commence par « De plus ».',
        es: 'Otro argumento y su ejemplo. Empieza con « De plus ».',
      },
    },
    {
      title: { fr: 'L’autre point de vue', es: 'El otro punto de vista' },
      hint: {
        fr: 'Dis ce que pense quelqu’un qui n’est pas d’accord, et réponds-lui.',
        es: 'Di lo que piensa alguien que no está de acuerdo y respóndele.',
      },
    },
    {
      title: { fr: 'Ma conclusion', es: 'Mi conclusión' },
      hint: {
        fr: 'Redis ton avis avec d’autres mots.',
        es: 'Repite tu opinión con otras palabras.',
      },
    },
  ],
  criteria: [
    {
      id: 'avis',
      label: {
        fr: 'L’avis est donné clairement dès le début.',
        es: 'La opinión se da con claridad desde el comienzo.',
      },
    },
    {
      id: 'arguments',
      label: {
        fr: 'Le texte donne au moins deux arguments différents.',
        es: 'El texto da al menos dos argumentos diferentes.',
      },
    },
    {
      id: 'exemples',
      label: {
        fr: 'Chaque argument est appuyé par un exemple.',
        es: 'Cada argumento está apoyado por un ejemplo.',
      },
    },
    {
      id: 'connecteurs',
      label: {
        fr: 'Des mots de liaison relient les arguments : d’abord, de plus, cependant…',
        es: 'Palabras de enlace unen los argumentos: d’abord, de plus, cependant…',
      },
    },
    {
      id: 'nuance',
      label: {
        fr: 'Le texte tient compte d’un avis contraire et lui répond.',
        es: 'El texto tiene en cuenta una opinión contraria y le responde.',
      },
    },
    {
      id: 'conclusion',
      label: {
        fr: 'La conclusion reprend l’avis sans recopier la première phrase.',
        es: 'La conclusión retoma la opinión sin copiar la primera oración.',
      },
    },
  ],
  examples: [
    {
      fr: 'À mon avis, un téléphone peut être utile à onze ans, à condition de fixer des règles avec ses parents.',
      es: 'En mi opinión, un celular puede ser útil a los once años, con la condición de poner reglas con los padres.',
    },
    {
      fr: 'Cependant, certains adultes pensent qu’un écran allumé le soir empêche de bien dormir.',
      es: 'Sin embargo, algunos adultos piensan que una pantalla encendida en la noche impide dormir bien.',
    },
  ],
}
