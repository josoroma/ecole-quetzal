import type { Experiment } from '@/lib/experiments/schema'

export const VERRE_NOIR_VERRE_BLANC: Experiment = {
  slug: 'verre-noir-verre-blanc',
  title: {
    fr: 'Le verre noir et le verre blanc au soleil',
    es: 'El vaso negro y el vaso blanco al sol',
  },
  theme: 'energie',
  level: 'cm2',
  minutes: 15,
  wait: {
    fr: 'puis 45 minutes au soleil',
    es: 'y luego 45 minutos al sol',
  },
  optional: false,
  adult: false,
  question: {
    fr: 'Au soleil, l’eau d’un verre entouré de noir chauffe-t-elle plus vite que celle d’un verre entouré de blanc ?',
    es: 'Al sol, ¿el agua de un vaso forrado de negro se calienta más rápido que la de uno forrado de blanco?',
  },
  material: [
    {
      item: {
        fr: '2 verres ou bocaux identiques',
        es: '2 vasos o frascos iguales',
      },
      alternative: {
        fr: '2 bouteilles en plastique identiques',
        es: '2 botellas plásticas iguales',
      },
    },
    {
      item: { fr: 'une feuille de papier noir', es: 'una hoja de papel negro' },
      alternative: {
        fr: 'un sac en plastique noir ou un tissu sombre',
        es: 'una bolsa plástica negra o una tela oscura',
      },
    },
    {
      item: {
        fr: 'une feuille de papier blanc',
        es: 'una hoja de papel blanco',
      },
      alternative: { fr: 'un tissu blanc', es: 'una tela blanca' },
    },
    {
      item: {
        fr: 'du ruban adhésif ou 2 élastiques',
        es: 'cinta adhesiva o 2 ligas',
      },
    },
    {
      item: {
        fr: 'de l’eau prise dans un même récipient',
        es: 'agua tomada de un mismo recipiente',
      },
    },
    {
      item: { fr: 'un thermomètre', es: 'un termómetro' },
      alternative: {
        fr: 'un doigt, trempé dans chaque verre l’un après l’autre',
        es: 'un dedo, metido en cada vaso uno después del otro',
      },
    },
    {
      item: {
        fr: 'un endroit en plein soleil',
        es: 'un lugar a pleno sol',
      },
    },
  ],
  safety: {
    fr: 'Ne regarde jamais le Soleil en face. Attends à l’ombre, avec de l’eau à boire.',
    es: 'Nunca mires el Sol de frente. Espera a la sombra, con agua para beber.',
  },
  steps: [
    {
      fr: 'Entoure un verre de papier noir et l’autre de papier blanc. Fixe le papier avec le ruban.',
      es: 'Forra un vaso con papel negro y el otro con papel blanco. Fija el papel con la cinta.',
    },
    {
      fr: 'Remplis les deux verres avec la même quantité d’eau, prise dans le même récipient.',
      es: 'Llena los dos vasos con la misma cantidad de agua, tomada del mismo recipiente.',
    },
    {
      fr: 'Mesure la température de l’eau dans chaque verre, ou trempe un doigt dans chacun.',
      es: 'Mide la temperatura del agua en cada vaso, o mete un dedo en cada uno.',
    },
    {
      fr: 'Pose les deux verres côte à côte, en plein soleil.',
      es: 'Pon los dos vasos uno al lado del otro, a pleno sol.',
    },
    {
      fr: 'Attends 45 minutes, à l’ombre.',
      es: 'Espera 45 minutos, a la sombra.',
    },
    {
      fr: 'Mesure de nouveau, ou trempe un doigt dans chaque verre. Lequel est le plus chaud ?',
      es: 'Mide otra vez, o mete un dedo en cada vaso. ¿Cuál está más caliente?',
    },
  ],
  predict: {
    fr: 'Quel verre aura l’eau la plus chaude après 45 minutes ? Ou bien seront-ils pareils ? Explique ton idée.',
    es: '¿Qué vaso tendrá el agua más caliente después de 45 minutos? ¿O estarán iguales? Explica tu idea.',
  },
  observe: {
    fr: 'Compare la température de l’eau au début et à la fin, pour chaque verre. Sans thermomètre, dis lequel te semble le plus chaud.',
    es: 'Compara la temperatura del agua al principio y al final, en cada vaso. Sin termómetro, di cuál te parece más caliente.',
  },
  table: {
    columns: [
      { fr: 'Verre', es: 'Vaso' },
      { fr: 'Au début', es: 'Al principio' },
      { fr: 'Après 45 minutes', es: 'Después de 45 minutos' },
    ],
    rows: [
      { fr: 'Verre noir', es: 'Vaso negro' },
      { fr: 'Verre blanc', es: 'Vaso blanco' },
    ],
  },
  explanation: {
    fr: 'La lumière du Soleil transporte de l’**énergie**. Quand elle touche un objet, une partie rebondit et repart. L’autre partie est absorbée : elle reste dans l’objet et le chauffe.\n\nLe noir absorbe presque toute la lumière qu’il reçoit. Le blanc en renvoie la plus grande partie. Le verre noir garde donc plus d’énergie, et son eau chauffe plus vite.\n\nIci, l’énergie de la lumière devient de la chaleur. C’est une **conversion d’énergie**.',
    es: 'La luz del Sol transporta **energía**. Cuando toca un objeto, una parte rebota y se va. La otra parte se absorbe: se queda en el objeto y lo calienta.\n\nEl negro absorbe casi toda la luz que recibe. El blanco devuelve la mayor parte. Por eso el vaso negro se queda con más energía y su agua se calienta más rápido.\n\nAquí, la energía de la luz se convierte en calor. Es una **conversión de energía**.',
  },
  misconception: {
    fr: '« Le noir attire la chaleur. » Le noir n’attire rien. Il reçoit la même lumière que le blanc, mais il en garde davantage au lieu de la renvoyer.',
    es: '«El negro atrae el calor». El negro no atrae nada. Recibe la misma luz que el blanco, pero se queda con más en lugar de devolverla.',
  },
  further: {
    fr: 'Ajoute un troisième verre entouré de papier aluminium. Puis regarde autour de toi : pourquoi peint-on certains toits en blanc dans les pays chauds ?',
    es: 'Agrega un tercer vaso forrado con papel aluminio. Luego mira a tu alrededor: ¿por qué se pintan de blanco algunos techos en los países cálidos?',
  },
  lab: {
    id: 'energy-chain',
    name: { fr: 'La chaîne d’énergie', es: 'La cadena de energía' },
  },
  scene: {
    ground: 'table',
    before: {
      fr: 'Le Soleil éclaire deux verres d’eau posés côte à côte : l’un entouré de papier noir, l’autre de papier blanc.',
      es: 'El Sol ilumina dos vasos de agua uno al lado del otro: uno forrado de papel negro y el otro de papel blanco.',
    },
    after: {
      fr: 'Le verre noir absorbe la lumière et son eau chauffe. Le verre blanc renvoie une grande partie de la lumière.',
      es: 'El vaso negro absorbe la luz y su agua se calienta. El vaso blanco devuelve gran parte de la luz.',
    },
    parts: [
      { kind: 'sun', x: 160, y: 34 },
      {
        kind: 'arrow',
        x: 146,
        y: 52,
        dx: -42,
        dy: 50,
        tone: 'soleil',
        flow: true,
      },
      {
        kind: 'arrow',
        x: 174,
        y: 52,
        dx: 42,
        dy: 50,
        tone: 'soleil',
        flow: true,
      },
      {
        kind: 'arrow',
        x: 232,
        y: 106,
        dx: 46,
        dy: -46,
        tone: 'soleil',
        dashed: true,
        phase: 'apres',
      },
      {
        kind: 'glass',
        x: 100,
        y: 172,
        level: 0.88,
        liquid: 'water',
        wrap: 'noir',
      },
      {
        kind: 'glass',
        x: 220,
        y: 172,
        level: 0.88,
        liquid: 'water',
        wrap: 'blanc',
      },
      { kind: 'vapour', x: 100, y: 104, phase: 'apres' },
      {
        kind: 'label',
        x: 100,
        y: 190,
        text: { fr: 'papier noir', es: 'papel negro' },
        phase: 'avant',
      },
      {
        kind: 'label',
        x: 220,
        y: 190,
        text: { fr: 'papier blanc', es: 'papel blanco' },
        phase: 'avant',
      },
      {
        kind: 'label',
        x: 100,
        y: 190,
        text: { fr: 'plus chaude', es: 'más caliente' },
        tone: 'accent',
        phase: 'apres',
      },
      {
        kind: 'label',
        x: 220,
        y: 190,
        text: { fr: 'moins chaude', es: 'menos caliente' },
        phase: 'apres',
      },
      {
        kind: 'label',
        x: 278,
        y: 50,
        text: { fr: 'renvoyée', es: 'devuelta' },
        tone: 'soleil',
        phase: 'apres',
      },
    ],
  },
}
