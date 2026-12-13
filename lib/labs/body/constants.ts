import type { L10n } from '@/lib/i18n/types'
import type {
  BodyActivity,
  BodyInsetSpec,
  BodyPoint,
  BodySystem,
  LabelKind,
  LabelTone,
  MarkerTone,
  Organ,
  OrganPose,
  OrganState,
  TourDot,
  TourStep,
} from '@/lib/labs/body/types'

export const BODY_WIDTH = 360
export const BODY_HEIGHT = 452
export const BODY_VIEW_BOX = '0 0 360 452'

/** Head, neck, shoulders and trunk of a person who faces the pupil, as one outline. */
export const BODY_SILHOUETTE =
  'M 163 82 A 36 36 0 1 1 197 82 L 197 94 C 197 110, 258 104, 264 146 L 261 400 Q 261 442, 219 442 L 141 442 Q 99 442, 99 400 L 96 146 C 102 104, 163 110, 163 94 Z'

export const BODY_EYES: BodyPoint[] = [
  { x: 168, y: 42 },
  { x: 192, y: 42 },
]

/** Drawn when the mouth is not one of the organs of the system. */
export const BODY_SMILE = 'M 171 62 Q 180 70 189 62'

export const BODY_HAS_SMILE: Record<BodySystem, boolean> = {
  digestion: false,
  respiration: false,
  circulation: true,
}

/** Labels: 13 units tall; the width of a letter is an estimate used to keep words inside the drawing. */
export const BODY_LABEL_CHAR_WIDTH = 7.2
export const BODY_LABEL_LINE = 14
export const BODY_LABEL_GAP = 4

export const BODY_OUTLINE = 1.5
export const BODY_OUTLINE_STRONG = 2.75
/** How much wider than the organ its touch area is. */
export const BODY_HIT_MARGIN = 12

/** The marker travels at this speed, in drawing units per second, within these durations. */
export const BODY_MARKER_SPEED = 150
export const BODY_MARKER_MIN_SECONDS = 0.45
export const BODY_MARKER_MAX_SECONDS = 2.4

export const BODY_ACTIVITIES: Record<BodySystem, BodyActivity[]> = {
  digestion: ['tour', 'label', 'match'],
  respiration: ['tour', 'label', 'match'],
  circulation: ['tour', 'label', 'match', 'pulse'],
}

/** Label rounds alternate: find the named part, then name the marked part. */
export const BODY_LABEL_KINDS: LabelKind[] = ['find', 'name']

export const BODY_PULSE_SECONDS = 15
export const BODY_PULSE_TICK_MS = 1000
export const BODY_PULSE_FACTOR = 4
export const BODY_PULSE_MIN = 5
export const BODY_PULSE_MAX = 60
export const BODY_PULSE_START = 20
export const BODY_PULSE_RING = 52
/** Side of the neck, where the pulse is easy to feel. */
export const BODY_PULSE_SPOT: BodyPoint = { x: 194, y: 89 }
export const BODY_PULSE_LABEL_X = 232

export const BODY_ORGANS: Record<BodySystem, Organ[]> = {
  digestion: [
    {
      id: 'oesophage',
      label: { fr: 'œsophage', es: 'esófago' },
      name: { fr: 'l’œsophage', es: 'el esófago' },
      clue: {
        fr: 'c’est le tube qui descend de la bouche vers l’estomac',
        es: 'es el tubo que baja de la boca al estómago',
      },
      ask: {
        fr: 'Ce tube pousse les aliments avalés jusqu’à l’estomac.',
        es: 'Este tubo empuja los alimentos tragados hasta el estómago.',
      },
      fact: {
        fr: 'L’œsophage est un tube : ses muscles poussent les aliments avalés jusqu’à l’estomac.',
        es: 'El esófago es un tubo: sus músculos empujan los alimentos tragados hasta el estómago.',
      },
      parts: [
        {
          kind: 'tube',
          d: 'M 180 74 L 180 150 Q 180 168, 192 172',
          tone: 'stroke-anglais',
          width: 8,
        },
      ],
      pin: { x: 180, y: 118 },
      labelX: 274,
      side: 'right',
    },
    {
      id: 'foie',
      label: { fr: 'foie', es: 'hígado' },
      name: { fr: 'le foie', es: 'el hígado' },
      clue: {
        fr: 'c’est le gros organe en haut du ventre, à gauche sur le dessin',
        es: 'es el órgano grande de la parte alta del vientre, a la izquierda en el dibujo',
      },
      ask: {
        fr: 'Cet organe fabrique la bile, un liquide qui aide à digérer les graisses. Les aliments n’y passent pas.',
        es: 'Este órgano fabrica la bilis, un líquido que ayuda a digerir las grasas. Los alimentos no pasan por él.',
      },
      fact: {
        fr: 'Le foie fabrique la bile, qui aide à digérer les graisses. Les aliments n’y passent pas.',
        es: 'El hígado fabrica la bilis, que ayuda a digerir las grasas. Los alimentos no pasan por él.',
      },
      parts: [
        {
          kind: 'fill',
          d: 'M 106 190 C 106 172, 128 164, 164 166 C 173 167, 175 176, 169 182 C 156 198, 140 218, 120 218 C 110 218, 106 204, 106 190 Z',
          tone: 'fill-soil',
        },
      ],
      pin: { x: 114, y: 192 },
      labelX: 86,
      side: 'left',
    },
    {
      id: 'pancreas',
      label: { fr: 'pancréas', es: 'páncreas' },
      name: { fr: 'le pancréas', es: 'el páncreas' },
      clue: {
        fr: 'c’est le petit organe allongé, sous l’estomac',
        es: 'es el órgano pequeño y alargado, debajo del estómago',
      },
      ask: {
        fr: 'Ce petit organe verse un suc digestif au début de l’intestin grêle. Les aliments n’y passent pas.',
        es: 'Este órgano pequeño vierte un jugo digestivo al principio del intestino delgado. Los alimentos no pasan por él.',
      },
      fact: {
        fr: 'Le pancréas verse un suc digestif au début de l’intestin grêle. Les aliments n’y passent pas.',
        es: 'El páncreas vierte un jugo digestivo al principio del intestino delgado. Los alimentos no pasan por él.',
      },
      parts: [
        {
          kind: 'fill',
          d: 'M 168 240 C 182 230, 218 232, 236 238 C 240 242, 236 248, 228 248 C 210 250, 188 252, 172 248 C 166 246, 164 242, 168 240 Z',
          tone: 'fill-sun',
        },
      ],
      pin: { x: 230, y: 242 },
      labelX: 274,
      side: 'right',
    },
    {
      id: 'estomac',
      label: { fr: 'estomac', es: 'estómago' },
      name: { fr: 'l’estomac', es: 'el estómago' },
      clue: {
        fr: 'c’est la poche placée au bout de l’œsophage',
        es: 'es la bolsa que está al final del esófago',
      },
      ask: {
        fr: 'Dans cette poche, les aliments sont brassés et mélangés avec un suc acide.',
        es: 'En esta bolsa, los alimentos se remueven y se mezclan con un jugo ácido.',
      },
      fact: {
        fr: 'L’estomac est une poche : il brasse les aliments et les mélange avec un suc acide.',
        es: 'El estómago es una bolsa: remueve los alimentos y los mezcla con un jugo ácido.',
      },
      parts: [
        {
          kind: 'fill',
          d: 'M 190 170 C 196 162, 242 158, 242 192 C 242 218, 216 228, 188 226 C 180 225, 180 215, 188 214 C 202 214, 208 204, 202 190 C 199 182, 186 178, 190 170 Z',
          tone: 'fill-fire',
        },
      ],
      pin: { x: 234, y: 196 },
      labelX: 274,
      side: 'right',
    },
    {
      id: 'intestin-grele',
      label: { fr: 'intestin grêle', es: 'intestino delgado' },
      name: { fr: 'l’intestin grêle', es: 'el intestino delgado' },
      clue: {
        fr: 'c’est le long tube fin, replié au milieu du ventre',
        es: 'es el tubo largo y fino, plegado en el centro del vientre',
      },
      ask: {
        fr: 'Ici, la digestion se termine et les nutriments passent dans le sang.',
        es: 'Aquí termina la digestión y los nutrientes pasan a la sangre.',
      },
      fact: {
        fr: 'Dans l’intestin grêle, la digestion se termine et les nutriments passent dans le sang.',
        es: 'En el intestino delgado termina la digestión y los nutrientes pasan a la sangre.',
      },
      parts: [
        {
          kind: 'tube',
          d: 'M 186 220 C 164 220, 146 232, 146 254 L 146 274 Q 146 288, 160 288 L 200 288 Q 218 288, 218 297.5 Q 218 307, 200 307 L 160 307 Q 142 307, 142 316.5 Q 142 326, 160 326 L 200 326 Q 218 326, 218 335.5 Q 218 345, 200 345 L 152 345 Q 134 345, 126 358',
          tone: 'stroke-francais',
          width: 10,
        },
      ],
      pin: { x: 216, y: 316 },
      labelX: 274,
      side: 'right',
    },
    {
      id: 'gros-intestin',
      label: { fr: 'gros intestin', es: 'intestino grueso' },
      name: { fr: 'le gros intestin', es: 'el intestino grueso' },
      clue: {
        fr: 'c’est le tube large qui fait le tour de l’intestin grêle',
        es: 'es el tubo ancho que rodea el intestino delgado',
      },
      ask: {
        fr: 'Ici, le corps récupère l’eau de ce qui n’a pas été digéré. Le reste forme les excréments.',
        es: 'Aquí el cuerpo recupera el agua de lo que no se digirió. El resto forma los excrementos.',
      },
      fact: {
        fr: 'Dans le gros intestin, le corps récupère l’eau de ce qui n’a pas été digéré. Le reste forme les excréments.',
        es: 'En el intestino grueso, el cuerpo recupera el agua de lo que no se digirió. El resto forma los excrementos.',
      },
      parts: [
        {
          kind: 'tube',
          d: 'M 120 366 L 120 282 Q 120 266, 136 266 L 224 266 Q 240 266, 240 282 L 240 358 Q 240 376, 222 376 L 198 376 Q 180 376, 180 390',
          tone: 'stroke-leaf',
          width: 15,
        },
      ],
      pin: { x: 120, y: 312 },
      labelX: 86,
      side: 'left',
    },
    {
      id: 'rectum',
      label: { fr: 'rectum', es: 'recto' },
      name: { fr: 'le rectum', es: 'el recto' },
      clue: {
        fr: 'c’est le dernier morceau du tube, tout en bas',
        es: 'es el último tramo del tubo, abajo del todo',
      },
      ask: {
        fr: 'Ici, les excréments attendent avant de sortir par l’anus.',
        es: 'Aquí los excrementos esperan antes de salir por el ano.',
      },
      fact: {
        fr: 'Dans le rectum, les excréments attendent avant de sortir par l’anus.',
        es: 'En el recto, los excrementos esperan antes de salir por el ano.',
      },
      parts: [
        {
          kind: 'tube',
          d: 'M 180 394 L 180 420',
          tone: 'stroke-water',
          width: 13,
        },
      ],
      pin: { x: 180, y: 410 },
      labelX: 274,
      side: 'right',
    },
    {
      id: 'bouche',
      label: { fr: 'bouche', es: 'boca' },
      name: { fr: 'la bouche', es: 'la boca' },
      clue: {
        fr: 'c’est l’entrée du tube digestif, sur le visage',
        es: 'es la entrada del tubo digestivo, en la cara',
      },
      ask: {
        fr: 'Ici, les dents coupent et écrasent les aliments, et la salive les mouille.',
        es: 'Aquí los dientes cortan y trituran los alimentos, y la saliva los moja.',
      },
      fact: {
        fr: 'Dans la bouche, les dents coupent et écrasent les aliments, et la salive les mouille.',
        es: 'En la boca, los dientes cortan y trituran los alimentos, y la saliva los moja.',
      },
      parts: [
        {
          kind: 'fill',
          d: 'M 169 66 Q 180 60 191 66 Q 180 75 169 66 Z',
          tone: 'fill-ruby',
        },
      ],
      pin: { x: 172, y: 66 },
      labelX: 130,
      side: 'left',
    },
  ],
  respiration: [
    {
      id: 'poumons',
      label: { fr: 'poumons', es: 'pulmones' },
      name: { fr: 'les poumons', es: 'los pulmones' },
      clue: {
        fr: 'ce sont les deux grands organes qui remplissent la poitrine',
        es: 'son los dos órganos grandes que llenan el pecho',
      },
      ask: {
        fr: 'Ces deux organes se gonflent quand l’air entre et se vident en partie quand il sort.',
        es: 'Estos dos órganos se hinchan cuando entra el aire y se vacían en parte cuando sale.',
      },
      fact: {
        fr: 'Les poumons se gonflent quand l’air entre et se vident en partie quand il sort.',
        es: 'Los pulmones se hinchan cuando entra el aire y se vacían en parte cuando sale.',
      },
      parts: [
        {
          kind: 'fill',
          d: 'M 162 128 C 148 118, 122 134, 114 170 C 108 198, 106 226, 112 238 C 130 246, 156 242, 170 234 C 172 210, 172 180, 170 160 C 169 146, 168 134, 162 128 Z',
          tone: 'fill-ruby/30',
        },
        {
          kind: 'fill',
          d: 'M 198 128 C 212 118, 238 134, 246 170 C 252 198, 254 226, 248 238 C 230 246, 204 242, 190 234 C 188 210, 188 180, 190 160 C 191 146, 192 134, 198 128 Z',
          tone: 'fill-ruby/30',
        },
      ],
      pin: { x: 116, y: 216 },
      labelX: 86,
      side: 'left',
      pose: 'swell',
    },
    {
      id: 'diaphragme',
      label: { fr: 'diaphragme', es: 'diafragma' },
      name: { fr: 'le diaphragme', es: 'el diafragma' },
      clue: {
        fr: 'c’est le muscle en forme de voûte, sous les poumons',
        es: 'es el músculo en forma de bóveda, debajo de los pulmones',
      },
      ask: {
        fr: 'Ce muscle s’abaisse quand tu inspires : les poumons ont plus de place et l’air entre.',
        es: 'Este músculo baja cuando inspiras: los pulmones tienen más sitio y el aire entra.',
      },
      fact: {
        fr: 'Le diaphragme s’abaisse quand tu inspires : les poumons ont plus de place et l’air entre.',
        es: 'El diafragma baja cuando inspiras: los pulmones tienen más sitio y el aire entra.',
      },
      parts: [
        {
          kind: 'tube',
          d: 'M 104 254 Q 180 230, 256 254',
          tone: 'stroke-fire',
          width: 6,
        },
      ],
      pin: { x: 112, y: 252 },
      labelX: 86,
      side: 'left',
      pose: 'drop',
    },
    {
      id: 'trachee',
      label: { fr: 'trachée', es: 'tráquea' },
      name: { fr: 'la trachée', es: 'la tráquea' },
      clue: {
        fr: 'c’est le tube droit qui descend dans le cou',
        es: 'es el tubo recto que baja por el cuello',
      },
      ask: {
        fr: 'Ce tube conduit l’air de la gorge vers les deux bronches. Des anneaux rigides le gardent ouvert.',
        es: 'Este tubo lleva el aire de la garganta a los dos bronquios. Unos anillos rígidos lo mantienen abierto.',
      },
      fact: {
        fr: 'La trachée conduit l’air de la gorge vers les deux bronches. Des anneaux rigides la gardent ouverte.',
        es: 'La tráquea lleva el aire de la garganta a los dos bronquios. Unos anillos rígidos la mantienen abierta.',
      },
      parts: [
        {
          kind: 'tube',
          d: 'M 180 80 L 180 144',
          tone: 'stroke-water',
          width: 10,
        },
        {
          kind: 'line',
          d: 'M 176 90 H 184 M 176 99 H 184 M 176 108 H 184 M 176 117 H 184 M 176 126 H 184 M 176 135 H 184',
          tone: 'stroke-foreground/45',
          width: 1.4,
        },
      ],
      pin: { x: 181, y: 104 },
      labelX: 274,
      side: 'right',
    },
    {
      id: 'bronches',
      label: { fr: 'bronches', es: 'bronquios' },
      name: { fr: 'les bronches', es: 'los bronquios' },
      clue: {
        fr: 'ce sont les tubes qui partent du bas de la trachée, vers chaque poumon',
        es: 'son los tubos que salen del final de la tráquea, hacia cada pulmón',
      },
      ask: {
        fr: 'Ces tubes amènent l’air dans chaque poumon, puis se divisent en tubes de plus en plus fins.',
        es: 'Estos tubos llevan el aire a cada pulmón y luego se dividen en tubos cada vez más finos.',
      },
      fact: {
        fr: 'Les bronches amènent l’air dans chaque poumon, puis se divisent en tubes de plus en plus fins.',
        es: 'Los bronquios llevan el aire a cada pulmón y luego se dividen en tubos cada vez más finos.',
      },
      parts: [
        {
          kind: 'tube',
          d: 'M 180 146 Q 174 160, 152 168 M 152 168 L 136 160 M 152 168 L 138 190 M 180 146 Q 186 160, 208 168 M 208 168 L 224 160 M 208 168 L 222 190',
          tone: 'stroke-jade',
          width: 6,
        },
      ],
      pin: { x: 162, y: 164 },
      labelX: 86,
      side: 'left',
    },
    {
      id: 'alveoles',
      label: { fr: 'alvéoles', es: 'alvéolos' },
      name: { fr: 'les alvéoles', es: 'los alvéolos' },
      clue: {
        fr: 'ce sont les petits sacs ronds, au bout des tubes les plus fins',
        es: 'son los saquitos redondos, al final de los tubos más finos',
      },
      ask: {
        fr: 'Dans ces petits sacs, le dioxygène passe dans le sang et le dioxyde de carbone en sort.',
        es: 'En estos saquitos, el oxígeno pasa a la sangre y el dióxido de carbono sale de ella.',
      },
      fact: {
        fr: 'Dans les alvéoles, le dioxygène passe dans le sang et le dioxyde de carbone en sort.',
        es: 'En los alvéolos, el oxígeno pasa a la sangre y el dióxido de carbono sale de ella.',
      },
      parts: [
        {
          kind: 'fill',
          d: 'M 128.5 195 a 4.5 4.5 0 1 0 9 0 a 4.5 4.5 0 1 0 -9 0 M 136.5 198 a 4.5 4.5 0 1 0 9 0 a 4.5 4.5 0 1 0 -9 0 M 131.5 203 a 4.5 4.5 0 1 0 9 0 a 4.5 4.5 0 1 0 -9 0 M 125.5 156 a 4.5 4.5 0 1 0 9 0 a 4.5 4.5 0 1 0 -9 0 M 126.5 164 a 4.5 4.5 0 1 0 9 0 a 4.5 4.5 0 1 0 -9 0',
          tone: 'fill-sun',
        },
        {
          kind: 'fill',
          d: 'M 222.5 195 a 4.5 4.5 0 1 0 9 0 a 4.5 4.5 0 1 0 -9 0 M 214.5 198 a 4.5 4.5 0 1 0 9 0 a 4.5 4.5 0 1 0 -9 0 M 219.5 203 a 4.5 4.5 0 1 0 9 0 a 4.5 4.5 0 1 0 -9 0 M 225.5 156 a 4.5 4.5 0 1 0 9 0 a 4.5 4.5 0 1 0 -9 0 M 224.5 164 a 4.5 4.5 0 1 0 9 0 a 4.5 4.5 0 1 0 -9 0',
          tone: 'fill-sun',
        },
      ],
      pin: { x: 227, y: 199 },
      labelX: 274,
      side: 'right',
    },
    {
      id: 'nez',
      label: { fr: 'nez', es: 'nariz' },
      name: { fr: 'le nez', es: 'la nariz' },
      clue: {
        fr: 'il est au milieu du visage, au-dessus de la bouche',
        es: 'está en el centro de la cara, encima de la boca',
      },
      ask: {
        fr: 'Ici, l’air qui entre est réchauffé, humidifié et débarrassé d’une partie de ses poussières.',
        es: 'Aquí el aire que entra se calienta, se humedece y pierde parte de su polvo.',
      },
      fact: {
        fr: 'Dans le nez, l’air est réchauffé, humidifié et débarrassé d’une partie de ses poussières.',
        es: 'En la nariz, el aire se calienta, se humedece y pierde parte de su polvo.',
      },
      parts: [
        {
          kind: 'fill',
          d: 'M 180 44 C 184 50, 187 54, 184 57 Q 180 60, 176 57 C 173 54, 176 50, 180 44 Z',
          tone: 'fill-soil',
        },
      ],
      pin: { x: 177, y: 54 },
      labelX: 130,
      side: 'left',
    },
    {
      id: 'bouche',
      label: { fr: 'bouche', es: 'boca' },
      name: { fr: 'la bouche', es: 'la boca' },
      clue: {
        fr: 'elle est sur le visage, sous le nez',
        es: 'está en la cara, debajo de la nariz',
      },
      ask: {
        fr: 'L’air peut aussi entrer et sortir par ici, par exemple quand ton nez est bouché.',
        es: 'El aire también puede entrar y salir por aquí, por ejemplo cuando tienes la nariz tapada.',
      },
      fact: {
        fr: 'L’air peut aussi passer par la bouche, par exemple quand ton nez est bouché.',
        es: 'El aire también puede pasar por la boca, por ejemplo cuando tienes la nariz tapada.',
      },
      parts: [
        {
          kind: 'fill',
          d: 'M 170 68 Q 180 63 190 68 Q 180 76 170 68 Z',
          tone: 'fill-ruby',
        },
      ],
      pin: { x: 188, y: 68 },
      labelX: 232,
      side: 'right',
    },
  ],
  circulation: [
    {
      id: 'poumons',
      label: { fr: 'poumons', es: 'pulmones' },
      name: { fr: 'les poumons', es: 'los pulmones' },
      clue: {
        fr: 'ce sont les deux organes en haut de la poitrine',
        es: 'son los dos órganos de la parte alta del pecho',
      },
      ask: {
        fr: 'Ici, le sang se charge en dioxygène et se débarrasse du dioxyde de carbone.',
        es: 'Aquí la sangre se carga de oxígeno y se libra del dióxido de carbono.',
      },
      fact: {
        fr: 'Dans les poumons, le sang se charge en dioxygène et se débarrasse du dioxyde de carbone.',
        es: 'En los pulmones, la sangre se carga de oxígeno y se libra del dióxido de carbono.',
      },
      parts: [
        {
          kind: 'fill',
          d: 'M 152 122 C 138 112, 118 128, 112 158 C 108 178, 108 194, 112 202 C 128 208, 150 206, 160 198 C 162 178, 162 154, 160 142 C 159 132, 157 126, 152 122 Z',
          tone: 'fill-stone/40',
        },
        {
          kind: 'fill',
          d: 'M 208 122 C 222 112, 242 128, 248 158 C 252 178, 252 194, 248 202 C 232 208, 210 206, 200 198 C 198 178, 198 154, 200 142 C 201 132, 203 126, 208 122 Z',
          tone: 'fill-stone/40',
        },
        {
          kind: 'line',
          d: 'M 156 160 C 130 156, 130 194, 156 190 M 156 166 C 141 166, 141 185, 156 184 M 206 154 C 232 152, 232 194, 204 190 M 206 160 C 221 161, 221 185, 204 184',
          tone: 'stroke-foreground/45',
          width: 1.4,
        },
      ],
      pin: { x: 114, y: 170 },
      labelX: 86,
      side: 'left',
    },
    {
      id: 'organes',
      label: { fr: 'organes', es: 'órganos' },
      name: { fr: 'les organes', es: 'los órganos' },
      clue: {
        fr: 'c’est le bloc du bas : il représente les muscles, le cerveau et les autres organes',
        es: 'es el bloque de abajo: representa los músculos, el cerebro y los demás órganos',
      },
      ask: {
        fr: 'Ici, le sang donne du dioxygène et des nutriments, et il repart avec du dioxyde de carbone.',
        es: 'Aquí la sangre entrega oxígeno y nutrientes, y se lleva dióxido de carbono.',
      },
      fact: {
        fr: 'Dans les organes, le sang donne du dioxygène et des nutriments, et il repart avec du dioxyde de carbone.',
        es: 'En los órganos, la sangre entrega oxígeno y nutrientes, y se lleva dióxido de carbono.',
      },
      parts: [
        {
          kind: 'fill',
          d: 'M 138 364 H 222 Q 232 364, 232 374 V 398 Q 232 408, 222 408 H 138 Q 128 408, 128 398 V 374 Q 128 364, 138 364 Z',
          tone: 'fill-soil/40',
        },
        {
          kind: 'line',
          d: 'M 214 366 C 214 396, 146 396, 146 366 M 204 366 C 204 384, 156 384, 156 366',
          tone: 'stroke-foreground/45',
          width: 1.4,
        },
      ],
      pin: { x: 226, y: 388 },
      labelX: 274,
      side: 'right',
    },
    {
      id: 'artere-poumons',
      label: { fr: 'artère', es: 'arteria' },
      name: {
        fr: 'l’artère qui va aux poumons',
        es: 'la arteria que va a los pulmones',
      },
      clue: {
        fr: 'c’est un vaisseau qui part du cœur et monte vers les poumons',
        es: 'es un vaso que sale del corazón y sube hacia los pulmones',
      },
      ask: {
        fr: 'Ce vaisseau part du cœur et emporte vers les poumons un sang pauvre en dioxygène.',
        es: 'Este vaso sale del corazón y lleva a los pulmones una sangre pobre en oxígeno.',
      },
      fact: {
        fr: 'Cette artère part du cœur et emporte vers les poumons un sang pauvre en dioxygène.',
        es: 'Esta arteria sale del corazón y lleva a los pulmones una sangre pobre en oxígeno.',
      },
      parts: [
        {
          kind: 'tube',
          d: 'M 171 254 L 171 178 Q 171 164, 156 160 M 171 178 C 171 154, 196 160, 206 154',
          tone: 'stroke-water',
          width: 7,
        },
        {
          kind: 'fill',
          d: 'M 163 234 L 179 234 L 171 220 Z',
          tone: 'fill-water',
        },
      ],
      pin: { x: 171, y: 210 },
      labelX: 86,
      side: 'left',
    },
    {
      id: 'veine-poumons',
      label: { fr: 'veine', es: 'vena' },
      name: {
        fr: 'la veine qui revient des poumons',
        es: 'la vena que vuelve de los pulmones',
      },
      clue: {
        fr: 'c’est un vaisseau qui revient des poumons vers le cœur',
        es: 'es un vaso que vuelve de los pulmones al corazón',
      },
      ask: {
        fr: 'Ce vaisseau ramène au cœur un sang riche en dioxygène, qui vient des poumons.',
        es: 'Este vaso devuelve al corazón una sangre rica en oxígeno, que viene de los pulmones.',
      },
      fact: {
        fr: 'Cette veine ramène au cœur un sang riche en dioxygène, qui vient des poumons.',
        es: 'Esta vena devuelve al corazón una sangre rica en oxígeno, que viene de los pulmones.',
      },
      parts: [
        {
          kind: 'tube',
          d: 'M 156 190 C 172 194, 189 196, 189 212 L 189 254 M 204 190 Q 189 192, 189 212',
          tone: 'stroke-ruby',
          width: 7,
        },
        {
          kind: 'fill',
          d: 'M 181 226 L 197 226 L 189 240 Z',
          tone: 'fill-ruby',
        },
      ],
      pin: { x: 189, y: 216 },
      labelX: 274,
      side: 'right',
    },
    {
      id: 'artere-organes',
      label: { fr: 'artère', es: 'arteria' },
      name: {
        fr: 'l’artère qui va aux organes',
        es: 'la arteria que va a los órganos',
      },
      clue: {
        fr: 'c’est un vaisseau qui part du cœur et descend vers les organes',
        es: 'es un vaso que sale del corazón y baja hacia los órganos',
      },
      ask: {
        fr: 'Ce vaisseau part du cœur et emporte vers les organes un sang riche en dioxygène.',
        es: 'Este vaso sale del corazón y lleva a los órganos una sangre rica en oxígeno.',
      },
      fact: {
        fr: 'Cette artère part du cœur et emporte vers les organes un sang riche en dioxygène.',
        es: 'Esta arteria sale del corazón y lleva a los órganos una sangre rica en oxígeno.',
      },
      parts: [
        {
          kind: 'tube',
          d: 'M 196 280 C 212 294, 214 310, 214 334 L 214 364',
          tone: 'stroke-ruby',
          width: 7,
        },
        {
          kind: 'fill',
          d: 'M 206 334 L 222 334 L 214 348 Z',
          tone: 'fill-ruby',
        },
      ],
      pin: { x: 214, y: 318 },
      labelX: 274,
      side: 'right',
    },
    {
      id: 'veine-organes',
      label: { fr: 'veine', es: 'vena' },
      name: {
        fr: 'la veine qui revient des organes',
        es: 'la vena que vuelve de los órganos',
      },
      clue: {
        fr: 'c’est un vaisseau qui remonte des organes vers le cœur',
        es: 'es un vaso que sube de los órganos al corazón',
      },
      ask: {
        fr: 'Ce vaisseau ramène au cœur un sang pauvre en dioxygène, qui vient des organes.',
        es: 'Este vaso devuelve al corazón una sangre pobre en oxígeno, que viene de los órganos.',
      },
      fact: {
        fr: 'Cette veine ramène au cœur un sang pauvre en dioxygène, qui vient des organes.',
        es: 'Esta vena devuelve al corazón una sangre pobre en oxígeno, que viene de los órganos.',
      },
      parts: [
        {
          kind: 'tube',
          d: 'M 146 364 L 146 334 C 146 310, 148 294, 164 280',
          tone: 'stroke-water',
          width: 7,
        },
        {
          kind: 'fill',
          d: 'M 138 348 L 154 348 L 146 334 Z',
          tone: 'fill-water',
        },
      ],
      pin: { x: 146, y: 318 },
      labelX: 86,
      side: 'left',
    },
    {
      id: 'coeur',
      label: { fr: 'cœur', es: 'corazón' },
      name: { fr: 'le cœur', es: 'el corazón' },
      clue: {
        fr: 'c’est le muscle au centre du dessin, là où les vaisseaux se rejoignent',
        es: 'es el músculo del centro del dibujo, donde se juntan los vasos',
      },
      ask: {
        fr: 'Ce muscle creux se contracte et pousse le sang dans les vaisseaux.',
        es: 'Este músculo hueco se contrae y empuja la sangre por los vasos.',
      },
      fact: {
        fr: 'Le cœur est un muscle creux : il se contracte et pousse le sang dans les vaisseaux.',
        es: 'El corazón es un músculo hueco: se contrae y empuja la sangre por los vasos.',
      },
      parts: [
        {
          kind: 'fill',
          d: 'M 180 256 C 172 240, 148 242, 148 262 C 148 280, 166 290, 180 302 Z',
          tone: 'fill-water',
        },
        {
          kind: 'fill',
          d: 'M 180 256 C 188 240, 212 242, 212 262 C 212 280, 194 290, 180 302 Z',
          tone: 'fill-ruby',
        },
      ],
      pin: { x: 206, y: 268 },
      labelX: 274,
      side: 'right',
    },
  ],
}

/** The road of the marker, as points along the organs. Tour steps name the points where it waits. */
export const BODY_ROUTES: Record<BodySystem, BodyPoint[]> = {
  digestion: [
    { x: 180, y: 66 },
    { x: 180, y: 80 },
    { x: 180, y: 118 },
    { x: 180, y: 150 },
    { x: 192, y: 172 },
    { x: 222, y: 190 },
    { x: 212, y: 214 },
    { x: 186, y: 220 },
    { x: 158, y: 229 },
    { x: 146, y: 254 },
    { x: 146, y: 276 },
    { x: 156, y: 288 },
    { x: 204, y: 288 },
    { x: 218, y: 297.5 },
    { x: 204, y: 307 },
    { x: 180, y: 307 },
    { x: 156, y: 307 },
    { x: 142, y: 316.5 },
    { x: 156, y: 326 },
    { x: 204, y: 326 },
    { x: 218, y: 335.5 },
    { x: 204, y: 345 },
    { x: 150, y: 345 },
    { x: 126, y: 358 },
    { x: 120, y: 340 },
    { x: 120, y: 282 },
    { x: 128, y: 268 },
    { x: 180, y: 266 },
    { x: 232, y: 268 },
    { x: 240, y: 282 },
    { x: 240, y: 358 },
    { x: 232, y: 374 },
    { x: 198, y: 376 },
    { x: 182, y: 384 },
    { x: 180, y: 410 },
  ],
  respiration: [
    { x: 180, y: 52 },
    { x: 180, y: 68 },
    { x: 180, y: 82 },
    { x: 180, y: 110 },
    { x: 180, y: 146 },
    { x: 170, y: 158 },
    { x: 152, y: 168 },
    { x: 138, y: 190 },
    { x: 136, y: 199 },
    { x: 138, y: 190 },
    { x: 152, y: 168 },
    { x: 170, y: 158 },
    { x: 180, y: 146 },
    { x: 180, y: 110 },
    { x: 180, y: 82 },
    { x: 180, y: 68 },
  ],
  circulation: [
    { x: 166, y: 270 },
    { x: 171, y: 250 },
    { x: 171, y: 210 },
    { x: 171, y: 180 },
    { x: 165, y: 164 },
    { x: 156, y: 160 },
    { x: 141, y: 164 },
    { x: 137, y: 175 },
    { x: 141, y: 186 },
    { x: 156, y: 190 },
    { x: 174, y: 195 },
    { x: 187, y: 204 },
    { x: 189, y: 216 },
    { x: 189, y: 250 },
    { x: 194, y: 270 },
    { x: 198, y: 282 },
    { x: 211, y: 300 },
    { x: 214, y: 318 },
    { x: 214, y: 366 },
    { x: 203, y: 382 },
    { x: 180, y: 388 },
    { x: 157, y: 382 },
    { x: 146, y: 366 },
    { x: 146, y: 318 },
    { x: 149, y: 300 },
    { x: 162, y: 282 },
    { x: 166, y: 270 },
  ],
}

export const BODY_TOUR: Record<BodySystem, TourStep[]> = {
  digestion: [
    {
      title: { fr: 'La bouche', es: 'La boca' },
      text: {
        fr: 'Tes dents coupent et écrasent les aliments. La salive les mouille. Tu obtiens une bouillie que tu peux avaler.',
        es: 'Tus dientes cortan y trituran los alimentos. La saliva los moja. Así se forma una papilla que puedes tragar.',
      },
      stop: 0,
      focus: ['bouche'],
      marker: 'food',
    },
    {
      title: { fr: 'L’œsophage', es: 'El esófago' },
      text: {
        fr: 'Tu avales. Les muscles de ce tube se serrent derrière les aliments et les poussent vers l’estomac.',
        es: 'Tragas. Los músculos de este tubo se aprietan detrás de los alimentos y los empujan hacia el estómago.',
      },
      stop: 2,
      focus: ['oesophage'],
      marker: 'food',
    },
    {
      title: { fr: 'L’estomac', es: 'El estómago' },
      text: {
        fr: 'L’estomac est une poche faite de muscles. Il brasse les aliments et les mélange avec un suc acide. La bouillie devient presque liquide.',
        es: 'El estómago es una bolsa hecha de músculos. Remueve los alimentos y los mezcla con un jugo ácido. La papilla se vuelve casi líquida.',
      },
      stop: 5,
      focus: ['estomac'],
      marker: 'food',
    },
    {
      title: { fr: 'Le foie et le pancréas', es: 'El hígado y el páncreas' },
      text: {
        fr: 'Au début de l’intestin grêle, deux organes aident la digestion. Le foie envoie la bile et le pancréas envoie un autre suc. Les aliments n’entrent pas dans ces deux organes.',
        es: 'Al principio del intestino delgado, dos órganos ayudan a la digestión. El hígado envía la bilis y el páncreas envía otro jugo. Los alimentos no entran en estos dos órganos.',
      },
      stop: 8,
      focus: ['foie', 'pancreas'],
      marker: 'food',
    },
    {
      title: { fr: 'L’intestin grêle', es: 'El intestino delgado' },
      text: {
        fr: 'Ce tube est très long et replié. Les aliments y finissent d’être transformés en nutriments, assez petits pour traverser sa paroi. Les nutriments passent dans le sang, qui les porte à tous les organes.',
        es: 'Este tubo es muy largo y está plegado. Aquí los alimentos terminan de transformarse en nutrientes, tan pequeños que atraviesan su pared. Los nutrientes pasan a la sangre, que los lleva a todos los órganos.',
      },
      stop: 15,
      focus: ['intestin-grele'],
      marker: 'food',
    },
    {
      title: { fr: 'Le gros intestin', es: 'El intestino grueso' },
      text: {
        fr: 'Il reste ce que le corps n’a pas digéré, avec de l’eau. Le gros intestin récupère cette eau. Le reste forme les excréments.',
        es: 'Queda lo que el cuerpo no digirió, con agua. El intestino grueso recupera esa agua. El resto forma los excrementos.',
      },
      stop: 27,
      focus: ['gros-intestin'],
      marker: 'food',
    },
    {
      title: { fr: 'Le rectum', es: 'El recto' },
      text: {
        fr: 'Les excréments attendent dans le rectum. Ils sortent du corps par l’anus quand tu vas aux toilettes.',
        es: 'Los excrementos esperan en el recto. Salen del cuerpo por el ano cuando vas al baño.',
      },
      stop: 34,
      focus: ['rectum'],
      marker: 'food',
    },
  ],
  respiration: [
    {
      title: { fr: 'Le nez et la bouche', es: 'La nariz y la boca' },
      text: {
        fr: 'Tu inspires : l’air entre par le nez ou par la bouche. Dans le nez, il est réchauffé, humidifié et débarrassé d’une partie de ses poussières.',
        es: 'Inspiras: el aire entra por la nariz o por la boca. En la nariz se calienta, se humedece y pierde parte de su polvo.',
      },
      stop: 0,
      focus: ['nez', 'bouche'],
      marker: 'air',
    },
    {
      title: { fr: 'La trachée', es: 'La tráquea' },
      text: {
        fr: 'L’air descend dans la trachée. Des anneaux rigides gardent ce tube toujours ouvert.',
        es: 'El aire baja por la tráquea. Unos anillos rígidos mantienen este tubo siempre abierto.',
      },
      stop: 3,
      focus: ['trachee'],
      marker: 'air',
    },
    {
      title: { fr: 'Les bronches', es: 'Los bronquios' },
      text: {
        fr: 'En bas, la trachée se divise en deux bronches, une pour chaque poumon. Dans le poumon, chaque bronche se divise en tubes de plus en plus fins.',
        es: 'Abajo, la tráquea se divide en dos bronquios, uno para cada pulmón. Dentro del pulmón, cada bronquio se divide en tubos cada vez más finos.',
      },
      stop: 5,
      focus: ['bronches'],
      marker: 'air',
    },
    {
      title: { fr: 'Les poumons', es: 'Los pulmones' },
      text: {
        fr: 'Sous les poumons, un muscle s’abaisse : le diaphragme. Les poumons ont plus de place, ils se gonflent et l’air y entre.',
        es: 'Debajo de los pulmones, un músculo baja: el diafragma. Los pulmones tienen más sitio, se hinchan y el aire entra.',
      },
      stop: 6,
      focus: ['poumons', 'diaphragme'],
      marker: 'air',
      isFull: true,
    },
    {
      title: { fr: 'Les alvéoles', es: 'Los alvéolos' },
      text: {
        fr: 'L’air arrive dans de tout petits sacs, les alvéoles. Leur paroi est très fine. Le dioxygène de l’air (on dit souvent « l’oxygène ») la traverse et passe dans le sang : points bleus de la loupe. Le dioxyde de carbone quitte le sang et passe dans l’air : points gris.',
        es: 'El aire llega a unos saquitos muy pequeños, los alvéolos. Su pared es muy fina. El oxígeno del aire la atraviesa y pasa a la sangre: puntos azules de la lupa. El dióxido de carbono deja la sangre y pasa al aire: puntos grises.',
      },
      stop: 8,
      focus: ['alveoles'],
      marker: 'air',
      isFull: true,
    },
    {
      title: { fr: 'L’expiration', es: 'La espiración' },
      text: {
        fr: 'Le diaphragme remonte et les poumons se vident en partie. L’air repart par le même chemin, en sens inverse. Il contient moins de dioxygène et plus de dioxyde de carbone qu’à l’entrée.',
        es: 'El diafragma sube y los pulmones se vacían en parte. El aire vuelve por el mismo camino, en sentido contrario. Lleva menos oxígeno y más dióxido de carbono que al entrar.',
      },
      stop: 15,
      focus: ['poumons', 'diaphragme', 'bouche'],
      marker: 'used',
      isBreathingOut: true,
    },
  ],
  circulation: [
    {
      title: { fr: 'Le cœur', es: 'El corazón' },
      text: {
        fr: 'Le cœur est un muscle creux, gros comme ton poing. Il se contracte sans s’arrêter et pousse le sang. Une cloison le sépare en deux moitiés : ce sont deux pompes côte à côte.',
        es: 'El corazón es un músculo hueco, del tamaño de tu puño. Se contrae sin parar y empuja la sangre. Una pared lo separa en dos mitades: son dos bombas, una al lado de la otra.',
      },
      stop: 0,
      focus: ['coeur'],
      marker: 'poor',
    },
    {
      title: { fr: 'Vers les poumons', es: 'Hacia los pulmones' },
      text: {
        fr: 'La moitié droite du cœur envoie le sang vers les poumons. Elle est à gauche sur le dessin, car le personnage te fait face. Ce vaisseau part du cœur : c’est une artère.',
        es: 'La mitad derecha del corazón envía la sangre a los pulmones. Está a la izquierda en el dibujo, porque el personaje te mira de frente. Este vaso sale del corazón: es una arteria.',
      },
      stop: 2,
      focus: ['artere-poumons'],
      marker: 'poor',
    },
    {
      title: { fr: 'Dans les poumons', es: 'En los pulmones' },
      text: {
        fr: 'Le sang passe dans des vaisseaux très fins, autour des alvéoles. Il se charge en dioxygène et se débarrasse du dioxyde de carbone. Sur le dessin, il passe du bleu au rouge.',
        es: 'La sangre pasa por vasos muy finos, alrededor de los alvéolos. Se carga de oxígeno y se libra del dióxido de carbono. En el dibujo pasa del azul al rojo.',
      },
      stop: 7,
      focus: ['poumons'],
      marker: 'rich',
    },
    {
      title: { fr: 'Retour au cœur', es: 'De vuelta al corazón' },
      text: {
        fr: 'Le sang riche en dioxygène revient au cœur, dans la moitié gauche. Ce vaisseau revient au cœur : c’est une veine.',
        es: 'La sangre rica en oxígeno vuelve al corazón, a la mitad izquierda. Este vaso vuelve al corazón: es una vena.',
      },
      stop: 12,
      focus: ['veine-poumons'],
      marker: 'rich',
    },
    {
      title: { fr: 'Vers les organes', es: 'Hacia los órganos' },
      text: {
        fr: 'La moitié gauche du cœur pousse le sang vers tous les organes : le cerveau, les muscles, l’intestin, la peau. Ce vaisseau part du cœur : c’est une artère.',
        es: 'La mitad izquierda del corazón empuja la sangre hacia todos los órganos: el cerebro, los músculos, el intestino, la piel. Este vaso sale del corazón: es una arteria.',
      },
      stop: 17,
      focus: ['artere-organes'],
      marker: 'rich',
    },
    {
      title: { fr: 'Dans les organes', es: 'En los órganos' },
      text: {
        fr: 'Des vaisseaux très fins, les capillaires, passent tout près de chaque partie de l’organe. Le sang y laisse du dioxygène et des nutriments. Il repart avec du dioxyde de carbone : sur le dessin, il redevient bleu.',
        es: 'Unos vasos muy finos, los capilares, pasan muy cerca de cada parte del órgano. La sangre deja allí oxígeno y nutrientes. Se lleva dióxido de carbono: en el dibujo vuelve a ser azul.',
      },
      stop: 20,
      focus: ['organes'],
      marker: 'poor',
    },
    {
      title: { fr: 'Retour par une veine', es: 'Vuelta por una vena' },
      text: {
        fr: 'Le sang pauvre en dioxygène remonte vers le cœur. Ce vaisseau revient au cœur : c’est une veine.',
        es: 'La sangre pobre en oxígeno sube hacia el corazón. Este vaso vuelve al corazón: es una vena.',
      },
      stop: 23,
      focus: ['veine-organes'],
      marker: 'poor',
    },
    {
      title: { fr: 'La double circulation', es: 'La doble circulación' },
      text: {
        fr: 'Le sang est revenu dans la moitié droite du cœur. Il a fait deux boucles : une petite par les poumons, une grande par les organes. Puis il repart, sans jamais s’arrêter.',
        es: 'La sangre ha vuelto a la mitad derecha del corazón. Ha hecho dos vueltas: una pequeña por los pulmones y una grande por los órganos. Luego vuelve a salir, sin detenerse nunca.',
      },
      stop: 26,
      focus: ['coeur'],
      marker: 'poor',
    },
  ],
}

/** The riddles of "what happens here?", by organ id, in an order that is not the order of the road. */
export const BODY_MATCH_ORDER: Record<BodySystem, string[]> = {
  digestion: [
    'estomac',
    'intestin-grele',
    'bouche',
    'gros-intestin',
    'oesophage',
    'foie',
    'rectum',
    'pancreas',
  ],
  respiration: [
    'trachee',
    'alveoles',
    'nez',
    'diaphragme',
    'bronches',
    'poumons',
    'bouche',
  ],
  circulation: [
    'coeur',
    'poumons',
    'artere-organes',
    'organes',
    'veine-organes',
    'artere-poumons',
    'veine-poumons',
  ],
}

/** The magnifiers: nutrients entering the blood, and the two gases crossing in an alveolus. */
export const BODY_INSETS: Partial<Record<BodySystem, BodyInsetSpec>> = {
  digestion: {
    step: 4,
    center: { x: 48, y: 390 },
    radius: 40,
    from: { x: 150, y: 345 },
    top: { fr: 'sang', es: 'sangre' },
    bottom: { fr: 'intestin', es: 'intestino' },
    bottomTone: 'fill-francais/30',
    dots: [
      { dx: -16, dy: 18, tone: 'fill-sun anim-rise' },
      { dx: -1, dy: 22, tone: 'fill-sun anim-rise [animation-delay:1s]' },
      { dx: 12, dy: 16, tone: 'fill-sun anim-rise [animation-delay:2s]' },
    ],
    arrows: [{ dx: 26, isUp: true, tone: 'stroke-foreground/70' }],
  },
  respiration: {
    step: 4,
    center: { x: 180, y: 350 },
    radius: 56,
    from: { x: 136, y: 199 },
    top: { fr: 'sang', es: 'sangre' },
    bottom: { fr: 'air', es: 'aire' },
    bottomTone: 'fill-sky/45',
    dots: [
      { dx: -30, dy: 22, tone: 'fill-water anim-rise' },
      {
        dx: -16,
        dy: 26,
        tone: 'fill-water anim-rise [animation-delay:1.5s]',
      },
      { dx: 14, dy: -24, tone: 'fill-stone anim-fall' },
      {
        dx: 28,
        dy: -20,
        tone: 'fill-stone anim-fall [animation-delay:0.7s]',
      },
    ],
    arrows: [
      { dx: -44, isUp: true, tone: 'stroke-water' },
      { dx: 44, isUp: false, tone: 'stroke-stone' },
    ],
  },
}

/** Classes of the whole organ, by state. */
export const BODY_ORGAN_STYLES: Record<OrganState, string> = {
  plain: '',
  active: '',
  dim: 'opacity-40',
  ask: 'anim-pulse-soft',
  beat: 'anim-pulse-soft',
  right: '',
  wrong: '',
}

/** Colour of the line around an organ, by state. */
export const BODY_OUTLINE_STYLES: Record<OrganState, string> = {
  plain: 'stroke-foreground/50',
  active: 'stroke-foreground',
  dim: 'stroke-foreground/50',
  ask: 'stroke-signal',
  beat: 'stroke-foreground',
  right: 'stroke-good',
  wrong: 'stroke-bad',
}

/** How an organ sits at rest and once the chest is full of air. */
export const BODY_POSE_STYLES: Record<
  OrganPose,
  { rest: string; full: string }
> = {
  swell: {
    rest: 'origin-center [transform-box:fill-box]',
    full: 'origin-center scale-[1.05] [transform-box:fill-box]',
  },
  drop: { rest: '', full: 'translate-y-[6px]' },
}

export const BODY_LABEL_STYLES: Record<LabelTone, string> = {
  plain: 'fill-foreground text-[13px] font-medium',
  good: 'fill-good text-[13px] font-semibold',
  ask: 'fill-signal text-[19px] font-bold',
}

export const BODY_MARKER_STYLES: Record<MarkerTone, string> = {
  food: 'fill-sun',
  air: 'fill-water',
  used: 'fill-stone',
  rich: 'fill-ruby',
  poor: 'fill-water',
}

export const BODY_DOT_STYLES: Record<TourDot['state'], string> = {
  done: 'bg-signal/45',
  current: 'bg-signal',
  todo: 'bg-muted',
}

export const BODY_ACTIVITY_NAMES: Record<BodyActivity, L10n> = {
  tour: { fr: 'Visite', es: 'Recorrido' },
  label: { fr: 'Nommer', es: 'Nombrar' },
  match: { fr: 'Rôles', es: 'Funciones' },
  pulse: { fr: 'Pouls', es: 'Pulso' },
}

export const BODY_KIND_NAMES: Record<LabelKind, L10n> = {
  find: { fr: 'Trouver', es: 'Encontrar' },
  name: { fr: 'Nommer', es: 'Nombrar' },
}

/** What changes from one system to the next in the sentences around the drawing. */
export const BODY_SYSTEM_TEXT: Record<
  BodySystem,
  { title: L10n; tour: L10n; tourDone: L10n; readTour: L10n }
> = {
  digestion: {
    title: {
      fr: 'Schéma de l’appareil digestif',
      es: 'Esquema del aparato digestivo',
    },
    tour: {
      fr: 'Suis une bouchée de nourriture, de la bouche jusqu’à la sortie.',
      es: 'Sigue un bocado de comida, desde la boca hasta la salida.',
    },
    tourDone: {
      fr: 'Tu as suivi les aliments d’un bout à l’autre du tube digestif.',
      es: 'Seguiste los alimentos de un extremo al otro del tubo digestivo.',
    },
    readTour: {
      fr: 'Les aliments avancent dans un seul long tube, de la bouche à l’anus : le tube digestif. Le foie et le pancréas sont à côté du tube.',
      es: 'Los alimentos avanzan por un solo tubo largo, de la boca al ano: el tubo digestivo. El hígado y el páncreas están al lado del tubo.',
    },
  },
  respiration: {
    title: {
      fr: 'Schéma de l’appareil respiratoire',
      es: 'Esquema del aparato respiratorio',
    },
    tour: {
      fr: 'Suis l’air que tu inspires, du nez jusqu’au sang, puis vers la sortie.',
      es: 'Sigue el aire que inspiras, desde la nariz hasta la sangre y luego hacia la salida.',
    },
    tourDone: {
      fr: 'Tu as suivi l’air à l’aller et au retour.',
      es: 'Seguiste el aire a la ida y a la vuelta.',
    },
    readTour: {
      fr: 'L’air entre et sort par le même chemin. Les échanges avec le sang se font tout au bout, dans les alvéoles.',
      es: 'El aire entra y sale por el mismo camino. Los intercambios con la sangre se hacen al final, en los alvéolos.',
    },
  },
  circulation: {
    title: {
      fr: 'Schéma de la circulation du sang',
      es: 'Esquema de la circulación de la sangre',
    },
    tour: {
      fr: 'Suis une goutte de sang pendant un tour complet.',
      es: 'Sigue una gota de sangre durante una vuelta completa.',
    },
    tourDone: {
      fr: 'Tu as suivi le sang dans ses deux boucles.',
      es: 'Seguiste la sangre por sus dos vueltas.',
    },
    readTour: {
      fr: 'Une artère part du cœur, une veine y revient. Le bleu est un code du dessin : le sang est toujours rouge, plus sombre quand il porte peu de dioxygène.',
      es: 'Una arteria sale del corazón, una vena vuelve a él. El azul es un código del dibujo: la sangre siempre es roja, más oscura cuando lleva poco oxígeno.',
    },
  },
}

export const BODY_TEXT = {
  activity: { fr: 'Activité', es: 'Actividad' },
  part: { fr: 'Partie', es: 'Parte' },
  ask: { fr: '?', es: '?' },
  stepCount: { fr: 'Étape {step} sur {total}', es: 'Paso {step} de {total}' },
  nextStep: { fr: 'Étape suivante', es: 'Paso siguiente' },
  toLabel: { fr: 'Nommer les organes', es: 'Nombrar los órganos' },
  back: { fr: 'Précédent', es: 'Anterior' },
  forward: { fr: 'Suivant', es: 'Siguiente' },
  restart: { fr: 'Recommencer', es: 'Volver a empezar' },
  breath: { fr: 'Respiration', es: 'Respiración' },
  breathIn: { fr: 'Inspiration', es: 'Inspiración' },
  breathOut: { fr: 'Expiration', es: 'Espiración' },
  breathInHint: { fr: 'l’air entre', es: 'el aire entra' },
  breathOutHint: { fr: 'l’air sort', es: 'el aire sale' },
  find: {
    fr: 'Touche {target} sur le dessin.',
    es: 'Toca {target} en el dibujo.',
  },
  findWrong: {
    fr: 'Tu as touché {picked}. Cherche {target} : {clue}.',
    es: 'Tocaste {picked}. Busca {target}: {clue}.',
  },
  name: {
    fr: 'Comment s’appelle la partie marquée « ? » ? Choisis son nom.',
    es: '¿Cómo se llama la parte marcada con «?»? Elige su nombre.',
  },
  nameWrong: {
    fr: '« {chip} » ne va pas ici. Indice : {clue}.',
    es: '«{chip}» no va aquí. Pista: {clue}.',
  },
  labelDone: {
    fr: 'Tu as retrouvé les {count} parties du dessin.',
    es: 'Encontraste las {count} partes del dibujo.',
  },
  labelNext: { fr: 'Un autre défi', es: 'Otro reto' },
  labelSkip: { fr: 'Changer de défi', es: 'Cambiar de reto' },
  placed: { fr: 'Parties retrouvées', es: 'Partes encontradas' },
  kind: { fr: 'Défi', es: 'Reto' },
  match: {
    fr: '{ask} Touche cette partie sur le dessin.',
    es: '{ask} Toca esa parte en el dibujo.',
  },
  matchWrong: {
    fr: '{ask} Tu as touché {picked}. Indice : {clue}.',
    es: '{ask} Tocaste {picked}. Pista: {clue}.',
  },
  matchDone: { fr: 'Oui. {fact}', es: 'Sí. {fact}' },
  matchNext: { fr: 'Question suivante', es: 'Siguiente pregunta' },
  matchSkip: { fr: 'Passer', es: 'Saltar' },
  riddle: { fr: 'Question', es: 'Pregunta' },
  pulseSpot: { fr: 'pouls', es: 'pulso' },
  pulseRest: {
    fr: 'Reste assis et calme. Trouve ton pouls, lance le chrono et compte les battements jusqu’à la fin.',
    es: 'Quédate sentado y tranquilo. Busca tu pulso, pon en marcha el cronómetro y cuenta los latidos hasta el final.',
  },
  pulseEffort: {
    fr: 'Saute sur place vingt fois. Tout de suite après, trouve ton pouls et compte encore.',
    es: 'Salta en el sitio veinte veces. Justo después, busca tu pulso y vuelve a contar.',
  },
  pulseHow: {
    fr: 'Pose deux doigts, pas le pouce, sur ton poignet du côté du pouce, ou sur le côté de ton cou. Appuie doucement.',
    es: 'Pon dos dedos, no el pulgar, en la muñeca del lado del pulgar, o en un lado del cuello. Aprieta con suavidad.',
  },
  pulseCounting: {
    fr: 'Compte chaque battement dans ta tête, sans t’arrêter.',
    es: 'Cuenta cada latido en tu cabeza, sin parar.',
  },
  pulseAsk: {
    fr: 'Stop. Combien de battements as-tu comptés ?',
    es: 'Alto. ¿Cuántos latidos contaste?',
  },
  pulseStart: { fr: 'Lancer les 15 secondes', es: 'Empezar los 15 segundos' },
  pulseStop: { fr: 'Arrêter', es: 'Parar' },
  pulseSeconds: { fr: 'secondes', es: 'segundos' },
  pulseCount: { fr: 'Battements comptés', es: 'Latidos contados' },
  pulseSlide: {
    fr: 'Glisse pour aller plus vite',
    es: 'Desliza para ir más rápido',
  },
  pulseConfirm: { fr: 'Valider', es: 'Confirmar' },
  pulseWhy: {
    fr: '15 secondes, c’est un quart de minute : on multiplie par 4.',
    es: '15 segundos son un cuarto de minuto: se multiplica por 4.',
  },
  pulseRestDone: {
    fr: 'Au repos : {count} × 4 = {rate} battements par minute.',
    es: 'En reposo: {count} × 4 = {rate} latidos por minuto.',
  },
  pulseFaster: {
    fr: 'Après l’effort : {count} × 4 = {rate} battements par minute. Ton cœur bat plus vite qu’au repos.',
    es: 'Después del esfuerzo: {count} × 4 = {rate} latidos por minuto. Tu corazón late más rápido que en reposo.',
  },
  pulseNotFaster: {
    fr: 'Après l’effort : {count} × 4 = {rate} battements par minute. Ce n’est pas plus qu’au repos : recommence et compte tout de suite après les sauts.',
    es: 'Después del esfuerzo: {count} × 4 = {rate} latidos por minuto. No es más que en reposo: repite y cuenta justo después de los saltos.',
  },
  pulseToEffort: { fr: 'Après l’effort', es: 'Después del esfuerzo' },
  pulseReset: { fr: 'Remettre à zéro', es: 'Reiniciar' },
  pulseAtRest: { fr: 'Au repos', es: 'En reposo' },
  pulseAfter: { fr: 'Après l’effort', es: 'Después del esfuerzo' },
  pulseUnit: { fr: 'battements par minute', es: 'latidos por minuto' },
  pulseEmpty: { fr: '—', es: '—' },
  readLabel: {
    fr: 'Chaque partie se reconnaît à sa place et à sa forme. Si un nom t’échappe, refais la visite : elle les montre un par un.',
    es: 'Cada parte se reconoce por su lugar y su forma. Si se te escapa un nombre, repite el recorrido: los muestra uno por uno.',
  },
  readMatch: {
    fr: 'Chaque partie a son rôle. Lis la phrase, puis cherche l’endroit du dessin où cela se passe.',
    es: 'Cada parte tiene su función. Lee la frase y busca el lugar del dibujo donde eso ocurre.',
  },
  readPulse: {
    fr: 'Chaque battement du cœur pousse du sang dans les artères : c’est cette poussée que tu sens sous tes doigts. Pendant un effort, tes muscles demandent plus de dioxygène, alors ton cœur bat plus vite.',
    es: 'Cada latido del corazón empuja sangre por las arterias: ese empuje es lo que sientes bajo los dedos. Durante un esfuerzo, tus músculos piden más oxígeno, y tu corazón late más rápido.',
  },
} satisfies Record<string, L10n>
