import type { Experiment } from '@/lib/experiments/schema'

export const REBOND_DE_LA_BALLE: Experiment = {
  slug: 'rebond-de-la-balle',
  title: {
    fr: 'Jusqu’où remonte une balle ?',
    es: '¿Hasta dónde sube una pelota?',
  },
  theme: 'energie',
  level: '6e',
  minutes: 20,
  optional: false,
  adult: false,
  question: {
    fr: 'Une balle lâchée sans élan peut-elle remonter plus haut que l’endroit d’où elle est partie ?',
    es: 'Una pelota que se suelta sin impulso, ¿puede subir más alto que el lugar desde donde salió?',
  },
  material: [
    {
      item: { fr: 'une balle qui rebondit', es: 'una pelota que rebote' },
      alternative: {
        fr: 'n’importe quelle balle, même peu rebondissante',
        es: 'cualquier pelota, aunque rebote poco',
      },
    },
    {
      item: {
        fr: 'un mètre ruban ou une règle',
        es: 'una cinta métrica o una regla',
      },
      alternative: {
        fr: 'une ficelle d’un mètre avec un nœud tous les 10 cm',
        es: 'un cordón de un metro con un nudo cada 10 cm',
      },
    },
    {
      item: {
        fr: 'un mur et un sol dur',
        es: 'una pared y un piso duro',
      },
    },
    {
      item: {
        fr: 'un morceau de ruban adhésif',
        es: 'un pedazo de cinta adhesiva',
      },
      alternative: {
        fr: 'une craie, sur un mur dehors',
        es: 'una tiza, en una pared de afuera',
      },
    },
    {
      item: {
        fr: 'une autre personne pour regarder',
        es: 'otra persona para mirar',
      },
      alternative: {
        fr: 'un téléphone qui filme au ralenti',
        es: 'un celular que grabe en cámara lenta',
      },
    },
  ],
  safety: {
    fr: 'Joue loin des fenêtres et des objets fragiles. Lâche la balle sans la lancer.',
    es: 'Juega lejos de las ventanas y de los objetos frágiles. Suelta la pelota sin lanzarla.',
  },
  steps: [
    {
      fr: 'Colle le ruban sur le mur, à 1 mètre du sol. C’est la hauteur de départ.',
      es: 'Pega la cinta en la pared, a 1 metro del piso. Es la altura de salida.',
    },
    {
      fr: 'Tiens la balle contre le mur, le bas de la balle au niveau du ruban.',
      es: 'Sostén la pelota contra la pared, con la parte de abajo a la altura de la cinta.',
    },
    {
      fr: 'Ouvre la main sans pousser la balle.',
      es: 'Abre la mano sin empujar la pelota.',
    },
    {
      fr: 'Ton aide regarde, les yeux à la bonne hauteur, le point le plus haut du premier rebond.',
      es: 'Tu ayudante mira, con los ojos a la altura correcta, el punto más alto del primer rebote.',
    },
    {
      fr: 'Mesure cette hauteur. Recommence 3 fois et garde la valeur du milieu.',
      es: 'Mide esa altura. Repite 3 veces y quédate con el valor del medio.',
    },
    {
      fr: 'Recommence sur un autre sol : herbe, terre ou tapis.',
      es: 'Repite sobre otro piso: pasto, tierra o alfombra.',
    },
  ],
  predict: {
    fr: 'Après le premier rebond, la balle remontera-t-elle à 1 mètre, plus haut ou moins haut ? Et sur l’herbe ?',
    es: 'Después del primer rebote, ¿la pelota subirá a 1 metro, más alto o menos alto? ¿Y sobre el pasto?',
  },
  observe: {
    fr: 'Mesure la hauteur du premier rebond sur chaque sol. Compare-la avec la hauteur de départ.',
    es: 'Mide la altura del primer rebote en cada piso. Compárala con la altura de salida.',
  },
  table: {
    columns: [
      { fr: 'Sol', es: 'Piso' },
      { fr: 'Hauteur de départ', es: 'Altura de salida' },
      { fr: 'Hauteur du rebond', es: 'Altura del rebote' },
    ],
    rows: [
      { fr: 'Carrelage ou ciment', es: 'Baldosa o cemento' },
      { fr: 'Herbe ou terre', es: 'Pasto o tierra' },
      { fr: 'Tapis', es: 'Alfombra' },
    ],
  },
  explanation: {
    fr: 'En haut, la balle immobile possède une **énergie de position** : elle est en hauteur et peut tomber. Pendant la chute, cette énergie se change en **énergie de mouvement** : la balle va de plus en plus vite.\n\nAu choc, la balle s’écrase un peu, reprend sa forme et repart vers le haut. Mais une partie de l’énergie s’en va : un peu de chaleur, le bruit du choc, le sol qui bouge.\n\nIl reste donc moins d’énergie pour remonter, et la balle remonte moins haut. Un sol mou absorbe davantage d’énergie : la balle remonte encore moins haut.',
    es: 'Arriba, la pelota quieta tiene **energía de posición**: está en alto y puede caer. Durante la caída, esa energía se convierte en **energía de movimiento**: la pelota va cada vez más rápido.\n\nEn el choque, la pelota se aplasta un poco, recupera su forma y vuelve a subir. Pero una parte de la energía se va: un poco de calor, el ruido del golpe, el piso que se mueve.\n\nQueda entonces menos energía para subir, y la pelota sube menos alto. Un piso blando absorbe más energía: la pelota sube todavía menos.',
  },
  misconception: {
    fr: '« Une balle très rebondissante peut remonter plus haut que sa hauteur de départ. » Sans élan, c’est impossible : à chaque choc, une partie de l’énergie s’en va. Pour monter plus haut, la balle doit être lancée, c’est-à-dire recevoir de l’énergie.',
    es: '«Una pelota que rebota mucho puede subir más alto que su altura de salida». Sin impulso es imposible: en cada choque se va una parte de la energía. Para subir más alto, hay que lanzar la pelota, es decir, darle energía.',
  },
  further: {
    fr: 'Laisse la balle rebondir jusqu’à ce qu’elle s’arrête. Compte les rebonds. Que deviennent les hauteurs, d’un rebond à l’autre ?',
    es: 'Deja que la pelota rebote hasta que se detenga. Cuenta los rebotes. ¿Qué pasa con las alturas de un rebote al siguiente?',
  },
  lab: {
    id: 'energy-chain',
    name: { fr: 'La chaîne d’énergie', es: 'La cadena de energía' },
  },
  scene: {
    ground: 'sol',
    before: {
      fr: 'Une balle tenue à 1 mètre du sol, contre un mur, à côté d’une règle debout.',
      es: 'Una pelota sostenida a 1 metro del piso, contra una pared, al lado de una regla de pie.',
    },
    after: {
      fr: 'La balle est tombée, a touché le sol et est remontée moins haut que son point de départ.',
      es: 'La pelota cayó, tocó el piso y volvió a subir menos alto que su punto de salida.',
    },
    parts: [
      { kind: 'ruler', x: 60, y: 172, length: 140, vertical: true },
      {
        kind: 'arrow',
        x: 60,
        y: 32,
        dx: 230,
        dy: 0,
        head: false,
        dashed: true,
      },
      { kind: 'ball', x: 110, y: 22, r: 10, ink: 'ruby' },
      {
        kind: 'arrow',
        x: 110,
        y: 38,
        dx: 8,
        dy: 120,
        bend: -6,
        tone: 'accent',
        phase: 'apres',
      },
      {
        kind: 'arrow',
        x: 128,
        y: 160,
        dx: 46,
        dy: -74,
        bend: -14,
        tone: 'accent',
        phase: 'apres',
      },
      {
        kind: 'ball',
        x: 186,
        y: 70,
        r: 10,
        ink: 'ruby',
        phase: 'apres',
      },
      {
        kind: 'label',
        x: 52,
        y: 36,
        text: '1 m',
        anchor: 'end',
      },
      {
        kind: 'label',
        x: 128,
        y: 26,
        text: { fr: 'départ', es: 'salida' },
        anchor: 'start',
      },
      {
        kind: 'label',
        x: 204,
        y: 74,
        text: { fr: 'premier rebond', es: 'primer rebote' },
        anchor: 'start',
        tone: 'accent',
        phase: 'apres',
      },
    ],
  },
}
