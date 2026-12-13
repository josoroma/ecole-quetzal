import type { Experiment } from '@/lib/experiments/schema'

export const LEVURE_VIVANTE: Experiment = {
  slug: 'levure-vivante',
  title: {
    fr: 'La levure qui gonfle un ballon',
    es: 'La levadura que infla un globo',
  },
  theme: 'vivant',
  level: '6e',
  minutes: 20,
  wait: { fr: 'puis 1 heure d’attente', es: 'y luego 1 hora de espera' },
  optional: true,
  adult: false,
  question: {
    fr: 'La levure de boulanger est-elle vivante ? Que se passe-t-il quand on lui donne du sucre ?',
    es: '¿La levadura de panadería está viva? ¿Qué pasa cuando se le da azúcar?',
  },
  material: [
    {
      item: {
        fr: '2 petites bouteilles en plastique identiques',
        es: '2 botellas plásticas pequeñas iguales',
      },
    },
    { item: { fr: '2 ballons de baudruche', es: '2 globos' } },
    {
      item: {
        fr: '1 sachet de levure de boulanger sèche, environ 10 g (pas de levure chimique)',
        es: '1 sobre de levadura seca de panadería, unos 10 g (no polvo de hornear)',
      },
      alternative: {
        fr: '2 morceaux de pâte à pain crue, demandés à une boulangerie',
        es: '2 pedazos de masa de pan cruda, pedidos en una panadería',
      },
    },
    { item: { fr: '2 cuillères de sucre', es: '2 cucharadas de azúcar' } },
    {
      item: {
        fr: '2 verres d’eau tiède, comme pour un bain',
        es: '2 vasos de agua tibia, como para un baño',
      },
    },
    {
      item: {
        fr: 'une feuille roulée en entonnoir et une cuillère',
        es: 'una hoja enrollada como embudo y una cuchara',
      },
    },
  ],
  safety: {
    fr: 'L’eau doit être tiède, jamais chaude : un adulte la prépare. Ne bois pas le mélange.',
    es: 'El agua debe estar tibia, nunca caliente: la prepara un adulto. No bebas la mezcla.',
  },
  steps: [
    {
      fr: 'Verse un verre d’eau tiède dans chaque bouteille. Écris A et B dessus.',
      es: 'Echa un vaso de agua tibia en cada botella. Escribe A y B en ellas.',
    },
    {
      fr: 'Avec l’entonnoir, mets la moitié de la levure dans chaque bouteille.',
      es: 'Con el embudo, pon la mitad de la levadura en cada botella.',
    },
    {
      fr: 'Ajoute les 2 cuillères de sucre dans la bouteille A seulement.',
      es: 'Agrega las 2 cucharadas de azúcar solo en la botella A.',
    },
    {
      fr: 'Fais tourner doucement chaque bouteille pour mélanger.',
      es: 'Gira despacio cada botella para mezclar.',
    },
    {
      fr: 'Enfile un ballon dégonflé sur le goulot de chaque bouteille.',
      es: 'Pon un globo desinflado en el pico de cada botella.',
    },
    {
      fr: 'Pose les bouteilles dans un endroit tiède, à l’abri du soleil direct.',
      es: 'Deja las botellas en un lugar tibio, sin sol directo.',
    },
    {
      fr: 'Regarde les ballons toutes les 15 minutes, pendant 1 heure.',
      es: 'Mira los globos cada 15 minutos, durante 1 hora.',
    },
  ],
  predict: {
    fr: 'Que vont faire les ballons A et B ? Pourquoi seraient-ils différents ?',
    es: '¿Qué harán los globos A y B? ¿Por qué serían diferentes?',
  },
  observe: {
    fr: 'Regarde la mousse dans les bouteilles et la taille des ballons. Tu peux mesurer le tour de chaque ballon avec une ficelle.',
    es: 'Mira la espuma dentro de las botellas y el tamaño de los globos. Puedes medir la vuelta de cada globo con un cordón.',
  },
  table: {
    columns: [
      { fr: 'Temps', es: 'Tiempo' },
      { fr: 'Ballon A (sucre)', es: 'Globo A (azúcar)' },
      { fr: 'Ballon B (sans sucre)', es: 'Globo B (sin azúcar)' },
    ],
    rows: ['15 min', '30 min', { fr: '1 heure', es: '1 hora' }],
  },
  explanation: {
    fr: 'La levure est faite de milliards d’êtres vivants minuscules : des **champignons microscopiques**. Ils sont trop petits pour être vus à l’œil nu.\n\nDans l’eau tiède, ils se nourrissent du sucre. En le consommant, ils rejettent un gaz, le **dioxyde de carbone**. Les bulles de ce gaz remplissent la bouteille, puis gonflent le ballon A.\n\nSans sucre, la levure B a très peu à manger : elle fait très peu de gaz. Cette transformation du sucre par des êtres vivants s’appelle une **fermentation**. C’est elle qui fait lever la pâte à pain.',
    es: 'La levadura está formada por miles de millones de seres vivos diminutos: **hongos microscópicos**. Son demasiado pequeños para verlos a simple vista.\n\nEn el agua tibia, se alimentan del azúcar. Al consumirla, sueltan un gas, el **dióxido de carbono**. Las burbujas de ese gas llenan la botella y luego inflan el globo A.\n\nSin azúcar, la levadura B tiene muy poco para comer: hace muy poco gas. Esta transformación del azúcar por seres vivos se llama **fermentación**. Es la que hace crecer la masa del pan.',
  },
  misconception: {
    fr: '« La levure est une poudre comme le sucre ou le sel. » Elle contient des êtres vivants. L’eau trop chaude les tue : avec de l’eau très chaude, le ballon ne gonflerait presque pas.',
    es: '«La levadura es un polvo como el azúcar o la sal». Contiene seres vivos. El agua demasiado caliente los mata: con agua muy caliente, el globo casi no se inflaría.',
  },
  further: {
    fr: 'Prépare une bouteille C avec du sucre et de la levure, mais avec de l’eau froide du réfrigérateur. Son ballon gonfle-t-il aussi vite que le ballon A ?',
    es: 'Prepara una botella C con azúcar y levadura, pero con agua fría del refrigerador. ¿Su globo se infla tan rápido como el globo A?',
  },
  scene: {
    ground: 'table',
    before: {
      fr: 'Deux bouteilles d’eau tiède avec de la levure, chacune coiffée d’un ballon dégonflé. Seule la bouteille A contient du sucre.',
      es: 'Dos botellas de agua tibia con levadura, cada una con un globo desinflado. Solo la botella A tiene azúcar.',
    },
    after: {
      fr: 'Une heure plus tard, des bulles montent dans la bouteille A et son ballon est gonflé. Le ballon B est resté presque plat.',
      es: 'Una hora después, suben burbujas en la botella A y su globo está inflado. El globo B se quedó casi plano.',
    },
    parts: [
      { kind: 'bottle', x: 100, y: 172, level: 0.32, liquid: 'dough' },
      { kind: 'bottle', x: 220, y: 172, level: 0.32, liquid: 'dough' },
      {
        kind: 'balloon',
        x: 100,
        y: 76,
        state: 'plat',
        phase: 'avant',
      },
      {
        kind: 'balloon',
        x: 100,
        y: 76,
        state: 'gonfle',
        inflate: true,
        phase: 'apres',
      },
      { kind: 'balloon', x: 220, y: 76, state: 'plat' },
      { kind: 'bubbles', x: 100, y: 160, tone: 'gaz', phase: 'apres' },
      {
        kind: 'label',
        x: 100,
        y: 190,
        text: { fr: 'A · sucre', es: 'A · azúcar' },
      },
      {
        kind: 'label',
        x: 220,
        y: 190,
        text: { fr: 'B · sans sucre', es: 'B · sin azúcar' },
      },
      {
        kind: 'label',
        x: 132,
        y: 40,
        text: { fr: 'gaz', es: 'gas' },
        anchor: 'start',
        tone: 'accent',
        phase: 'apres',
      },
    ],
  },
}
