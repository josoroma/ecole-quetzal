import type { L10n } from '@/lib/i18n/types'
import type {
  Conditions,
  Factor,
  Fate,
  LightLevel,
  PlantMission,
  TempLevel,
  WaterLevel,
} from '@/lib/labs/plant-growth/types'

export const GROWTH_WIDTH = 360
export const GROWTH_HEIGHT = 276
export const POT_CENTERS = { a: 90, b: 270 } as const
export const CELL_HALF = 84
export const CELL_TOP = 4
export const CELL_HEIGHT = 268
export const LABEL_Y = 18
export const SUN_Y = 40
export const SOIL_Y = 170
export const POT_RIM_Y = 150
export const POT_BOTTOM_Y = 228
export const POT_TOP_HALF = 42
export const POT_BOTTOM_HALF = 32
export const SEED_Y = 190
export const PX_PER_CM = 3.6
export const CAPTION_Y = 244
export const CAPTION_STEP = 12
export const MAX_DAYS = 14
export const MAX_HEIGHT = 24
/** Centimetres a day for a bean with everything it needs. */
export const BASE_RATE = 2.2
export const DARK_RATE = 2.6
export const SLOW_RATE = 0.6
export const DIM_RATE = 0.5
export const BASE_GERMINATION = 3
export const LATE_GERMINATION = 2
/** Days the reserves of the seed feed a plant that gets no light. */
export const RESERVE_DAYS = 7
export const ROT_DAY = 3
export const BURN_DAY = 2
export const DRY_DAY = 1
export const COLD_DAY = 3

export const WATER_LEVELS: WaterLevel[] = ['dry', 'little', 'right', 'flood']
export const LIGHT_LEVELS: LightLevel[] = ['dark', 'dim', 'bright']
export const TEMP_LEVELS: TempLevel[] = ['cold', 'cool', 'mild', 'hot']
export const FACTORS: Factor[] = ['water', 'light', 'temp']

export const TEMP_DEGREES: Record<TempLevel, number> = {
  cold: 5,
  cool: 15,
  mild: 22,
  hot: 40,
}

export const GOOD_CONDITIONS: Conditions = {
  water: 'right',
  light: 'bright',
  temp: 'mild',
}

export const SOIL_TONES: Record<WaterLevel, string> = {
  dry: 'fill-soil/35',
  little: 'fill-soil/60',
  right: 'fill-soil/85',
  flood: 'fill-soil/85',
}

export const SUN_TONES: Record<LightLevel, string> = {
  dark: 'opacity-15',
  dim: 'opacity-50',
  bright: 'opacity-100',
}

export const SUN_RAYS =
  'M0 -18 V-14 M0 14 V18 M-18 0 H-14 M14 0 H18 M-12.7 -12.7 L-10 -10 M12.7 -12.7 L10 -10 M-12.7 12.7 L-10 10 M12.7 12.7 L10 10'

export const SHAPE_TONES = {
  seed: 'fill-sun/70 stroke-soil/60 stroke-1',
  seedDry: 'fill-sun/40 stroke-soil/50 stroke-1',
  seedRotten: 'fill-soil/80 stroke-stone stroke-1 [stroke-dasharray:2_2]',
  seedBurnt: 'fill-night/60 stroke-fire/60 stroke-1',
  hilum: 'fill-soil/70',
  wrinkle: 'fill-none stroke-soil/50 stroke-[0.8px]',
  mold: 'fill-stone',
  root: 'fill-none stroke-snow/80 stroke-[1.6px]',
  stemGreen: 'fill-none stroke-leaf stroke-[3.4px]',
  stemSlow: 'fill-none stroke-leaf/80 stroke-[2.6px]',
  stemPale: 'fill-none stroke-sun/60 stroke-[1.8px]',
  stemDead: 'fill-none stroke-soil/70 stroke-[1.8px]',
  leaf: 'fill-leaf stroke-jade/60 stroke-[0.6px]',
  leafSlow: 'fill-leaf/80 stroke-jade/50 stroke-[0.6px]',
  bud: 'fill-jade',
  leafPale: 'fill-sun/50',
  leafDead: 'fill-soil/60',
  cotyledon: 'fill-sun/70 stroke-soil/40 stroke-[0.6px]',
  cotyledonDead: 'fill-soil/45',
} as const

export const POT_TONES = {
  body: 'fill-stone/25 stroke-foreground/50 stroke-[1.6px]',
  rim: 'fill-none stroke-foreground/50 stroke-[2.4px]',
  water: 'fill-water/40',
  night: 'fill-night/45',
  sun: 'fill-sun',
  rays: 'fill-none stroke-sun stroke-[1.6px]',
  cell: 'fill-card/40 stroke-foreground/15 stroke-1',
  cellSelected: 'fill-signal/6 stroke-signal stroke-[1.6px]',
} as const

export const CAPTION_TONES = {
  same: 'fill-foreground/70',
  differs: 'fill-warn font-semibold',
} as const

export const WATER_LABELS: Record<WaterLevel, L10n> = {
  dry: { fr: 'Aucune', es: 'Nada' },
  little: { fr: 'Peu', es: 'Poca' },
  right: { fr: 'Assez', es: 'Suficiente' },
  flood: { fr: 'Trop', es: 'Demasiada' },
}

export const LIGHT_LABELS: Record<LightLevel, L10n> = {
  dark: { fr: 'Noir', es: 'Oscuridad' },
  dim: { fr: 'Peu', es: 'Poca' },
  bright: { fr: 'Beaucoup', es: 'Mucha' },
}

export const FACTOR_NAMES: Record<Factor, L10n> = {
  water: { fr: 'l’eau', es: 'el agua' },
  light: { fr: 'la lumière', es: 'la luz' },
  temp: { fr: 'la température', es: 'la temperatura' },
}

/** Short words for the line under a pot. */
export const CAPTION_WORDS = {
  water: {
    dry: { fr: 'Eau : aucune', es: 'Agua: nada' },
    little: { fr: 'Eau : peu', es: 'Agua: poca' },
    right: { fr: 'Eau : assez', es: 'Agua: suficiente' },
    flood: { fr: 'Eau : trop', es: 'Agua: demasiada' },
  },
  light: {
    dark: { fr: 'Lumière : noir', es: 'Luz: oscuridad' },
    dim: { fr: 'Lumière : peu', es: 'Luz: poca' },
    bright: { fr: 'Lumière : beaucoup', es: 'Luz: mucha' },
  },
} satisfies {
  water: Record<WaterLevel, L10n>
  light: Record<LightLevel, L10n>
}

export const PLANT_MISSIONS: PlantMission[] = [
  {
    kind: 'grow',
    days: 10,
    text: {
      fr: 'Les deux pots ont de l’eau, de la lumière et une température douce. Fais avancer les jours jusqu’au jour 10.',
      es: 'Las dos macetas tienen agua, luz y una temperatura suave. Haz avanzar los días hasta el día 10.',
    },
    done: {
      fr: 'Au jour 10, le haricot a une tige verte et des feuilles. Il a trouvé ce qu’il lui faut : de l’eau, de la lumière et de la douceur.',
      es: 'En el día 10, el frijol tiene un tallo verde y hojas. Encontró lo que necesita: agua, luz y una temperatura suave.',
    },
  },
  {
    kind: 'test',
    factor: 'light',
    level: 'dark',
    days: 10,
    text: {
      fr: 'Change une seule chose : mets le pot A dans le noir. Avant d’avancer les jours, dis ce que tu prévois. Va jusqu’au jour 10 et compare avec le pot B.',
      es: 'Cambia una sola cosa: pon la maceta A en la oscuridad. Antes de avanzar los días, di lo que prevés. Ve hasta el día 10 y compara con la maceta B.',
    },
    done: {
      fr: 'Dans le noir, le haricot germe avec les réserves de sa graine. Sa tige s’allonge, fine et pâle. Sans lumière, il ne fabrique pas de matière : il meurt quand les réserves sont finies.',
      es: 'En la oscuridad, el frijol germina con las reservas de su semilla. Su tallo se alarga, fino y pálido. Sin luz no fabrica materia: muere cuando se acaban las reservas.',
    },
  },
  {
    kind: 'test',
    factor: 'water',
    level: 'flood',
    days: 6,
    text: {
      fr: 'Change une seule chose : donne beaucoup trop d’eau au pot A. Va jusqu’au jour 6 et compare avec le pot B.',
      es: 'Cambia una sola cosa: dale demasiada agua a la maceta A. Ve hasta el día 6 y compara con la maceta B.',
    },
    done: {
      fr: 'Dans une terre noyée, la graine manque d’air. Elle pourrit au lieu de germer. Trop d’eau fait du mal, comme pas assez.',
      es: 'En una tierra encharcada, la semilla no tiene aire. Se pudre en lugar de germinar. Demasiada agua hace daño, igual que muy poca.',
    },
  },
  {
    kind: 'test',
    factor: 'water',
    level: 'dry',
    days: 8,
    text: {
      fr: 'Cette fois, ne donne aucune eau au pot A. Rien d’autre ne change. Va jusqu’au jour 8.',
      es: 'Esta vez, no le des nada de agua a la maceta A. No cambia nada más. Ve hasta el día 8.',
    },
    done: {
      fr: 'Une graine sèche ne germe pas. Il lui faut de l’eau pour se réveiller.',
      es: 'Una semilla seca no germina. Necesita agua para despertar.',
    },
  },
  {
    kind: 'test',
    factor: 'temp',
    level: 'cold',
    days: 10,
    text: {
      fr: 'Mets le pot A au froid, à 5 °C. Rien d’autre ne change. Va jusqu’au jour 10.',
      es: 'Pon la maceta A en el frío, a 5 °C. No cambia nada más. Ve hasta el día 10.',
    },
    done: {
      fr: 'Il fait trop froid : la graine ne germe pas. Elle attend une température plus douce.',
      es: 'Hace demasiado frío: la semilla no germina. Espera una temperatura más suave.',
    },
  },
  {
    kind: 'test',
    factor: 'temp',
    level: 'hot',
    days: 6,
    text: {
      fr: 'Mets le pot A à 40 °C. Rien d’autre ne change. Va jusqu’au jour 6.',
      es: 'Pon la maceta A a 40 °C. No cambia nada más. Ve hasta el día 6.',
    },
    done: {
      fr: 'Trop chaud : la graine germe mal, ou pas du tout. Le haricot a besoin d’une température douce, ni froide ni brûlante.',
      es: 'Con demasiado calor, la semilla germina mal o no germina. El frijol necesita una temperatura suave, ni fría ni ardiente.',
    },
  },
  {
    kind: 'fair',
    a: { water: 'right', light: 'dark', temp: 'mild' },
    b: { water: 'right', light: 'bright', temp: 'cool' },
    days: 8,
    text: {
      fr: 'Tu veux savoir si la lumière aide le haricot. Mais les deux pots diffèrent par deux choses : la lumière et la température. Change un réglage pour qu’une seule chose les distingue, puis va jusqu’au jour 8.',
      es: 'Quieres saber si la luz ayuda al frijol. Pero las dos macetas se diferencian en dos cosas: la luz y la temperatura. Cambia un ajuste para que solo una cosa las distinga y ve hasta el día 8.',
    },
    done: {
      fr: 'Un seul réglage est différent. Si les deux plants ne poussent pas pareil, tu sais pourquoi. Un test juste change une seule chose à la fois.',
      es: 'Solo un ajuste es distinto. Si las dos plantas no crecen igual, sabes por qué. Una prueba justa cambia una sola cosa a la vez.',
    },
  },
  {
    kind: 'slow',
    days: 10,
    text: {
      fr: 'Trouve un seul changement qui ralentit le haricot du pot A sans le tuer. Va jusqu’au jour 10 et compare avec le pot B.',
      es: 'Encuentra un solo cambio que haga más lento al frijol de la maceta A sin matarlo. Ve hasta el día 10 y compara con la maceta B.',
    },
    done: {
      fr: 'Un peu moins d’eau, de lumière ou de chaleur ralentit la pousse sans tuer le plant. Les extrêmes (rien, ou trop) le font mourir ou empêchent la graine de germer.',
      es: 'Un poco menos de agua, de luz o de calor frena el crecimiento sin matar la planta. Los extremos (nada, o demasiado) la hacen morir o impiden que la semilla germine.',
    },
  },
]

export const FATE_TEXT: Record<Fate, L10n> = {
  seed: {
    fr: 'Pot A : la graine est dans la terre. Il ne se voit encore rien.',
    es: 'Maceta A: la semilla está en la tierra. Todavía no se ve nada.',
  },
  dry: {
    fr: 'Pot A : sans eau, la graine reste sèche et dure. Elle ne germe pas.',
    es: 'Maceta A: sin agua, la semilla sigue seca y dura. No germina.',
  },
  cold: {
    fr: 'Pot A : il fait trop froid. La graine attend et ne germe pas.',
    es: 'Maceta A: hace demasiado frío. La semilla espera y no germina.',
  },
  rotten: {
    fr: 'Pot A : la terre est noyée. La graine manque d’air et pourrit.',
    es: 'Maceta A: la tierra está encharcada. A la semilla le falta aire y se pudre.',
  },
  burnt: {
    fr: 'Pot A : il fait trop chaud. La graine germe mal, ou pas du tout : ici, elle ne germe pas.',
    es: 'Maceta A: hace demasiado calor. La semilla germina mal o no germina: aquí no germina.',
  },
  green: {
    fr: 'Pot A : le haricot a germé. Sa tige est verte et il porte des feuilles.',
    es: 'Maceta A: el frijol germinó. Su tallo es verde y tiene hojas.',
  },
  slow: {
    fr: 'Pot A : le haricot pousse, mais plus lentement que dans de bonnes conditions.',
    es: 'Maceta A: el frijol crece, pero más despacio que en buenas condiciones.',
  },
  pale: {
    fr: 'Pot A : sans lumière, la tige s’allonge, fine et pâle. Le haricot vit sur les réserves de sa graine.',
    es: 'Maceta A: sin luz, el tallo se alarga, fino y pálido. El frijol vive de las reservas de su semilla.',
  },
  dead: {
    fr: 'Pot A : les réserves de la graine sont finies. Sans lumière, le plant est mort.',
    es: 'Maceta A: las reservas de la semilla se acabaron. Sin luz, la planta murió.',
  },
}

export const PLANT_GROWTH_TEXT = {
  potA: { fr: 'A · à tester', es: 'A · a probar' },
  potB: { fr: 'B · témoin', es: 'B · testigo' },
  editing: { fr: 'Pot à régler', es: 'Maceta por ajustar' },
  water: { fr: 'Eau', es: 'Agua' },
  light: { fr: 'Lumière', es: 'Luz' },
  temp: { fr: 'Température', es: 'Temperatura' },
  days: { fr: 'Jours', es: 'Días' },
  day: { fr: 'Jour', es: 'Día' },
  heightA: { fr: 'Pot A', es: 'Maceta A' },
  heightB: { fr: 'Pot B (témoin)', es: 'Maceta B (testigo)' },
  differences: { fr: 'Réglages différents', es: 'Ajustes distintos' },
  next: { fr: 'Suite', es: 'Siguiente' },
  restart: { fr: 'Recommencer', es: 'Empezar de nuevo' },
  skip: { fr: 'Passer', es: 'Saltar' },
  selectedPot: { fr: 'réglé ici', es: 'ajustado aquí' },
  start: {
    fr: 'Avant de faire avancer les jours, dis ce que tu prévois pour le pot A. Puis compare avec ce que tu observes.',
    es: 'Antes de avanzar los días, di lo que prevés para la maceta A. Después compara con lo que observas.',
  },
  moreDays: {
    fr: 'Les réglages sont bons. Fais avancer les jours jusqu’au jour {days}.',
    es: 'Los ajustes están bien. Haz avanzar los días hasta el día {days}.',
  },
  same: {
    fr: 'Les deux pots ont les mêmes réglages. Change une chose du pot A : {factor}.',
    es: 'Las dos macetas tienen los mismos ajustes. Cambia una cosa de la maceta A: {factor}.',
  },
  sameAny: {
    fr: 'Les deux pots ont les mêmes réglages. Change un seul réglage du pot A.',
    es: 'Las dos macetas tienen los mismos ajustes. Cambia un solo ajuste de la maceta A.',
  },
  many: {
    fr: 'Tu changes {count} choses à la fois : {list}. Si les plants sont différents, tu ne sauras pas pourquoi. Garde un seul réglage différent.',
    es: 'Cambias {count} cosas a la vez: {list}. Si las plantas son distintas, no sabrás por qué. Deja un solo ajuste distinto.',
  },
  wrongFactor: {
    fr: 'Tu changes {list}, mais le défi parle de {factor}. Remets l’autre réglage comme dans le pot B.',
    es: 'Cambias {list}, pero el desafío habla de {factor}. Deja el otro ajuste como en la maceta B.',
  },
  wrongLevel: {
    fr: 'Tu changes bien {factor}, mais pas comme le défi le demande. Relis-le et règle le pot A.',
    es: 'Cambias bien {factor}, pero no como pide el desafío. Vuélvelo a leer y ajusta la maceta A.',
  },
  readGrow: {
    fr: 'Un haricot germe avec de l’eau et une température douce. Pour grandir, il lui faut aussi de la lumière.',
    es: 'Un frijol germina con agua y una temperatura suave. Para crecer, también necesita luz.',
  },
  readTest: {
    fr: 'Pour savoir ce qui agit, on change une seule chose et on garde l’autre pot comme témoin.',
    es: 'Para saber qué actúa, se cambia una sola cosa y se deja la otra maceta como testigo.',
  },
  slowHint: {
    fr: 'Ce changement ne ralentit pas simplement le haricot. Essaie un réglage moins extrême.',
    es: 'Ese cambio no hace solo más lento al frijol. Prueba un ajuste menos extremo.',
  },
  cm: { fr: 'cm', es: 'cm' },
} satisfies Record<string, L10n>
