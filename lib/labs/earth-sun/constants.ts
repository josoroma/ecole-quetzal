import type { L10n } from '@/lib/i18n/types'
import type {
  EarthSunMission,
  EarthSunMode,
  EarthSunSpeed,
  Place,
  SeasonId,
} from '@/lib/labs/earth-sun/types'

export const DAY_VIEW_BOX = '0 0 360 224'
export const DAY_SUN = { x: -14, y: 112, radius: 66 }
export const DAY_EARTH = { x: 245, y: 112, radius: 76 }
/** Rays start here and stop just short of the Earth. */
export const DAY_RAYS_START = 62
export const DAY_RAYS_GAP = 10
export const DAY_RAYS_Y = [62, 87, 112, 137, 162]
/** Meridians drawn on the globe, one every 45 degrees. */
export const MERIDIAN_COUNT = 8
/** Where the sign for the sense of rotation sits, in degrees round the Earth. */
export const TURN_ARC = { from: 20, to: 75, gap: 10 }
export const DAY_LABEL_Y = 212
export const DAY_SUN_LABEL = { x: 12, y: 190 }

export const SEASONS_VIEW_BOX = '0 0 360 330'
export const ORBIT = { x: 180, y: 100, rx: 128, ry: 54 }
export const ORBIT_SUN_RADIUS = 16
export const ORBIT_EARTH_RADIUS = 11
/** How far the month names sit outside the orbit. */
export const MONTH_LABEL_OFFSET = { x: 22, y: 15 }
export const MONTH_HIT_RADIUS = 14
export const INSET = { x: 220, y: 262, radius: 44 }
/** The axis sticks out of the globe by this much at each pole. */
export const AXIS_OVERSHOOT = 10
export const INSET_RAYS_Y = [232, 247, 262, 277, 292]
export const INSET_RAYS_START = 24
export const INSET_RAYS_GAP = 8

/** Tilt of the Earth's axis, in degrees. */
export const AXIS_TILT = 23.44
/** Day of the year of the March equinox and of the December solstice, as the formulas use them. */
export const EQUINOX_DAY = 80
export const DECEMBER_SOLSTICE_DAY = 355
export const YEAR_DAYS = 365
/** The day of the 15th of each month: where each month sits on the orbit. */
export const MONTH_DAYS = [
  15, 46, 74, 105, 135, 166, 196, 227, 258, 288, 319, 349,
]

/** Hours the Earth turns in one second, and months that go by in one second. */
export const DAY_RATES: Record<EarthSunSpeed, number> = {
  pause: 0,
  lent: 1,
  normal: 3,
  rapide: 8,
}
export const SEASON_RATES: Record<EarthSunSpeed, number> = {
  pause: 0,
  lent: 0.5,
  normal: 1,
  rapide: 2.5,
}
/** Longest step taken at once, so that a hidden tab does not make the Earth jump. */
export const MAX_STEP_SECONDS = 0.1

export const EARTH_SUN_SPEEDS: readonly EarthSunSpeed[] = [
  'pause',
  'lent',
  'normal',
  'rapide',
]

export const SUNRISE_HOUR = 6
export const SUNSET_HOUR = 18

/** North-pole seasons by month index (0 is January); the south is six months away. */
export const NORTH_SEASONS: SeasonId[] = [
  'hiver',
  'hiver',
  'printemps',
  'printemps',
  'printemps',
  'ete',
  'ete',
  'ete',
  'automne',
  'automne',
  'automne',
  'hiver',
]

export const PLACES: Place[] = [
  {
    id: 'costa-rica',
    name: { fr: 'Costa Rica', es: 'Costa Rica' },
    latitude: 10,
    tone: 'fill-sun',
  },
  {
    id: 'paris',
    name: { fr: 'Paris', es: 'París' },
    latitude: 49,
    tone: 'fill-fire',
  },
  {
    id: 'buenos-aires',
    name: { fr: 'Buenos Aires', es: 'Buenos Aires' },
    latitude: -35,
    tone: 'fill-leaf',
  },
]

export const MONTH_NAMES: L10n[] = [
  { fr: 'janvier', es: 'enero' },
  { fr: 'février', es: 'febrero' },
  { fr: 'mars', es: 'marzo' },
  { fr: 'avril', es: 'abril' },
  { fr: 'mai', es: 'mayo' },
  { fr: 'juin', es: 'junio' },
  { fr: 'juillet', es: 'julio' },
  { fr: 'août', es: 'agosto' },
  { fr: 'septembre', es: 'septiembre' },
  { fr: 'octobre', es: 'octubre' },
  { fr: 'novembre', es: 'noviembre' },
  { fr: 'décembre', es: 'diciembre' },
]

export const MONTH_SHORT: L10n[] = [
  { fr: 'janv.', es: 'ene.' },
  { fr: 'févr.', es: 'feb.' },
  { fr: 'mars', es: 'mar.' },
  { fr: 'avr.', es: 'abr.' },
  { fr: 'mai', es: 'may.' },
  { fr: 'juin', es: 'jun.' },
  { fr: 'juil.', es: 'jul.' },
  { fr: 'août', es: 'ago.' },
  { fr: 'sept.', es: 'sep.' },
  { fr: 'oct.', es: 'oct.' },
  { fr: 'nov.', es: 'nov.' },
  { fr: 'déc.', es: 'dic.' },
]

export const EARTH_SUN_MISSIONS: EarthSunMission[] = [
  {
    id: 'noon',
    mode: 'jour-nuit',
    goal: { kind: 'hour', at: 12, within: 0.75 },
    start: 3,
    text: {
      fr: 'Fais qu’il soit midi au Costa Rica : le marqueur doit faire face au Soleil.',
      es: 'Haz que sea mediodía en Costa Rica: el marcador debe mirar al Sol.',
    },
    done: {
      fr: 'À midi, le Costa Rica fait face au Soleil : c’est le milieu de la journée.',
      es: 'A mediodía, Costa Rica mira al Sol: es la mitad del día.',
    },
    hint: {
      fr: 'Le Soleil est à gauche. Tourne la Terre jusqu’à ce que le marqueur soit tout à gauche.',
      es: 'El Sol está a la izquierda. Gira la Tierra hasta que el marcador quede todo a la izquierda.',
    },
  },
  {
    id: 'night',
    mode: 'jour-nuit',
    goal: { kind: 'night' },
    start: 12,
    text: {
      fr: 'Fais nuit au Costa Rica : place le marqueur du côté sombre de la Terre.',
      es: 'Haz que sea de noche en Costa Rica: pon el marcador en el lado oscuro de la Tierra.',
    },
    done: {
      fr: 'Le marqueur est du côté que le Soleil n’éclaire pas : c’est la nuit. De l’autre côté de la Terre, c’est le jour.',
      es: 'El marcador está en el lado que el Sol no ilumina: es de noche. Al otro lado de la Tierra es de día.',
    },
    hint: {
      fr: 'Le côté sombre est à droite, loin du Soleil. Amène le marqueur jusque-là.',
      es: 'El lado oscuro está a la derecha, lejos del Sol. Lleva el marcador hasta allí.',
    },
  },
  {
    id: 'sunrise',
    mode: 'jour-nuit',
    goal: { kind: 'hour', at: SUNRISE_HOUR, within: 0.5 },
    start: 12,
    text: {
      fr: 'Fais lever le Soleil au Costa Rica : le marqueur passe de la nuit au jour, en haut de la Terre.',
      es: 'Haz que salga el Sol en Costa Rica: el marcador pasa de la noche al día, arriba de la Tierra.',
    },
    done: {
      fr: 'Le Soleil se lève quand le marqueur arrive sur la ligne entre la nuit et le jour. Ici, il est 6 h environ.',
      es: 'El Sol sale cuando el marcador llega a la línea entre la noche y el día. Aquí son las 6 h más o menos.',
    },
    hint: {
      fr: 'La Terre tourne vers la gauche. Le marqueur vient de la nuit, à droite, et monte vers le haut.',
      es: 'La Tierra gira hacia la izquierda. El marcador viene de la noche, a la derecha, y sube.',
    },
  },
  {
    id: 'sunset',
    mode: 'jour-nuit',
    goal: { kind: 'hour', at: SUNSET_HOUR, within: 0.5 },
    start: 9,
    text: {
      fr: 'Fais coucher le Soleil au Costa Rica : le marqueur quitte le jour, en bas de la Terre.',
      es: 'Haz que se ponga el Sol en Costa Rica: el marcador deja el día, abajo de la Tierra.',
    },
    done: {
      fr: 'Le Soleil se couche quand le marqueur entre dans l’ombre. Ici, il est 18 h environ.',
      es: 'El Sol se pone cuando el marcador entra en la sombra. Aquí son las 18 h más o menos.',
    },
    hint: {
      fr: 'Le marqueur doit descendre jusqu’à la ligne entre le jour et la nuit, en bas.',
      es: 'El marcador debe bajar hasta la línea entre el día y la noche, abajo.',
    },
  },
  {
    id: 'opposite',
    mode: 'jour-nuit',
    goal: { kind: 'hour', at: 0, within: 0.75 },
    start: 12,
    text: {
      fr: 'Fais qu’il soit midi à l’opposé de la Terre : l’autre marqueur fait face au Soleil. Quelle heure est-il au Costa Rica ?',
      es: 'Haz que sea mediodía en el lado opuesto de la Tierra: el otro marcador mira al Sol. ¿Qué hora es en Costa Rica?',
    },
    done: {
      fr: 'Quand il est midi d’un côté, il est minuit de l’autre : 12 heures d’écart, un demi-tour de la Terre.',
      es: 'Cuando es mediodía de un lado, es medianoche del otro: 12 horas de diferencia, media vuelta de la Tierra.',
    },
    hint: {
      fr: 'Le deuxième marqueur est de l’autre côté de la Terre. Tourne jusqu’à ce qu’il soit tout à gauche.',
      es: 'El segundo marcador está al otro lado de la Tierra. Gira hasta que quede todo a la izquierda.',
    },
  },
  {
    id: 'turn',
    mode: 'jour-nuit',
    goal: { kind: 'turn', hours: 24 },
    start: 6,
    text: {
      fr: 'Fais faire un tour complet à la Terre. Lis le compteur : combien d’heures cela fait-il ?',
      es: 'Haz que la Tierra dé una vuelta completa. Lee el contador: ¿cuántas horas son?',
    },
    done: {
      fr: 'Un tour complet de la Terre sur elle-même dure environ 24 heures : un jour et une nuit.',
      es: 'Una vuelta completa de la Tierra sobre sí misma dura unas 24 horas: un día y una noche.',
    },
    hint: {
      fr: 'Continue de tourner : le compteur doit arriver à 24 h.',
      es: 'Sigue girando: el contador debe llegar a 24 h.',
    },
  },
  {
    id: 'north-summer',
    mode: 'saisons',
    goal: { kind: 'declination', min: 15 },
    start: 0,
    text: {
      fr: 'Trouve un mois où le pôle Nord penche vers le Soleil. Quelle saison est-ce dans l’hémisphère nord ?',
      es: 'Encuentra un mes en que el polo Norte se inclina hacia el Sol. ¿Qué estación es en el hemisferio norte?',
    },
    done: {
      fr: 'Quand le pôle Nord penche vers le Soleil, le nord reçoit des rayons plus directs et des jours plus longs : c’est l’été au nord.',
      es: 'Cuando el polo Norte se inclina hacia el Sol, el norte recibe rayos más directos y días más largos: es verano en el norte.',
    },
    hint: {
      fr: 'L’axe penche toujours vers la droite. Il penche vers le Soleil quand la Terre est à gauche.',
      es: 'El eje se inclina siempre hacia la derecha. Se inclina hacia el Sol cuando la Tierra está a la izquierda.',
    },
  },
  {
    id: 'north-winter',
    mode: 'saisons',
    goal: { kind: 'season', hemisphere: 'nord', season: 'hiver' },
    start: 5,
    text: {
      fr: 'Choisis un mois d’hiver dans l’hémisphère nord.',
      es: 'Elige un mes de invierno en el hemisferio norte.',
    },
    done: {
      fr: 'En hiver au nord, le pôle penche loin du Soleil : les rayons sont plus obliques et les jours plus courts.',
      es: 'En invierno en el norte, el polo se inclina lejos del Sol: los rayos son más oblicuos y los días más cortos.',
    },
    hint: {
      fr: 'Cherche la Terre à droite du Soleil : l’axe penche alors loin de lui.',
      es: 'Busca la Tierra a la derecha del Sol: entonces el eje se inclina lejos de él.',
    },
  },
  {
    id: 'south-summer',
    mode: 'saisons',
    goal: { kind: 'season', hemisphere: 'sud', season: 'ete' },
    start: 6,
    text: {
      fr: 'Choisis un mois où c’est l’été dans l’hémisphère sud.',
      es: 'Elige un mes en que es verano en el hemisferio sur.',
    },
    done: {
      fr: 'Quand c’est l’hiver au nord, c’est l’été au sud. Les saisons sont opposées des deux côtés de l’équateur.',
      es: 'Cuando es invierno en el norte, es verano en el sur. Las estaciones son opuestas a cada lado del ecuador.',
    },
    hint: {
      fr: 'Les saisons sont à l’envers. Cherche un mois où c’est l’hiver au nord.',
      es: 'Las estaciones están al revés. Busca un mes en que es invierno en el norte.',
    },
  },
  {
    id: 'equinox',
    mode: 'saisons',
    goal: { kind: 'equinox', within: 5 },
    start: 5,
    text: {
      fr: 'Trouve un mois où le jour dure presque 12 h partout. L’axe ne penche alors ni vers le Soleil ni loin de lui.',
      es: 'Encuentra un mes en que el día dura casi 12 h en todas partes. El eje no se inclina ni hacia el Sol ni lejos de él.',
    },
    done: {
      fr: 'En mars et en septembre, l’axe penche de côté par rapport au Soleil : le jour et la nuit durent presque autant partout.',
      es: 'En marzo y en septiembre, el eje se inclina de lado respecto al Sol: el día y la noche duran casi lo mismo en todas partes.',
    },
    hint: {
      fr: 'Regarde la Terre tout en haut ou tout en bas de l’orbite.',
      es: 'Mira la Tierra arriba del todo o abajo del todo de la órbita.',
    },
  },
  {
    id: 'north-autumn',
    mode: 'saisons',
    goal: { kind: 'season', hemisphere: 'nord', season: 'automne' },
    start: 0,
    text: {
      fr: 'Choisis un mois d’automne dans l’hémisphère nord.',
      es: 'Elige un mes de otoño en el hemisferio norte.',
    },
    done: {
      fr: 'Septembre, octobre, novembre : au nord, les jours raccourcissent. Au sud, c’est le printemps.',
      es: 'Septiembre, octubre, noviembre: en el norte, los días se acortan. En el sur es primavera.',
    },
    hint: {
      fr: 'L’automne vient après l’été : cherche entre juin, à gauche, et décembre, à droite, en bas du dessin.',
      es: 'El otoño viene después del verano: busca entre junio, a la izquierda, y diciembre, a la derecha, abajo del dibujo.',
    },
  },
  {
    id: 'equator',
    mode: 'saisons',
    goal: { kind: 'visit', months: [5, 11] },
    start: 2,
    text: {
      fr: 'Choisis juin, puis décembre. Chaque fois, lis la durée du jour au Costa Rica et à Paris.',
      es: 'Elige junio y luego diciembre. Cada vez, lee la duración del día en Costa Rica y en París.',
    },
    done: {
      fr: 'Au Costa Rica, le jour change d’un peu plus d’une heure entre juin et décembre. À Paris, il change d’environ 8 heures.',
      es: 'En Costa Rica, el día cambia un poco más de una hora entre junio y diciembre. En París cambia unas 8 horas.',
    },
    hint: {
      fr: 'Il reste un mois à visiter : juin ou décembre. Touche son nom sur l’orbite.',
      es: 'Falta un mes por visitar: junio o diciembre. Toca su nombre en la órbita.',
    },
  },
]

export const EARTH_SUN_MODES: readonly EarthSunMode[] = ['jour-nuit', 'saisons']

export const EARTH_SUN_TEXT = {
  next: { fr: 'Défi suivant', es: 'Siguiente reto' },
  skip: { fr: 'Passer', es: 'Saltar' },
  speed: { fr: 'Vitesse', es: 'Velocidad' },
  pause: { fr: 'Pause', es: 'Pausa' },
  lent: { fr: 'Lent', es: 'Lento' },
  normal: { fr: 'Normal', es: 'Normal' },
  rapide: { fr: 'Rapide', es: 'Rápido' },
  hourSlider: {
    fr: 'Heure au Costa Rica',
    es: 'Hora en Costa Rica',
  },
  monthSlider: { fr: 'Mois', es: 'Mes' },
  sun: { fr: 'Soleil', es: 'Sol' },
  home: { fr: 'Costa Rica', es: 'Costa Rica' },
  opposite: { fr: 'À l’opposé', es: 'Al lado opuesto' },
  daySide: { fr: 'Côté jour', es: 'Lado de día' },
  nightSide: { fr: 'Côté nuit', es: 'Lado de noche' },
  day: { fr: 'jour', es: 'día' },
  night: { fr: 'nuit', es: 'noche' },
  hour: { fr: 'Heure', es: 'Hora' },
  turned: { fr: 'Tour fait', es: 'Vuelta hecha' },
  turnedValue: { fr: '{n} h sur 24', es: '{n} h de 24' },
  turnedHint: { fr: 'depuis le début du défi', es: 'desde el inicio del reto' },
  pole: { fr: 'N', es: 'N' },
  month: { fr: 'Mois', es: 'Mes' },
  northSeason: { fr: 'Hémisphère nord', es: 'Hemisferio norte' },
  southSeason: { fr: 'Hémisphère sud', es: 'Hemisferio sur' },
  dayLength: { fr: 'Jour à {place}', es: 'Día en {place}' },
  hiver: { fr: 'hiver', es: 'invierno' },
  printemps: { fr: 'printemps', es: 'primavera' },
  ete: { fr: 'été', es: 'verano' },
  automne: { fr: 'automne', es: 'otoño' },
  readDay: {
    fr: 'La Terre tourne sur elle-même : un tour dure environ 24 heures. Le côté tourné vers le Soleil est éclairé, c’est le jour. L’autre côté est dans l’ombre, c’est la nuit. Le Soleil ne bouge pas : ce sont les lieux qui tournent avec la Terre. Les heures 6 h et 18 h sont celles d’un jour où le jour et la nuit durent autant.',
    es: 'La Tierra gira sobre sí misma: una vuelta dura unas 24 horas. El lado que mira al Sol está iluminado, es el día. El otro lado está en sombra, es la noche. El Sol no se mueve: los lugares giran con la Tierra. Las 6 h y las 18 h son las de un día en que el día y la noche duran lo mismo.',
  },
  readSeasons: {
    fr: 'La Terre fait le tour du Soleil en un an, avec son axe toujours incliné d’environ 23° dans la même direction. Quand le pôle Nord penche vers le Soleil, c’est l’été au nord et l’hiver au sud. Les saisons viennent de cette inclinaison, pas de la distance au Soleil : cette distance change à peine, et la Terre est même un peu plus proche du Soleil en janvier. Près de l’équateur, comme au Costa Rica, la durée du jour change peu. L’orbite est dessinée en perspective et les tailles ne sont pas à l’échelle.',
    es: 'La Tierra da la vuelta al Sol en un año, con su eje siempre inclinado unos 23° en la misma dirección. Cuando el polo Norte se inclina hacia el Sol, es verano en el norte e invierno en el sur. Las estaciones vienen de esa inclinación, no de la distancia al Sol: esa distancia cambia muy poco, y la Tierra está incluso un poco más cerca del Sol en enero. Cerca del ecuador, como en Costa Rica, la duración del día cambia poco. La órbita está dibujada en perspectiva y los tamaños no están a escala.',
  },
} satisfies Record<string, L10n>
