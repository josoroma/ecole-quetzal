import type { Experiment } from '@/lib/experiments/schema'

export const EAU_DOUCE_DU_SOLEIL: Experiment = {
  slug: 'eau-douce-du-soleil',
  title: {
    fr: 'De l’eau douce avec de l’eau salée et du soleil',
    es: 'Agua dulce con agua salada y sol',
  },
  theme: 'matiere',
  level: 'cm2',
  minutes: 20,
  wait: {
    fr: 'puis 4 à 6 heures au soleil',
    es: 'y luego de 4 a 6 horas al sol',
  },
  optional: false,
  adult: false,
  question: {
    fr: 'Le soleil peut-il séparer l’eau du sel qu’elle contient ?',
    es: '¿Puede el sol separar el agua de la sal que contiene?',
  },
  material: [
    {
      item: {
        fr: 'un grand saladier ou une bassine',
        es: 'una ensaladera grande o una palangana',
      },
      alternative: { fr: 'une casserole large', es: 'una olla ancha' },
    },
    {
      item: {
        fr: 'un petit verre, plus bas que le bord du saladier',
        es: 'un vaso pequeño, más bajo que el borde de la ensaladera',
      },
    },
    { item: { fr: '2 cuillères de sel', es: '2 cucharadas de sal' } },
    { item: { fr: 'de l’eau potable', es: 'agua potable' } },
    {
      item: { fr: 'du film alimentaire', es: 'plástico adherente de cocina' },
      alternative: {
        fr: 'un sac en plastique transparent, ouvert',
        es: 'una bolsa plástica transparente, abierta',
      },
    },
    {
      item: {
        fr: 'un petit caillou et un élastique',
        es: 'una piedrita y una liga',
      },
      alternative: {
        fr: 'une ficelle à la place de l’élastique',
        es: 'un cordón en lugar de la liga',
      },
    },
  ],
  safety: {
    fr: 'Ne goûte qu’une goutte, du bout du doigt. Ne regarde jamais le Soleil en face.',
    es: 'Prueba solo una gota, con la punta del dedo. Nunca mires el Sol de frente.',
  },
  steps: [
    {
      fr: 'Verse 3 cm d’eau dans le saladier. Ajoute le sel et mélange jusqu’à ce qu’on ne le voie plus.',
      es: 'Echa 3 cm de agua en la ensaladera. Agrega la sal y mezcla hasta que ya no se vea.',
    },
    {
      fr: 'Goûte une goutte : l’eau est salée.',
      es: 'Prueba una gota: el agua está salada.',
    },
    {
      fr: 'Pose le petit verre vide au milieu du saladier. L’eau salée ne doit pas entrer dedans.',
      es: 'Pon el vaso pequeño vacío en el centro de la ensaladera. El agua salada no debe entrar en él.',
    },
    {
      fr: 'Couvre le saladier avec le film. Tends-le et tiens-le avec l’élastique.',
      es: 'Cubre la ensaladera con el plástico. Estíralo y sujétalo con la liga.',
    },
    {
      fr: 'Pose le caillou sur le film, juste au-dessus du verre. Le film doit former un creux.',
      es: 'Pon la piedrita sobre el plástico, justo encima del vaso. El plástico debe formar un hueco.',
    },
    {
      fr: 'Laisse le saladier en plein soleil pendant 4 à 6 heures.',
      es: 'Deja la ensaladera a pleno sol durante 4 a 6 horas.',
    },
    {
      fr: 'Retire le film doucement. Goûte une goutte de l’eau du petit verre.',
      es: 'Quita el plástico con cuidado. Prueba una gota del agua del vaso pequeño.',
    },
  ],
  predict: {
    fr: 'Y aura-t-il de l’eau dans le petit verre ? Si oui, sera-t-elle salée ? Explique comment elle serait arrivée là.',
    es: '¿Habrá agua en el vaso pequeño? Si la hay, ¿estará salada? Explica cómo habría llegado ahí.',
  },
  observe: {
    fr: 'Regarde le dessous du film, puis le petit verre. Goûte l’eau du petit verre et celle du saladier.',
    es: 'Mira la parte de abajo del plástico y luego el vaso pequeño. Prueba el agua del vaso pequeño y la de la ensaladera.',
  },
  table: {
    columns: [
      { fr: 'Endroit', es: 'Lugar' },
      { fr: 'Ce que je vois', es: 'Lo que veo' },
      { fr: 'Goût', es: 'Sabor' },
    ],
    rows: [
      { fr: 'Sous le film', es: 'Debajo del plástico' },
      { fr: 'Petit verre', es: 'Vaso pequeño' },
      { fr: 'Saladier', es: 'Ensaladera' },
    ],
  },
  explanation: {
    fr: 'Le soleil chauffe l’eau salée. Une partie de l’eau devient un gaz invisible, la **vapeur d’eau**. C’est l’**évaporation**. Le sel ne s’évapore pas : il reste dans le saladier.\n\nLa vapeur touche le film, plus frais. Elle redevient liquide en petites gouttes : c’est la **condensation**. Les gouttes glissent vers le creux sous le caillou et tombent dans le verre.\n\nL’eau du petit verre est donc douce. Dans la nature, l’eau de mer s’évapore de la même façon. Elle forme les nuages et retombe en pluie d’eau douce.',
    es: 'El sol calienta el agua salada. Una parte del agua se convierte en un gas invisible, el **vapor de agua**. Es la **evaporación**. La sal no se evapora: se queda en la ensaladera.\n\nEl vapor toca el plástico, más fresco. Vuelve a ser líquido en gotitas: es la **condensación**. Las gotitas resbalan hacia el hueco bajo la piedrita y caen en el vaso.\n\nPor eso el agua del vaso pequeño es dulce. En la naturaleza, el agua del mar se evapora de la misma manera. Forma las nubes y vuelve a caer como lluvia de agua dulce.',
  },
  misconception: {
    fr: '« La fumée blanche au-dessus d’une casserole, c’est de la vapeur d’eau. » La vapeur d’eau est invisible. Ce nuage blanc est fait de minuscules gouttes d’eau liquide, formées quand la vapeur se refroidit.',
    es: '«El humo blanco sobre una olla es vapor de agua». El vapor de agua es invisible. Esa nube blanca está hecha de gotitas diminutas de agua líquida, que se forman cuando el vapor se enfría.',
  },
  further: {
    fr: 'Verse un peu d’eau salée dans une soucoupe et laisse-la au soleil pendant 2 jours. Que reste-t-il au fond ?',
    es: 'Echa un poco de agua salada en un platito y déjalo al sol durante 2 días. ¿Qué queda en el fondo?',
  },
  lab: {
    id: 'water-cycle',
    name: { fr: 'Le cycle de l’eau', es: 'El ciclo del agua' },
  },
  scene: {
    ground: 'table',
    before: {
      fr: 'Un saladier d’eau salée au soleil, avec un petit verre vide au milieu. Un film creusé par un caillou le couvre.',
      es: 'Una ensaladera con agua salada al sol, con un vaso pequeño vacío en el centro. La cubre un plástico hundido por una piedrita.',
    },
    after: {
      fr: 'L’eau s’évapore, se condense en gouttes sous le film, et les gouttes tombent dans le petit verre : cette eau n’est pas salée.',
      es: 'El agua se evapora, se condensa en gotitas bajo el plástico y las gotitas caen en el vaso pequeño: esa agua no está salada.',
    },
    parts: [
      { kind: 'sun', x: 272, y: 36, scale: 0.8 },
      {
        kind: 'bowl',
        x: 160,
        y: 172,
        scale: 1.8,
        level: 0.38,
        liquid: 'water',
      },
      {
        kind: 'glass',
        x: 160,
        y: 168,
        scale: 0.5,
        level: 0,
        liquid: 'water',
        phase: 'avant',
      },
      {
        kind: 'glass',
        x: 160,
        y: 168,
        scale: 0.5,
        level: 0.4,
        liquid: 'water',
        phase: 'apres',
      },
      {
        kind: 'arrow',
        x: 84,
        y: 118,
        dx: 152,
        dy: 0,
        bend: 16,
        head: false,
        tone: 'encre',
      },
      { kind: 'ball', x: 160, y: 121, r: 5, ink: 'stone' },
      { kind: 'vapour', x: 120, y: 152, scale: 0.6, phase: 'apres' },
      { kind: 'vapour', x: 200, y: 152, scale: 0.6, phase: 'apres' },
      { kind: 'drop', x: 160, y: 132, fall: true, phase: 'apres' },
      {
        kind: 'label',
        x: 100,
        y: 190,
        text: { fr: 'eau salée', es: 'agua salada' },
      },
      {
        kind: 'label',
        x: 240,
        y: 112,
        text: { fr: 'film', es: 'plástico' },
        anchor: 'start',
      },
      {
        kind: 'label',
        x: 214,
        y: 190,
        text: { fr: 'eau douce', es: 'agua dulce' },
        tone: 'eau',
        phase: 'apres',
      },
      {
        kind: 'label',
        x: 58,
        y: 142,
        text: { fr: 'vapeur', es: 'vapor' },
        tone: 'accent',
        phase: 'apres',
      },
    ],
  },
}
