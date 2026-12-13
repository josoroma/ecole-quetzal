import type { Experiment } from '@/lib/experiments/schema'

export const HUILE_ET_EAU: Experiment = {
  slug: 'huile-et-eau',
  title: {
    fr: 'Huile, eau et vinaigre dans une bouteille',
    es: 'Aceite, agua y vinagre en una botella',
  },
  theme: 'matiere',
  level: '6e',
  minutes: 20,
  optional: false,
  adult: false,
  question: {
    fr: 'Si on secoue de l’huile et de l’eau dans une bouteille, restent-elles mélangées ?',
    es: 'Si se agitan aceite y agua en una botella, ¿se quedan mezclados?',
  },
  material: [
    {
      item: {
        fr: 'une petite bouteille transparente avec son bouchon',
        es: 'una botella pequeña transparente con su tapa',
      },
      alternative: {
        fr: 'un bocal qui ferme bien',
        es: 'un frasco que cierre bien',
      },
    },
    { item: { fr: 'de l’eau', es: 'agua' } },
    {
      item: {
        fr: '3 cuillères d’huile de cuisine',
        es: '3 cucharadas de aceite de cocina',
      },
    },
    {
      item: { fr: '3 cuillères de vinaigre', es: '3 cucharadas de vinagre' },
      alternative: { fr: 'du jus de citron', es: 'jugo de limón' },
    },
    {
      item: {
        fr: 'un peu de café ou de jus pour colorer l’eau',
        es: 'un poco de café o de jugo para teñir el agua',
      },
      alternative: {
        fr: 'de l’eau sans couleur convient aussi',
        es: 'el agua sin color también sirve',
      },
    },
    { item: { fr: 'une cuillère', es: 'una cuchara' } },
  ],
  safety: {
    fr: 'Ferme bien le bouchon avant de secouer. Essuie tout de suite l’huile renversée : le sol devient glissant.',
    es: 'Cierra bien la tapa antes de agitar. Limpia enseguida el aceite derramado: el piso se pone resbaloso.',
  },
  steps: [
    {
      fr: 'Remplis la bouteille d’eau au tiers. Ajoute un peu de café ou de jus pour la colorer.',
      es: 'Llena la botella de agua hasta un tercio. Agrega un poco de café o de jugo para teñirla.',
    },
    {
      fr: 'Verse doucement 3 cuillères d’huile. Regarde où elle va.',
      es: 'Vierte despacio 3 cucharadas de aceite. Mira adónde va.',
    },
    {
      fr: 'Ferme le bouchon et secoue fort pendant 10 secondes.',
      es: 'Cierra la tapa y agita fuerte durante 10 segundos.',
    },
    {
      fr: 'Pose la bouteille. Observe-la pendant 3 minutes, sans la toucher.',
      es: 'Deja la botella quieta. Obsérvala durante 3 minutos, sin tocarla.',
    },
    {
      fr: 'Ouvre et ajoute 3 cuillères de vinaigre. Regarde où il va.',
      es: 'Abre y agrega 3 cucharadas de vinagre. Mira adónde va.',
    },
    {
      fr: 'Referme, secoue encore, puis observe de nouveau pendant 3 minutes.',
      es: 'Vuelve a cerrar, agita otra vez y observa de nuevo durante 3 minutos.',
    },
  ],
  predict: {
    fr: 'L’huile ira-t-elle au fond, au milieu ou en haut ? Après avoir secoué, que deviendra le mélange ? Et le vinaigre, où ira-t-il ?',
    es: '¿El aceite irá al fondo, al medio o arriba? Después de agitar, ¿qué pasará con la mezcla? Y el vinagre, ¿adónde irá?',
  },
  observe: {
    fr: 'Regarde les couches dans la bouteille : combien en vois-tu, et dans quel ordre ? Note ce qui se passe juste après avoir secoué, puis 3 minutes plus tard.',
    es: 'Mira las capas dentro de la botella: ¿cuántas ves y en qué orden? Anota lo que pasa justo después de agitar y luego 3 minutos más tarde.',
  },
  table: {
    columns: [
      { fr: 'Liquide', es: 'Líquido' },
      { fr: 'Où il se place', es: 'Dónde se coloca' },
      { fr: 'Se mélange à l’eau ?', es: '¿Se mezcla con el agua?' },
    ],
    rows: [
      { fr: 'Huile', es: 'Aceite' },
      { fr: 'Vinaigre', es: 'Vinagre' },
    ],
  },
  explanation: {
    fr: 'L’huile et l’eau ne se mélangent pas. On dit que ces deux liquides sont **non miscibles**. Quand tu secoues, l’huile se coupe en petites gouttes. Ensuite, les gouttes remontent et se rejoignent.\n\nL’huile reste au-dessus parce qu’elle est plus légère que l’eau, à volume égal. Un verre plein d’huile pèse un peu moins qu’un verre plein d’eau.\n\nLe vinaigre contient surtout de l’eau. Il se mélange à l’eau colorée : il est **miscible** avec l’eau. Il rejoint donc la couche du bas.',
    es: 'El aceite y el agua no se mezclan. Se dice que estos dos líquidos son **inmiscibles**. Cuando agitas, el aceite se rompe en gotitas. Después, las gotitas suben y se vuelven a juntar.\n\nEl aceite se queda arriba porque, para un mismo volumen, es más liviano que el agua. Un vaso lleno de aceite pesa un poco menos que un vaso lleno de agua.\n\nEl vinagre es sobre todo agua. Se mezcla con el agua teñida: es **miscible** con el agua. Por eso se une a la capa de abajo.',
  },
  misconception: {
    fr: '« L’huile est épaisse, donc elle est plus lourde et coule au fond. » Un liquide épais n’est pas forcément plus lourd. L’huile coule lentement, mais un verre d’huile pèse moins qu’un verre d’eau. C’est pour cela qu’elle flotte.',
    es: '«El aceite es espeso, entonces es más pesado y se va al fondo». Un líquido espeso no siempre es más pesado. El aceite corre despacio, pero un vaso de aceite pesa menos que un vaso de agua. Por eso flota.',
  },
  further: {
    fr: 'Ajoute une cuillère de miel ou de sirop épais. Où va-t-il d’abord ? Si tu as une balance de cuisine, pèse un verre d’eau puis le même verre rempli d’huile.',
    es: 'Agrega una cucharada de miel o de jarabe espeso. ¿Adónde va primero? Si tienes una balanza de cocina, pesa un vaso de agua y luego el mismo vaso lleno de aceite.',
  },
  lab: { id: 'mixtures', name: { fr: 'Les mélanges', es: 'Las mezclas' } },
  scene: {
    ground: 'table',
    before: {
      fr: 'Une bouteille remplie d’eau colorée au tiers. Une goutte d’huile tombe dans le goulot.',
      es: 'Una botella llena de agua teñida hasta un tercio. Una gota de aceite cae en el pico.',
    },
    after: {
      fr: 'La bouteille fermée, après avoir été secouée : des gouttes d’huile remontent et forment une couche jaune au-dessus de l’eau et du vinaigre.',
      es: 'La botella cerrada, después de agitarla: gotitas de aceite suben y forman una capa amarilla encima del agua y el vinagre.',
    },
    parts: [
      {
        kind: 'bottle',
        x: 150,
        y: 172,
        level: 0.35,
        liquid: 'mud',
        phase: 'avant',
      },
      {
        kind: 'drop',
        x: 150,
        y: 52,
        ink: 'oil',
        fall: true,
        phase: 'avant',
      },
      {
        kind: 'label',
        x: 176,
        y: 48,
        text: { fr: 'huile', es: 'aceite' },
        anchor: 'start',
        tone: 'soleil',
        phase: 'avant',
      },
      {
        kind: 'label',
        x: 176,
        y: 156,
        text: { fr: 'eau colorée', es: 'agua teñida' },
        anchor: 'start',
        phase: 'avant',
      },
      {
        kind: 'bottle',
        x: 150,
        y: 172,
        level: 0.48,
        liquid: 'mud',
        top: { level: 0.66, liquid: 'oil' },
        cap: true,
        phase: 'apres',
      },
      {
        kind: 'bubbles',
        x: 150,
        y: 154,
        tone: 'huile',
        phase: 'apres',
      },
      {
        kind: 'label',
        x: 176,
        y: 128,
        text: { fr: 'huile', es: 'aceite' },
        anchor: 'start',
        tone: 'soleil',
        phase: 'apres',
      },
      {
        kind: 'label',
        x: 176,
        y: 156,
        text: { fr: 'eau + vinaigre', es: 'agua + vinagre' },
        anchor: 'start',
        phase: 'apres',
      },
      {
        kind: 'arrow',
        x: 112,
        y: 160,
        dx: 0,
        dy: -34,
        tone: 'soleil',
        flow: true,
        phase: 'apres',
      },
    ],
  },
}
