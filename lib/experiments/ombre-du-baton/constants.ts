import type { Experiment } from '@/lib/experiments/schema'

export const OMBRE_DU_BATON: Experiment = {
  slug: 'ombre-du-baton',
  title: {
    fr: 'L’ombre d’un bâton au fil de la journée',
    es: 'La sombra de un palo a lo largo del día',
  },
  theme: 'terre',
  level: '6e',
  minutes: 20,
  wait: {
    fr: 'sur une journée de soleil, 2 minutes par heure',
    es: 'durante un día de sol, 2 minutos cada hora',
  },
  optional: false,
  adult: false,
  question: {
    fr: 'Comment l’ombre d’un bâton planté au soleil change-t-elle entre le matin et le soir ?',
    es: '¿Cómo cambia la sombra de un palo clavado al sol entre la mañana y la tarde?',
  },
  material: [
    {
      item: {
        fr: 'un bâton droit d’environ 30 cm',
        es: 'un palo recto de unos 30 cm',
      },
      alternative: {
        fr: 'un crayon planté dans une boule de pâte à modeler',
        es: 'un lápiz clavado en una bola de plastilina',
      },
    },
    {
      item: {
        fr: 'un coin de sol plat, au soleil toute la journée',
        es: 'un rincón de suelo plano, al sol todo el día',
      },
      alternative: {
        fr: 'une grande feuille de carton posée au sol',
        es: 'una hoja grande de cartón en el suelo',
      },
    },
    {
      item: {
        fr: 'des petits cailloux pour marquer',
        es: 'piedritas para marcar',
      },
      alternative: { fr: 'une craie', es: 'una tiza' },
    },
    {
      item: {
        fr: 'une règle ou un mètre',
        es: 'una regla o una cinta métrica',
      },
    },
    {
      item: { fr: 'une montre ou un téléphone', es: 'un reloj o un celular' },
    },
  ],
  safety: {
    fr: 'Ne regarde jamais le Soleil, même un instant : il peut abîmer tes yeux. Porte un chapeau et bois de l’eau.',
    es: 'Nunca mires el Sol, ni un instante: puede dañar tus ojos. Usa sombrero y toma agua.',
  },
  steps: [
    {
      fr: 'Le matin, vers 8 heures, plante le bâton bien droit dans un endroit au soleil.',
      es: 'En la mañana, hacia las 8, clava el palo bien derecho en un lugar con sol.',
    },
    {
      fr: 'Pose un caillou au bout de l’ombre. Note l’heure.',
      es: 'Pon una piedrita en la punta de la sombra. Anota la hora.',
    },
    {
      fr: 'Mesure la longueur de l’ombre, du pied du bâton jusqu’au caillou.',
      es: 'Mide el largo de la sombra, desde el pie del palo hasta la piedrita.',
    },
    {
      fr: 'Recommence toutes les heures, ou au moins à 10 h, 12 h, 14 h et 16 h.',
      es: 'Repite cada hora, o por lo menos a las 10, 12, 14 y 16 horas.',
    },
    {
      fr: 'Ne déplace pas le bâton de toute la journée.',
      es: 'No muevas el palo en todo el día.',
    },
    {
      fr: 'Le soir, regarde la ligne dessinée par tous les cailloux.',
      es: 'En la tarde, mira la línea que dibujan todas las piedritas.',
    },
  ],
  predict: {
    fr: 'À quel moment l’ombre sera-t-elle la plus courte ? Restera-t-elle du même côté du bâton toute la journée ?',
    es: '¿En qué momento la sombra será la más corta? ¿Se quedará del mismo lado del palo todo el día?',
  },
  observe: {
    fr: 'Pour chaque heure, note la longueur de l’ombre et la direction où elle pointe.',
    es: 'Para cada hora, anota el largo de la sombra y la dirección hacia donde apunta.',
  },
  table: {
    columns: [
      { fr: 'Heure', es: 'Hora' },
      { fr: 'Longueur de l’ombre (cm)', es: 'Largo de la sombra (cm)' },
      { fr: 'Direction', es: 'Dirección' },
    ],
    rows: ['8 h', '10 h', '12 h', '14 h', '16 h'],
  },
  explanation: {
    fr: 'Le bâton arrête la lumière du Soleil. Son ombre se forme donc du côté opposé au Soleil. Quand le Soleil change de place dans le ciel, l’ombre tourne autour du bâton.\n\nLe matin, le Soleil est bas, vers l’est : l’ombre est longue et pointe vers l’ouest. Vers le milieu de la journée, il est au plus haut : l’ombre est la plus courte. Le soir, il est bas vers l’ouest, et l’ombre s’allonge vers l’est.\n\nLa Terre tourne sur elle-même en un jour. Ce mouvement nous donne l’impression que le Soleil traverse le ciel.\n\nDans les pays tropicaux, l’ombre du milieu de la journée devient presque nulle à certaines périodes de l’année. Selon le mois, elle ne pointe pas toujours du même côté.',
    es: 'El palo detiene la luz del Sol. Por eso su sombra se forma del lado opuesto al Sol. Cuando el Sol cambia de lugar en el cielo, la sombra gira alrededor del palo.\n\nEn la mañana, el Sol está bajo, hacia el este: la sombra es larga y apunta hacia el oeste. Hacia el mediodía está en lo más alto: la sombra es la más corta. En la tarde, está bajo hacia el oeste y la sombra se alarga hacia el este.\n\nLa Tierra gira sobre sí misma en un día. Ese movimiento nos da la impresión de que el Sol cruza el cielo.\n\nEn los países tropicales, la sombra del mediodía casi desaparece en ciertas épocas del año. Según el mes, no apunta siempre hacia el mismo lado.',
  },
  misconception: {
    fr: '« Le Soleil tourne autour de la Terre en une journée. » Il semble se déplacer dans le ciel. En réalité, c’est la Terre qui tourne sur elle-même, et nous avec elle.',
    es: '«El Sol gira alrededor de la Tierra en un día». Parece moverse por el cielo. En realidad, es la Tierra la que gira sobre sí misma, y nosotros con ella.',
  },
  further: {
    fr: 'Refais la même chose dans 3 mois, aux mêmes heures. L’ombre du milieu de la journée a-t-elle la même longueur ?',
    es: 'Repite lo mismo dentro de 3 meses, a las mismas horas. ¿La sombra del mediodía tiene el mismo largo?',
  },
  lab: {
    id: 'earth-sun',
    name: { fr: 'La Terre et le Soleil', es: 'La Tierra y el Sol' },
  },
  scene: {
    ground: 'sol',
    before: {
      fr: 'Le matin : le Soleil est bas à l’est, et l’ombre du bâton est longue, tournée vers l’ouest.',
      es: 'En la mañana: el Sol está bajo al este, y la sombra del palo es larga, hacia el oeste.',
    },
    after: {
      fr: 'Le Soleil a traversé le ciel. Les cailloux marquent les ombres de la journée : longues le matin et le soir, courtes au milieu du jour.',
      es: 'El Sol cruzó el cielo. Las piedritas marcan las sombras del día: largas en la mañana y en la tarde, cortas al mediodía.',
    },
    parts: [
      { kind: 'sun', x: 50, y: 112, scale: 0.8, phase: 'avant' },
      {
        kind: 'sun',
        x: 160,
        y: 34,
        scale: 0.8,
        travel: { dx: 140, rise: 96 },
        phase: 'apres',
      },
      {
        kind: 'stick',
        x: 160,
        y: 172,
        shadow: 104,
        angle: 0,
        phase: 'avant',
      },
      {
        kind: 'stick',
        x: 160,
        y: 172,
        shadow: 18,
        angle: 90,
        traces: true,
        phase: 'apres',
      },
      {
        kind: 'label',
        x: 14,
        y: 192,
        text: { fr: 'est', es: 'este' },
        anchor: 'start',
      },
      {
        kind: 'label',
        x: 306,
        y: 192,
        text: { fr: 'ouest', es: 'oeste' },
        anchor: 'end',
      },
      {
        kind: 'label',
        x: 50,
        y: 140,
        text: { fr: 'matin', es: 'mañana' },
        tone: 'soleil',
        phase: 'avant',
      },
      {
        kind: 'label',
        x: 214,
        y: 186,
        text: { fr: 'ombre', es: 'sombra' },
        phase: 'avant',
      },
      {
        kind: 'label',
        x: 184,
        y: 36,
        text: { fr: 'milieu du jour', es: 'mediodía' },
        anchor: 'start',
        tone: 'soleil',
        phase: 'apres',
      },
    ],
  },
}
