import type { Experiment } from '@/lib/experiments/schema'

export const EAU_BOUEUSE: Experiment = {
  slug: 'eau-boueuse',
  title: {
    fr: 'Rendre claire une eau boueuse',
    es: 'Aclarar el agua lodosa',
  },
  theme: 'matiere',
  level: 'cm2',
  minutes: 25,
  wait: {
    fr: 'puis 30 minutes d’attente',
    es: 'y luego 30 minutos de espera',
  },
  optional: false,
  adult: false,
  question: {
    fr: 'Peut-on séparer la terre de l’eau ? Et l’eau devient-elle alors bonne à boire ?',
    es: '¿Se puede separar la tierra del agua? Y entonces, ¿el agua queda buena para beber?',
  },
  material: [
    {
      item: {
        fr: '2 verres transparents',
        es: '2 vasos transparentes',
      },
      alternative: {
        fr: '2 bocaux, ou le bas de 2 bouteilles en plastique coupées par un adulte',
        es: '2 frascos, o la parte de abajo de 2 botellas plásticas cortadas por un adulto',
      },
    },
    {
      item: {
        fr: 'le haut d’une bouteille en plastique coupée, qui sert d’entonnoir',
        es: 'la parte de arriba de una botella plástica cortada, que sirve de embudo',
      },
      alternative: {
        fr: 'un cône de papier épais',
        es: 'un cono de papel grueso',
      },
    },
    {
      item: { fr: 'du coton', es: 'algodón' },
      alternative: {
        fr: 'un mouchoir en papier, un filtre à café ou un tissu propre',
        es: 'un pañuelo de papel, un filtro de café o una tela limpia',
      },
    },
    {
      item: {
        fr: '2 cuillères de terre du jardin',
        es: '2 cucharadas de tierra del jardín',
      },
      alternative: {
        fr: 'la terre d’un pot de fleurs',
        es: 'la tierra de una maceta',
      },
    },
    { item: { fr: 'de l’eau et une cuillère', es: 'agua y una cuchara' } },
  ],
  safety: {
    fr: 'Ne bois jamais l’eau filtrée : elle peut contenir des microbes invisibles. Un adulte coupe la bouteille. Lave-toi les mains après avoir touché la terre.',
    es: 'Nunca bebas el agua filtrada: puede tener microbios invisibles. Un adulto corta la botella. Lávate las manos después de tocar la tierra.',
  },
  steps: [
    {
      fr: 'Remplis un verre d’eau aux trois quarts. Ajoute 2 cuillères de terre et mélange bien.',
      es: 'Llena un vaso de agua hasta tres cuartos. Agrega 2 cucharadas de tierra y mezcla bien.',
    },
    {
      fr: 'Regarde l’eau tout de suite. Note sa couleur et ce qui flotte.',
      es: 'Mira el agua enseguida. Anota su color y lo que flota.',
    },
    {
      fr: 'Laisse le verre immobile pendant 30 minutes, sans le toucher.',
      es: 'Deja el vaso quieto durante 30 minutos, sin tocarlo.',
    },
    {
      fr: 'Regarde de nouveau, sans secouer. Où est la terre maintenant ?',
      es: 'Vuelve a mirar, sin sacudir. ¿Dónde está la tierra ahora?',
    },
    {
      fr: 'Tasse le coton dans le goulot de l’entonnoir. Pose l’entonnoir sur le second verre.',
      es: 'Aprieta el algodón en el pico del embudo. Coloca el embudo sobre el segundo vaso.',
    },
    {
      fr: 'Verse doucement l’eau du dessus dans l’entonnoir. Garde le dépôt du fond dans le premier verre.',
      es: 'Vierte despacio el agua de arriba en el embudo. Deja el depósito del fondo en el primer vaso.',
    },
    {
      fr: 'Compare l’eau filtrée avec l’eau du début.',
      es: 'Compara el agua filtrada con el agua del principio.',
    },
  ],
  predict: {
    fr: 'Après 30 minutes, où sera la terre ? L’eau qui sort du coton sera-t-elle bonne à boire ? Écris ce que tu penses et pourquoi.',
    es: 'Después de 30 minutos, ¿dónde estará la tierra? El agua que sale del algodón, ¿será buena para beber? Escribe lo que piensas y por qué.',
  },
  observe: {
    fr: 'Regarde le fond du verre après l’attente, puis l’eau sous l’entonnoir. Décris la couleur de l’eau à chaque étape.',
    es: 'Mira el fondo del vaso después de la espera y luego el agua bajo el embudo. Describe el color del agua en cada etapa.',
  },
  table: {
    columns: [
      { fr: 'Moment', es: 'Momento' },
      { fr: 'Couleur de l’eau', es: 'Color del agua' },
      { fr: 'Ce que je vois', es: 'Lo que veo' },
    ],
    rows: [
      { fr: 'Juste après le mélange', es: 'Justo después de mezclar' },
      { fr: 'Après 30 minutes', es: 'Después de 30 minutos' },
      { fr: 'Après le coton', es: 'Después del algodón' },
    ],
  },
  explanation: {
    fr: 'Quand tu mélanges, les grains de terre se dispersent dans l’eau. L’eau devient trouble. C’est un **mélange hétérogène** : on voit encore ses constituants à l’œil nu.\n\nAu repos, les grains les plus lourds tombent au fond. C’est la **décantation**. Les grains très fins restent plus longtemps dans l’eau.\n\nLe coton laisse passer l’eau mais retient les grains plus gros que ses petits trous. C’est la **filtration**. L’eau devient plus claire.\n\nLe sel, le sucre et les microbes traversent le coton, car ils sont beaucoup plus petits que ses trous. Une eau claire n’est donc pas forcément potable.',
    es: 'Cuando mezclas, los granos de tierra se dispersan en el agua. El agua se pone turbia. Es una **mezcla heterogénea**: todavía se ven sus componentes a simple vista.\n\nEn reposo, los granos más pesados caen al fondo. Es la **decantación**. Los granos muy finos se quedan más tiempo en el agua.\n\nEl algodón deja pasar el agua pero retiene los granos más grandes que sus pequeños huecos. Es la **filtración**. El agua queda más clara.\n\nLa sal, el azúcar y los microbios atraviesan el algodón, porque son mucho más pequeños que sus huecos. Por eso un agua clara no siempre es potable.',
  },
  misconception: {
    fr: '« L’eau est claire, donc je peux la boire. » Une eau claire peut contenir des microbes ou des produits dissous, qu’on ne voit pas. On boit seulement une eau traitée pour être potable.',
    es: '«El agua está clara, entonces puedo beberla». Un agua clara puede tener microbios o sustancias disueltas que no se ven. Solo se bebe el agua tratada para ser potable.',
  },
  further: {
    fr: 'Recommence avec un coton neuf, un verre propre et de l’eau potable salée à la place de l’eau boueuse. Filtre-la, puis goûte une goutte du bout du doigt. Le sel est-il resté dans le coton ?',
    es: 'Repite con algodón nuevo, un vaso limpio y agua potable con sal en lugar de agua lodosa. Fíltrala y prueba una gota con la punta del dedo. ¿La sal se quedó en el algodón?',
  },
  lab: { id: 'mixtures', name: { fr: 'Les mélanges', es: 'Las mezclas' } },
  scene: {
    ground: 'table',
    before: {
      fr: 'Un verre d’eau boueuse avec une cuillère. À côté, l’entonnoir garni de coton est posé sur un verre vide.',
      es: 'Un vaso de agua lodosa con una cuchara. Al lado, el embudo con algodón está sobre un vaso vacío.',
    },
    after: {
      fr: 'La terre s’est déposée au fond du premier verre. L’eau du dessus traverse le coton et tombe, plus claire, dans le second verre.',
      es: 'La tierra se depositó en el fondo del primer vaso. El agua de arriba atraviesa el algodón y cae, más clara, en el segundo vaso.',
    },
    parts: [
      {
        kind: 'glass',
        x: 90,
        y: 172,
        level: 0.75,
        liquid: 'mud',
        phase: 'avant',
      },
      { kind: 'spoon', x: 98, y: 140, phase: 'avant' },
      {
        kind: 'glass',
        x: 90,
        y: 172,
        level: 0.16,
        liquid: 'soil',
        top: { level: 0.7, liquid: 'water' },
        phase: 'apres',
      },
      { kind: 'funnel', x: 220, y: 90 },
      {
        kind: 'glass',
        x: 220,
        y: 172,
        level: 0,
        liquid: 'water',
        phase: 'avant',
      },
      {
        kind: 'glass',
        x: 220,
        y: 172,
        level: 0.35,
        liquid: 'water',
        phase: 'apres',
      },
      {
        kind: 'arrow',
        x: 104,
        y: 96,
        dx: 92,
        dy: -12,
        bend: -22,
        tone: 'eau',
        phase: 'apres',
      },
      { kind: 'drop', x: 220, y: 118, fall: true, phase: 'apres' },
      {
        kind: 'label',
        x: 90,
        y: 190,
        text: { fr: 'eau boueuse', es: 'agua lodosa' },
        phase: 'avant',
      },
      {
        kind: 'label',
        x: 90,
        y: 190,
        text: { fr: 'dépôt au fond', es: 'depósito al fondo' },
        tone: 'accent',
        phase: 'apres',
      },
      {
        kind: 'label',
        x: 250,
        y: 92,
        text: { fr: 'coton', es: 'algodón' },
        anchor: 'start',
      },
      {
        kind: 'label',
        x: 220,
        y: 190,
        text: { fr: 'eau plus claire', es: 'agua más clara' },
        tone: 'eau',
        phase: 'apres',
      },
    ],
  },
}
