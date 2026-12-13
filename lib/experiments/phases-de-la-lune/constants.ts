import type { Experiment } from '@/lib/experiments/schema'

export const PHASES_DE_LA_LUNE: Experiment = {
  slug: 'phases-de-la-lune',
  title: {
    fr: 'Les phases de la Lune avec une balle',
    es: 'Las fases de la Luna con una pelota',
  },
  theme: 'terre',
  level: 'cm2',
  minutes: 20,
  optional: false,
  adult: false,
  question: {
    fr: 'Pourquoi voit-on la Lune tantôt ronde, tantôt en forme de croissant ?',
    es: '¿Por qué vemos la Luna a veces llena y a veces como una tajada delgada?',
  },
  material: [
    {
      item: {
        fr: 'une balle de couleur claire',
        es: 'una pelota de color claro',
      },
      alternative: {
        fr: 'une orange ou une boule de papier aluminium',
        es: 'una naranja o una bola de papel aluminio',
      },
    },
    {
      item: { fr: 'une lampe de poche', es: 'una linterna' },
      alternative: {
        fr: 'la lumière d’une seule fenêtre, dans une pièce sombre',
        es: 'la luz de una sola ventana, en un cuarto oscuro',
      },
    },
    {
      item: {
        fr: 'un crayon planté dans la balle, pour la tenir',
        es: 'un lápiz clavado en la pelota, para sostenerla',
      },
      alternative: {
        fr: 'tenir la balle du bout des doigts',
        es: 'sostener la pelota con la punta de los dedos',
      },
    },
    {
      item: {
        fr: 'une pièce que l’on peut rendre sombre',
        es: 'un cuarto que se pueda oscurecer',
      },
    },
  ],
  safety: {
    fr: 'Ne dirige pas la lampe vers les yeux de quelqu’un. Range le sol avant d’éteindre, pour ne pas trébucher dans le noir.',
    es: 'No apuntes la linterna a los ojos de nadie. Despeja el piso antes de apagar la luz, para no tropezar en la oscuridad.',
  },
  steps: [
    {
      fr: 'Pose la lampe allumée sur une table, à hauteur de ta tête. Éteins les autres lumières.',
      es: 'Pon la linterna encendida sobre una mesa, a la altura de tu cabeza. Apaga las otras luces.',
    },
    {
      fr: 'Place-toi à 2 mètres de la lampe. Ta tête est la Terre, la lampe est le Soleil, la balle est la Lune.',
      es: 'Párate a 2 metros de la linterna. Tu cabeza es la Tierra, la linterna es el Sol y la pelota es la Luna.',
    },
    {
      fr: 'Tiens la balle à bout de bras, un peu plus haut que ta tête.',
      es: 'Sostén la pelota con el brazo estirado, un poco más arriba de tu cabeza.',
    },
    {
      fr: 'Tourne lentement sur toi-même vers la gauche, en regardant toujours la balle.',
      es: 'Gira despacio sobre ti mismo hacia la izquierda, mirando siempre la pelota.',
    },
    {
      fr: 'Arrête-toi 4 fois : face à la lampe, après un quart de tour, dos à la lampe, après trois quarts de tour.',
      es: 'Detente 4 veces: de frente a la linterna, tras un cuarto de vuelta, de espaldas a ella y tras tres cuartos de vuelta.',
    },
    {
      fr: 'À chaque arrêt, dessine la partie éclairée de la balle que tu vois.',
      es: 'En cada parada, dibuja la parte iluminada de la pelota que ves.',
    },
  ],
  predict: {
    fr: 'Quand la balle est entre toi et la lampe, quelle partie éclairée verras-tu ? Et quand tu tournes le dos à la lampe ?',
    es: 'Cuando la pelota está entre tú y la linterna, ¿qué parte iluminada verás? ¿Y cuando estás de espaldas a la linterna?',
  },
  observe: {
    fr: 'À chaque arrêt, dessine la balle et colorie la partie éclairée que tu vois. Écris où se trouvait la balle.',
    es: 'En cada parada, dibuja la pelota y colorea la parte iluminada que ves. Escribe dónde estaba la pelota.',
  },
  table: {
    columns: [
      { fr: 'Position', es: 'Posición' },
      { fr: 'Partie éclairée que je vois', es: 'Parte iluminada que veo' },
    ],
    rows: [
      { fr: 'Face à la lampe', es: 'De frente a la linterna' },
      { fr: 'Après un quart de tour', es: 'Después de un cuarto de vuelta' },
      { fr: 'Dos à la lampe', es: 'De espaldas a la linterna' },
      {
        fr: 'Après trois quarts de tour',
        es: 'Después de tres cuartos de vuelta',
      },
    ],
  },
  explanation: {
    fr: 'La Lune ne produit pas de lumière. Le Soleil l’éclaire, comme la lampe éclaire la balle. Une moitié de la Lune est toujours éclairée, l’autre moitié est dans le noir.\n\nLa Lune tourne autour de la Terre en un mois environ. Selon sa place, nous voyons une part plus ou moins grande de sa moitié éclairée. Ce sont les **phases de la Lune**.\n\nQuand la Lune est entre la Terre et le Soleil, la moitié tournée vers nous est dans le noir : nous ne la voyons pas. C’est la **nouvelle lune**. Quand elle est de l’autre côté de la Terre, nous voyons toute sa moitié éclairée : c’est la **pleine lune**. Entre les deux, nous voyons un croissant ou une moitié de disque. La moitié de disque s’appelle le **premier quartier** quand la partie éclairée grandit, et le **dernier quartier** quand elle diminue.',
    es: 'La Luna no produce luz. El Sol la ilumina, como la linterna ilumina la pelota. Una mitad de la Luna siempre está iluminada y la otra mitad está a oscuras.\n\nLa Luna gira alrededor de la Tierra en un mes, más o menos. Según su lugar, vemos una parte más o menos grande de su mitad iluminada. Son las **fases de la Luna**.\n\nCuando la Luna está entre la Tierra y el Sol, la mitad que mira hacia nosotros está a oscuras: no la vemos. Es la **luna nueva**. Cuando está del otro lado de la Tierra, vemos toda su mitad iluminada: es la **luna llena**. Entre las dos, vemos una tajada delgada o medio disco. El medio disco se llama **cuarto creciente** cuando la parte iluminada crece y **cuarto menguante** cuando disminuye.',
  },
  misconception: {
    fr: '« Les phases viennent de l’ombre de la Terre sur la Lune. » L’ombre de la Terre ne touche la Lune que pendant une **éclipse de Lune**, et c’est rare. Les phases dépendent de l’endroit d’où nous regardons la moitié éclairée.',
    es: '«Las fases vienen de la sombra de la Tierra sobre la Luna». La sombra de la Tierra solo toca la Luna durante un **eclipse de Luna**, y eso es raro. Las fases dependen del lugar desde donde miramos la mitad iluminada.',
  },
  further: {
    fr: 'Pendant un mois, dessine la Lune chaque soir où tu la vois, avec la date. Au bout de combien de jours reprend-elle la même forme ?',
    es: 'Durante un mes, dibuja la Luna cada noche que la veas, con la fecha. ¿Después de cuántos días vuelve a tener la misma forma?',
  },
  lab: {
    id: 'solar-system',
    name: { fr: 'Le système solaire', es: 'El sistema solar' },
  },
  scene: {
    ground: 'aucun',
    before: {
      fr: 'Vue de dessus : la lampe à gauche éclaire une tête, et la balle tenue à bout de bras.',
      es: 'Vista desde arriba: la linterna a la izquierda ilumina una cabeza y la pelota sostenida con el brazo estirado.',
    },
    after: {
      fr: 'Vue de dessus : la balle fait le tour de la tête. Sa moitié tournée vers la lampe est toujours éclairée. Entre la tête et la lampe, c’est la nouvelle lune ; de l’autre côté, la pleine lune.',
      es: 'Vista desde arriba: la pelota da la vuelta alrededor de la cabeza. Su mitad que mira a la linterna siempre está iluminada. Entre la cabeza y la linterna es la luna nueva; del otro lado, la luna llena.',
    },
    parts: [
      { kind: 'torch', x: 40, y: 100, beam: 96 },
      { kind: 'ring', x: 210, y: 100, r: 56, phase: 'avant' },
      { kind: 'ring', x: 210, y: 100, r: 56, flow: true, phase: 'apres' },
      { kind: 'ball', x: 210, y: 100, r: 13, ink: 'soil' },
      {
        kind: 'ball',
        x: 266,
        y: 100,
        r: 10,
        ink: 'snow',
        shade: 'droite',
        phase: 'avant',
      },
      {
        kind: 'ball',
        x: 154,
        y: 100,
        r: 10,
        ink: 'snow',
        shade: 'droite',
        phase: 'apres',
      },
      {
        kind: 'ball',
        x: 210,
        y: 44,
        r: 10,
        ink: 'snow',
        shade: 'droite',
        phase: 'apres',
      },
      {
        kind: 'ball',
        x: 266,
        y: 100,
        r: 10,
        ink: 'snow',
        shade: 'droite',
        phase: 'apres',
      },
      {
        kind: 'ball',
        x: 210,
        y: 156,
        r: 10,
        ink: 'snow',
        shade: 'droite',
        phase: 'apres',
      },
      {
        kind: 'label',
        x: 40,
        y: 132,
        text: { fr: 'Soleil', es: 'Sol' },
        tone: 'soleil',
      },
      {
        kind: 'label',
        x: 210,
        y: 126,
        text: { fr: 'Terre', es: 'Tierra' },
      },
      {
        kind: 'label',
        x: 266,
        y: 126,
        text: { fr: 'Lune', es: 'Luna' },
        phase: 'avant',
      },
      {
        kind: 'label',
        x: 148,
        y: 128,
        text: { fr: 'nouvelle lune', es: 'luna nueva' },
        tone: 'accent',
        phase: 'apres',
      },
      {
        kind: 'label',
        x: 278,
        y: 128,
        text: { fr: 'pleine lune', es: 'luna llena' },
        tone: 'accent',
        phase: 'apres',
      },
    ],
  },
}
