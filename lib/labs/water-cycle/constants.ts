import type { L10n } from '@/lib/i18n/types'
import type {
  CycleMission,
  CyclePlace,
  CyclePlaceInfo,
  CycleSpotState,
  CycleStage,
  CycleStageInfo,
} from '@/lib/labs/water-cycle/types'

export const WATER_CYCLE_VIEW_WIDTH = 360
export const WATER_CYCLE_VIEW_HEIGHT = 270
/** Radius of the touch area of a round button: 40 px on a 375 px screen. */
export const WATER_CYCLE_SPOT_RADIUS = 21
export const WATER_CYCLE_LABEL_HEIGHT = 20

export const WATER_CYCLE_SUN_RAYS =
  'M69 44 H75 M62.3 60.3 L66.5 64.5 M46 67 V73 M29.7 60.3 L25.5 64.5 M23 44 H17 M29.7 27.7 L25.5 23.5 M46 21 V15 M62.3 27.7 L66.5 23.5'
export const WATER_CYCLE_SEA =
  'M0 182 Q12 177 24 182 T48 182 T72 182 T96 182 T120 182 T144 182 L152 182 V270 H0 Z'
export const WATER_CYCLE_WAVES =
  'M18 204 q7 -5 14 0 t14 0 M84 230 q7 -5 14 0 t14 0 M36 252 q7 -5 14 0 t14 0'
export const WATER_CYCLE_LAND =
  'M132 186 L170 172 L206 160 L226 152 H360 V270 H132 Z'
export const WATER_CYCLE_GRASS = 'M146 181 L170 172 L206 160 L226 152 H360'
export const WATER_CYCLE_AQUIFER =
  'M150 244 Q255 232 360 240 V262 Q255 256 150 264 Z'
export const WATER_CYCLE_MOUNTAIN = '222,152 285,60 348,152'
export const WATER_CYCLE_SNOW = '285,60 271,81 279,78 285,86 291,78 299,81'
/** From the mountain to the sea: the dashes of the runoff flow the same way. */
export const WATER_CYCLE_RIVER =
  'M266 112 C258 128 248 140 232 150 S196 160 176 170 S156 178 146 183'
export const WATER_CYCLE_CLOUD =
  'M214 66 a13 13 0 0 1 2 -26 a18 18 0 0 1 35 -4 a14 14 0 0 1 8 30 Z'
export const WATER_CYCLE_DROP =
  'M0 -11 C5 -4 8 0 8 4 A8 8 0 1 1 -8 4 C-8 0 -5 -4 0 -11 Z'

export const WATER_CYCLE_STAGE_IDS: CycleStage[] = [
  'evaporation',
  'condensation',
  'precipitation',
  'runoff',
  'infiltration',
]

export const WATER_CYCLE_STAGES: Record<CycleStage, CycleStageInfo> = {
  evaporation: {
    rank: 1,
    from: ['sea'],
    to: 'sky',
    spot: { x: 75, y: 150 },
    label: { x: 75, y: 118 },
    name: { fr: 'Évaporation', es: 'Evaporación' },
    where: { fr: 'Au-dessus de la mer', es: 'Sobre el mar' },
    water: { fr: 'liquide → gaz', es: 'líquido → gas' },
    reading: {
      fr: 'Le Soleil chauffe la mer, les lacs et les sols mouillés. Un peu d’eau liquide devient de la vapeur d’eau, un gaz invisible qui monte dans l’air. Le sel reste dans la mer.',
      es: 'El Sol calienta el mar, los lagos y los suelos mojados. Un poco de agua líquida se convierte en vapor de agua, un gas invisible que sube por el aire. La sal se queda en el mar.',
    },
    find: {
      fr: 'Trouve l’évaporation : l’eau liquide devient de la vapeur d’eau, un gaz invisible.',
      es: 'Encuentra la evaporación: el agua líquida se convierte en vapor de agua, un gas invisible.',
    },
    clue: {
      fr: 'Cherche une grande étendue d’eau chauffée par le Soleil.',
      es: 'Busca una gran extensión de agua calentada por el Sol.',
    },
    found: {
      fr: 'C’est bien là : au-dessus de la mer, l’eau liquide devient de la vapeur.',
      es: 'Ahí es: sobre el mar, el agua líquida se convierte en vapor.',
    },
  },
  condensation: {
    rank: 2,
    from: ['sky'],
    to: 'cloud',
    spot: { x: 235, y: 46 },
    label: { x: 235, y: 14 },
    name: { fr: 'Condensation', es: 'Condensación' },
    where: { fr: 'Le nuage', es: 'La nube' },
    water: { fr: 'gaz → liquide', es: 'gas → líquido' },
    reading: {
      fr: 'En montant, la vapeur d’eau se refroidit. Elle redevient de minuscules gouttes d’eau liquide : c’est la condensation. Un nuage est fait de ces gouttelettes ou de cristaux de glace, pas de vapeur.',
      es: 'Al subir, el vapor de agua se enfría. Vuelve a ser gotitas de agua líquida: es la condensación. Una nube está hecha de esas gotitas o de cristales de hielo, no de vapor.',
    },
    find: {
      fr: 'Trouve la condensation : la vapeur d’eau se refroidit et redevient de minuscules gouttes.',
      es: 'Encuentra la condensación: el vapor de agua se enfría y vuelve a ser gotitas.',
    },
    clue: {
      fr: 'Cherche en hauteur, là où l’air est plus froid.',
      es: 'Busca en lo alto, donde el aire es más frío.',
    },
    found: {
      fr: 'C’est bien là : en altitude, la vapeur refroidie forme le nuage.',
      es: 'Ahí es: en lo alto, el vapor enfriado forma la nube.',
    },
  },
  precipitation: {
    rank: 3,
    from: ['cloud'],
    to: 'ground',
    spot: { x: 262, y: 100 },
    label: { x: 262, y: 134 },
    name: { fr: 'Précipitations', es: 'Precipitaciones' },
    where: { fr: 'Sous le nuage', es: 'Debajo de la nube' },
    water: { fr: 'liquide ou solide', es: 'líquido o sólido' },
    reading: {
      fr: 'Dans le nuage, les gouttelettes se rassemblent et grossissent. Devenues trop lourdes, elles tombent : pluie, neige ou grêle. Ce sont les précipitations.',
      es: 'En la nube, las gotitas se juntan y crecen. Cuando pesan demasiado, caen: lluvia, nieve o granizo. Son las precipitaciones.',
    },
    find: {
      fr: 'Trouve les précipitations : l’eau tombe du nuage en pluie, en neige ou en grêle.',
      es: 'Encuentra las precipitaciones: el agua cae de la nube en forma de lluvia, nieve o granizo.',
    },
    clue: {
      fr: 'Cherche sous le nuage.',
      es: 'Busca debajo de la nube.',
    },
    found: {
      fr: 'C’est bien là : sous le nuage, l’eau tombe en pluie ou en neige.',
      es: 'Ahí es: debajo de la nube, el agua cae en forma de lluvia o de nieve.',
    },
  },
  runoff: {
    rank: 4,
    from: ['ground', 'aquifer'],
    to: 'sea',
    spot: { x: 196, y: 163 },
    label: { x: 196, y: 194 },
    name: { fr: 'Ruissellement', es: 'Escorrentía' },
    where: { fr: 'La rivière', es: 'El río' },
    water: { fr: 'liquide', es: 'líquido' },
    reading: {
      fr: 'Une partie de l’eau tombée coule à la surface du sol. Elle rejoint les ruisseaux, puis les rivières, et retourne à la mer : c’est le ruissellement.',
      es: 'Una parte del agua caída corre por la superficie del suelo. Llega a los arroyos, luego a los ríos, y vuelve al mar: es la escorrentía.',
    },
    find: {
      fr: 'Trouve le ruissellement : l’eau coule à la surface du sol et rejoint la rivière.',
      es: 'Encuentra la escorrentía: el agua corre por la superficie del suelo y llega al río.',
    },
    clue: {
      fr: 'Cherche l’eau qui descend de la montagne vers la mer.',
      es: 'Busca el agua que baja de la montaña hacia el mar.',
    },
    found: {
      fr: 'C’est bien là : l’eau descend la pente et suit la rivière jusqu’à la mer.',
      es: 'Ahí es: el agua baja por la pendiente y sigue el río hasta el mar.',
    },
  },
  infiltration: {
    rank: 4,
    from: ['ground'],
    to: 'aquifer',
    spot: { x: 300, y: 200 },
    label: { x: 300, y: 168 },
    name: { fr: 'Infiltration', es: 'Infiltración' },
    where: { fr: 'Dans le sol', es: 'En el suelo' },
    water: { fr: 'liquide', es: 'líquido' },
    reading: {
      fr: 'Une autre partie de l’eau entre dans le sol : c’est l’infiltration. Elle remplit les nappes d’eau souterraines, qui alimentent lentement les sources et les rivières.',
      es: 'Otra parte del agua entra en el suelo: es la infiltración. Llena las aguas subterráneas, que alimentan poco a poco los manantiales y los ríos.',
    },
    find: {
      fr: 'Trouve l’infiltration : l’eau entre dans le sol et rejoint l’eau souterraine.',
      es: 'Encuentra la infiltración: el agua entra en el suelo y llega al agua subterránea.',
    },
    clue: {
      fr: 'Cherche sous la surface du sol.',
      es: 'Busca bajo la superficie del suelo.',
    },
    found: {
      fr: 'C’est bien là : l’eau s’enfonce dans le sol jusqu’à l’eau souterraine.',
      es: 'Ahí es: el agua se mete en el suelo hasta el agua subterránea.',
    },
  },
}

export const WATER_CYCLE_PLACES: Record<CyclePlace, CyclePlaceInfo> = {
  sea: {
    x: 100,
    y: 215,
    name: { fr: 'dans la mer', es: 'en el mar' },
    prompt: {
      fr: 'La goutte est dans la mer. Le Soleil chauffe l’eau : touche l’étape qui emporte la goutte dans l’air.',
      es: 'La gota está en el mar. El Sol calienta el agua: toca la etapa que se lleva la gota al aire.',
    },
  },
  sky: {
    x: 140,
    y: 95,
    name: { fr: 'dans l’air', es: 'en el aire' },
    prompt: {
      fr: 'La goutte est devenue de la vapeur invisible. Elle monte et se refroidit : touche l’étape qui forme le nuage.',
      es: 'La gota se ha convertido en vapor invisible. Sube y se enfría: toca la etapa que forma la nube.',
    },
  },
  cloud: {
    x: 222,
    y: 80,
    name: { fr: 'dans le nuage', es: 'en la nube' },
    prompt: {
      fr: 'La goutte est dans le nuage. Les gouttes grossissent et deviennent lourdes : touche l’étape qui les fait tomber.',
      es: 'La gota está en la nube. Las gotas crecen y pesan cada vez más: toca la etapa que las hace caer.',
    },
  },
  ground: {
    x: 228,
    y: 161,
    name: { fr: 'sur le sol', es: 'sobre el suelo' },
    prompt: {
      fr: 'La goutte est tombée au pied de la montagne. Elle peut couler à la surface ou entrer dans le sol : choisis une étape.',
      es: 'La gota ha caído al pie de la montaña. Puede correr por la superficie o entrar en el suelo: elige una etapa.',
    },
  },
  aquifer: {
    x: 300,
    y: 246,
    name: { fr: 'sous terre', es: 'bajo tierra' },
    prompt: {
      fr: 'La goutte est dans l’eau souterraine. Elle avance lentement, ressort à une source et rejoint la rivière. Touche l’étape qui la ramène à la mer.',
      es: 'La gota está en el agua subterránea. Avanza despacio, sale por un manantial y llega al río. Toca la etapa que la devuelve al mar.',
    },
  },
}

/** Find each stage, then order them, then follow a drop along both ways back to the sea. */
export const WATER_CYCLE_MISSIONS: CycleMission[] = [
  { kind: 'find', stage: 'evaporation' },
  { kind: 'find', stage: 'precipitation' },
  { kind: 'find', stage: 'condensation' },
  { kind: 'find', stage: 'runoff' },
  { kind: 'find', stage: 'infiltration' },
  { kind: 'order' },
  { kind: 'follow', through: null },
  { kind: 'follow', through: 'aquifer' },
]

/** What to think about when the next stage to place has this rank (first entry: rank 1). */
export const WATER_CYCLE_ORDER_HINTS: L10n[] = [
  {
    fr: 'Le voyage commence dans la mer, quand le Soleil chauffe l’eau. Quelle étape est-ce ?',
    es: 'El viaje empieza en el mar, cuando el Sol calienta el agua. ¿Qué etapa es?',
  },
  {
    fr: 'Après l’évaporation, la vapeur monte et se refroidit. Que forme-t-elle ?',
    es: 'Después de la evaporación, el vapor sube y se enfría. ¿Qué forma?',
  },
  {
    fr: 'Le nuage est formé. Comment l’eau redescend-elle vers le sol ?',
    es: 'La nube ya está formada. ¿Cómo vuelve a bajar el agua al suelo?',
  },
  {
    fr: 'L’eau est tombée sur le sol. Elle peut couler à la surface ou entrer dans le sol.',
    es: 'El agua ha caído al suelo. Puede correr por la superficie o entrar en el suelo.',
  },
]

export const WATER_CYCLE_SPOT_STYLES: Record<
  CycleSpotState,
  { ring: string; mark: string }
> = {
  idle: {
    ring: 'fill-background/90 stroke-signal',
    mark: 'anim-pulse-soft fill-signal',
  },
  active: { ring: 'fill-signal stroke-background', mark: 'fill-background' },
  right: { ring: 'fill-good stroke-background', mark: 'fill-background' },
  wrong: { ring: 'fill-bad stroke-background', mark: 'fill-background' },
}

export const WATER_CYCLE_CLOUD_STYLES = {
  calm: 'fill-snow',
  forming: 'anim-pulse-soft fill-snow',
  raining: 'fill-stone',
}

/** Vapour leaving the sea. Drawn as faint rings: the real gas cannot be seen. */
export const WATER_CYCLE_VAPOUR = [
  { key: 'v0', x: 28, y: 176, delay: '[animation-delay:0ms]' },
  { key: 'v1', x: 52, y: 174, delay: '[animation-delay:600ms]' },
  { key: 'v2', x: 102, y: 176, delay: '[animation-delay:1200ms]' },
  { key: 'v3', x: 124, y: 174, delay: '[animation-delay:1800ms]' },
  { key: 'v4', x: 142, y: 176, delay: '[animation-delay:2400ms]' },
]

/** Vapour rising into the cloud, where it turns back into droplets. */
export const WATER_CYCLE_RISING = [
  { key: 'r0', x: 206, y: 114, delay: '[animation-delay:0ms]' },
  { key: 'r1', x: 222, y: 120, delay: '[animation-delay:1000ms]' },
  { key: 'r2', x: 238, y: 114, delay: '[animation-delay:2000ms]' },
]

export const WATER_CYCLE_RAIN = [
  {
    key: 'd0',
    x1: 220,
    y1: 70,
    x2: 218,
    y2: 77,
    delay: '[animation-delay:0ms]',
  },
  {
    key: 'd1',
    x1: 232,
    y1: 72,
    x2: 230,
    y2: 79,
    delay: '[animation-delay:350ms]',
  },
  {
    key: 'd2',
    x1: 244,
    y1: 70,
    x2: 242,
    y2: 77,
    delay: '[animation-delay:700ms]',
  },
  {
    key: 'd3',
    x1: 256,
    y1: 72,
    x2: 254,
    y2: 79,
    delay: '[animation-delay:1050ms]',
  },
  {
    key: 'd4',
    x1: 226,
    y1: 84,
    x2: 224,
    y2: 91,
    delay: '[animation-delay:500ms]',
  },
  {
    key: 'd5',
    x1: 250,
    y1: 84,
    x2: 248,
    y2: 91,
    delay: '[animation-delay:900ms]',
  },
]

/** Water going down from the surface to the groundwater. */
export const WATER_CYCLE_SEEPS = [
  { key: 's0', x: 244, y1: 158, y2: 238 },
  { key: 's1', x: 270, y1: 158, y2: 236 },
  { key: 's2', x: 332, y1: 158, y2: 236 },
]

export const WATER_CYCLE_TEXT = {
  next: { fr: 'Défi suivant', es: 'Siguiente reto' },
  skip: { fr: 'Passer', es: 'Saltar' },
  findMiss: { fr: 'Ici, c’est « {picked} ».', es: 'Aquí es «{picked}».' },
  order: {
    fr: 'Range les cinq étapes dans l’ordre du voyage de l’eau. Commence par ce qui se passe au-dessus de la mer.',
    es: 'Ordena las cinco etapas del viaje del agua. Empieza por lo que pasa sobre el mar.',
  },
  orderDone: {
    fr: 'L’ordre est bon. Le ruissellement et l’infiltration se font en même temps : une partie de la pluie coule, une autre entre dans le sol.',
    es: 'El orden es correcto. La escorrentía y la infiltración ocurren a la vez: una parte de la lluvia corre, otra entra en el suelo.',
  },
  follow: {
    fr: 'Suis une goutte d’eau jusqu’à son retour dans la mer.',
    es: 'Sigue una gota de agua hasta que vuelva al mar.',
  },
  followGround: {
    fr: 'Cette fois, fais passer la goutte par le sol avant son retour dans la mer.',
    es: 'Esta vez, haz pasar la gota por el suelo antes de que vuelva al mar.',
  },
  followMiss: {
    fr: '« {picked} » ne part pas de l’endroit où se trouve la goutte.',
    es: '«{picked}» no empieza donde está la gota.',
  },
  followRetry: {
    fr: 'La goutte est revenue à la mer en coulant à la surface. Recommence un tour et fais-la entrer dans le sol.',
    es: 'La gota ha vuelto al mar corriendo por la superficie. Da otra vuelta y hazla entrar en el suelo.',
  },
  followDone: {
    fr: 'La goutte est revenue dans la mer. Elle peut repartir : le cycle de l’eau recommence sans cesse.',
    es: 'La gota ha vuelto al mar. Puede salir otra vez: el ciclo del agua vuelve a empezar sin parar.',
  },
  followGroundDone: {
    fr: 'La goutte a traversé le sol, puis rejoint la rivière et la mer. Ce chemin sous terre est beaucoup plus lent.',
    es: 'La gota ha atravesado el suelo y después ha llegado al río y al mar. Ese camino bajo tierra es mucho más lento.',
  },
  stage: { fr: 'Étape', es: 'Etapa' },
  water: { fr: 'État de l’eau', es: 'Estado del agua' },
  drop: { fr: 'La goutte est', es: 'La gota está' },
  progress: { fr: 'Étapes rangées', es: 'Etapas ordenadas' },
  challenge: { fr: 'Défi', es: 'Reto' },
  none: { fr: '—', es: '—' },
  readIntro: {
    fr: 'L’eau de la Terre circule sans cesse entre la mer, l’air, les nuages et le sol : c’est le cycle de l’eau. C’est toujours la même eau, qui change de place et d’état. Touche un rond pour voir une étape.',
    es: 'El agua de la Tierra circula sin parar entre el mar, el aire, las nubes y el suelo: es el ciclo del agua. Siempre es la misma agua, que cambia de lugar y de estado. Toca un círculo para ver una etapa.',
  },
} satisfies Record<string, L10n>
