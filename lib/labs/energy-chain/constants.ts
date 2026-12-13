import type { L10n } from '@/lib/i18n/types'
import type {
  EnergyItem,
  EnergyItemId,
  EnergySituation,
  EnergySource,
  FormId,
  LinkId,
  LinkState,
  SourceId,
} from '@/lib/labs/energy-chain/types'

export const CHAIN_WIDTH = 360
export const CHAIN_HEIGHT = 214
export const TITLE_Y = 22
export const SLOT_XS = [8, 134, 260]
export const SLOT_Y = 38
export const SLOT_WIDTH = 92
export const SLOT_HEIGHT = 102
export const ICON_SIZE = 48
export const BADGE_GAP = 10
export const BADGE_HEIGHT = 22
export const LOSS_LENGTH = 36

export const LINK_IDS: LinkId[] = ['source', 'converter', 'useful']

export const FORM_IDS: FormId[] = ['electric', 'light', 'heat', 'motion']

export const SLOT_TONES: Record<LinkState, string> = {
  empty: 'fill-card stroke-foreground/30',
  right: 'fill-good/10 stroke-good',
  wrong: 'fill-bad/10 stroke-bad',
}

export const BADGE_TONES = {
  renewable: 'fill-leaf/20 stroke-leaf',
  spent: 'fill-stone/25 stroke-stone',
}

/** Every source, converter and form of energy a chain can hold. */
export const ENERGY_ITEMS: Record<EnergyItemId, EnergyItem> = {
  sun: {
    label: { fr: 'le Soleil', es: 'el Sol' },
    short: { fr: 'Soleil', es: 'Sol' },
    icon: [
      {
        d: 'M24 15a9 9 0 1 0 0 18a9 9 0 1 0 0-18Z',
        tone: 'fill-sun stroke-warn',
        width: 1.5,
      },
      {
        d: 'M24 4v6M24 38v6M4 24h6M38 24h6M9.9 9.9l4.2 4.2M33.9 33.9l4.2 4.2M9.9 38.1l4.2-4.2M33.9 14.1l4.2-4.2',
        tone: 'fill-none stroke-warn',
        width: 3,
      },
    ],
  },
  wind: {
    label: { fr: 'le vent', es: 'el viento' },
    short: { fr: 'vent', es: 'viento' },
    icon: [
      {
        d: 'M5 17h21a5 5 0 1 0-5-5',
        tone: 'fill-none stroke-stone',
        width: 3,
      },
      {
        d: 'M5 25h29a5 5 0 1 1-5 5',
        tone: 'fill-none stroke-stone',
        width: 3,
      },
      { d: 'M5 33h13', tone: 'fill-none stroke-stone', width: 3 },
    ],
  },
  water: {
    label: { fr: 'l’eau du lac', es: 'el agua del lago' },
    short: { fr: 'eau', es: 'agua' },
    icon: [
      {
        d: 'M24 5C24 5 10 21 10 30a14 14 0 0 0 28 0C38 21 24 5 24 5Z',
        tone: 'fill-water',
      },
      {
        d: 'M17 31a7 7 0 0 0 6 6',
        tone: 'fill-none stroke-snow/80',
        width: 2,
      },
    ],
  },
  coal: {
    label: { fr: 'le charbon', es: 'el carbón' },
    short: { fr: 'charbon', es: 'carbón' },
    icon: [
      {
        d: 'M17 20l5-9 8 1 3 8-5 5-7-1Z',
        tone: 'fill-night stroke-stone',
        width: 1.5,
      },
      {
        d: 'M6 38l5-13 11-4 7 8-3 9Z',
        tone: 'fill-night stroke-stone',
        width: 1.5,
      },
      {
        d: 'M27 38l3-10 8-3 5 7-3 6Z',
        tone: 'fill-night stroke-stone',
        width: 1.5,
      },
      {
        d: 'M12 31l5-3M32 32l4-2M23 16h4',
        tone: 'fill-none stroke-snow/50',
        width: 1.5,
      },
    ],
  },
  battery: {
    label: { fr: 'la pile', es: 'la pila' },
    short: { fr: 'pile', es: 'pila' },
    icon: [
      { d: 'M19 5h10v5H19Z', tone: 'fill-stone' },
      {
        d: 'M15 10h18a3 3 0 0 1 3 3v27a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3V13a3 3 0 0 1 3-3Z',
        tone: 'fill-jade',
      },
      {
        d: 'M12 13a3 3 0 0 1 3-3h18a3 3 0 0 1 3 3v6H12Z',
        tone: 'fill-sun',
      },
      {
        d: 'M24 23v8M20 27h8M20 37h8',
        tone: 'fill-none stroke-snow',
        width: 2.5,
      },
    ],
  },
  food: {
    label: { fr: 'les aliments', es: 'los alimentos' },
    short: { fr: 'aliments', es: 'alimentos' },
    icon: [
      {
        d: 'M24 17c-4-3-13-2-13 8 0 9 6 17 13 17s13-8 13-17c0-10-9-11-13-8Z',
        tone: 'fill-ruby',
      },
      {
        d: 'M24 17c0-4 1-7 4-9',
        tone: 'fill-none stroke-soil',
        width: 2.5,
      },
      { d: 'M28 11c3-4 8-5 11-3-2 4-7 6-11 3Z', tone: 'fill-leaf' },
    ],
  },
  panel: {
    label: { fr: 'le panneau solaire', es: 'el panel solar' },
    short: { fr: 'panneau', es: 'panel' },
    icon: [
      {
        d: 'M13 12h26l5 20H8Z',
        tone: 'fill-maths stroke-foreground/50',
        width: 1.5,
      },
      {
        d: 'M21.7 12l-1.7 20M30.3 12l1.7 20M10.5 22h31',
        tone: 'fill-none stroke-snow/80',
        width: 1.5,
      },
      { d: 'M26 32v9M18 42h16', tone: 'fill-none stroke-stone', width: 3 },
    ],
  },
  dynamo: {
    label: { fr: 'la dynamo', es: 'la dinamo' },
    short: { fr: 'dynamo', es: 'dinamo' },
    icon: [
      {
        d: 'M15 19v24M3 31h24',
        tone: 'fill-none stroke-foreground/30',
        width: 1.5,
      },
      {
        d: 'M15 19a12 12 0 1 0 0 24a12 12 0 1 0 0-24Z',
        tone: 'fill-none stroke-foreground/60',
        width: 3,
      },
      {
        d: 'M36 26v5c0 6 4 8 9 8',
        tone: 'fill-none stroke-foreground/50',
        width: 1.5,
      },
      {
        d: 'M30 8h9a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-9Z',
        tone: 'fill-jade',
      },
      {
        d: 'M27 13a4 4 0 1 0 0 8a4 4 0 1 0 0-8Z',
        tone: 'fill-stone stroke-foreground/50',
        width: 1,
      },
    ],
  },
  alternator: {
    label: { fr: 'l’alternateur', es: 'el alternador' },
    short: { fr: 'alternateur', es: 'alternador' },
    icon: [
      { d: 'M9 43h30', tone: 'fill-none stroke-foreground/60', width: 3 },
      { d: 'M39 25h7', tone: 'fill-none stroke-foreground/60', width: 3 },
      {
        d: 'M24 10a15 15 0 1 0 0 30a15 15 0 1 0 0-30Z',
        tone: 'fill-stone stroke-foreground/50',
        width: 1.5,
      },
      {
        d: 'M24 16.5a8.5 8.5 0 1 0 0 17a8.5 8.5 0 1 0 0-17Z',
        tone: 'fill-none stroke-fire',
        width: 3.5,
      },
      { d: 'M24 22a3 3 0 1 0 0 6a3 3 0 1 0 0-6Z', tone: 'fill-night' },
    ],
  },
  bulb: {
    label: { fr: 'l’ampoule', es: 'la bombilla' },
    short: { fr: 'ampoule', es: 'bombilla' },
    icon: [
      {
        d: 'M24 5a12 12 0 0 0-7 21.8V32h14v-5.2A12 12 0 0 0 24 5Z',
        tone: 'fill-sun stroke-warn',
        width: 1.5,
      },
      { d: 'M21 25l3-5 3 5', tone: 'fill-none stroke-warn', width: 1.5 },
      { d: 'M18 34h12v3H18ZM19.5 39h9v3h-9Z', tone: 'fill-stone' },
    ],
  },
  muscles: {
    label: { fr: 'les muscles', es: 'los músculos' },
    short: { fr: 'muscles', es: 'músculos' },
    icon: [
      { d: 'M8 37h15l8-17', tone: 'fill-none stroke-fire', width: 8 },
      { d: 'M10 34c1-9 11-9 13 0Z', tone: 'fill-fire' },
      { d: 'M31 13a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11Z', tone: 'fill-fire' },
    ],
  },
  motor: {
    label: { fr: 'le moteur électrique', es: 'el motor eléctrico' },
    short: { fr: 'moteur', es: 'motor' },
    icon: [
      { d: 'M36 25h8', tone: 'fill-none stroke-foreground/60', width: 3 },
      { d: 'M12 40h20', tone: 'fill-none stroke-foreground/60', width: 3 },
      {
        d: 'M11 15h20a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H11Z',
        tone: 'fill-stone stroke-foreground/50',
        width: 1.5,
      },
      {
        d: 'M17 15v20M23 15v20M29 15v20',
        tone: 'fill-none stroke-foreground/30',
        width: 1.5,
      },
    ],
  },
  electric: {
    label: { fr: 'l’énergie électrique', es: 'la energía eléctrica' },
    short: { fr: 'électrique', es: 'eléctrica' },
    icon: [
      {
        d: 'M28 4L11 27h11l-4 17 19-25H26l2-15Z',
        tone: 'fill-sun stroke-warn',
        width: 1.5,
      },
    ],
  },
  light: {
    label: {
      fr: 'l’énergie lumineuse (la lumière)',
      es: 'la energía luminosa (la luz)',
    },
    short: { fr: 'lumineuse', es: 'luminosa' },
    icon: [
      { d: 'M12 24L42 9v30Z', tone: 'fill-sun/60' },
      {
        d: 'M22 24h18M21 20l17-6M21 28l17 6',
        tone: 'fill-none stroke-warn',
        width: 1.5,
      },
      {
        d: 'M11 17a7 7 0 1 0 0 14a7 7 0 1 0 0-14Z',
        tone: 'fill-sun stroke-warn',
        width: 1.5,
      },
    ],
  },
  heat: {
    label: {
      fr: 'l’énergie thermique (la chaleur)',
      es: 'la energía térmica (el calor)',
    },
    short: { fr: 'thermique', es: 'térmica' },
    icon: [
      {
        d: 'M25 4c1 8 10 12 10 23a11 11 0 0 1-22 0c0-5 2-9 5-12 0 4 1 6 3 7 0-7 1-13 4-18Z',
        tone: 'fill-fire',
      },
      {
        d: 'M24 26c2 3 4 5 4 8a4 4 0 0 1-8 0c0-3 2-5 4-8Z',
        tone: 'fill-sun',
      },
    ],
  },
  motion: {
    label: { fr: 'l’énergie de mouvement', es: 'la energía de movimiento' },
    short: { fr: 'mouvement', es: 'movimiento' },
    icon: [
      {
        d: 'M30 14v22M19 25h22',
        tone: 'fill-none stroke-foreground/35',
        width: 1.5,
      },
      {
        d: 'M30 14a11 11 0 1 0 0 22a11 11 0 1 0 0-22Z',
        tone: 'fill-none stroke-foreground/70',
        width: 3,
      },
      {
        d: 'M4 17h10M2 25h10M4 33h10',
        tone: 'fill-none stroke-methodo',
        width: 3,
      },
    ],
  },
}

/** Whether each source comes back by itself, and why. */
export const ENERGY_SOURCES: Record<SourceId, EnergySource> = {
  sun: {
    isRenewable: true,
    why: {
      fr: 'Le Soleil éclaire la Terre chaque jour : c’est une source d’énergie renouvelable.',
      es: 'El Sol alumbra la Tierra cada día: es una fuente de energía renovable.',
    },
  },
  wind: {
    isRenewable: true,
    why: {
      fr: 'Le vent souffle à nouveau chaque jour, sans s’user : c’est une source renouvelable.',
      es: 'El viento vuelve a soplar cada día, sin gastarse: es una fuente renovable.',
    },
  },
  water: {
    isRenewable: true,
    why: {
      fr: 'La pluie remplit à nouveau le lac : l’eau est une source renouvelable.',
      es: 'La lluvia vuelve a llenar el lago: el agua es una fuente renovable.',
    },
  },
  coal: {
    isRenewable: false,
    why: {
      fr: 'Le charbon a mis des millions d’années à se former sous la terre. Une fois brûlé, il ne revient pas : c’est une source non renouvelable.',
      es: 'El carbón tardó millones de años en formarse bajo la tierra. Una vez quemado, no vuelve: es una fuente no renovable.',
    },
  },
  battery: {
    isRenewable: false,
    why: {
      fr: 'Une pile s’épuise et ne se remplit pas toute seule : elle n’est pas une source renouvelable.',
      es: 'Una pila se agota y no se llena sola: no es una fuente renovable.',
    },
  },
  food: {
    isRenewable: true,
    why: {
      fr: 'Les plantes repoussent à chaque saison : les aliments sont une source renouvelable.',
      es: 'Las plantas vuelven a crecer cada temporada: los alimentos son una fuente renovable.',
    },
  },
}

/** From a chain a child holds in the hand to a power station. */
export const ENERGY_SITUATIONS: EnergySituation[] = [
  {
    id: 'torch',
    title: { fr: 'La lampe de poche', es: 'La linterna' },
    goal: {
      fr: 'Une lampe de poche éclaire un chemin la nuit. Construis sa chaîne d’énergie.',
      es: 'Una linterna alumbra un camino de noche. Arma su cadena de energía.',
    },
    answers: { source: 'battery', converter: 'bulb', useful: 'light' },
    sources: ['battery', 'sun', 'wind', 'food'],
    converters: ['bulb', 'alternator', 'muscles', 'motor'],
    hints: {
      source: {
        fr: 'Ouvre la lampe en pensée : que glisse-t-on dedans pour qu’elle marche ?',
        es: 'Abre la linterna en tu mente: ¿qué se le pone dentro para que funcione?',
      },
      converter: {
        fr: 'Cherche la partie de la lampe qui brille.',
        es: 'Busca la parte de la linterna que brilla.',
      },
      useful: {
        fr: 'Demande-toi à quoi sert une lampe de poche.',
        es: 'Pregúntate para qué sirve una linterna.',
      },
    },
    story: {
      fr: 'La pile fournit de l’énergie électrique. L’ampoule la transforme en lumière.',
      es: 'La pila da energía eléctrica. La bombilla la transforma en luz.',
    },
    loss: {
      fr: 'L’ampoule chauffe aussi un peu : cette chaleur n’éclaire rien, elle est perdue.',
      es: 'La bombilla también se calienta un poco: ese calor no alumbra nada, se pierde.',
    },
  },
  {
    id: 'runner',
    title: { fr: 'La course à pied', es: 'La carrera a pie' },
    goal: {
      fr: 'Mateo court derrière un ballon. Construis la chaîne d’énergie de son corps.',
      es: 'Mateo corre detrás de un balón. Arma la cadena de energía de su cuerpo.',
    },
    answers: { source: 'food', converter: 'muscles', useful: 'motion' },
    sources: ['food', 'battery', 'sun', 'coal'],
    converters: ['muscles', 'panel', 'dynamo', 'bulb'],
    hints: {
      source: {
        fr: 'D’où le corps tire-t-il son énergie ? Pense au repas d’avant le match.',
        es: '¿De dónde saca energía el cuerpo? Piensa en la comida de antes del partido.',
      },
      converter: {
        fr: 'Cherche ce qui, dans le corps, tire sur les os pour faire bouger les jambes.',
        es: 'Busca lo que, en el cuerpo, tira de los huesos para mover las piernas.',
      },
      useful: {
        fr: 'Regarde ce que fait Mateo : il se déplace.',
        es: 'Mira lo que hace Mateo: se desplaza.',
      },
    },
    story: {
      fr: 'Les aliments apportent l’énergie. Les muscles la transforment en mouvement.',
      es: 'Los alimentos aportan la energía. Los músculos la transforman en movimiento.',
    },
    loss: {
      fr: 'Mateo a chaud en courant : une partie de l’énergie devient de la chaleur.',
      es: 'Mateo siente calor al correr: una parte de la energía se vuelve calor.',
    },
  },
  {
    id: 'solar-lamp',
    title: { fr: 'La lampe solaire', es: 'La lámpara solar' },
    goal: {
      fr: 'Une lampe solaire reste dehors toute la journée et s’allume la nuit. Construis sa chaîne d’énergie.',
      es: 'Una lámpara solar pasa el día afuera y se enciende de noche. Arma su cadena de energía.',
    },
    answers: { source: 'sun', converter: 'panel', useful: 'light' },
    sources: ['sun', 'wind', 'coal', 'food'],
    converters: ['panel', 'dynamo', 'alternator', 'motor'],
    hints: {
      source: {
        fr: 'Cette lampe n’a pas de prise. Regarde ce qu’elle reçoit dehors pendant la journée.',
        es: 'Esta lámpara no tiene enchufe. Mira lo que recibe afuera durante el día.',
      },
      converter: {
        fr: 'Cherche la plaque sombre posée sur le dessus de la lampe.',
        es: 'Busca la placa oscura que está encima de la lámpara.',
      },
      useful: {
        fr: 'L’énergie électrique est une étape, gardée dans la batterie. Regarde ce que la lampe donne la nuit.',
        es: 'La energía eléctrica es una etapa, guardada en la batería. Mira lo que da la lámpara de noche.',
      },
    },
    story: {
      fr: 'Le panneau solaire transforme la lumière du Soleil en énergie électrique, gardée dans une batterie. La nuit, la lampe s’en sert pour éclairer.',
      es: 'El panel solar transforma la luz del Sol en energía eléctrica, guardada en una batería. De noche, la lámpara la usa para alumbrar.',
    },
    loss: {
      fr: 'Le panneau chauffe au soleil : cette chaleur ne sert pas à éclairer.',
      es: 'El panel se calienta al sol: ese calor no sirve para alumbrar.',
    },
  },
  {
    id: 'wind-turbine',
    title: { fr: 'L’éolienne', es: 'La turbina eólica' },
    goal: {
      fr: 'Sur une colline, une éolienne tourne pour les maisons d’un village. Construis sa chaîne d’énergie.',
      es: 'En una colina, una turbina eólica gira para las casas de un pueblo. Arma su cadena de energía.',
    },
    answers: { source: 'wind', converter: 'alternator', useful: 'electric' },
    sources: ['wind', 'sun', 'water', 'coal'],
    converters: ['alternator', 'panel', 'bulb', 'muscles'],
    hints: {
      source: {
        fr: 'Regarde ce qui pousse les pales.',
        es: 'Mira qué empuja las aspas.',
      },
      converter: {
        fr: 'Derrière les pales tourne un alternateur : cette machine transforme un mouvement en énergie électrique.',
        es: 'Detrás de las aspas gira un alternador: esa máquina transforma un movimiento en energía eléctrica.',
      },
      useful: {
        fr: 'Regarde ce qui part de l’éolienne par les câbles, vers les maisons.',
        es: 'Mira lo que sale de la turbina por los cables, hacia las casas.',
      },
    },
    story: {
      fr: 'Le vent fait tourner les pales. L’alternateur transforme ce mouvement en énergie électrique.',
      es: 'El viento hace girar las aspas. El alternador transforma ese movimiento en energía eléctrica.',
    },
    loss: {
      fr: 'Les pièces qui tournent frottent et chauffent : un peu d’énergie se perd en chaleur.',
      es: 'Las piezas que giran rozan y se calientan: un poco de energía se pierde en calor.',
    },
  },
  {
    id: 'dam',
    title: { fr: 'Le barrage', es: 'La represa' },
    goal: {
      fr: 'Un barrage retient un lac en hauteur. L’eau descend dans de gros tuyaux. Construis sa chaîne d’énergie.',
      es: 'Una represa retiene un lago en lo alto. El agua baja por grandes tubos. Arma su cadena de energía.',
    },
    answers: { source: 'water', converter: 'alternator', useful: 'electric' },
    sources: ['water', 'wind', 'sun', 'battery'],
    converters: ['alternator', 'panel', 'motor', 'bulb'],
    hints: {
      source: {
        fr: 'Regarde ce qui descend dans les tuyaux et fait tourner la turbine.',
        es: 'Mira lo que baja por los tubos y hace girar la turbina.',
      },
      converter: {
        fr: 'L’eau fait tourner une turbine. La machine accrochée à la turbine s’appelle un alternateur.',
        es: 'El agua hace girar una turbina. La máquina unida a la turbina se llama alternador.',
      },
      useful: {
        fr: 'Regarde ce qui quitte le barrage par les lignes, vers les villes.',
        es: 'Mira lo que sale de la represa por las líneas, hacia las ciudades.',
      },
    },
    story: {
      fr: 'L’eau qui descend fait tourner une turbine. L’alternateur transforme ce mouvement en énergie électrique.',
      es: 'El agua que baja hace girar una turbina. El alternador transforma ese movimiento en energía eléctrica.',
    },
    loss: {
      fr: 'L’eau et les machines frottent : un peu d’énergie se perd en chaleur.',
      es: 'El agua y las máquinas rozan: un poco de energía se pierde en calor.',
    },
  },
  {
    id: 'bike',
    title: { fr: 'Le vélo et sa dynamo', es: 'La bicicleta y su dinamo' },
    goal: {
      fr: 'Awa pédale de nuit. Une dynamo frotte contre la roue et le phare s’allume. Construis la chaîne d’énergie.',
      es: 'Awa pedalea de noche. Una dinamo roza la rueda y el faro se enciende. Arma la cadena de energía.',
    },
    answers: { source: 'food', converter: 'dynamo', useful: 'light' },
    sources: ['food', 'battery', 'wind', 'sun'],
    converters: ['dynamo', 'panel', 'motor'],
    hints: {
      source: {
        fr: 'Awa fait tourner la roue avec ses jambes. D’où ses muscles tirent-ils leur énergie ?',
        es: 'Awa hace girar la rueda con las piernas. ¿De dónde sacan energía sus músculos?',
      },
      converter: {
        fr: 'Cherche le petit objet que la roue fait tourner.',
        es: 'Busca el pequeño objeto que la rueda hace girar.',
      },
      useful: {
        fr: 'L’énergie électrique est une étape, dans le fil. Regarde ce que donne le phare.',
        es: 'La energía eléctrica es una etapa, en el cable. Mira lo que da el faro.',
      },
    },
    story: {
      fr: 'Les aliments donnent de l’énergie aux muscles d’Awa, qui font tourner la roue. La dynamo transforme ce mouvement en énergie électrique, et le phare éclaire.',
      es: 'Los alimentos dan energía a los músculos de Awa, que hacen girar la rueda. La dinamo transforma ese movimiento en energía eléctrica, y el faro alumbra.',
    },
    loss: {
      fr: 'La dynamo frotte sur le pneu et chauffe : Awa doit pédaler un peu plus fort.',
      es: 'La dinamo roza la llanta y se calienta: Awa tiene que pedalear un poco más fuerte.',
    },
  },
  {
    id: 'coal-plant',
    title: { fr: 'La centrale à charbon', es: 'La central de carbón' },
    goal: {
      fr: 'Dans une centrale, le charbon brûle et fait bouillir de l’eau. La vapeur fait tourner une turbine. Construis la chaîne d’énergie.',
      es: 'En una central, el carbón arde y hace hervir agua. El vapor hace girar una turbina. Arma la cadena de energía.',
    },
    answers: { source: 'coal', converter: 'alternator', useful: 'electric' },
    sources: ['coal', 'water', 'wind', 'food'],
    converters: ['alternator', 'panel', 'bulb', 'muscles'],
    hints: {
      source: {
        fr: 'Regarde ce qui brûle dans la chaudière.',
        es: 'Mira lo que arde en la caldera.',
      },
      converter: {
        fr: 'La turbine entraîne la même machine que dans un barrage. Cherche son nom.',
        es: 'La turbina mueve la misma máquina que en una represa. Busca su nombre.',
      },
      useful: {
        fr: 'La chaleur est une étape. Regarde ce qui sort de la centrale par les lignes.',
        es: 'El calor es una etapa. Mira lo que sale de la central por las líneas.',
      },
    },
    story: {
      fr: 'Le charbon qui brûle chauffe de l’eau. La vapeur fait tourner une turbine, et l’alternateur donne de l’énergie électrique.',
      es: 'El carbón que arde calienta agua. El vapor hace girar una turbina, y el alternador da energía eléctrica.',
    },
    loss: {
      fr: 'Une grande partie de la chaleur s’échappe dans l’air sans être utilisée.',
      es: 'Gran parte del calor se escapa al aire sin usarse.',
    },
  },
]

export const ENERGY_CHAIN_TEXT = {
  next: { fr: 'Une autre situation', es: 'Otra situación' },
  skip: { fr: 'Changer', es: 'Cambiar' },
  source: { fr: 'Source', es: 'Fuente' },
  converter: { fr: 'Convertisseur', es: 'Convertidor' },
  useful: { fr: 'Énergie utile', es: 'Energía útil' },
  empty: { fr: 'à choisir', es: 'por elegir' },
  askSource: {
    fr: 'D’où vient l’énergie au départ ?',
    es: '¿De dónde viene la energía al principio?',
  },
  askConverter: {
    fr: 'Quel objet transforme cette énergie ?',
    es: '¿Qué objeto transforma esa energía?',
  },
  askUseful: {
    fr: 'Quelle forme d’énergie utilise-t-on à la fin ?',
    es: '¿Qué forma de energía se usa al final?',
  },
  done: {
    fr: 'La chaîne est complète : {source}, puis {converter}, puis {useful}.',
    es: 'La cadena está completa: {source}, luego {converter}, luego {useful}.',
  },
  renewable: { fr: 'renouvelable', es: 'renovable' },
  spent: { fr: 'non renouvelable', es: 'no renovable' },
  loss: { fr: 'chaleur perdue', es: 'calor perdido' },
  read: {
    fr: 'Une chaîne d’énergie se lit de gauche à droite. La source fournit l’énergie, le convertisseur la transforme, et on se sert de l’énergie obtenue à la fin. Touche une case, puis choisis une réponse.',
    es: 'Una cadena de energía se lee de izquierda a derecha. La fuente da la energía, el convertidor la transforma, y al final se usa la energía obtenida. Toca una casilla y elige una respuesta.',
  },
} satisfies Record<string, L10n>
