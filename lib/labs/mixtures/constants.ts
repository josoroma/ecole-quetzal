import type { L10n } from '@/lib/i18n/types'
import type {
  MixAdded,
  MixBase,
  MixContentId,
  MixHint,
  MixIngredient,
  MixKind,
  MixMethod,
  MixMission,
  MixPart,
  MixReason,
  MixRegion,
  MixTone,
  Mixture,
  MixtureId,
} from '@/lib/labs/mixtures/types'

export const MIX_VIEW_WIDTH = 360
export const MIX_VIEW_HEIGHT = 250

/** The inside of each container: the layers and grains are drawn in these boxes. */
export const MIX_REGIONS: Record<'before' | 'upper' | 'lower', MixRegion> = {
  before: { x: 28, y: 70, width: 96, height: 150 },
  upper: { x: 214, y: 30, width: 84, height: 70 },
  lower: { x: 214, y: 154, width: 84, height: 66 },
}

/** How far a container's wall stands outside its inside. */
export const MIX_WALL = 4
export const MIX_CORNER = 10

export const MIX_BASES: MixBase[] = ['water', 'sand']

export const MIX_ADDITIONS: Record<MixBase, MixAdded[]> = {
  water: ['salt', 'sugar', 'syrup', 'sand', 'oil'],
  sand: ['iron', 'gravel'],
}

export const MIX_METHODS: MixMethod[] = [
  'filtration',
  'decantation',
  'evaporation',
  'sieving',
  'magnet',
]

export const MIX_TONES: Record<MixTone, string> = {
  water: 'fill-water/45',
  syrup: 'fill-warn/45',
  oil: 'fill-sun/75',
  sandBed: 'fill-soil/45',
  sand: 'fill-soil/70',
  gravel: 'fill-stone',
  iron: 'fill-foreground/80',
  crystal: 'fill-snow stroke-foreground/40',
  deposit: 'fill-warn/70',
}

/** The layers of each content, bottom first; shares of the container's height. */
export const MIX_CONTENTS: Record<MixContentId, MixPart[]> = {
  empty: [],
  water: [{ kind: 'band', tone: 'water', from: 0, to: 0.62 }],
  syrupWater: [{ kind: 'band', tone: 'syrup', from: 0, to: 0.62 }],
  sandyWater: [
    { kind: 'band', tone: 'water', from: 0, to: 0.62 },
    {
      kind: 'grains',
      tone: 'sand',
      count: 30,
      radius: 2.2,
      from: 0.02,
      to: 0.6,
    },
  ],
  oil: [{ kind: 'band', tone: 'oil', from: 0, to: 0.3 }],
  oilLayers: [
    { kind: 'band', tone: 'water', from: 0, to: 0.44 },
    { kind: 'band', tone: 'oil', from: 0.44, to: 0.62 },
  ],
  sand: [{ kind: 'band', tone: 'sandBed', from: 0, to: 0.3 }],
  sandIron: [
    { kind: 'band', tone: 'sandBed', from: 0, to: 0.3 },
    {
      kind: 'grains',
      tone: 'iron',
      count: 16,
      radius: 1.8,
      from: 0.02,
      to: 0.28,
    },
  ],
  sandGravel: [
    { kind: 'band', tone: 'sandBed', from: 0, to: 0.3 },
    {
      kind: 'grains',
      tone: 'gravel',
      count: 7,
      radius: 4.2,
      from: 0.05,
      to: 0.27,
    },
  ],
  crystals: [
    {
      kind: 'grains',
      tone: 'crystal',
      count: 14,
      radius: 2.8,
      from: 0,
      to: 0.1,
    },
  ],
  deposit: [{ kind: 'band', tone: 'deposit', from: 0, to: 0.08 }],
  heapSand: [
    { kind: 'band', tone: 'sandBed', from: 0, to: 0.2 },
    {
      kind: 'grains',
      tone: 'sand',
      count: 14,
      radius: 2.4,
      from: 0.18,
      to: 0.3,
    },
  ],
  heapSandIron: [
    { kind: 'band', tone: 'sandBed', from: 0, to: 0.2 },
    {
      kind: 'grains',
      tone: 'iron',
      count: 16,
      radius: 1.8,
      from: 0.04,
      to: 0.3,
    },
  ],
  heapSandGravel: [
    { kind: 'band', tone: 'sandBed', from: 0, to: 0.2 },
    {
      kind: 'grains',
      tone: 'gravel',
      count: 6,
      radius: 4.2,
      from: 0.1,
      to: 0.3,
    },
  ],
  heapGravel: [
    {
      kind: 'grains',
      tone: 'gravel',
      count: 8,
      radius: 4.2,
      from: 0,
      to: 0.26,
    },
  ],
  heapIron: [
    { kind: 'grains', tone: 'iron', count: 22, radius: 1.8, from: 0, to: 0.2 },
  ],
}

/** The masses are in grams: the mass of the mixture is their sum. */
export const MIXTURES: Mixture[] = [
  {
    id: 'water-salt',
    base: 'water',
    added: 'salt',
    kind: 'homogeneous',
    before: 'water',
    masses: [100, 10],
    look: {
      fr: 'Le liquide est clair. Le sel est dissous : on ne le voit plus, mais il est toujours là.',
      es: 'El líquido es transparente. La sal está disuelta: ya no se ve, pero sigue ahí.',
    },
    results: {
      filtration: {
        works: false,
        reason: 'dissolvedPasses',
        upper: 'empty',
        lower: 'water',
      },
      decantation: {
        works: false,
        reason: 'nothingSettles',
        upper: 'water',
        lower: 'empty',
      },
      evaporation: {
        works: true,
        reason: 'slowButWorks',
        upper: 'crystals',
        lower: 'empty',
      },
      sieving: {
        works: false,
        reason: 'liquidPasses',
        upper: 'empty',
        lower: 'water',
      },
      magnet: {
        works: false,
        reason: 'noIron',
        upper: 'empty',
        lower: 'water',
      },
    },
  },
  {
    id: 'water-sugar',
    base: 'water',
    added: 'sugar',
    kind: 'homogeneous',
    before: 'water',
    masses: [100, 20],
    look: {
      fr: 'Le liquide est clair. Le sucre est dissous : on ne le voit plus, mais il est toujours là.',
      es: 'El líquido es transparente. El azúcar está disuelto: ya no se ve, pero sigue ahí.',
    },
    results: {
      filtration: {
        works: false,
        reason: 'dissolvedPasses',
        upper: 'empty',
        lower: 'water',
      },
      decantation: {
        works: false,
        reason: 'nothingSettles',
        upper: 'water',
        lower: 'empty',
      },
      evaporation: {
        works: true,
        reason: 'slowButWorks',
        upper: 'crystals',
        lower: 'empty',
      },
      sieving: {
        works: false,
        reason: 'liquidPasses',
        upper: 'empty',
        lower: 'water',
      },
      magnet: {
        works: false,
        reason: 'noIron',
        upper: 'empty',
        lower: 'water',
      },
    },
  },
  {
    id: 'water-syrup',
    base: 'water',
    added: 'syrup',
    kind: 'homogeneous',
    before: 'syrupWater',
    masses: [100, 30],
    look: {
      fr: 'Le liquide est coloré de la même façon partout. Le sirop est dissous dans l’eau.',
      es: 'El líquido tiene el mismo color en todas partes. El jarabe está disuelto en el agua.',
    },
    results: {
      filtration: {
        works: false,
        reason: 'dissolvedPasses',
        upper: 'empty',
        lower: 'syrupWater',
      },
      decantation: {
        works: false,
        reason: 'nothingSettles',
        upper: 'syrupWater',
        lower: 'empty',
      },
      sieving: {
        works: false,
        reason: 'liquidPasses',
        upper: 'empty',
        lower: 'syrupWater',
      },
      magnet: {
        works: false,
        reason: 'noIron',
        upper: 'empty',
        lower: 'syrupWater',
      },
      evaporation: {
        works: true,
        reason: 'syrupStays',
        upper: 'deposit',
        lower: 'empty',
      },
    },
  },
  {
    id: 'water-sand',
    base: 'water',
    added: 'sand',
    kind: 'heterogeneous',
    before: 'sandyWater',
    masses: [100, 30],
    look: {
      fr: 'On voit les grains de sable dans l’eau. Quand on arrête de remuer, ils tombent au fond.',
      es: 'Se ven los granos de arena en el agua. Cuando dejas de remover, caen al fondo.',
    },
    results: {
      filtration: {
        works: true,
        reason: 'filterHolds',
        upper: 'heapSand',
        lower: 'water',
      },
      decantation: {
        works: true,
        reason: 'sandSettles',
        upper: 'sand',
        lower: 'water',
      },
      evaporation: {
        works: true,
        reason: 'solidStays',
        upper: 'sand',
        lower: 'empty',
      },
      sieving: {
        works: false,
        reason: 'fineSand',
        upper: 'empty',
        lower: 'sandyWater',
      },
      magnet: {
        works: false,
        reason: 'noIron',
        upper: 'empty',
        lower: 'sandyWater',
      },
    },
  },
  {
    id: 'water-oil',
    base: 'water',
    added: 'oil',
    kind: 'heterogeneous',
    before: 'oilLayers',
    masses: [100, 30],
    look: {
      fr: 'L’huile et l’eau ne se mélangent pas. L’huile flotte sur l’eau : on voit deux couches.',
      es: 'El aceite y el agua no se mezclan. El aceite flota sobre el agua: se ven dos capas.',
    },
    results: {
      filtration: {
        works: false,
        reason: 'oilThroughFilter',
        upper: 'empty',
        lower: 'oilLayers',
      },
      decantation: {
        works: true,
        reason: 'oilFloats',
        upper: 'water',
        lower: 'oil',
      },
      evaporation: {
        works: false,
        reason: 'oilLid',
        upper: 'oilLayers',
        lower: 'empty',
      },
      sieving: {
        works: false,
        reason: 'liquidPasses',
        upper: 'empty',
        lower: 'oilLayers',
      },
      magnet: {
        works: false,
        reason: 'noIron',
        upper: 'empty',
        lower: 'oilLayers',
      },
    },
  },
  {
    id: 'sand-iron',
    base: 'sand',
    added: 'iron',
    kind: 'heterogeneous',
    before: 'sandIron',
    masses: [100, 20],
    look: {
      fr: 'On voit des grains clairs de sable et de petits grains noirs de limaille de fer.',
      es: 'Se ven granos claros de arena y pequeños granos negros de limaduras de hierro.',
    },
    results: {
      filtration: {
        works: false,
        reason: 'nothingFlows',
        upper: 'heapSandIron',
        lower: 'empty',
      },
      decantation: {
        works: false,
        reason: 'noLiquidToSettle',
        upper: 'sandIron',
        lower: 'empty',
      },
      evaporation: {
        works: false,
        reason: 'noWater',
        upper: 'sandIron',
        lower: 'empty',
      },
      sieving: {
        works: false,
        reason: 'sameSize',
        upper: 'empty',
        lower: 'heapSandIron',
      },
      magnet: {
        works: true,
        reason: 'ironAttracted',
        upper: 'heapIron',
        lower: 'heapSand',
      },
    },
  },
  {
    id: 'sand-gravel',
    base: 'sand',
    added: 'gravel',
    kind: 'heterogeneous',
    before: 'sandGravel',
    masses: [100, 50],
    look: {
      fr: 'On voit du sable fin et de gros cailloux, le gravier.',
      es: 'Se ve arena fina y piedras grandes, la grava.',
    },
    results: {
      filtration: {
        works: false,
        reason: 'nothingFlows',
        upper: 'heapSandGravel',
        lower: 'empty',
      },
      decantation: {
        works: false,
        reason: 'noLiquidToSettle',
        upper: 'sandGravel',
        lower: 'empty',
      },
      evaporation: {
        works: false,
        reason: 'noWater',
        upper: 'sandGravel',
        lower: 'empty',
      },
      sieving: {
        works: true,
        reason: 'sieveSorts',
        upper: 'heapGravel',
        lower: 'heapSand',
      },
      magnet: {
        works: false,
        reason: 'noIron',
        upper: 'empty',
        lower: 'sandGravel',
      },
    },
  },
]

export const MIX_MISSIONS: MixMission[] = [
  {
    kind: 'heterogeneous',
    text: {
      fr: 'Prépare un mélange hétérogène : on doit y voir encore plusieurs matières.',
      es: 'Prepara una mezcla heterogénea: todavía deben verse varias materias.',
    },
    done: {
      fr: 'On distingue encore les matières : c’est un mélange hétérogène.',
      es: 'Todavía se distinguen las materias: es una mezcla heterogénea.',
    },
  },
  {
    kind: 'homogeneous',
    text: {
      fr: 'Prépare un mélange homogène : on ne doit y voir qu’une seule matière.',
      es: 'Prepara una mezcla homogénea: solo debe verse una materia.',
    },
    done: {
      fr: 'Tu ne vois qu’une seule matière : le mélange est homogène.',
      es: 'Solo ves una materia: la mezcla es homogénea.',
    },
  },
  {
    mixture: 'water-salt',
    method: 'evaporation',
    text: {
      fr: 'Dissous du sel dans l’eau, puis retrouve le sel.',
      es: 'Disuelve sal en agua y luego recupera la sal.',
    },
    done: {
      fr: 'Le sel est revenu en cristaux : dissous, il n’avait pas disparu.',
      es: 'La sal volvió en cristales: disuelta, no había desaparecido.',
    },
  },
  {
    mixture: 'water-sand',
    method: 'filtration',
    text: {
      fr: 'Mets du sable dans l’eau, puis sépare-le avec un filtre.',
      es: 'Pon arena en el agua y sepárala con un filtro.',
    },
    done: {
      fr: 'Le filtre retient les grains de sable et laisse passer l’eau.',
      es: 'El filtro retiene los granos de arena y deja pasar el agua.',
    },
  },
  {
    mixture: 'water-oil',
    method: 'decantation',
    text: {
      fr: 'Mélange de l’huile et de l’eau, puis sépare-les par décantation.',
      es: 'Mezcla aceite y agua y sepáralos por decantación.',
    },
    done: {
      fr: 'L’huile flotte sur l’eau : on peut la verser et garder l’eau.',
      es: 'El aceite flota sobre el agua: se puede verter y quedarse con el agua.',
    },
  },
  {
    mixture: 'water-salt',
    method: 'filtration',
    text: {
      fr: 'Essaie de séparer le sel de l’eau avec un filtre. Que se passe-t-il ?',
      es: 'Intenta separar la sal del agua con un filtro. ¿Qué pasa?',
    },
    done: {
      fr: 'Le sel dissous traverse le filtre. Pour le retrouver, il faut faire partir l’eau.',
      es: 'La sal disuelta atraviesa el filtro. Para recuperarla hay que hacer salir el agua.',
    },
  },
  {
    mixture: 'sand-iron',
    method: 'magnet',
    text: {
      fr: 'Mélange du sable et de la limaille de fer, puis sépare-les.',
      es: 'Mezcla arena y limaduras de hierro y sepáralas.',
    },
    done: {
      fr: 'L’aimant attire le fer et laisse le sable.',
      es: 'El imán atrae el hierro y deja la arena.',
    },
  },
  {
    mixture: 'sand-gravel',
    method: 'sieving',
    text: {
      fr: 'Mélange du sable et du gravier, puis trie-les avec un tamis.',
      es: 'Mezcla arena y grava y sepáralas con un tamiz.',
    },
    done: {
      fr: 'Le gravier reste dans le tamis, le sable passe.',
      es: 'La grava se queda en el tamiz y la arena pasa.',
    },
  },
]

export const MIX_NAMES: Record<MixIngredient, L10n> = {
  water: { fr: 'Eau', es: 'Agua' },
  sand: { fr: 'Sable', es: 'Arena' },
  salt: { fr: 'Sel', es: 'Sal' },
  sugar: { fr: 'Sucre', es: 'Azúcar' },
  syrup: { fr: 'Sirop', es: 'Jarabe' },
  oil: { fr: 'Huile', es: 'Aceite' },
  iron: { fr: 'Limaille de fer', es: 'Limaduras de hierro' },
  gravel: { fr: 'Gravier', es: 'Grava' },
}

export const MIX_METHOD_NAMES: Record<MixMethod, L10n> = {
  filtration: { fr: 'Filtration', es: 'Filtración' },
  decantation: { fr: 'Décantation', es: 'Decantación' },
  evaporation: { fr: 'Évaporation', es: 'Evaporación' },
  sieving: { fr: 'Tamisage', es: 'Tamizado' },
  magnet: { fr: 'Aimant', es: 'Imán' },
}

/** Words written beside the two containers, for each method. */
export const MIX_TAGS: Record<MixMethod, { upper: L10n; lower: L10n }> = {
  filtration: {
    upper: { fr: 'Filtre', es: 'Filtro' },
    lower: { fr: 'Dessous', es: 'Debajo' },
  },
  decantation: {
    upper: { fr: 'Reste', es: 'Queda' },
    lower: { fr: 'Versé', es: 'Vertido' },
  },
  evaporation: {
    upper: { fr: 'Coupelle', es: 'Plato' },
    lower: { fr: '', es: '' },
  },
  sieving: {
    upper: { fr: 'Tamis', es: 'Tamiz' },
    lower: { fr: 'Dessous', es: 'Debajo' },
  },
  magnet: {
    upper: { fr: 'Aimant', es: 'Imán' },
    lower: { fr: 'Reste', es: 'Queda' },
  },
}

export const MIX_KIND_NAMES: Record<MixKind, L10n> = {
  homogeneous: { fr: 'homogène', es: 'homogénea' },
  heterogeneous: { fr: 'hétérogène', es: 'heterogénea' },
}

export const MIX_REASONS: Record<MixReason, L10n> = {
  filterHolds: {
    fr: 'Le papier filtre retient les grains de sable. L’eau passe entre ses fibres et tombe dans le verre.',
    es: 'El papel de filtro retiene los granos de arena. El agua pasa entre sus fibras y cae en el vaso.',
  },
  dissolvedPasses: {
    fr: 'Ce qui est dissous est en morceaux minuscules, bien plus petits que les trous du filtre. Il passe avec l’eau.',
    es: 'Lo que está disuelto está en trocitos diminutos, mucho más pequeños que los agujeros del filtro. Pasa con el agua.',
  },
  oilThroughFilter: {
    fr: 'L’huile et l’eau traversent toutes les deux le papier : le filtre ne les sépare pas. Il y a une méthode plus adaptée.',
    es: 'El aceite y el agua atraviesan el papel: el filtro no los separa. Hay un método más adecuado.',
  },
  nothingFlows: {
    fr: 'Il n’y a pas de liquide, donc rien ne coule. Le filtre sert à séparer un solide d’un liquide.',
    es: 'No hay líquido, así que nada gotea. El filtro sirve para separar un sólido de un líquido.',
  },
  sandSettles: {
    fr: 'Le sable est plus lourd que l’eau : il tombe au fond. Tu peux verser l’eau claire doucement.',
    es: 'La arena pesa más que el agua: cae al fondo. Puedes verter el agua clara con cuidado.',
  },
  oilFloats: {
    fr: 'L’huile est plus légère que l’eau : elle flotte. Tu peux la verser par-dessus et garder l’eau.',
    es: 'El aceite es más ligero que el agua: flota. Puedes verterlo por encima y quedarte con el agua.',
  },
  nothingSettles: {
    fr: 'Rien ne tombe au fond : ce qui est dissous reste mélangé à l’eau. La décantation ne le sépare pas.',
    es: 'Nada cae al fondo: lo que está disuelto sigue mezclado con el agua. La decantación no lo separa.',
  },
  noLiquidToSettle: {
    fr: 'Sans liquide, rien ne peut se déposer. La décantation a besoin d’un liquide.',
    es: 'Sin líquido, nada puede depositarse. La decantación necesita un líquido.',
  },
  solidStays: {
    fr: 'L’eau part en vapeur et le sable reste dans la coupelle. Mais l’eau est perdue dans l’air.',
    es: 'El agua se va en vapor y la arena queda en el plato. Pero el agua se pierde en el aire.',
  },
  syrupStays: {
    fr: 'L’eau part en vapeur. Il reste le sirop épais et collant dans la coupelle.',
    es: 'El agua se va en vapor. Queda el jarabe espeso y pegajoso en el plato.',
  },
  slowButWorks: {
    fr: 'L’eau part en vapeur. Ce qui était dissous reste dans la coupelle, en petits cristaux : cela n’avait pas disparu. Il faut du temps.',
    es: 'El agua se va en vapor. Lo que estaba disuelto queda en el plato, en cristalitos: no había desaparecido. Hace falta tiempo.',
  },
  oilLid: {
    fr: 'L’huile fait un couvercle sur l’eau : elle gêne la vapeur et ça éclabousse. La décantation est mieux adaptée.',
    es: 'El aceite hace de tapa sobre el agua: estorba al vapor y salpica. La decantación es más adecuada.',
  },
  noWater: {
    fr: 'Il n’y a pas d’eau à faire partir : l’évaporation ne change rien ici.',
    es: 'No hay agua que hacer salir: la evaporación no cambia nada aquí.',
  },
  sieveSorts: {
    fr: 'Les gros grains restent dans le tamis, les petits passent. Le gravier et le sable n’ont pas la même taille.',
    es: 'Los granos grandes se quedan en el tamiz y los pequeños pasan. La grava y la arena no tienen el mismo tamaño.',
  },
  sameSize: {
    fr: 'Les grains de sable et de limaille ont presque la même taille : ils passent ensemble. Le tamis ne les sépare pas.',
    es: 'Los granos de arena y de limaduras tienen casi el mismo tamaño: pasan juntos. El tamiz no los separa.',
  },
  liquidPasses: {
    fr: 'Un liquide passe par tous les trous du tamis : rien n’est retenu.',
    es: 'Un líquido pasa por todos los agujeros del tamiz: nada se retiene.',
  },
  fineSand: {
    fr: 'Les grains de sable sont plus petits que les trous du tamis : ils passent avec l’eau.',
    es: 'Los granos de arena son más pequeños que los agujeros del tamiz: pasan con el agua.',
  },
  ironAttracted: {
    fr: 'L’aimant attire le fer. Le sable n’est pas attiré : il reste dans le verre.',
    es: 'El imán atrae el hierro. La arena no es atraída: se queda en el vaso.',
  },
  noIron: {
    fr: 'Il n’y a pas de fer dans ce mélange : l’aimant n’attire rien.',
    es: 'No hay hierro en esta mezcla: el imán no atrae nada.',
  },
}

export const MIX_HINTS: Record<MixHint, L10n> = {
  hintHomogeneous: {
    fr: 'Ici on voit encore plusieurs matières. Cherche un mélange où ce qu’on ajoute se dissout dans l’eau.',
    es: 'Aquí todavía se ven varias materias. Busca una mezcla donde lo que añades se disuelva en el agua.',
  },
  hintHeterogeneous: {
    fr: 'Ici on ne voit plus qu’une seule matière. Cherche un mélange où l’on distingue encore les matières.',
    es: 'Aquí solo se ve una materia. Busca una mezcla donde todavía se distingan las materias.',
  },
  hintOtherMixture: {
    fr: 'Ce n’est pas le bon mélange pour ce défi. Relis la consigne et regarde ce que tu mets dans le verre.',
    es: 'Esta no es la mezcla de este reto. Relee la consigna y mira lo que pones en el vaso.',
  },
  hintPickMethod: {
    fr: 'Le mélange est prêt. Choisis maintenant une façon de le séparer.',
    es: 'La mezcla está lista. Elige ahora una forma de separarla.',
  },
  hintOtherMethod: {
    fr: 'Regarde ce qui se passe : cette méthode n’est pas celle du défi. Relis la consigne.',
    es: 'Mira lo que pasa: este método no es el del reto. Relee la consigna.',
  },
}

export const MIXTURES_TEXT = {
  before: { fr: 'Avant', es: 'Antes' },
  base: { fr: 'Dans le verre', es: 'En el vaso' },
  added: { fr: 'Ajoute', es: 'Añade' },
  method: { fr: 'Sépare avec', es: 'Separa con' },
  next: { fr: 'Défi suivant', es: 'Siguiente reto' },
  skip: { fr: 'Changer de défi', es: 'Cambiar de reto' },
  statKind: { fr: 'Mélange', es: 'Mezcla' },
  statMass: { fr: 'Masse', es: 'Masa' },
  statResult: { fr: 'Séparation', es: 'Separación' },
  noKind: { fr: '–', es: '–' },
  noResult: { fr: 'pas encore essayée', es: 'aún sin probar' },
  homogeneousHint: {
    fr: 'une seule matière visible',
    es: 'una sola materia visible',
  },
  heterogeneousHint: {
    fr: 'plusieurs matières visibles',
    es: 'varias materias visibles',
  },
  massHint: {
    fr: '{a} g + {b} g : la masse ne change pas',
    es: '{a} g + {b} g: la masa no cambia',
  },
  success: { fr: 'ça marche', es: 'funciona' },
  failure: { fr: 'ça ne marche pas', es: 'no funciona' },
  readStart: {
    fr: 'Choisis ce qu’il y a dans le verre, puis ce que tu y ajoutes. Regarde si tu peux encore distinguer les deux.',
    es: 'Elige lo que hay en el vaso y luego lo que añades. Mira si todavía puedes distinguir las dos cosas.',
  },
  readHomogeneous: {
    fr: 'On ne voit plus qu’une seule matière : c’est un mélange homogène. Ce qui est dissous n’a pas disparu, et la masse du mélange est la somme des deux masses.',
    es: 'Solo se ve una materia: es una mezcla homogénea. Lo que está disuelto no ha desaparecido, y la masa de la mezcla es la suma de las dos masas.',
  },
  readHeterogeneous: {
    fr: 'On voit encore plusieurs matières : c’est un mélange hétérogène. La masse du mélange est la somme des deux masses.',
    es: 'Todavía se ven varias materias: es una mezcla heterogénea. La masa de la mezcla es la suma de las dos masas.',
  },
  describe: {
    fr: 'Un verre avec {base} et {added}.',
    es: 'Un vaso con {base} y {added}.',
  },
  describeBase: { fr: 'Un verre avec {base}.', es: 'Un vaso con {base}.' },
} satisfies Record<string, L10n>

export const MIX_MIXTURE_IDS: MixtureId[] = MIXTURES.map(({ id }) => id)

export const MIX_GLASSES = [
  { id: 'before', region: MIX_REGIONS.before },
  { id: 'upper', region: MIX_REGIONS.upper },
  { id: 'lower', region: MIX_REGIONS.lower },
]

export const MIX_AFTER_GLASSES = MIX_GLASSES.slice(1)
