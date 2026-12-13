import type { Experiment } from '@/lib/experiments/schema'

export const BALANCE_A_PIECES: Experiment = {
  slug: 'balance-a-pieces',
  title: {
    fr: 'Une balance avec une règle et des pièces',
    es: 'Una balanza con una regla y monedas',
  },
  theme: 'objets',
  level: 'cm2',
  minutes: 20,
  optional: false,
  adult: false,
  question: {
    fr: 'Comment une seule pièce peut-elle faire contrepoids à deux pièces ?',
    es: '¿Cómo puede una sola moneda equilibrar dos monedas?',
  },
  material: [
    {
      item: { fr: 'une règle plate de 30 cm', es: 'una regla plana de 30 cm' },
      alternative: {
        fr: 'une baguette plate bien droite, avec des marques tous les centimètres',
        es: 'una varilla plana bien recta, con marcas cada centímetro',
      },
    },
    {
      item: { fr: 'un crayon rond', es: 'un lápiz redondo' },
      alternative: { fr: 'un feutre rond', es: 'un marcador redondo' },
    },
    {
      item: {
        fr: '6 pièces de monnaie identiques',
        es: '6 monedas iguales',
      },
      alternative: {
        fr: '6 capsules de bouteille identiques',
        es: '6 tapitas de botella iguales',
      },
    },
    { item: { fr: 'une table plate', es: 'una mesa plana' } },
  ],
  safety: {
    fr: 'Lave-toi les mains après avoir manipulé les pièces. Ne mets jamais une pièce dans ta bouche.',
    es: 'Lávate las manos después de tocar las monedas. Nunca te metas una moneda en la boca.',
  },
  steps: [
    {
      fr: 'Pose le crayon sur la table. Pose la règle dessus, en croix, à la marque de 15 cm.',
      es: 'Pon el lápiz sobre la mesa. Coloca la regla encima, en cruz, en la marca de 15 cm.',
    },
    {
      fr: 'Déplace un peu la règle jusqu’à ce qu’elle reste à l’horizontale toute seule.',
      es: 'Mueve un poco la regla hasta que se quede horizontal sola.',
    },
    {
      fr: 'Pose 1 pièce à 10 cm du crayon à gauche, et 1 pièce à 10 cm à droite. Observe.',
      es: 'Pon 1 moneda a 10 cm del lápiz a la izquierda, y 1 moneda a 10 cm a la derecha. Observa.',
    },
    {
      fr: 'À gauche, empile 2 pièces à 5 cm du crayon. À droite, fais glisser 1 pièce jusqu’à retrouver l’équilibre.',
      es: 'A la izquierda, apila 2 monedas a 5 cm del lápiz. A la derecha, desliza 1 moneda hasta que vuelva el equilibrio.',
    },
    {
      fr: 'Mesure la distance entre cette pièce et le crayon.',
      es: 'Mide la distancia entre esa moneda y el lápiz.',
    },
    {
      fr: 'Recommence avec 3 pièces empilées à 4 cm, à gauche. Où faut-il placer 1 pièce à droite ?',
      es: 'Repite con 3 monedas apiladas a 4 cm, a la izquierda. ¿Dónde hay que poner 1 moneda a la derecha?',
    },
  ],
  predict: {
    fr: 'Pour équilibrer 2 pièces posées à 5 cm du crayon, où faudra-t-il mettre 1 seule pièce de l’autre côté ? Plus près, plus loin, ou à 5 cm aussi ?',
    es: 'Para equilibrar 2 monedas puestas a 5 cm del lápiz, ¿dónde habrá que poner 1 sola moneda del otro lado? ¿Más cerca, más lejos o también a 5 cm?',
  },
  observe: {
    fr: 'Pour chaque essai, note le nombre de pièces et leur distance au crayon, des deux côtés.',
    es: 'En cada prueba, anota el número de monedas y su distancia al lápiz, de los dos lados.',
  },
  table: {
    columns: [
      { fr: 'À gauche', es: 'A la izquierda' },
      {
        fr: 'À droite, 1 pièce à… cm',
        es: 'A la derecha, 1 moneda a… cm',
      },
    ],
    rows: [
      { fr: '1 pièce à 10 cm', es: '1 moneda a 10 cm' },
      { fr: '2 pièces à 5 cm', es: '2 monedas a 5 cm' },
      { fr: '3 pièces à 4 cm', es: '3 monedas a 4 cm' },
    ],
  },
  explanation: {
    fr: 'La règle posée sur le crayon est un **levier**. Le crayon est le **point d’appui** : la règle tourne autour de lui.\n\nPlus une pièce est loin du crayon, plus elle fait pencher la règle. 2 pièces à 5 cm font pencher la règle autant que 1 pièce à 10 cm. En effet, 2 × 5 = 10 et 1 × 10 = 10.\n\nMultiplie le nombre de pièces par leur distance au crayon. La règle est en équilibre quand ce résultat est le même des deux côtés. Ainsi, 3 pièces à 4 cm s’équilibrent avec 1 pièce à 12 cm.',
    es: 'La regla sobre el lápiz es una **palanca**. El lápiz es el **punto de apoyo**: la regla gira alrededor de él.\n\nCuanto más lejos del lápiz está una moneda, más inclina la regla. 2 monedas a 5 cm inclinan la regla tanto como 1 moneda a 10 cm. En efecto, 2 × 5 = 10 y 1 × 10 = 10.\n\nMultiplica el número de monedas por su distancia al lápiz. La regla está en equilibrio cuando ese resultado es igual de los dos lados. Así, 3 monedas a 4 cm se equilibran con 1 moneda a 12 cm.',
  },
  misconception: {
    fr: '« Pour équilibrer, il faut le même nombre de pièces de chaque côté. » La distance au point d’appui compte aussi. Une pièce loin du crayon fait autant pencher la règle que plusieurs pièces proches.',
    es: '«Para equilibrar, se necesita el mismo número de monedas de cada lado». La distancia al punto de apoyo también cuenta. Una moneda lejos del lápiz inclina la regla tanto como varias monedas cerca.',
  },
  further: {
    fr: 'Sur une balançoire à bascule, comment un enfant léger peut-il soulever un adulte ? Essaie aussi 4 pièces à 3 cm d’un côté : où places-tu 1 pièce de l’autre côté ?',
    es: 'En un subibaja, ¿cómo puede un niño liviano levantar a un adulto? Prueba también 4 monedas a 3 cm de un lado: ¿dónde pones 1 moneda del otro lado?',
  },
  scene: {
    ground: 'table',
    before: {
      fr: 'Une règle posée sur un crayon. À gauche, 2 pièces à 5 cm du crayon ; à droite, 1 pièce à 5 cm. La règle penche à gauche.',
      es: 'Una regla sobre un lápiz. A la izquierda, 2 monedas a 5 cm del lápiz; a la derecha, 1 moneda a 5 cm. La regla se inclina a la izquierda.',
    },
    after: {
      fr: 'La pièce de droite a glissé jusqu’à 10 cm du crayon : la règle est à l’horizontale.',
      es: 'La moneda de la derecha se deslizó hasta 10 cm del lápiz: la regla está horizontal.',
    },
    parts: [
      {
        kind: 'balance',
        x: 160,
        y: 160,
        left: { count: 2, at: 5 },
        right: { count: 1, at: 5 },
        tilt: -8,
        phase: 'avant',
      },
      {
        kind: 'balance',
        x: 160,
        y: 160,
        left: { count: 2, at: 5 },
        right: { count: 1, at: 10 },
        phase: 'apres',
      },
      {
        kind: 'arrow',
        x: 206,
        y: 134,
        dx: 34,
        dy: 0,
        tone: 'accent',
        phase: 'apres',
      },
      {
        kind: 'label',
        x: 120,
        y: 190,
        text: '5 cm',
      },
      {
        kind: 'label',
        x: 200,
        y: 190,
        text: '5 cm',
        phase: 'avant',
      },
      {
        kind: 'label',
        x: 240,
        y: 190,
        text: '10 cm',
        tone: 'accent',
        phase: 'apres',
      },
      {
        kind: 'label',
        x: 160,
        y: 116,
        text: { fr: 'point d’appui', es: 'punto de apoyo' },
      },
      { kind: 'arrow', x: 160, y: 122, dx: 0, dy: 30 },
    ],
  },
}
