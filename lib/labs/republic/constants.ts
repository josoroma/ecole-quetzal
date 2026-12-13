import type { L10n } from '@/lib/i18n/types'
import type { RepublicPart } from '@/lib/labs/republic/types'

export const SYMBOL_TILE_WIDTH = 104
export const SYMBOL_TILE_HEIGHT = 112
export const SYMBOLS_VIEWBOX = '0 0 360 250'

export const LABEL_LINE_HEIGHT = 13
export const NODE_WIDTH = 82
export const NODE_HEIGHT = 50
export const INSTITUTIONS_VIEWBOX = '0 0 360 300'

/** The symbols, in reading order. Two sentences each. */
export const SYMBOLS: RepublicPart[] = [
  {
    id: 'drapeau',
    x: 12,
    y: 8,
    width: SYMBOL_TILE_WIDTH,
    height: SYMBOL_TILE_HEIGHT,
    tone: 'fill-card',
    label: { fr: 'Drapeau', es: 'Bandera' },
    role: {
      fr: 'le drapeau tricolore, bleu, blanc, rouge',
      es: 'la bandera tricolor, azul, blanca y roja',
    },
    detail: {
      fr: 'Le drapeau tricolore a trois bandes verticales : bleu, blanc, rouge. Il flotte sur les mairies et sur les écoles.',
      es: 'La bandera tricolor tiene tres franjas verticales: azul, blanca y roja. Ondea sobre los ayuntamientos y las escuelas.',
    },
  },
  {
    id: 'marianne',
    x: 128,
    y: 8,
    width: SYMBOL_TILE_WIDTH,
    height: SYMBOL_TILE_HEIGHT,
    tone: 'fill-card',
    label: { fr: 'Marianne', es: 'Marianne' },
    role: {
      fr: 'Marianne, le visage de la République',
      es: 'Marianne, el rostro de la República',
    },
    detail: {
      fr: 'Marianne est un visage de femme coiffé d’un bonnet phrygien. Elle représente la République, et son buste se trouve souvent dans les mairies.',
      es: 'Marianne es un rostro de mujer con un gorro frigio. Representa a la República, y su busto está a menudo en los ayuntamientos.',
    },
  },
  {
    id: 'devise',
    x: 244,
    y: 8,
    width: SYMBOL_TILE_WIDTH,
    height: SYMBOL_TILE_HEIGHT,
    tone: 'fill-card',
    label: { fr: 'Devise', es: 'Lema' },
    role: {
      fr: 'la devise, trois mots',
      es: 'el lema, tres palabras',
    },
    detail: {
      fr: 'La devise de la République est « Liberté, Égalité, Fraternité ». On la lit sur la façade des mairies et des écoles.',
      es: 'El lema de la República es «Libertad, Igualdad, Fraternidad». Se lee en la fachada de los ayuntamientos y de las escuelas.',
    },
  },
  {
    id: 'marseillaise',
    x: 12,
    y: 130,
    width: SYMBOL_TILE_WIDTH,
    height: SYMBOL_TILE_HEIGHT,
    tone: 'fill-card',
    label: { fr: 'Marseillaise', es: 'Marsellesa' },
    role: {
      fr: 'l’hymne national, un chant',
      es: 'el himno nacional, una canción',
    },
    detail: {
      fr: 'La Marseillaise est l’hymne national de la France. Rouget de Lisle l’a composée en 1792, et des volontaires de Marseille l’ont chantée jusqu’à Paris.',
      es: 'La Marsellesa es el himno nacional de Francia. Rouget de Lisle la compuso en 1792, y unos voluntarios de Marsella la cantaron hasta París.',
    },
  },
  {
    id: 'quatorze-juillet',
    x: 128,
    y: 130,
    width: SYMBOL_TILE_WIDTH,
    height: SYMBOL_TILE_HEIGHT,
    tone: 'fill-card',
    label: { fr: '14 juillet', es: '14 de julio' },
    role: {
      fr: 'la fête nationale, avec ses feux d’artifice',
      es: 'la fiesta nacional, con sus fuegos artificiales',
    },
    detail: {
      fr: 'Le 14 juillet est la fête nationale. Il rappelle la prise de la Bastille en 1789 et la fête de la Fédération en 1790.',
      es: 'El 14 de julio es la fiesta nacional. Recuerda la toma de la Bastilla en 1789 y la fiesta de la Federación en 1790.',
    },
  },
  {
    id: 'coq',
    x: 244,
    y: 130,
    width: SYMBOL_TILE_WIDTH,
    height: SYMBOL_TILE_HEIGHT,
    tone: 'fill-card',
    label: { fr: 'Coq', es: 'Gallo' },
    role: {
      fr: 'le coq, un emblème usuel mais non officiel',
      es: 'el gallo, un emblema habitual pero no oficial',
    },
    detail: {
      fr: 'Le coq gaulois est un emblème usuel de la France, pas un symbole officiel de la République. Il vient d’un jeu de mots latin : « gallus » veut dire « coq » et « gaulois ».',
      es: 'El gallo galo es un emblema habitual de Francia, no un símbolo oficial de la República. Viene de un juego de palabras latino: «gallus» significa «gallo» y «galo».',
    },
  },
]

export const NODE_X = [4, 94, 184, 274]

/** The institutions: who elects whom, drawn as a tree with the citizens at the foot. */
export const INSTITUTIONS: RepublicPart[] = [
  {
    id: 'citoyens',
    x: 80,
    y: 250,
    width: 200,
    height: 42,
    tone: 'fill-sun/20',
    label: { fr: 'Les citoyens', es: 'Los ciudadanos' },
    role: {
      fr: 'les citoyens qui votent',
      es: 'los ciudadanos que votan',
    },
    detail: {
      fr: 'Les citoyens majeurs inscrits sur les listes électorales votent. Ils élisent directement le président, les députés et les conseillers municipaux.',
      es: 'Los ciudadanos mayores de edad inscritos en las listas electorales votan. Eligen directamente al presidente, a los diputados y a los concejales.',
    },
  },
  {
    id: 'president',
    x: NODE_X[0],
    y: 118,
    width: NODE_WIDTH,
    height: NODE_HEIGHT,
    tone: 'fill-ruby/15',
    label: {
      fr: 'Président|de la|République',
      es: 'Presidente|de la|República',
    },
    role: {
      fr: 'élu pour cinq ans par tous les citoyens',
      es: 'elegido por cinco años por todos los ciudadanos',
    },
    detail: {
      fr: 'Le président de la République est élu pour cinq ans, au suffrage universel direct. Il nomme le Premier ministre et promulgue les lois.',
      es: 'El presidente de la República es elegido por cinco años, por sufragio universal directo. Nombra al primer ministro y promulga las leyes.',
    },
  },
  {
    id: 'gouvernement',
    x: NODE_X[0],
    y: 12,
    width: NODE_WIDTH,
    height: NODE_HEIGHT,
    tone: 'fill-fire/15',
    label: { fr: 'Gouvernement', es: 'Gobierno' },
    role: {
      fr: 'le Premier ministre et les ministres',
      es: 'el primer ministro y los ministros',
    },
    detail: {
      fr: 'Le Premier ministre dirige le gouvernement. Les ministres conduisent la politique de la nation, chacun dans son domaine.',
      es: 'El primer ministro dirige el gobierno. Los ministros conducen la política de la nación, cada uno en su ámbito.',
    },
  },
  {
    id: 'assemblee',
    x: NODE_X[1],
    y: 118,
    width: NODE_WIDTH,
    height: NODE_HEIGHT,
    tone: 'fill-water/20',
    label: { fr: 'Assemblée|nationale', es: 'Asamblea|Nacional' },
    role: {
      fr: 'les 577 députés, élus directement',
      es: 'los 577 diputados, elegidos directamente',
    },
    detail: {
      fr: 'L’Assemblée nationale réunit les 577 députés, élus au suffrage universel direct pour cinq ans. Elle discute et vote les lois, avec le Sénat.',
      es: 'La Asamblea Nacional reúne a los 577 diputados, elegidos por sufragio universal directo para cinco años. Discute y vota las leyes, junto con el Senado.',
    },
  },
  {
    id: 'senat',
    x: NODE_X[2],
    y: 118,
    width: NODE_WIDTH,
    height: NODE_HEIGHT,
    tone: 'fill-sky/20',
    label: { fr: 'Sénat', es: 'Senado' },
    role: {
      fr: 'les sénateurs, élus par des élus',
      es: 'los senadores, elegidos por cargos electos',
    },
    detail: {
      fr: 'Les sénateurs sont élus pour six ans au suffrage indirect : des élus, les grands électeurs, votent pour eux. Le Sénat vote les lois avec l’Assemblée et représente les communes, les départements et les régions.',
      es: 'Los senadores son elegidos por seis años por sufragio indirecto: votan por ellos unos cargos electos, los grandes electores. El Senado vota las leyes con la Asamblea y representa a los municipios, los departamentos y las regiones.',
    },
  },
  {
    id: 'conseil',
    x: NODE_X[3],
    y: 118,
    width: NODE_WIDTH,
    height: NODE_HEIGHT,
    tone: 'fill-leaf/20',
    label: { fr: 'Conseil|municipal', es: 'Consejo|municipal' },
    role: {
      fr: 'les conseillers de la commune, qui élisent le maire',
      es: 'los concejales del municipio, que eligen al alcalde',
    },
    detail: {
      fr: 'Les électeurs de la commune élisent les conseillers municipaux pour six ans. Le conseil municipal vote le budget de la commune et élit le maire.',
      es: 'Los electores del municipio eligen a los concejales por seis años. El consejo municipal vota el presupuesto del municipio y elige al alcalde.',
    },
  },
  {
    id: 'maire',
    x: NODE_X[3],
    y: 12,
    width: NODE_WIDTH,
    height: NODE_HEIGHT,
    tone: 'fill-jade/20',
    label: { fr: 'Maire', es: 'Alcalde' },
    role: {
      fr: 'le chef de la commune, élu par son conseil',
      es: 'el jefe del municipio, elegido por su consejo',
    },
    detail: {
      fr: 'Le maire est élu par le conseil municipal. Il dirige la mairie, célèbre les mariages et s’occupe des bâtiments des écoles de la commune.',
      es: 'El alcalde es elegido por el consejo municipal. Dirige el ayuntamiento, celebra los matrimonios y se ocupa de los edificios de las escuelas del municipio.',
    },
  },
]

/** Arrows of the diagram: from the citizens up, then the two links between institutions. */
export const EDGES = [
  {
    id: 'citoyens-president',
    x1: 90,
    y1: 248,
    x2: 45,
    y2: 170,
    isDashed: false,
    label: { fr: 'direct', es: 'directo' },
  },
  {
    id: 'citoyens-assemblee',
    x1: 150,
    y1: 248,
    x2: 135,
    y2: 170,
    isDashed: false,
    label: { fr: 'direct', es: 'directo' },
  },
  {
    id: 'citoyens-senat',
    x1: 210,
    y1: 248,
    x2: 225,
    y2: 170,
    isDashed: true,
    label: { fr: 'indirect', es: 'indirecto' },
  },
  {
    id: 'citoyens-conseil',
    x1: 270,
    y1: 248,
    x2: 315,
    y2: 170,
    isDashed: false,
    label: { fr: 'direct', es: 'directo' },
  },
  {
    id: 'president-gouvernement',
    x1: 45,
    y1: 116,
    x2: 45,
    y2: 64,
    isDashed: false,
    label: { fr: 'nomme', es: 'nombra' },
  },
  {
    id: 'conseil-maire',
    x1: 315,
    y1: 116,
    x2: 315,
    y2: 64,
    isDashed: false,
    label: { fr: 'élit', es: 'elige' },
  },
]

export const PARLIAMENT = {
  x1: 98,
  x2: 266,
  y: 108,
  label: {
    fr: 'Parlement : il vote les lois',
    es: 'Parlamento: vota las leyes',
  },
}

/** Challenges, from the easiest: the clue says what to touch. */
export const SYMBOL_MISSIONS: { id: string; clue: L10n }[] = [
  {
    id: 'drapeau',
    clue: {
      fr: 'il a trois bandes verticales : bleu, blanc, rouge.',
      es: 'tiene tres franjas verticales: azul, blanca y roja.',
    },
  },
  {
    id: 'devise',
    clue: {
      fr: 'trois mots disent ce que la République promet à tous.',
      es: 'tres palabras dicen lo que la República promete a todos.',
    },
  },
  {
    id: 'marianne',
    clue: {
      fr: 'un visage de femme avec un bonnet rouge.',
      es: 'un rostro de mujer con un gorro rojo.',
    },
  },
  {
    id: 'quatorze-juillet',
    clue: {
      fr: 'c’est la fête nationale, avec des feux d’artifice.',
      es: 'es la fiesta nacional, con fuegos artificiales.',
    },
  },
  {
    id: 'marseillaise',
    clue: {
      fr: 'on le chante pendant les cérémonies.',
      es: 'se canta durante las ceremonias.',
    },
  },
  {
    id: 'coq',
    clue: {
      fr: 'il est très connu, mais il n’est pas officiel.',
      es: 'es muy conocido, pero no es oficial.',
    },
  },
]

export const INSTITUTION_MISSIONS: { id: string; clue: L10n }[] = [
  {
    id: 'citoyens',
    clue: {
      fr: 'qui élit le président, les députés et les conseillers municipaux ?',
      es: '¿quién elige al presidente, a los diputados y a los concejales?',
    },
  },
  {
    id: 'conseil',
    clue: {
      fr: 'qui choisit le maire ?',
      es: '¿quién elige al alcalde?',
    },
  },
  {
    id: 'assemblee',
    clue: {
      fr: 'qui réunit 577 députés ?',
      es: '¿quién reúne a 577 diputados?',
    },
  },
  {
    id: 'maire',
    clue: {
      fr: 'qui célèbre les mariages dans la commune ?',
      es: '¿quién celebra los matrimonios en el municipio?',
    },
  },
  {
    id: 'senat',
    clue: {
      fr: 'qui est élu par les grands électeurs ?',
      es: '¿quién es elegido por los grandes electores?',
    },
  },
  {
    id: 'president',
    clue: {
      fr: 'qui est élu pour cinq ans par tous les citoyens et nomme le Premier ministre ?',
      es: '¿quién es elegido por cinco años por todos los ciudadanos y nombra al primer ministro?',
    },
  },
  {
    id: 'gouvernement',
    clue: {
      fr: 'qui conduit la politique de la nation, avec le Premier ministre ?',
      es: '¿quién conduce la política de la nación, con el primer ministro?',
    },
  },
]

export const REPUBLIC_TEXT = {
  findSymbol: { fr: 'Touche le symbole :', es: 'Toca el símbolo:' },
  findInstitution: { fr: 'Touche l’institution :', es: 'Toca la institución:' },
  wrongSymbol: {
    fr: 'Tu as touché {name} : c’est {role}. Relis l’indice et cherche un autre symbole.',
    es: 'Tocaste {name}: es {role}. Vuelve a leer la pista y busca otro símbolo.',
  },
  wrongInstitution: {
    fr: 'Tu as touché {name} : c’est {role}. Regarde les flèches et cherche une autre institution.',
    es: 'Tocaste {name}: es {role}. Mira las flechas y busca otra institución.',
  },
  doneSymbol: {
    fr: 'Oui, c’est {role}.',
    es: 'Sí, es {role}.',
  },
  doneInstitution: {
    fr: 'Oui, c’est {role}.',
    es: 'Sí, es {role}.',
  },
  next: { fr: 'Suivant', es: 'Siguiente' },
  skip: { fr: 'Passer', es: 'Saltar' },
  hintSymbol: {
    fr: 'Touche un symbole pour le lire.',
    es: 'Toca un símbolo para leerlo.',
  },
  hintInstitution: {
    fr: 'Touche une institution pour savoir qui elle est et ce qu’elle fait.',
    es: 'Toca una institución para saber quién es y qué hace.',
  },
  readSymbol: {
    fr: 'La Constitution nomme le drapeau, l’hymne, la devise et un principe. Marianne et le coq sont des emblèmes que l’usage a gardés.',
    es: 'La Constitución nombra la bandera, el himno, el lema y un principio. Marianne y el gallo son emblemas que el uso ha conservado.',
  },
  readInstitution: {
    fr: 'Une flèche pleine veut dire « les citoyens votent pour eux directement ». La flèche en pointillés veut dire « des élus votent pour eux ».',
    es: 'Una flecha continua significa «los ciudadanos votan por ellos directamente». La flecha de puntos significa «unos cargos electos votan por ellos».',
  },
  statSymbols: { fr: 'Symboles vus', es: 'Símbolos vistos' },
  statInstitutions: { fr: 'Institutions vues', es: 'Instituciones vistas' },
} satisfies Record<string, L10n>
