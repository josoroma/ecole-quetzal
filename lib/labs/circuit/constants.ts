import type { L10n } from '@/lib/i18n/types'
import type {
  BulbGlow,
  CircuitLayout,
  PairMission,
  SimpleMission,
  TestObject,
  TrayChip,
} from '@/lib/labs/circuit/types'

export const CIRCUIT_WIDTH = 360
export const CIRCUIT_HEIGHT = 220
export const CIRCUIT_VIEW_BOX = '0 0 360 220'

/** Centre of the battery, on the left side of the loop. */
export const BATTERY_SPOT = { x: 60, y: 133 }

/** The switch on the bottom wire: its lever turns round the hinge. */
export const SWITCH_SPOT = {
  hinge: { x: 150, y: 190 },
  contact: { x: 210, y: 190 },
  open: { x: 201, y: 158 },
  hit: { x: 138, y: 148, width: 84, height: 56 },
}

/** The red wire on the right side: its end sits in the socket or hangs out. */
export const PLUG_SPOT = {
  from: { x: 300, y: 112 },
  socket: { x: 300, y: 146 },
  plugged: { x: 300, y: 141 },
  loose: { x: 322, y: 128 },
  hit: { x: 280, y: 102, width: 58, height: 58 },
}

/** The gap of the conductor test, on the bottom wire, and how high the object waits above it. */
export const GAP_SPOT = {
  left: 140,
  right: 220,
  middle: 180,
  y: 190,
  lift: 34,
  stub: 10,
}

/** Where each bulb stands on its wire. */
export const BULB_SPOTS = {
  single: [{ x: 180, y: 76 }],
  serie: [
    { x: 140, y: 76 },
    { x: 230, y: 76 },
  ],
  derivation: [
    { x: 180, y: 76 },
    { x: 180, y: 146 },
  ],
}

/** How far an unscrewed bulb is lifted, and tilted. */
export const BULB_OUT = { lift: -12, tilt: 14 }

/** The wires of each board. A bulb socket hides the wire that runs under it. */
export const WIRES = {
  simple: [
    'M 60 106 V 76 H 300 V 112',
    'M 300 146 V 190 H 210',
    'M 150 190 H 60 V 160',
  ],
  conducteurs: ['M 60 106 V 76 H 300 V 190 H 220', 'M 140 190 H 60 V 160'],
  serie: ['M 60 106 V 76 H 300 V 190 H 60 V 160'],
  derivation: [
    'M 60 106 V 76 H 300 V 190 H 60 V 160',
    'M 110 76 V 146 H 250 V 76',
  ],
}

/** Where the current runs, drawn from the + of the battery to its −. */
export const FLOWS = {
  loop: 'M 60 106 V 76 H 300 V 190 H 60 V 160',
  loopBack: 'M 60 160 V 190 H 300 V 76 H 60 V 106',
  trunkIn: 'M 60 106 V 76 H 110',
  branchTop: 'M 110 76 H 250',
  branchLow: 'M 110 76 V 146 H 250 V 76',
  trunkOut: 'M 250 76 H 300 V 190 H 60 V 160',
}

/** The two points where the branches of the parallel board meet. */
export const BRANCH_NODES = [
  { key: 'a', x: 110, y: 76 },
  { key: 'b', x: 250, y: 76 },
]

export const CIRCUIT_LAYOUTS: readonly CircuitLayout[] = ['serie', 'derivation']

export const BULB_STYLES: Record<
  BulbGlow,
  { glass: string; halo: string; filament: string }
> = {
  off: {
    glass: 'fill-muted',
    halo: 'fill-sun/0',
    filament: 'stroke-foreground/50',
  },
  dim: {
    glass: 'fill-sun/45',
    halo: 'fill-sun/20',
    filament: 'stroke-fire',
  },
  full: {
    glass: 'fill-sun',
    halo: 'fill-sun/45',
    filament: 'stroke-fire',
  },
}

export const TRAY_STYLES: Record<TrayChip['tone'], string> = {
  idle: 'bg-background ring-foreground/12 hover:ring-foreground/30',
  current: 'bg-signal/10 ring-signal text-foreground',
  found: 'bg-good/12 ring-good/60 text-foreground',
}

/** Marks along the plastic ruler. */
export const RULER_TICKS = [-36, -27, -18, -9, 0, 9, 18, 27, 36]

/** The objects to test, from the expected ones to the surprising one. */
export const TEST_OBJECTS: TestObject[] = [
  {
    id: 'cle',
    name: { fr: 'la clé en métal', es: 'la llave de metal' },
    short: { fr: 'clé', es: 'llave' },
    material: { fr: 'métal', es: 'metal' },
    isConductor: true,
    halfWidth: 42,
    why: {
      fr: 'L’ampoule s’allume : le métal de la clé laisse passer le courant. La clé est un conducteur.',
      es: 'La bombilla se enciende: el metal de la llave deja pasar la corriente. La llave es un conductor.',
    },
  },
  {
    id: 'regle',
    name: { fr: 'la règle en plastique', es: 'la regla de plástico' },
    short: { fr: 'règle', es: 'regla' },
    material: { fr: 'plastique', es: 'plástico' },
    isConductor: false,
    halfWidth: 44,
    why: {
      fr: 'L’ampoule reste éteinte : le plastique ne laisse pas passer le courant. La règle est un isolant.',
      es: 'La bombilla sigue apagada: el plástico no deja pasar la corriente. La regla es un aislante.',
    },
  },
  {
    id: 'piece',
    name: { fr: 'la pièce de monnaie', es: 'la moneda' },
    short: { fr: 'pièce', es: 'moneda' },
    material: { fr: 'métal', es: 'metal' },
    isConductor: true,
    halfWidth: 13,
    why: {
      fr: 'L’ampoule s’allume : la pièce est en métal, elle ferme la boucle. C’est un conducteur.',
      es: 'La bombilla se enciende: la moneda es de metal y cierra el circuito. Es un conductor.',
    },
  },
  {
    id: 'cuillere',
    name: { fr: 'la cuillère en bois', es: 'la cuchara de madera' },
    short: { fr: 'cuillère', es: 'cuchara' },
    material: { fr: 'bois sec', es: 'madera seca' },
    isConductor: false,
    halfWidth: 44,
    why: {
      fr: 'L’ampoule reste éteinte : le bois sec arrête le courant. La cuillère est un isolant.',
      es: 'La bombilla sigue apagada: la madera seca detiene la corriente. La cuchara es un aislante.',
    },
  },
  {
    id: 'ficelle',
    name: { fr: 'la ficelle en coton', es: 'la cuerda de algodón' },
    short: { fr: 'ficelle', es: 'cuerda' },
    material: { fr: 'coton sec', es: 'algodón seco' },
    isConductor: false,
    halfWidth: 44,
    why: {
      fr: 'L’ampoule reste éteinte : la ficelle sèche ne laisse pas passer le courant. C’est un isolant.',
      es: 'La bombilla sigue apagada: la cuerda seca no deja pasar la corriente. Es un aislante.',
    },
  },
  {
    id: 'aluminium',
    name: { fr: 'le papier d’aluminium', es: 'el papel de aluminio' },
    short: { fr: 'aluminium', es: 'aluminio' },
    material: { fr: 'aluminium', es: 'aluminio' },
    isConductor: true,
    halfWidth: 40,
    why: {
      fr: 'L’ampoule s’allume : l’aluminium est un métal, il laisse passer le courant. C’est un conducteur.',
      es: 'La bombilla se enciende: el aluminio es un metal y deja pasar la corriente. Es un conductor.',
    },
  },
  {
    id: 'mine',
    name: { fr: 'la mine de crayon', es: 'la mina de lápiz' },
    short: { fr: 'mine', es: 'mina' },
    material: { fr: 'graphite', es: 'grafito' },
    isConductor: true,
    halfWidth: 44,
    why: {
      fr: 'L’ampoule s’allume : la mine est en graphite, et le graphite laisse passer le courant. C’est un conducteur qui n’est pas un métal.',
      es: 'La bombilla se enciende: la mina es de grafito, y el grafito deja pasar la corriente. Es un conductor que no es un metal.',
    },
  },
]

/** One bulb, one switch, one wire that unplugs: where is the loop open? */
export const SIMPLE_MISSIONS: SimpleMission[] = [
  {
    id: 'light',
    start: { isClosed: false, isPlugged: true },
    goal: 'lit',
    text: { fr: 'Allume l’ampoule.', es: 'Enciende la bombilla.' },
    done: {
      fr: 'L’interrupteur est fermé : la boucle est complète et le courant circule.',
      es: 'El interruptor está cerrado: el circuito está completo y la corriente circula.',
    },
  },
  {
    id: 'unplug',
    start: { isClosed: true, isPlugged: true },
    goal: 'off-closed',
    text: {
      fr: 'Éteins l’ampoule sans toucher à l’interrupteur.',
      es: 'Apaga la bombilla sin tocar el interruptor.',
    },
    done: {
      fr: 'Le fil débranché ouvre la boucle : le courant ne passe plus.',
      es: 'El cable desconectado abre el circuito: la corriente ya no pasa.',
    },
  },
  {
    id: 'repair',
    start: { isClosed: true, isPlugged: false },
    goal: 'lit',
    text: {
      fr: 'L’interrupteur est fermé, mais l’ampoule reste éteinte. Répare le circuit.',
      es: 'El interruptor está cerrado, pero la bombilla sigue apagada. Repara el circuito.',
    },
    done: {
      fr: 'Le fil rouge est rebranché : la boucle est de nouveau fermée.',
      es: 'El cable rojo está conectado otra vez: el circuito vuelve a estar cerrado.',
    },
  },
  {
    id: 'two-gaps',
    start: { isClosed: false, isPlugged: false },
    goal: 'lit',
    text: {
      fr: 'Allume l’ampoule. La boucle est ouverte à deux endroits.',
      es: 'Enciende la bombilla. El circuito está abierto en dos lugares.',
    },
    done: {
      fr: 'Les deux ouvertures sont refermées : le courant fait tout le tour.',
      es: 'Las dos aberturas están cerradas: la corriente da toda la vuelta.',
    },
  },
  {
    id: 'flip',
    start: { isClosed: true, isPlugged: true },
    goal: 'flipped',
    text: {
      fr: 'Retourne la pile en la touchant. L’ampoule brille-t-elle encore ?',
      es: 'Toca la pila para darle vuelta. ¿La bombilla sigue brillando?',
    },
    done: {
      fr: 'Oui. La boucle est toujours fermée : le courant circule dans l’autre sens et l’ampoule brille autant.',
      es: 'Sí. El circuito sigue cerrado: la corriente circula en el otro sentido y la bombilla brilla igual.',
    },
  },
]

/** Two bulbs: what one does when the other is unscrewed. */
export const PAIR_MISSIONS: PairMission[] = [
  {
    id: 'serie-out',
    start: 'serie',
    goal: { layout: 'serie', lit: 0, out: 1 },
    text: {
      fr: 'Les deux ampoules sont en série, sur une seule boucle. Touche une ampoule pour la dévisser : que fait l’autre ?',
      es: 'Las dos bombillas están en serie, en un solo circuito. Toca una bombilla para desenroscarla: ¿qué hace la otra?',
    },
    done: {
      fr: 'L’autre s’éteint aussi. En série, une ampoule dévissée ouvre la seule boucle : le courant ne passe plus nulle part.',
      es: 'La otra también se apaga. En serie, una bombilla desenroscada abre el único circuito: la corriente ya no pasa por ningún lado.',
    },
  },
  {
    id: 'derivation-out',
    start: 'derivation',
    goal: { layout: 'derivation', lit: 1, out: 1 },
    text: {
      fr: 'Voici le montage en dérivation. Dévisse une ampoule : que fait l’autre ?',
      es: 'Este es el montaje en paralelo. Desenrosca una bombilla: ¿qué hace la otra?',
    },
    done: {
      fr: 'L’autre reste allumée. En dérivation, chaque ampoule a sa propre boucle avec la pile.',
      es: 'La otra sigue encendida. En paralelo, cada bombilla tiene su propio circuito con la pila.',
    },
  },
  {
    id: 'brightest',
    start: 'serie',
    goal: { layout: 'derivation', lit: 2, out: 0 },
    text: {
      fr: 'Dans quel montage les deux ampoules brillent-elles le plus fort ? Montre-le.',
      es: '¿En qué montaje brillan más fuerte las dos bombillas? Muéstralo.',
    },
    done: {
      fr: 'En dérivation, chaque ampoule brille comme si elle était seule. En série, les deux brillent moins fort.',
      es: 'En paralelo, cada bombilla brilla como si estuviera sola. En serie, las dos brillan menos.',
    },
  },
  {
    id: 'only-one',
    start: 'serie',
    goal: { lit: 1, out: 1 },
    text: {
      fr: 'Fais briller une seule ampoule.',
      es: 'Haz que brille una sola bombilla.',
    },
    done: {
      fr: 'Une ampoule dévissée, l’autre allumée : c’est possible en dérivation, pas en série.',
      es: 'Una bombilla desenroscada y la otra encendida: se puede en paralelo, no en serie.',
    },
  },
  {
    id: 'one-for-all',
    start: 'derivation',
    goal: { lit: 0, out: 1 },
    text: {
      fr: 'Éteins les deux ampoules en n’en dévissant qu’une seule.',
      es: 'Apaga las dos bombillas desenroscando solo una.',
    },
    done: {
      fr: 'En série, il n’y a qu’une boucle. Une seule ampoule dévissée éteint tout.',
      es: 'En serie hay un solo circuito. Una sola bombilla desenroscada lo apaga todo.',
    },
  },
]

export const CIRCUIT_TEXT = {
  next: { fr: 'Défi suivant', es: 'Siguiente reto' },
  skip: { fr: 'Passer', es: 'Saltar' },
  battery: { fr: 'pile', es: 'pila' },
  bulb: { fr: 'ampoule', es: 'bombilla' },
  switchName: { fr: 'interrupteur', es: 'interruptor' },
  flipBattery: { fr: 'Retourner la pile', es: 'Dar vuelta a la pila' },
  openSwitch: { fr: 'Ouvrir l’interrupteur', es: 'Abrir el interruptor' },
  closeSwitch: { fr: 'Fermer l’interrupteur', es: 'Cerrar el interruptor' },
  unplug: {
    fr: 'Débrancher le fil rouge',
    es: 'Desconectar el cable rojo',
  },
  plugIn: {
    fr: 'Rebrancher le fil rouge',
    es: 'Volver a conectar el cable rojo',
  },
  unscrew: {
    fr: 'Dévisser l’ampoule {n}',
    es: 'Desenroscar la bombilla {n}',
  },
  screw: { fr: 'Revisser l’ampoule {n}', es: 'Enroscar la bombilla {n}' },
  hintSwitch: {
    fr: 'Suis le fil avec ton doigt : la boucle s’arrête à l’interrupteur ouvert.',
    es: 'Sigue el cable con el dedo: el camino se corta en el interruptor abierto.',
  },
  hintPlug: {
    fr: 'Suis le fil avec ton doigt : la boucle s’arrête là où le fil rouge est débranché.',
    es: 'Sigue el cable con el dedo: el camino se corta donde el cable rojo está desconectado.',
  },
  hintReclose: {
    fr: 'Tu as ouvert l’interrupteur. Referme-le, puis cherche un autre endroit où ouvrir la boucle.',
    es: 'Abriste el interruptor. Ciérralo y busca otro lugar donde abrir el circuito.',
  },
  loop: { fr: 'Boucle', es: 'Circuito' },
  loopClosed: { fr: 'fermée', es: 'cerrado' },
  loopOpen: { fr: 'ouverte', es: 'abierto' },
  openings: { fr: 'Ouvertures', es: 'Aberturas' },
  current: { fr: 'Courant', es: 'Corriente' },
  currentOn: { fr: 'circule', es: 'circula' },
  currentOff: { fr: 'arrêté', es: 'detenida' },
  bulbStat: { fr: 'Ampoule', es: 'Bombilla' },
  bulbOn: { fr: 'allumée', es: 'encendida' },
  bulbOff: { fr: 'éteinte', es: 'apagada' },
  bulbDim: { fr: 'brille peu', es: 'brilla poco' },
  bulbFull: { fr: 'brille fort', es: 'brilla fuerte' },
  bulbOut: { fr: 'dévissée', es: 'desenroscada' },
  ask: {
    fr: '{name} : conducteur ou isolant ? Choisis, puis regarde l’ampoule.',
    es: '{name}: ¿conductor o aislante? Elige y luego mira la bombilla.',
  },
  wrongLit: {
    fr: 'Regarde l’ampoule : elle s’allume. Le courant traverse donc {name}. Change ta réponse.',
    es: 'Mira la bombilla: se enciende. Entonces la corriente atraviesa {name}. Cambia tu respuesta.',
  },
  wrongDark: {
    fr: 'Regarde l’ampoule : elle reste éteinte. Le courant ne traverse pas {name}. Change ta réponse.',
    es: 'Mira la bombilla: sigue apagada. La corriente no atraviesa {name}. Cambia tu respuesta.',
  },
  conducteur: { fr: 'Conducteur', es: 'Conductor' },
  isolant: { fr: 'Isolant', es: 'Aislante' },
  conductors: { fr: 'Conducteurs', es: 'Conductores' },
  insulators: { fr: 'Isolants', es: 'Aislantes' },
  none: { fr: 'aucun pour l’instant', es: 'ninguno por ahora' },
  tray: { fr: 'Objets à tester', es: 'Objetos para probar' },
  material: { fr: 'Matière', es: 'Material' },
  notTested: { fr: 'objet pas encore branché', es: 'objeto aún sin conectar' },
  sorted: { fr: 'Objets classés', es: 'Objetos clasificados' },
  layout: { fr: 'Montage', es: 'Montaje' },
  serie: { fr: 'En série', es: 'En serie' },
  derivation: { fr: 'En dérivation', es: 'En paralelo' },
  serieShort: { fr: 'série', es: 'serie' },
  derivationShort: { fr: 'dérivation', es: 'paralelo' },
  bulbNumber: { fr: 'Ampoule {n}', es: 'Bombilla {n}' },
  loops: { fr: 'Boucles fermées', es: 'Circuitos cerrados' },
  hintBothOut: {
    fr: 'Les deux ampoules sont dévissées. Revisses-en une.',
    es: 'Las dos bombillas están desenroscadas. Vuelve a enroscar una.',
  },
  hintSerieDark: {
    fr: 'En série, tout s’éteint dès qu’une ampoule est dévissée. Essaie l’autre montage.',
    es: 'En serie, todo se apaga cuando se desenrosca una bombilla. Prueba el otro montaje.',
  },
  hintDerivationLit: {
    fr: 'En dérivation, l’autre ampoule garde sa boucle et reste allumée. Essaie l’autre montage.',
    es: 'En paralelo, la otra bombilla conserva su circuito y sigue encendida. Prueba el otro montaje.',
  },
  hintOtherLayout: {
    fr: 'Regarde les boutons sous le dessin : ce défi se joue avec l’autre montage.',
    es: 'Mira los botones debajo del dibujo: este reto se juega con el otro montaje.',
  },
  readSimple: {
    fr: 'Le courant circule seulement quand la boucle est fermée : pile, fils, interrupteur et ampoule se suivent sans coupure. Ces essais se font avec une pile, jamais avec une prise de courant.',
    es: 'La corriente circula solo cuando el circuito está cerrado: pila, cables, interruptor y bombilla se siguen sin cortes. Estas pruebas se hacen con una pila, nunca con un enchufe.',
  },
  readConductors: {
    fr: 'Un conducteur laisse passer le courant : il ferme la boucle et l’ampoule s’allume. Un isolant l’arrête : la boucle reste ouverte. On teste avec une pile, jamais avec une prise de courant.',
    es: 'Un conductor deja pasar la corriente: cierra el circuito y la bombilla se enciende. Un aislante la detiene: el circuito queda abierto. Se prueba con una pila, nunca con un enchufe.',
  },
  readPair: {
    fr: 'En série, les ampoules se suivent sur une seule boucle. En dérivation, chaque ampoule a sa propre boucle avec la pile. Touche une ampoule pour la dévisser.',
    es: 'En serie, las bombillas van una tras otra en un solo circuito. En paralelo (también se dice «en derivación»), cada bombilla tiene su propio circuito con la pila. Toca una bombilla para desenroscarla.',
  },
} satisfies Record<string, L10n>
