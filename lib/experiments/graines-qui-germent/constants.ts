import type { Experiment } from '@/lib/experiments/schema'

export const GRAINES_QUI_GERMENT: Experiment = {
  slug: 'graines-qui-germent',
  title: {
    fr: 'Ce dont une graine a besoin pour germer',
    es: 'Lo que necesita una semilla para germinar',
  },
  theme: 'vivant',
  level: 'cm2',
  minutes: 15,
  wait: {
    fr: 'puis 7 jours, 5 minutes par jour',
    es: 'y luego 7 días, 5 minutos al día',
  },
  optional: false,
  adult: false,
  question: {
    fr: 'Une graine a-t-elle besoin d’eau, de lumière et de terre pour germer ?',
    es: '¿Una semilla necesita agua, luz y tierra para germinar?',
  },
  material: [
    {
      item: {
        fr: '9 haricots secs ou 9 lentilles',
        es: '9 frijoles secos o 9 lentejas',
      },
      alternative: {
        fr: 'des grains de maïs ou des pois chiches',
        es: 'granos de maíz o garbanzos',
      },
    },
    {
      item: { fr: 'du coton', es: 'algodón' },
      alternative: { fr: 'du papier essuie-tout', es: 'papel de cocina' },
    },
    {
      item: {
        fr: '3 soucoupes, couvercles ou pots de yaourt',
        es: '3 platitos, tapas o vasitos de yogur',
      },
    },
    { item: { fr: 'de l’eau', es: 'agua' } },
    {
      item: {
        fr: 'une boîte en carton qui ferme',
        es: 'una caja de cartón que cierre',
      },
      alternative: {
        fr: 'un placard sombre',
        es: 'un armario oscuro',
      },
    },
    {
      item: {
        fr: 'un crayon et du ruban adhésif pour écrire A, B et C',
        es: 'un lápiz y cinta adhesiva para escribir A, B y C',
      },
    },
  ],
  safety: {
    fr: 'Prends des graines de cuisine : celles vendues pour le jardin sont parfois traitées. Ne mange pas les graines crues et lave-toi les mains après.',
    es: 'Usa semillas de cocina: las que se venden para sembrar a veces vienen tratadas. No comas las semillas crudas y lávate las manos después.',
  },
  steps: [
    {
      fr: 'Mets du coton dans les 3 soucoupes. Écris A, B et C sur le ruban, un par soucoupe.',
      es: 'Pon algodón en los 3 platitos. Escribe A, B y C en la cinta, uno por platito.',
    },
    {
      fr: 'Pose 3 graines sur chaque coton.',
      es: 'Coloca 3 semillas sobre cada algodón.',
    },
    {
      fr: 'Laisse le coton de A sec. Mouille le coton de B et de C, sans noyer les graines.',
      es: 'Deja seco el algodón de A. Moja el algodón de B y de C, sin ahogar las semillas.',
    },
    {
      fr: 'Pose A et B près d’une fenêtre. Mets C dans la boîte fermée.',
      es: 'Pon A y B cerca de una ventana. Mete C en la caja cerrada.',
    },
    {
      fr: 'Chaque jour, ajoute un peu d’eau dans B et C pour garder le coton humide.',
      es: 'Cada día, agrega un poco de agua en B y C para que el algodón siga húmedo.',
    },
    {
      fr: 'Chaque jour, regarde les trois soucoupes et note ce qui change.',
      es: 'Cada día, mira los tres platitos y anota lo que cambia.',
    },
  ],
  predict: {
    fr: 'Dans quelles soucoupes les graines vont-elles germer ? À quoi ressemblera la jeune plante qui pousse dans le noir ?',
    es: '¿En qué platitos van a germinar las semillas? ¿Cómo será la plantita que crece en la oscuridad?',
  },
  observe: {
    fr: 'Chaque jour, regarde si une racine ou une tige sort de la graine. Mesure la tige et note sa couleur.',
    es: 'Cada día, mira si sale una raíz o un tallo de la semilla. Mide el tallo y anota su color.',
  },
  table: {
    columns: [
      { fr: 'Jour', es: 'Día' },
      { fr: 'A (sec)', es: 'A (seco)' },
      { fr: 'B (lumière)', es: 'B (luz)' },
      { fr: 'C (noir)', es: 'C (oscuridad)' },
    ],
    rows: [
      { fr: 'Jour 2', es: 'Día 2' },
      { fr: 'Jour 4', es: 'Día 4' },
      { fr: 'Jour 7', es: 'Día 7' },
    ],
  },
  explanation: {
    fr: 'Une graine contient une plante minuscule et une **réserve de nourriture**. Pour **germer**, elle a besoin d’eau, d’air et d’une chaleur douce. Sans eau, la graine A reste en vie ralentie, comme endormie.\n\nLa graine n’a pas besoin de terre pour germer : elle utilise sa réserve. Au début, elle n’a pas besoin de lumière non plus. C’est pourquoi B et C germent toutes les deux.\n\nEnsuite, la jeune plante a besoin de lumière pour fabriquer sa propre matière. Dans le noir, la tige de C pousse vite, longue, fine et jaune pâle. Quand la réserve est vide, elle meurt.',
    es: 'Una semilla contiene una planta diminuta y una **reserva de alimento**. Para **germinar**, necesita agua, aire y un calor suave. Sin agua, la semilla A se queda en vida lenta, como dormida.\n\nLa semilla no necesita tierra para germinar: usa su reserva. Al principio, tampoco necesita luz. Por eso B y C germinan las dos.\n\nDespués, la plantita necesita luz para fabricar su propia materia. En la oscuridad, el tallo de C crece rápido, largo, delgado y amarillo pálido. Cuando la reserva se acaba, se muere.',
  },
  misconception: {
    fr: '« Une graine a besoin de terre pour germer. » Elle germe sur du coton mouillé, grâce à sa réserve. La terre devient utile plus tard, quand la plante a des racines et des feuilles.',
    es: '«Una semilla necesita tierra para germinar». Germina sobre algodón mojado, gracias a su reserva. La tierra sirve más tarde, cuando la planta tiene raíces y hojas.',
  },
  further: {
    fr: 'Le jour 7, sors la soucoupe C de la boîte et pose-la à la lumière. Que devient la couleur de la tige en 3 jours ? Tu peux aussi planter les pousses de B dans un pot de terre.',
    es: 'El día 7, saca el platito C de la caja y ponlo a la luz. ¿Qué pasa con el color del tallo en 3 días? También puedes sembrar las plantitas de B en una maceta con tierra.',
  },
  lab: {
    id: 'plant-growth',
    name: {
      fr: 'La croissance d’une plante',
      es: 'El crecimiento de una planta',
    },
  },
  scene: {
    ground: 'table',
    before: {
      fr: 'Trois soucoupes de coton avec des graines : A sèche, B mouillée près de la lumière, C mouillée sous une boîte.',
      es: 'Tres platitos con algodón y semillas: A seco, B mojado cerca de la luz, C mojado bajo una caja.',
    },
    after: {
      fr: 'Après 7 jours, la graine A n’a pas bougé. B a une petite plante verte. C a une tige longue et jaune pâle.',
      es: 'Después de 7 días, la semilla A no cambió. B tiene una plantita verde. C tiene un tallo largo y amarillo pálido.',
    },
    parts: [
      { kind: 'sun', x: 120, y: 34, scale: 0.7 },
      { kind: 'saucer', x: 60, y: 172, content: 'coton' },
      { kind: 'saucer', x: 160, y: 172, content: 'coton' },
      { kind: 'saucer', x: 260, y: 172, content: 'coton' },
      { kind: 'sprout', x: 60, y: 162, stage: 'graine' },
      { kind: 'sprout', x: 160, y: 162, stage: 'graine', phase: 'avant' },
      { kind: 'sprout', x: 260, y: 162, stage: 'graine', phase: 'avant' },
      { kind: 'sprout', x: 160, y: 162, stage: 'pousse', phase: 'apres' },
      { kind: 'sprout', x: 260, y: 162, stage: 'pale', phase: 'apres' },
      {
        kind: 'drop',
        x: 160,
        y: 118,
        fall: true,
        phase: 'avant',
      },
      {
        kind: 'drop',
        x: 260,
        y: 118,
        fall: true,
        phase: 'avant',
      },
      { kind: 'box', x: 260, y: 172, width: 84, height: 96 },
      {
        kind: 'label',
        x: 60,
        y: 190,
        text: { fr: 'A · sec', es: 'A · seco' },
      },
      {
        kind: 'label',
        x: 160,
        y: 190,
        text: { fr: 'B · lumière', es: 'B · luz' },
      },
      {
        kind: 'label',
        x: 260,
        y: 190,
        text: { fr: 'C · noir', es: 'C · oscuridad' },
      },
      {
        kind: 'label',
        x: 160,
        y: 118,
        text: { fr: 'tige verte', es: 'tallo verde' },
        anchor: 'end',
        tone: 'accent',
        phase: 'apres',
      },
      {
        kind: 'label',
        x: 254,
        y: 92,
        text: { fr: 'tige pâle', es: 'tallo pálido' },
        anchor: 'end',
        tone: 'accent',
        phase: 'apres',
      },
    ],
  },
}
