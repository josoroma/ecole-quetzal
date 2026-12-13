import type { L10n } from '@/lib/i18n/types'
import type {
  EuropeCountry,
  EuropeMission,
} from '@/lib/labs/europe-union/types'

export const MIN_YEAR = 1957
/** The slider stops on the year of the last change, as of 2026. */
export const MAX_YEAR = 2026
/** Years that changed the Union: one button each, because the slider has seventy steps. */
export const KEY_YEARS = [
  1958, 1973, 1981, 1986, 1990, 1995, 2004, 2007, 2013, 2020, 2026,
]
export const TILE_SIZE = 40
export const TILE_PITCH = 44
export const TILE_ORIGIN = 4
export const EUROPE_VIEWBOX = '0 0 360 360'

/** The 27 members as of 2026, then the United Kingdom, a member from 1973 to 2020. A year of entry is the year the treaty took effect: the founders signed in 1957 and are members from 1 January 1958. Tiles sit roughly where the countries are. */
export const COUNTRIES: EuropeCountry[] = [
  {
    id: 'se',
    code: 'SE',
    name: { fr: 'Suède', es: 'Suecia' },
    capital: { fr: 'Stockholm', es: 'Estocolmo' },
    entry: 1995,
    euro: null,
    col: 4,
    row: 0,
  },
  {
    id: 'fi',
    code: 'FI',
    name: { fr: 'Finlande', es: 'Finlandia' },
    capital: { fr: 'Helsinki', es: 'Helsinki' },
    entry: 1995,
    euro: 1999,
    col: 5,
    row: 0,
  },
  {
    id: 'dk',
    code: 'DK',
    name: { fr: 'Danemark', es: 'Dinamarca' },
    capital: { fr: 'Copenhague', es: 'Copenhague' },
    entry: 1973,
    euro: null,
    col: 3,
    row: 1,
  },
  {
    id: 'ee',
    code: 'EE',
    name: { fr: 'Estonie', es: 'Estonia' },
    capital: { fr: 'Tallinn', es: 'Tallin' },
    entry: 2004,
    euro: 2011,
    col: 5,
    row: 1,
  },
  {
    id: 'ie',
    code: 'IE',
    name: { fr: 'Irlande', es: 'Irlanda' },
    capital: { fr: 'Dublin', es: 'Dublín' },
    entry: 1973,
    euro: 1999,
    col: 0,
    row: 2,
  },
  {
    id: 'gb',
    code: 'UK',
    name: { fr: 'Royaume-Uni', es: 'Reino Unido' },
    capital: { fr: 'Londres', es: 'Londres' },
    entry: 1973,
    exit: 2020,
    euro: null,
    col: 1,
    row: 2,
  },
  {
    id: 'nl',
    code: 'NL',
    name: { fr: 'Pays-Bas', es: 'Países Bajos' },
    capital: { fr: 'Amsterdam', es: 'Ámsterdam' },
    entry: 1958,
    euro: 1999,
    col: 2,
    row: 2,
  },
  {
    id: 'de',
    code: 'DE',
    name: { fr: 'Allemagne', es: 'Alemania' },
    capital: { fr: 'Berlin', es: 'Berlín' },
    before: {
      until: 1990,
      name: { fr: 'Allemagne de l’Ouest', es: 'Alemania Occidental' },
      capital: { fr: 'Bonn', es: 'Bonn' },
    },
    entry: 1958,
    euro: 1999,
    col: 3,
    row: 2,
  },
  {
    id: 'pl',
    code: 'PL',
    name: { fr: 'Pologne', es: 'Polonia' },
    capital: { fr: 'Varsovie', es: 'Varsovia' },
    entry: 2004,
    euro: null,
    col: 4,
    row: 2,
  },
  {
    id: 'lv',
    code: 'LV',
    name: { fr: 'Lettonie', es: 'Letonia' },
    capital: { fr: 'Riga', es: 'Riga' },
    entry: 2004,
    euro: 2014,
    col: 5,
    row: 2,
  },
  {
    id: 'be',
    code: 'BE',
    name: { fr: 'Belgique', es: 'Bélgica' },
    capital: { fr: 'Bruxelles', es: 'Bruselas' },
    entry: 1958,
    euro: 1999,
    col: 2,
    row: 3,
  },
  {
    id: 'lu',
    code: 'LU',
    name: { fr: 'Luxembourg', es: 'Luxemburgo' },
    capital: { fr: 'Luxembourg', es: 'Luxemburgo' },
    entry: 1958,
    euro: 1999,
    col: 3,
    row: 3,
  },
  {
    id: 'cz',
    code: 'CZ',
    name: { fr: 'Tchéquie', es: 'Chequia' },
    capital: { fr: 'Prague', es: 'Praga' },
    entry: 2004,
    euro: null,
    col: 4,
    row: 3,
  },
  {
    id: 'lt',
    code: 'LT',
    name: { fr: 'Lituanie', es: 'Lituania' },
    capital: { fr: 'Vilnius', es: 'Vilna' },
    entry: 2004,
    euro: 2015,
    col: 5,
    row: 3,
  },
  {
    id: 'fr',
    code: 'FR',
    name: { fr: 'France', es: 'Francia' },
    capital: { fr: 'Paris', es: 'París' },
    entry: 1958,
    euro: 1999,
    col: 2,
    row: 4,
  },
  {
    id: 'at',
    code: 'AT',
    name: { fr: 'Autriche', es: 'Austria' },
    capital: { fr: 'Vienne', es: 'Viena' },
    entry: 1995,
    euro: 1999,
    col: 4,
    row: 4,
  },
  {
    id: 'sk',
    code: 'SK',
    name: { fr: 'Slovaquie', es: 'Eslovaquia' },
    capital: { fr: 'Bratislava', es: 'Bratislava' },
    entry: 2004,
    euro: 2009,
    col: 5,
    row: 4,
  },
  {
    id: 'pt',
    code: 'PT',
    name: { fr: 'Portugal', es: 'Portugal' },
    capital: { fr: 'Lisbonne', es: 'Lisboa' },
    entry: 1986,
    euro: 1999,
    col: 1,
    row: 5,
  },
  {
    id: 'es',
    code: 'ES',
    name: { fr: 'Espagne', es: 'España' },
    capital: { fr: 'Madrid', es: 'Madrid' },
    entry: 1986,
    euro: 1999,
    col: 2,
    row: 5,
  },
  {
    id: 'it',
    code: 'IT',
    name: { fr: 'Italie', es: 'Italia' },
    capital: { fr: 'Rome', es: 'Roma' },
    entry: 1958,
    euro: 1999,
    col: 3,
    row: 5,
  },
  {
    id: 'si',
    code: 'SI',
    name: { fr: 'Slovénie', es: 'Eslovenia' },
    capital: { fr: 'Ljubljana', es: 'Liubliana' },
    entry: 2004,
    euro: 2007,
    col: 4,
    row: 5,
  },
  {
    id: 'hu',
    code: 'HU',
    name: { fr: 'Hongrie', es: 'Hungría' },
    capital: { fr: 'Budapest', es: 'Budapest' },
    entry: 2004,
    euro: null,
    col: 5,
    row: 5,
  },
  {
    id: 'ro',
    code: 'RO',
    name: { fr: 'Roumanie', es: 'Rumania' },
    capital: { fr: 'Bucarest', es: 'Bucarest' },
    entry: 2007,
    euro: null,
    col: 6,
    row: 5,
  },
  {
    id: 'mt',
    code: 'MT',
    name: { fr: 'Malte', es: 'Malta' },
    capital: { fr: 'La Valette', es: 'La Valeta' },
    entry: 2004,
    euro: 2008,
    col: 3,
    row: 6,
  },
  {
    id: 'hr',
    code: 'HR',
    name: { fr: 'Croatie', es: 'Croacia' },
    capital: { fr: 'Zagreb', es: 'Zagreb' },
    entry: 2013,
    euro: 2023,
    col: 4,
    row: 6,
  },
  {
    id: 'bg',
    code: 'BG',
    name: { fr: 'Bulgarie', es: 'Bulgaria' },
    capital: { fr: 'Sofia', es: 'Sofía' },
    entry: 2007,
    euro: 2026,
    col: 6,
    row: 6,
  },
  {
    id: 'gr',
    code: 'GR',
    name: { fr: 'Grèce', es: 'Grecia' },
    capital: { fr: 'Athènes', es: 'Atenas' },
    entry: 1981,
    euro: 2001,
    col: 6,
    row: 7,
  },
  {
    id: 'cy',
    code: 'CY',
    name: { fr: 'Chypre', es: 'Chipre' },
    capital: { fr: 'Nicosie', es: 'Nicosia' },
    entry: 2004,
    euro: 2008,
    col: 7,
    row: 7,
  },
]

/** What happened in the years the Union changed. The reading shows the latest one reached. */
export const EVENTS: { year: number; text: L10n }[] = [
  {
    year: 1957,
    text: {
      fr: 'En 1957, six pays signent les traités de Rome : la Belgique, la France, l’Allemagne de l’Ouest, l’Italie, le Luxembourg et les Pays-Bas. Les traités entrent en vigueur le 1er janvier 1958.',
      es: 'En 1957, seis países firman los tratados de Roma: Bélgica, Francia, Alemania Occidental, Italia, Luxemburgo y los Países Bajos. Los tratados entran en vigor el 1 de enero de 1958.',
    },
  },
  {
    year: 1958,
    text: {
      fr: 'Le 1er janvier 1958, la CEE naît avec les six pays fondateurs. Elle prendra le nom d’Union européenne en 1992, avec le traité de Maastricht.',
      es: 'El 1 de enero de 1958 nace la CEE con los seis países fundadores. Tomará el nombre de Unión Europea en 1992, con el tratado de Maastricht.',
    },
  },
  {
    year: 1973,
    text: {
      fr: 'En 1973, le Danemark, l’Irlande et le Royaume-Uni rejoignent les Six : ils sont neuf.',
      es: 'En 1973, Dinamarca, Irlanda y el Reino Unido se unen a los Seis: son nueve.',
    },
  },
  {
    year: 1981,
    text: {
      fr: 'En 1981, la Grèce devient le dixième membre.',
      es: 'En 1981, Grecia se convierte en el décimo miembro.',
    },
  },
  {
    year: 1986,
    text: {
      fr: 'En 1986, l’Espagne et le Portugal arrivent : ils sont douze.',
      es: 'En 1986, llegan España y Portugal: son doce.',
    },
  },
  {
    year: 1990,
    text: {
      fr: 'En 1990, l’Allemagne se réunifie. L’ancienne Allemagne de l’Est entre avec elle dans la Communauté européenne, et Berlin devient la capitale de l’Allemagne réunifiée. Avant, la capitale de l’Allemagne de l’Ouest était Bonn.',
      es: 'En 1990, Alemania se reunifica. La antigua Alemania Oriental entra con ella en la Comunidad Europea, y Berlín pasa a ser la capital de la Alemania reunificada. Antes, la capital de Alemania Occidental era Bonn.',
    },
  },
  {
    year: 1995,
    text: {
      fr: 'En 1995, l’Autriche, la Finlande et la Suède rejoignent l’Union : ils sont quinze.',
      es: 'En 1995, Austria, Finlandia y Suecia se unen a la Unión: son quince.',
    },
  },
  {
    year: 2004,
    text: {
      fr: 'En 2004, dix pays entrent d’un seul coup, surtout à l’est et au sud : ils sont vingt-cinq.',
      es: 'En 2004, entran diez países de golpe, sobre todo en el este y el sur: son veinticinco.',
    },
  },
  {
    year: 2007,
    text: {
      fr: 'En 2007, la Bulgarie et la Roumanie arrivent : ils sont vingt-sept.',
      es: 'En 2007, llegan Bulgaria y Rumania: son veintisiete.',
    },
  },
  {
    year: 2013,
    text: {
      fr: 'En 2013, la Croatie devient le vingt-huitième membre.',
      es: 'En 2013, Croacia se convierte en el miembro número veintiocho.',
    },
  },
  {
    year: 2020,
    text: {
      fr: 'En 2020, le Royaume-Uni quitte l’Union après 47 ans : ils sont de nouveau vingt-sept.',
      es: 'En 2020, el Reino Unido deja la Unión tras 47 años: vuelven a ser veintisiete.',
    },
  },
]

/** Euro readings, for the euro layer. */
export const EURO_EVENTS: { year: number; text: L10n }[] = [
  {
    year: 1957,
    text: {
      fr: 'L’euro n’existe pas encore. Onze pays l’adoptent en 1999.',
      es: 'El euro todavía no existe. Once países lo adoptan en 1999.',
    },
  },
  {
    year: 1999,
    text: {
      fr: 'En 1999, onze pays adoptent l’euro. Les pièces et les billets arrivent en 2002.',
      es: 'En 1999, once países adoptan el euro. Las monedas y los billetes llegan en 2002.',
    },
  },
  {
    year: 2001,
    text: {
      fr: 'La Grèce adopte l’euro en 2001. D’autres pays suivent, jusqu’à la Croatie en 2023 et la Bulgarie en 2026.',
      es: 'Grecia adopta el euro en 2001. Otros países la siguen, hasta Croacia en 2023 y Bulgaria en 2026.',
    },
  },
  {
    year: 2023,
    text: {
      fr: 'La Croatie adopte l’euro en 2023, la Bulgarie en 2026. Aujourd’hui, six membres gardent leur monnaie : le Danemark, la Hongrie, la Pologne, la Roumanie, la Suède et la Tchéquie.',
      es: 'Croacia adopta el euro en 2023 y Bulgaria en 2026. Hoy, seis miembros conservan su moneda: Chequia, Dinamarca, Hungría, Polonia, Rumania y Suecia.',
    },
  },
]

/** Challenges: touch a country, or put the slider where the Union has a given size. */
export const EUROPE_MISSIONS: EuropeMission[] = [
  {
    kind: 'find',
    id: 'de',
    clue: {
      fr: 'l’Allemagne, l’un des six pays fondateurs. Jusqu’en 1990, on dit l’Allemagne de l’Ouest.',
      es: 'Alemania, uno de los seis países fundadores. Hasta 1990 se llama Alemania Occidental.',
    },
  },
  { kind: 'count', target: 9 },
  {
    kind: 'find',
    id: 'at',
    clue: {
      fr: 'le pays dont la capitale est Vienne.',
      es: 'el país cuya capital es Viena.',
    },
  },
  { kind: 'count', target: 15 },
  {
    kind: 'find',
    id: 'gr',
    clue: {
      fr: 'le seul pays qui a rejoint l’Union en 1981.',
      es: 'el único país que se unió a la Unión en 1981.',
    },
  },
  { kind: 'count', target: 25 },
  {
    kind: 'find',
    id: 'hr',
    clue: {
      fr: 'le pays qui a rejoint l’Union en 2013 et adopté l’euro en 2023.',
      es: 'el país que se unió a la Unión en 2013 y adoptó el euro en 2023.',
    },
  },
  {
    kind: 'find',
    id: 'gb',
    clue: {
      fr: 'le pays qui a quitté l’Union en 2020.',
      es: 'el país que dejó la Unión en 2020.',
    },
  },
  { kind: 'count', target: 28 },
  {
    kind: 'find',
    id: 'ro',
    clue: {
      fr: 'le pays dont la capitale est Bucarest.',
      es: 'el país cuya capital es Bucarest.',
    },
  },
]

export const EUROPE_TEXT = {
  year: { fr: 'Année', es: 'Año' },
  layerLabel: { fr: 'Ce que la carte montre', es: 'Lo que muestra el mapa' },
  members: { fr: 'Membres', es: 'Miembros' },
  euro: { fr: 'Euro', es: 'Euro' },
  find: { fr: 'Touche', es: 'Toca' },
  count: {
    fr: 'Place le curseur sur une année où l’Union compte {target} membres.',
    es: 'Pon el control en un año en que la Unión tiene {target} miembros.',
  },
  countWrongLess: {
    fr: 'En {year}, l’Union compte {count} membres, il en faut {target}. Avance dans le temps.',
    es: 'En {year}, la Unión tiene {count} miembros, hacen falta {target}. Avanza en el tiempo.',
  },
  countWrongMore: {
    fr: 'En {year}, l’Union compte {count} membres, il en faut {target}. Recule dans le temps.',
    es: 'En {year}, la Unión tiene {count} miembros, hacen falta {target}. Retrocede en el tiempo.',
  },
  countDone: {
    fr: 'Oui : en {year}, l’Union compte {count} membres.',
    es: 'Sí: en {year}, la Unión tiene {count} miembros.',
  },
  findWrong: {
    fr: 'Case touchée : {name}, capitale {capital}, entrée en {entry}. Relis l’indice et essaie un autre pays.',
    es: 'Casilla tocada: {name}, capital {capital}, entrada en {entry}. Vuelve a leer la pista y prueba otro país.',
  },
  findDone: {
    fr: 'Oui, bonne case : {name}. En {year}, sa capitale est {capital}.',
    es: 'Sí, casilla correcta: {name}. En {year}, su capital es {capital}.',
  },
  next: { fr: 'Suivant', es: 'Siguiente' },
  skip: { fr: 'Passer', es: 'Saltar' },
  hint: {
    fr: 'Touche un pays pour lire sa fiche.',
    es: 'Toca un país para leer su ficha.',
  },
  capital: { fr: 'Capitale', es: 'Capital' },
  entry: { fr: 'Entrée dans l’Union', es: 'Entrada en la Unión' },
  euroFact: { fr: 'Euro', es: 'Euro' },
  euroSince: { fr: 'depuis {year}', es: 'desde {year}' },
  euroNo: {
    fr: 'non, monnaie nationale',
    es: 'no, moneda nacional',
  },
  euroNever: {
    fr: 'non, jamais adopté',
    es: 'no, nunca lo adoptó',
  },
  statusFact: { fr: 'En {year}', es: 'En {year}' },
  statusFuture: { fr: 'pas encore membre', es: 'todavía no es miembro' },
  statusMember: { fr: 'membre', es: 'miembro' },
  statusFormer: {
    fr: 'ancien membre ({entry}–{exit})',
    es: 'antiguo miembro ({entry}–{exit})',
  },
  statMembers: { fr: 'Membres', es: 'Miembros' },
  statEuro: { fr: 'Pays de l’euro', es: 'Países del euro' },
  statNew: { fr: 'Nouveaux cette année', es: 'Nuevos este año' },
  codeNote: {
    fr: 'Chaque case est un pays, placée à peu près comme sur la carte. Les cases pleines sont membres. Le trait pointillé marque un ancien membre.',
    es: 'Cada casilla es un país, colocada más o menos como en el mapa. Las casillas llenas son miembros. El borde punteado marca a un antiguo miembro.',
  },
} satisfies Record<string, L10n>
