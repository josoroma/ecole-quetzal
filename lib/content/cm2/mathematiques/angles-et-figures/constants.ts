import type { Lesson } from '@/lib/content/schema'

export const CM2_MATHS_ANGLES_ET_FIGURES: Lesson = {
  slug: 'angles-et-figures',
  title: {
    fr: 'Comparer des angles et reconnaître les figures',
    es: 'Comparar ángulos y reconocer las figuras',
  },
  summary: {
    fr: 'Tu vas comparer des angles avec l’équerre, nommer les triangles et les quadrilatères d’après leurs propriétés, décrire un cercle et suivre un programme de construction.',
    es: 'Vas a comparar ángulos con la escuadra, nombrar los triángulos y los cuadriláteros según sus propiedades, describir una circunferencia y seguir un programa de construcción.',
  },
  minutes: 50,
  objectives: [
    {
      fr: 'Je sais comparer deux angles et dire si un angle est droit, aigu ou obtus.',
      es: 'Sé comparar dos ángulos y decir si un ángulo es recto, agudo u obtuso.',
    },
    {
      fr: 'Je sais reconnaître un triangle rectangle, isocèle ou équilatéral.',
      es: 'Sé reconocer un triángulo rectángulo, isósceles o equilátero.',
    },
    {
      fr: 'Je sais reconnaître un carré, un rectangle, un losange et un trapèze d’après leurs propriétés.',
      es: 'Sé reconocer un cuadrado, un rectángulo, un rombo y un trapecio según sus propiedades.',
    },
    {
      fr: 'Je sais utiliser les mots centre, rayon et diamètre.',
      es: 'Sé usar las palabras centro, radio y diámetro.',
    },
    {
      fr: 'Je sais suivre un programme de construction.',
      es: 'Sé seguir un programa de construcción.',
    },
  ],
  programme: ['maths-cycle3-2025'],
  sections: [
    {
      id: 'ouverture',
      title: {
        fr: 'Un angle est une ouverture',
        es: 'Un ángulo es una abertura',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Ouvre une paire de ciseaux un peu, puis beaucoup. Les lames gardent la même longueur, mais l’écart entre elles grandit. Cet écart est un **angle**.\n\nEn géométrie, un angle est formé par deux demi-droites qui partent du même point. Ce point est le **sommet** de l’angle. Les deux demi-droites sont ses **côtés**.',
            es: 'Abre unas tijeras un poco y luego mucho. Las hojas conservan la misma longitud, pero la separación entre ellas crece. Esa separación es un **ángulo**.\n\nEn geometría, un ángulo está formado por dos semirrectas que salen del mismo punto. Ese punto es el *sommet* (**vértice**) del ángulo. Las dos semirrectas son sus *côtés* (**lados**).',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Un angle, son sommet et ses deux côtés',
            es: 'Un ángulo, su vértice y sus dos lados',
          },
          visual: { kind: 'angle', degrees: 50 },
          caption: {
            fr: 'Le point noir est le sommet. L’arc coloré marque l’ouverture entre les deux côtés.',
            es: 'El punto negro es el vértice. El arco de color marca la abertura entre los dos lados.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Le piège', es: 'La trampa' },
          body: {
            fr: 'La taille d’un angle ne dépend pas de la longueur de ses côtés. Si tu traces les côtés plus longs, l’ouverture reste la même. Pour comparer deux angles, regarde seulement l’écart entre les côtés.',
            es: 'El tamaño de un ángulo no depende de la longitud de sus lados. Si trazas los lados más largos, la abertura sigue igual. Para comparar dos ángulos, mira solo la separación entre los lados.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Pour comparer deux angles, décalque le premier sur un papier fin ou découpe un **gabarit** de la même forme. Pose-le sur le second, sommet sur sommet et un côté sur un côté. L’angle dont l’autre côté dépasse est le plus grand.',
            es: 'Para comparar dos ángulos, calca el primero en un papel fino o recorta un *gabarit* (**plantilla**) de la misma forma. Ponlo sobre el segundo, vértice sobre vértice y un lado sobre un lado. El ángulo cuyo otro lado sobresale es el más grande.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-cotes-prolonges',
            kind: 'truefalse',
            prompt: {
              fr: 'Si l’on prolonge les côtés d’un angle, l’angle devient plus grand.',
              es: 'Si se alargan los lados de un ángulo, el ángulo se vuelve más grande.',
            },
            answer: false,
            hint: {
              fr: 'Pense aux ciseaux : de grandes lames ouvertes un peu, de petites lames ouvertes beaucoup.',
              es: 'Piensa en las tijeras: hojas grandes poco abiertas, hojas pequeñas muy abiertas.',
            },
            explanation: {
              fr: 'Faux : prolonger les côtés ne change pas l’ouverture. L’angle garde la même taille.',
              es: 'Falso: alargar los lados no cambia la abertura. El ángulo conserva el mismo tamaño.',
            },
          },
        },
      ],
    },
    {
      id: 'droit-aigu-obtus',
      title: {
        fr: 'Droit, aigu ou obtus : comparer à l’équerre',
        es: 'Recto, agudo u obtuso: comparar con la escuadra',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le coin d’une feuille, d’une porte ou d’un carreau forme un **angle droit**. Ton **équerre** en possède un : elle sert de modèle. Un angle droit mesure **90 degrés**, ce que l’on écrit 90°.\n\nPose l’angle droit de l’équerre sur l’angle à étudier, sommet sur sommet et un côté sur un côté. Si l’autre côté est caché sous l’équerre, l’angle est **aigu**. S’il dépasse de l’équerre, l’angle est **obtus**.',
            es: 'La esquina de una hoja, de una puerta o de una baldosa forma un *angle droit* (**ángulo recto**). Tu *équerre* (**escuadra**) tiene uno: sirve de modelo. Un ángulo recto mide **90 grados**, que se escribe 90°.\n\nPon el ángulo recto de la escuadra sobre el ángulo que estudias, vértice sobre vértice y un lado sobre un lado. Si el otro lado queda escondido debajo de la escuadra, el ángulo es *aigu* (**agudo**). Si sobresale de la escuadra, el ángulo es *obtus* (**obtuso**).',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Trois angles comparés à l’angle droit',
            es: 'Tres ángulos comparados con el ángulo recto',
          },
          steps: [
            {
              text: {
                fr: '**Angle droit** : ses côtés suivent exactement les deux bords de l’équerre. Sur une figure, on le marque d’un petit carré.',
                es: '**Ángulo recto**: sus lados siguen exactamente los dos bordes de la escuadra. En una figura se marca con un cuadradito.',
              },
              visual: { kind: 'angle', degrees: 90, label: '90°' },
            },
            {
              text: {
                fr: '**Angle aigu** : il est plus fermé que l’angle droit.',
                es: '**Ángulo agudo**: es más cerrado que el ángulo recto.',
              },
              visual: { kind: 'angle', degrees: 40 },
            },
            {
              text: {
                fr: '**Angle obtus** : il est plus ouvert que l’angle droit.',
                es: '**Ángulo obtuso**: es más abierto que el ángulo recto.',
              },
              visual: { kind: 'angle', degrees: 130 },
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Ouvre et ferme un angle',
            es: 'Abre y cierra un ángulo',
          },
          lab: { id: 'angle-explorer', mode: 'explorer' },
          caption: {
            fr: 'Fais tourner un côté et repère le moment où l’angle passe par l’angle droit.',
            es: 'Haz girar un lado y fíjate en el momento en que el ángulo pasa por el ángulo recto.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: { fr: 'Sans rapporteur', es: 'Sin transportador' },
          body: {
            fr: 'Plie un angle droit en deux, bord sur bord : tu obtiens deux angles égaux, la moitié de 90°, soit 45°. Deux angles droits côte à côte font 180° : leurs côtés extérieurs forment une ligne droite.\n\nLe rapporteur, l’instrument qui mesure tous les angles en degrés, s’utilise à partir de la 6e.',
            es: 'Dobla un ángulo recto en dos, borde sobre borde: obtienes dos ángulos iguales, la mitad de 90°, es decir, 45°. Dos ángulos rectos uno al lado del otro suman 180°: sus lados de afuera forman una línea recta.\n\nEl transportador, el instrumento que mide todos los ángulos en grados, se usa a partir de la *sixième* (el año que sigue al CM2).',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-nature-angle',
            kind: 'choice',
            prompt: {
              fr: 'Compare cet angle à un angle droit. Il est…',
              es: 'Compara este ángulo con un ángulo recto. Es…',
            },
            visual: { kind: 'angle', degrees: 120 },
            options: [
              { id: 'obtus', text: { fr: 'obtus', es: 'obtuso' } },
              { id: 'aigu', text: { fr: 'aigu', es: 'agudo' } },
              { id: 'droit', text: { fr: 'droit', es: 'recto' } },
            ],
            answer: 'obtus',
            hint: {
              fr: 'Imagine le coin d’une feuille posé sur le sommet. Un côté dépasse-t-il ?',
              es: 'Imagina la esquina de una hoja puesta sobre el vértice. ¿Sobresale un lado?',
            },
            explanation: {
              fr: 'L’angle est plus ouvert qu’un angle droit : un côté dépasserait de l’équerre. Il est obtus.',
              es: 'El ángulo es más abierto que un ángulo recto: un lado sobresaldría de la escuadra. Es obtuso.',
            },
          },
        },
      ],
    },
    {
      id: 'triangles',
      title: {
        fr: 'Trois triangles particuliers',
        es: 'Tres triángulos particulares',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un triangle a trois côtés, trois sommets et trois angles. Certains triangles ont une propriété en plus, et un nom qui la rappelle. Pour la trouver, on utilise l’équerre et le compas, jamais le coup d’œil seul.',
            es: 'Un triángulo tiene tres lados, tres vértices y tres ángulos. Algunos triángulos tienen una propiedad más, y un nombre que la recuerda. Para encontrarla se usan la escuadra y el compás, nunca solo la vista.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Reconnaître chaque triangle',
            es: 'Reconocer cada triángulo',
          },
          steps: [
            {
              text: {
                fr: 'L’équerre trouve un angle droit : c’est un **triangle rectangle**.',
                es: 'La escuadra encuentra un ángulo recto: es un **triángulo rectángulo**.',
              },
              visual: { kind: 'polygon', shape: 'triangle-rectangle' },
            },
            {
              text: {
                fr: 'Le compas montre deux côtés de même longueur : c’est un **triangle isocèle**.',
                es: 'El compás muestra dos lados de la misma longitud: es un *triangle isocèle* (**triángulo isósceles**).',
              },
              visual: { kind: 'polygon', shape: 'triangle-isocele' },
            },
            {
              text: {
                fr: 'Les trois côtés ont la même longueur : c’est un **triangle équilatéral**.',
                es: 'Los tres lados tienen la misma longitud: es un *triangle équilatéral* (**triángulo equilátero**).',
              },
              visual: { kind: 'polygon', shape: 'triangle-equilateral' },
            },
            {
              text: {
                fr: 'Ni angle droit ni côtés égaux : le triangle est dit **quelconque**.',
                es: 'Ni ángulo recto ni lados iguales: en francés se dice que el triángulo es *quelconque* (**cualquiera**, sin propiedad particular).',
              },
              visual: { kind: 'polygon', shape: 'triangle-quelconque' },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: { fr: 'Le codage', es: 'El código de la figura' },
          body: {
            fr: 'Sur une figure, on **code** ce que l’on sait. Un petit carré dans un coin signale un angle droit. Le même petit trait sur deux côtés signale qu’ils ont la même longueur.',
            es: 'En una figura se **codifica** lo que se sabe. Un cuadradito en una esquina señala un ángulo recto. La misma rayita sobre dos lados señala que tienen la misma longitud.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Un triangle peut avoir deux noms',
            es: 'Un triángulo puede tener dos nombres',
          },
          body: {
            fr: 'Coupe un carré en deux le long d’une diagonale. Chaque moitié a un angle droit et deux côtés égaux : c’est un triangle rectangle **et** isocèle.',
            es: 'Corta un cuadrado en dos a lo largo de una diagonal. Cada mitad tiene un ángulo recto y dos lados iguales: es un triángulo rectángulo **e** isósceles.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Déforme un triangle',
            es: 'Deforma un triángulo',
          },
          lab: { id: 'shape-explorer', family: 'triangles' },
          caption: {
            fr: 'Change la forme du triangle et regarde à quel moment son nom change.',
            es: 'Cambia la forma del triángulo y mira en qué momento cambia su nombre.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-triangle',
            kind: 'choice',
            prompt: {
              fr: 'Un triangle a des côtés de 5 cm, 5 cm et 8 cm. Comment s’appelle-t-il ?',
              es: 'Un triángulo tiene lados de 5 cm, 5 cm y 8 cm. ¿Cómo se llama?',
            },
            options: [
              {
                id: 'isocele',
                text: {
                  fr: 'Un triangle isocèle',
                  es: 'Un triángulo isósceles',
                },
              },
              {
                id: 'equilateral',
                text: {
                  fr: 'Un triangle équilatéral',
                  es: 'Un triángulo equilátero',
                },
              },
              {
                id: 'quelconque',
                text: {
                  fr: 'Un triangle quelconque',
                  es: 'Un triángulo cualquiera',
                },
              },
            ],
            answer: 'isocele',
            hint: {
              fr: 'Compte les côtés qui ont la même longueur.',
              es: 'Cuenta los lados que tienen la misma longitud.',
            },
            explanation: {
              fr: 'Deux côtés mesurent 5 cm : le triangle est isocèle. Pour être équilatéral, il faudrait trois côtés égaux.',
              es: 'Dos lados miden 5 cm: el triángulo es isósceles. Para ser equilátero harían falta tres lados iguales.',
            },
          },
        },
      ],
    },
    {
      id: 'quadrilateres',
      title: {
        fr: 'La famille des quadrilatères',
        es: 'La familia de los cuadriláteros',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un **quadrilatère** est un polygone à quatre côtés. Pour le nommer, pose-toi trois questions. Ses côtés ont-ils la même longueur ? A-t-il des angles droits ? A-t-il des côtés parallèles ?',
            es: 'Un *quadrilatère* (**cuadrilátero**) es un polígono de cuatro lados. Para nombrarlo, hazte tres preguntas. ¿Sus lados tienen la misma longitud? ¿Tiene ángulos rectos? ¿Tiene lados paralelos?',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les quadrilatères particuliers',
            es: 'Los cuadriláteros particulares',
          },
          headers: [
            { fr: 'Nom', es: 'Nombre' },
            { fr: 'Côtés égaux', es: 'Lados iguales' },
            { fr: 'Angles droits', es: 'Ángulos rectos' },
            { fr: 'Côtés parallèles', es: 'Lados paralelos' },
          ],
          rows: [
            [
              { fr: 'Carré', es: 'Carré (cuadrado)' },
              { fr: 'les quatre', es: 'los cuatro' },
              { fr: 'quatre', es: 'cuatro' },
              { fr: 'deux paires', es: 'dos pares' },
            ],
            [
              { fr: 'Rectangle', es: 'Rectangle (rectángulo)' },
              { fr: 'les côtés opposés', es: 'los lados opuestos' },
              { fr: 'quatre', es: 'cuatro' },
              { fr: 'deux paires', es: 'dos pares' },
            ],
            [
              { fr: 'Losange', es: 'Losange (rombo)' },
              { fr: 'les quatre', es: 'los cuatro' },
              { fr: 'pas forcément', es: 'no siempre' },
              { fr: 'deux paires', es: 'dos pares' },
            ],
            [
              { fr: 'Trapèze', es: 'Trapèze (trapecio)' },
              { fr: 'pas forcément', es: 'no siempre' },
              { fr: 'pas forcément', es: 'no siempre' },
              { fr: 'une paire', es: 'un par' },
            ],
            [
              {
                fr: 'Trapèze rectangle',
                es: 'Trapèze rectangle (trapecio rectángulo)',
              },
              { fr: 'pas forcément', es: 'no siempre' },
              { fr: 'deux', es: 'dos' },
              { fr: 'une paire', es: 'un par' },
            ],
          ],
        },
        {
          kind: 'visual',
          title: { fr: 'Un losange', es: 'Un rombo' },
          visual: { kind: 'polygon', shape: 'losange' },
          caption: {
            fr: 'Quatre côtés de même longueur. Ici, les angles ne sont pas droits : c’est ce qui distingue ce losange d’un carré.',
            es: 'Cuatro lados de la misma longitud. Aquí los ángulos no son rectos: eso distingue este rombo de un cuadrado.',
          },
        },
        {
          kind: 'visual',
          title: { fr: 'Un trapèze', es: 'Un trapecio' },
          visual: { kind: 'polygon', shape: 'trapeze' },
          caption: {
            fr: 'Le côté du haut et le côté du bas sont parallèles. Les deux autres ne le sont pas.',
            es: 'El lado de arriba y el lado de abajo son paralelos. Los otros dos no lo son.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Le carré a tous les titres',
            es: 'El cuadrado tiene todos los títulos',
          },
          body: {
            fr: 'Un carré a quatre angles droits : c’est un rectangle particulier. Il a quatre côtés égaux : c’est aussi un losange particulier.',
            es: 'Un cuadrado tiene cuatro ángulos rectos: es un rectángulo particular. Tiene cuatro lados iguales: también es un rombo particular.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: { fr: 'Et le parallélogramme ?', es: '¿Y el paralelogramo?' },
          body: {
            fr: 'Un quadrilatère dont les côtés opposés sont parallèles deux à deux s’appelle un **parallélogramme**. Le rectangle, le losange et le carré en sont des cas particuliers. Tu l’étudieras en détail plus tard.',
            es: 'Un cuadrilátero cuyos lados opuestos son paralelos dos a dos se llama *parallélogramme* (**paralelogramo**). El rectángulo, el rombo y el cuadrado son casos particulares. Lo vas a estudiar en detalle más adelante.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Au-delà de quatre côtés, le nom d’un polygone compte ses côtés : cinq pour le **pentagone**, six pour l’**hexagone**. Les alvéoles d’une ruche sont des hexagones.',
            es: 'Con más de cuatro lados, el nombre de un polígono cuenta sus lados: cinco para el **pentágono**, seis para el **hexágono**. Las celdas de un panal son hexágonos.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Transforme un quadrilatère',
            es: 'Transforma un cuadrilátero',
          },
          lab: { id: 'shape-explorer', family: 'quadrilateres' },
          caption: {
            fr: 'Vérifie chaque propriété du tableau : côtés égaux, angles droits, côtés parallèles.',
            es: 'Comprueba cada propiedad de la tabla: lados iguales, ángulos rectos, lados paralelos.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-quadrilatere',
            kind: 'choice',
            prompt: {
              fr: 'Un quadrilatère a quatre angles droits. Ses côtés mesurent 6 cm, 3 cm, 6 cm et 3 cm. C’est…',
              es: 'Un cuadrilátero tiene cuatro ángulos rectos. Sus lados miden 6 cm, 3 cm, 6 cm y 3 cm. Es…',
            },
            options: [
              {
                id: 'rectangle',
                text: { fr: 'un rectangle', es: 'un rectángulo' },
              },
              { id: 'carre', text: { fr: 'un carré', es: 'un cuadrado' } },
              { id: 'losange', text: { fr: 'un losange', es: 'un rombo' } },
            ],
            answer: 'rectangle',
            hint: {
              fr: 'Les quatre côtés ont-ils la même longueur ?',
              es: '¿Los cuatro lados tienen la misma longitud?',
            },
            explanation: {
              fr: 'Quatre angles droits : c’est un rectangle. Ses côtés ne sont pas tous égaux, donc ce n’est ni un carré ni un losange.',
              es: 'Cuatro ángulos rectos: es un rectángulo. Sus lados no son todos iguales, así que no es ni un cuadrado ni un rombo.',
            },
          },
        },
      ],
    },
    {
      id: 'cercle',
      title: {
        fr: 'Le cercle : centre, rayon, diamètre',
        es: 'La circunferencia: centro, radio, diámetro',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Attache une chèvre à un piquet avec une corde et laisse-la tourner, corde tendue. Ses pas dessinent un **cercle**. Le piquet est le **centre**. Tous les points du cercle sont à la même distance du centre : la longueur de la corde.\n\nCette distance est le **rayon**. Un **diamètre** est un segment qui relie deux points du cercle en passant par le centre : il mesure deux rayons.',
            es: 'Amarra una cabra a una estaca con una cuerda y déjala dar vueltas con la cuerda tensa. Sus pasos dibujan un *cercle* (**circunferencia**). La estaca es el **centro**. Todos los puntos de la circunferencia están a la misma distancia del centro: la longitud de la cuerda.\n\nEsa distancia es el *rayon* (**radio**). Un *diamètre* (**diámetro**) es un segmento que une dos puntos de la circunferencia pasando por el centro: mide dos radios.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Un cercle et son centre',
            es: 'Una circunferencia y su centro',
          },
          visual: { kind: 'polygon', shape: 'cercle' },
          caption: {
            fr: 'Le point est le centre. Le cercle est la ligne ; la surface à l’intérieur s’appelle le disque.',
            es: 'El punto es el centro. La circunferencia es la línea; la superficie de adentro se llama círculo (en francés, « disque »).',
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'Tracer un cercle au compas',
            es: 'Trazar una circunferencia con el compás',
          },
          body: {
            fr: 'Écarte les branches du compas de la longueur du rayon. Pique la pointe sur le centre. Fais tourner le compas sans changer l’écartement : la mine reste toujours à la même distance du centre.',
            es: 'Abre el compás con la longitud del radio. Clava la punta en el centro. Haz girar el compás sin cambiar la abertura: la mina queda siempre a la misma distancia del centro.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Mesure le rayon et le diamètre',
            es: 'Mide el radio y el diámetro',
          },
          lab: { id: 'shape-explorer', family: 'cercle' },
          caption: {
            fr: 'Déplace un point sur le cercle : sa distance au centre ne change pas.',
            es: 'Mueve un punto sobre la circunferencia: su distancia al centro no cambia.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-diametre',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Un cercle a un rayon de 4 cm. Combien mesure son diamètre ?',
              es: 'Una circunferencia tiene un radio de 4 cm. ¿Cuánto mide su diámetro?',
            },
            answers: ['8'],
            suffix: 'cm',
            hint: {
              fr: 'Le diamètre traverse le cercle en passant par le centre.',
              es: 'El diámetro atraviesa la circunferencia pasando por el centro.',
            },
            explanation: {
              fr: 'Un diamètre mesure deux rayons : 2 × 4 = 8 cm.',
              es: 'Un diámetro mide dos radios: 2 × 4 = 8 cm.',
            },
          },
        },
      ],
    },
    {
      id: 'programme-de-construction',
      title: {
        fr: 'Suivre un programme de construction',
        es: 'Seguir un programa de construcción',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un **programme de construction** est une suite de consignes qui permet de tracer une figure sans l’avoir vue. Chaque consigne commence par un verbe : tracer, placer, relier. Des notations précisent de quel objet on parle.',
            es: 'Un **programa de construcción** es una serie de instrucciones que permite trazar una figura sin haberla visto. Cada instrucción empieza con un verbo: trazar, colocar, unir. Unas notaciones precisan de qué objeto se habla.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Lire les notations',
            es: 'Leer las notaciones que se usan en francés',
          },
          headers: [
            { fr: 'On écrit', es: 'Se escribe' },
            { fr: 'On lit', es: 'Se lee' },
            { fr: 'Ce que c’est', es: 'Lo que es' },
          ],
          rows: [
            [
              '[AB]',
              { fr: 'le segment AB', es: 'el segmento AB' },
              {
                fr: 'la ligne droite qui va de A à B et s’arrête à ces deux points',
                es: 'la línea recta que va de A a B y se detiene en esos dos puntos',
              },
            ],
            [
              '(AB)',
              { fr: 'la droite AB', es: 'la recta AB' },
              {
                fr: 'la ligne droite qui passe par A et B et continue des deux côtés',
                es: 'la línea recta que pasa por A y B y sigue por los dos lados',
              },
            ],
            [
              'AB',
              { fr: 'la longueur AB', es: 'la longitud AB' },
              {
                fr: 'la distance entre A et B, un nombre : AB = 6 cm',
                es: 'la distancia entre A y B, un número: AB = 6 cm',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Deux droites **perpendiculaires** se coupent en formant un angle droit. Deux droites **parallèles** ne se coupent jamais : leur écart reste le même. Le **milieu** d’un segment est le point situé à égale distance de ses deux extrémités.',
            es: 'Dos rectas **perpendiculares** se cortan formando un ángulo recto. Dos rectas **paralelas** nunca se cortan: su separación sigue igual. El *milieu* (**punto medio**) de un segmento es el punto que está a igual distancia de sus dos extremos.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Suivre un programme pas à pas',
            es: 'Seguir un programa paso a paso',
          },
          steps: [
            {
              text: {
                fr: 'Trace un segment [AB] de 6 cm.',
                es: 'Traza un segmento [AB] de 6 cm.',
              },
            },
            {
              text: {
                fr: 'Place le point I, milieu de [AB]. Il est à 3 cm de A et à 3 cm de B.',
                es: 'Coloca el punto I, punto medio de [AB]. Está a 3 cm de A y a 3 cm de B.',
              },
            },
            {
              text: {
                fr: 'Trace le cercle de centre I qui passe par A. Son rayon mesure 3 cm : il passe aussi par B.',
                es: 'Traza la circunferencia de centro I que pasa por A. Su radio mide 3 cm: también pasa por B.',
              },
              visual: { kind: 'polygon', shape: 'cercle' },
            },
            {
              text: {
                fr: 'Trace la droite perpendiculaire à (AB) qui passe par I. Elle coupe le cercle en deux points, C et D.',
                es: 'Traza la recta perpendicular a (AB) que pasa por I. Corta la circunferencia en dos puntos, C y D.',
              },
            },
            {
              text: {
                fr: 'Relie A, C, B et D dans cet ordre. Vérifie avec l’équerre et le compas : le quadrilatère ACBD a quatre angles droits et quatre côtés égaux. C’est un **carré**.',
                es: 'Une A, C, B y D en ese orden. Comprueba con la escuadra y el compás: el cuadrilátero ACBD tiene cuatro ángulos rectos y cuatro lados iguales. Es un **cuadrado**.',
              },
              visual: { kind: 'polygon', shape: 'losange' },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Un dessin à main levée d’abord',
            es: 'Primero un dibujo a mano alzada',
          },
          body: {
            fr: 'Avant de prendre tes instruments, fais un petit dessin à main levée et code-le. Tu vois alors où placer la figure sur ta feuille et dans quel ordre tracer.',
            es: 'Antes de tomar tus instrumentos, haz un dibujo pequeño a mano alzada y codifícalo. Así ves dónde colocar la figura en tu hoja y en qué orden trazar.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-programme',
            kind: 'order',
            prompt: {
              fr: 'Remets dans l’ordre ce programme qui construit un triangle équilatéral de 5 cm de côté.',
              es: 'Ordena este programa que construye un triángulo equilátero de 5 cm de lado.',
            },
            items: [
              {
                id: 'segment',
                text: {
                  fr: 'Trace un segment [AB] de 5 cm.',
                  es: 'Traza un segmento [AB] de 5 cm.',
                },
              },
              {
                id: 'arc-a',
                text: {
                  fr: 'Trace un arc de cercle de centre A et de rayon 5 cm.',
                  es: 'Traza un arco de circunferencia de centro A y de radio 5 cm.',
                },
              },
              {
                id: 'arc-b',
                text: {
                  fr: 'Trace un arc de centre B et de rayon 5 cm : il coupe le premier arc au point C.',
                  es: 'Traza un arco de centro B y de radio 5 cm: corta el primer arco en el punto C.',
                },
              },
              {
                id: 'cotes',
                text: {
                  fr: 'Trace les segments [AC] et [BC].',
                  es: 'Traza los segmentos [AC] y [BC].',
                },
              },
            ],
            hint: {
              fr: 'On ne peut pas utiliser un point avant de l’avoir placé.',
              es: 'No se puede usar un punto antes de haberlo colocado.',
            },
            explanation: {
              fr: 'On trace d’abord [AB]. Les deux arcs placent le point C à 5 cm de A et à 5 cm de B. On termine par les côtés [AC] et [BC] : les trois côtés mesurent 5 cm.',
              es: 'Primero se traza [AB]. Los dos arcos colocan el punto C a 5 cm de A y a 5 cm de B. Se termina con los lados [AC] y [BC]: los tres lados miden 5 cm.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Un angle est une ouverture : sa taille ne dépend pas de la longueur de ses côtés.',
      es: 'Un ángulo es una abertura: su tamaño no depende de la longitud de sus lados.',
    },
    {
      fr: 'Un angle **droit** mesure 90°. Un angle **aigu** est plus fermé, un angle **obtus** est plus ouvert.',
      es: 'Un ángulo **recto** mide 90°. Un ángulo **agudo** es más cerrado y un ángulo **obtuso** es más abierto.',
    },
    {
      fr: 'Triangle **rectangle** : un angle droit. **Isocèle** : deux côtés égaux. **Équilatéral** : trois côtés égaux.',
      es: 'Triángulo **rectángulo**: un ángulo recto. **Isósceles**: dos lados iguales. **Equilátero**: tres lados iguales.',
    },
    {
      fr: 'Le **rectangle** a quatre angles droits, le **losange** quatre côtés égaux, le **carré** les deux à la fois. Le **trapèze** a deux côtés parallèles.',
      es: 'El **rectángulo** tiene cuatro ángulos rectos, el **rombo** cuatro lados iguales y el **cuadrado** las dos cosas a la vez. El **trapecio** tiene dos lados paralelos.',
    },
    {
      fr: 'Tous les points d’un cercle sont à la même distance du centre : le **rayon**. Le **diamètre** mesure deux rayons.',
      es: 'Todos los puntos de una circunferencia están a la misma distancia del centro: el **radio**. El **diámetro** mide dos radios.',
    },
  ],
  terms: [
    {
      term: { fr: 'sommet', es: 'sommet (vértice)' },
      definition: {
        fr: 'Le point d’où partent les deux côtés d’un angle. Un triangle en a trois.',
        es: 'El punto de donde salen los dos lados de un ángulo. Un triángulo tiene tres.',
      },
    },
    {
      term: { fr: 'angle droit', es: 'angle droit (ángulo recto)' },
      definition: {
        fr: 'L’angle du coin d’une feuille ou de l’équerre. Il mesure 90°.',
        es: 'El ángulo de la esquina de una hoja o de la escuadra. Mide 90°.',
      },
    },
    {
      term: { fr: 'isocèle', es: 'isocèle (isósceles)' },
      definition: {
        fr: 'Se dit d’un triangle qui a deux côtés de même longueur.',
        es: 'Se dice de un triángulo que tiene dos lados de la misma longitud.',
      },
    },
    {
      term: { fr: 'équilatéral', es: 'équilatéral (equilátero)' },
      definition: {
        fr: 'Se dit d’un triangle dont les trois côtés ont la même longueur.',
        es: 'Se dice de un triángulo cuyos tres lados tienen la misma longitud.',
      },
    },
    {
      term: { fr: 'quadrilatère', es: 'quadrilatère (cuadrilátero)' },
      definition: {
        fr: 'Un polygone à quatre côtés.',
        es: 'Un polígono de cuatro lados.',
      },
    },
    {
      term: { fr: 'losange', es: 'losange (rombo)' },
      definition: {
        fr: 'Un quadrilatère qui a quatre côtés de même longueur.',
        es: 'Un cuadrilátero que tiene cuatro lados de la misma longitud.',
      },
    },
    {
      term: { fr: 'rayon', es: 'rayon (radio)' },
      definition: {
        fr: 'La distance entre le centre d’un cercle et n’importe quel point du cercle.',
        es: 'La distancia entre el centro de una circunferencia y cualquier punto de ella.',
      },
    },
    {
      term: { fr: 'diamètre', es: 'diamètre (diámetro)' },
      definition: {
        fr: 'Un segment qui relie deux points du cercle en passant par le centre. Il mesure deux rayons.',
        es: 'Un segmento que une dos puntos de la circunferencia pasando por el centro. Mide dos radios.',
      },
    },
  ],
  practice: [
    {
      id: 'vocabulaire-angle',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec le bon mot ou le bon nombre.',
        es: 'Completa con la palabra o el número correcto.',
      },
      text: {
        fr: 'Un angle a un {1} et deux {2}. L’angle droit mesure {3}°.',
        es: 'Un ángulo tiene un {1} y dos {2}. El ángulo recto mide {3}°.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'sommet', es: 'vértice' },
            { fr: 'centre', es: 'centro' },
            { fr: 'rayon', es: 'radio' },
          ],
          answer: 0,
        },
        {
          id: '2',
          options: [
            { fr: 'diamètres', es: 'diámetros' },
            { fr: 'côtés', es: 'lados' },
            { fr: 'sommets', es: 'vértices' },
          ],
          answer: 1,
        },
        { id: '3', options: ['45', '90', '180'], answer: 1 },
      ],
      hint: {
        fr: 'Pense aux ciseaux : le point où les lames se rejoignent, puis les deux lames.',
        es: 'Piensa en las tijeras: el punto donde se juntan las hojas y luego las dos hojas.',
      },
      explanation: {
        fr: 'Les deux côtés d’un angle partent du sommet. L’angle droit, celui de l’équerre, mesure 90°.',
        es: 'Los dos lados de un ángulo salen del vértice. El ángulo recto, el de la escuadra, mide 90°.',
      },
    },
    {
      id: 'nature-angles',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque angle dans la bonne boîte.',
        es: 'Coloca cada ángulo en la caja correcta.',
      },
      categories: [
        { id: 'aigu', label: { fr: 'Aigu', es: 'Agudo' } },
        { id: 'droit', label: { fr: 'Droit', es: 'Recto' } },
        { id: 'obtus', label: { fr: 'Obtus', es: 'Obtuso' } },
      ],
      items: [
        {
          id: 'feuille',
          text: {
            fr: 'le coin d’une feuille de papier',
            es: 'la esquina de una hoja de papel',
          },
          category: 'droit',
        },
        {
          id: 'trente',
          text: { fr: 'un angle de 30°', es: 'un ángulo de 30°' },
          category: 'aigu',
        },
        {
          id: 'cent-vingt',
          text: { fr: 'un angle de 120°', es: 'un ángulo de 120°' },
          category: 'obtus',
        },
        {
          id: 'moitie',
          text: {
            fr: 'la moitié d’un angle droit',
            es: 'la mitad de un ángulo recto',
          },
          category: 'aigu',
        },
        {
          id: 'quatre-vingt-dix',
          text: { fr: 'un angle de 90°', es: 'un ángulo de 90°' },
          category: 'droit',
        },
        {
          id: 'ouvert',
          text: {
            fr: 'un angle plus ouvert que l’équerre',
            es: 'un ángulo más abierto que la escuadra',
          },
          category: 'obtus',
        },
      ],
      hint: {
        fr: 'Compare chaque angle à 90°, la mesure de l’angle droit.',
        es: 'Compara cada ángulo con 90°, la medida del ángulo recto.',
      },
      explanation: {
        fr: 'En dessous de 90°, l’angle est aigu : 30° et la moitié d’un angle droit. À 90°, il est droit. Au-dessus, il est obtus.',
        es: 'Por debajo de 90°, el ángulo es agudo: 30° y la mitad de un ángulo recto. En 90°, es recto. Por encima, es obtuso.',
      },
    },
    {
      id: 'angle-dessin',
      kind: 'choice',
      prompt: {
        fr: 'Compare cet angle à un angle droit. Il est…',
        es: 'Compara este ángulo con un ángulo recto. Es…',
      },
      visual: { kind: 'angle', degrees: 55 },
      options: [
        { id: 'aigu', text: { fr: 'aigu', es: 'agudo' } },
        { id: 'obtus', text: { fr: 'obtus', es: 'obtuso' } },
        { id: 'droit', text: { fr: 'droit', es: 'recto' } },
      ],
      answer: 'aigu',
      hint: {
        fr: 'Imagine le coin d’une feuille posé sur le sommet de l’angle.',
        es: 'Imagina la esquina de una hoja puesta sobre el vértice del ángulo.',
      },
      explanation: {
        fr: 'L’angle est plus fermé que le coin d’une feuille : il est aigu.',
        es: 'El ángulo es más cerrado que la esquina de una hoja: es agudo.',
      },
    },
    {
      id: 'noms-triangles',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque propriété au nom du triangle.',
        es: 'Une cada propiedad con el nombre del triángulo.',
      },
      pairs: [
        {
          id: 'isocele',
          left: {
            fr: 'deux côtés de même longueur',
            es: 'dos lados de la misma longitud',
          },
          right: { fr: 'isocèle', es: 'isocèle (isósceles)' },
        },
        {
          id: 'equilateral',
          left: {
            fr: 'trois côtés de même longueur',
            es: 'tres lados de la misma longitud',
          },
          right: { fr: 'équilatéral', es: 'équilatéral (equilátero)' },
        },
        {
          id: 'rectangle',
          left: { fr: 'un angle droit', es: 'un ángulo recto' },
          right: { fr: 'rectangle', es: 'rectangle (rectángulo)' },
        },
        {
          id: 'quelconque',
          left: {
            fr: 'aucune propriété particulière',
            es: 'ninguna propiedad particular',
          },
          right: { fr: 'quelconque', es: 'quelconque (cualquiera)' },
        },
      ],
      hint: {
        fr: 'Dans « équilatéral », on entend « égal ».',
        es: 'En «equilátero» se oye «igual».',
      },
      explanation: {
        fr: 'Isocèle : deux côtés égaux. Équilatéral : trois côtés égaux. Rectangle : un angle droit. Quelconque : rien de particulier.',
        es: 'Isósceles: dos lados iguales. Equilátero: tres lados iguales. Rectángulo: un ángulo recto. Cualquiera: nada en particular.',
      },
    },
    {
      id: 'quatre-angles-droits',
      kind: 'multi',
      prompt: {
        fr: 'Quels quadrilatères ont toujours quatre angles droits ?',
        es: '¿Qué cuadriláteros tienen siempre cuatro ángulos rectos?',
      },
      options: [
        { id: 'carre', text: { fr: 'Le carré', es: 'El cuadrado' } },
        { id: 'losange', text: { fr: 'Le losange', es: 'El rombo' } },
        { id: 'rectangle', text: { fr: 'Le rectangle', es: 'El rectángulo' } },
        { id: 'trapeze', text: { fr: 'Le trapèze', es: 'El trapecio' } },
      ],
      answers: ['carre', 'rectangle'],
      hint: {
        fr: 'Relis la colonne « Angles droits » du tableau des quadrilatères.',
        es: 'Vuelve a leer la columna «Ángulos rectos» de la tabla de los cuadriláteros.',
      },
      explanation: {
        fr: 'Le carré et le rectangle ont toujours quatre angles droits. Un losange ou un trapèze peut ne pas en avoir.',
        es: 'El cuadrado y el rectángulo siempre tienen cuatro ángulos rectos. Un rombo o un trapecio puede no tener ninguno.',
      },
    },
    {
      id: 'devinette-losange',
      kind: 'choice',
      prompt: {
        fr: 'Je suis un quadrilatère. Mes quatre côtés mesurent 5 cm. Je n’ai aucun angle droit. Qui suis-je ?',
        es: 'Soy un cuadrilátero. Mis cuatro lados miden 5 cm. No tengo ningún ángulo recto. ¿Quién soy?',
      },
      options: [
        { id: 'losange', text: { fr: 'Un losange', es: 'Un rombo' } },
        { id: 'carre', text: { fr: 'Un carré', es: 'Un cuadrado' } },
        { id: 'rectangle', text: { fr: 'Un rectangle', es: 'Un rectángulo' } },
      ],
      answer: 'losange',
      hint: {
        fr: 'Deux figures ont quatre côtés égaux. Une seule a toujours des angles droits.',
        es: 'Dos figuras tienen cuatro lados iguales. Solo una tiene siempre ángulos rectos.',
      },
      explanation: {
        fr: 'Quatre côtés égaux : c’est un losange. Sans angle droit, ce n’est ni un carré ni un rectangle.',
        es: 'Cuatro lados iguales: es un rombo. Sin ángulo recto, no es ni un cuadrado ni un rectángulo.',
      },
    },
    {
      id: 'vrai-faux-carre',
      kind: 'truefalse',
      prompt: {
        fr: 'Un carré est aussi un rectangle.',
        es: 'Un cuadrado también es un rectángulo.',
      },
      answer: true,
      hint: {
        fr: 'Quelle propriété faut-il pour être un rectangle ? Le carré l’a-t-il ?',
        es: '¿Qué propiedad hace falta para ser un rectángulo? ¿El cuadrado la tiene?',
      },
      explanation: {
        fr: 'Vrai : un rectangle est un quadrilatère qui a quatre angles droits, et le carré les a. Il a en plus quatre côtés égaux.',
        es: 'Verdadero: un rectángulo es un cuadrilátero que tiene cuatro ángulos rectos, y el cuadrado los tiene. Además tiene cuatro lados iguales.',
      },
    },
    {
      id: 'segment-oa',
      kind: 'choice',
      prompt: {
        fr: 'Dans un cercle de centre O, A est un point du cercle. Que représente le segment [OA] ?',
        es: 'En una circunferencia de centro O, A es un punto de la circunferencia. ¿Qué representa el segmento [OA]?',
      },
      options: [
        { id: 'rayon', text: { fr: 'Un rayon', es: 'Un radio' } },
        { id: 'diametre', text: { fr: 'Un diamètre', es: 'Un diámetro' } },
        { id: 'cote', text: { fr: 'Un côté', es: 'Un lado' } },
      ],
      answer: 'rayon',
      hint: {
        fr: 'Le segment part du centre et s’arrête sur le cercle.',
        es: 'El segmento sale del centro y se detiene en la circunferencia.',
      },
      explanation: {
        fr: '[OA] relie le centre à un point du cercle : c’est un rayon. Un diamètre traverse tout le cercle en passant par le centre.',
        es: '[OA] une el centro con un punto de la circunferencia: es un radio. Un diámetro atraviesa toda la circunferencia pasando por el centro.',
      },
    },
    {
      id: 'rayon-depuis-diametre',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Un cercle a un diamètre de 18 cm. Combien mesure son rayon ?',
        es: 'Una circunferencia tiene un diámetro de 18 cm. ¿Cuánto mide su radio?',
      },
      answers: ['9'],
      suffix: 'cm',
      hint: {
        fr: 'Un diamètre, c’est deux rayons mis bout à bout.',
        es: 'Un diámetro son dos radios puestos uno tras otro.',
      },
      explanation: {
        fr: 'Le rayon est la moitié du diamètre : 18 ÷ 2 = 9 cm.',
        es: 'El radio es la mitad del diámetro: 18 ÷ 2 = 9 cm.',
      },
    },
    {
      id: 'ordre-programme',
      kind: 'order',
      prompt: {
        fr: 'Remets dans l’ordre ce programme qui trace un cercle de diamètre [AB].',
        es: 'Ordena este programa que traza una circunferencia de diámetro [AB].',
      },
      items: [
        {
          id: 'segment',
          text: {
            fr: 'Trace un segment [AB] de 8 cm.',
            es: 'Traza un segmento [AB] de 8 cm.',
          },
        },
        {
          id: 'milieu',
          text: {
            fr: 'Place le point O, milieu de [AB].',
            es: 'Coloca el punto O, punto medio de [AB].',
          },
        },
        {
          id: 'compas',
          text: {
            fr: 'Écarte le compas de la longueur OA, soit 4 cm.',
            es: 'Abre el compás con la longitud OA, es decir, 4 cm.',
          },
        },
        {
          id: 'cercle',
          text: {
            fr: 'Pique la pointe sur O et trace le cercle.',
            es: 'Clava la punta en O y traza la circunferencia.',
          },
        },
      ],
      hint: {
        fr: 'On ne peut pas utiliser un point avant de l’avoir placé.',
        es: 'No se puede usar un punto antes de haberlo colocado.',
      },
      explanation: {
        fr: 'Il faut d’abord le segment, puis son milieu O, qui sera le centre. L’écartement du compas est le rayon, 4 cm. On trace le cercle en dernier.',
        es: 'Primero hace falta el segmento y luego su punto medio O, que será el centro. La abertura del compás es el radio, 4 cm. La circunferencia se traza al final.',
      },
    },
    {
      id: 'probleme-cercles',
      kind: 'choice',
      prompt: {
        fr: 'Maya trace un cercle de 5 cm de rayon. Elle trace ensuite un deuxième cercle dont le rayon est le double. Combien mesure le diamètre du deuxième cercle ?',
        es: 'Maya traza una circunferencia de 5 cm de radio. Luego traza una segunda circunferencia cuyo radio es el doble. ¿Cuánto mide el diámetro de la segunda?',
      },
      options: [
        { id: 'a', text: '20 cm' },
        { id: 'b', text: '10 cm' },
        { id: 'c', text: '15 cm' },
        { id: 'd', text: '25 cm' },
      ],
      answer: 'a',
      hint: {
        fr: 'Calcule d’abord le rayon du deuxième cercle. La question porte sur son diamètre.',
        es: 'Calcula primero el radio de la segunda circunferencia. La pregunta es sobre su diámetro.',
      },
      explanation: {
        fr: 'Le rayon du deuxième cercle mesure 2 × 5 = 10 cm. Son diamètre vaut deux rayons : 2 × 10 = 20 cm.',
        es: 'El radio de la segunda circunferencia mide 2 × 5 = 10 cm. Su diámetro vale dos radios: 2 × 10 = 20 cm.',
      },
    },
    {
      id: 'probleme-feuille',
      kind: 'choice',
      prompt: {
        fr: 'Hugo coupe une feuille rectangulaire de 20 cm sur 30 cm le long d’une diagonale. Quelles figures obtient-il ?',
        es: 'Hugo corta una hoja rectangular de 20 cm por 30 cm a lo largo de una diagonal. ¿Qué figuras obtiene?',
      },
      options: [
        {
          id: 'rectangles',
          text: {
            fr: 'Deux triangles rectangles',
            es: 'Dos triángulos rectángulos',
          },
        },
        {
          id: 'isoceles',
          text: {
            fr: 'Deux triangles isocèles',
            es: 'Dos triángulos isósceles',
          },
        },
        {
          id: 'equilateraux',
          text: {
            fr: 'Deux triangles équilatéraux',
            es: 'Dos triángulos equiláteros',
          },
        },
        {
          id: 'quadrilateres',
          text: { fr: 'Deux rectangles', es: 'Dos rectángulos' },
        },
      ],
      answer: 'rectangles',
      hint: {
        fr: 'Regarde les coins de la feuille que les ciseaux n’ont pas touchés.',
        es: 'Mira las esquinas de la hoja que las tijeras no tocaron.',
      },
      explanation: {
        fr: 'Chaque morceau garde un coin entier de la feuille, donc un angle droit : ce sont deux triangles rectangles. Leurs trois côtés ont des longueurs différentes, ils ne sont pas isocèles.',
        es: 'Cada pedazo conserva una esquina entera de la hoja, o sea un ángulo recto: son dos triángulos rectángulos. Sus tres lados tienen longitudes diferentes, así que no son isósceles.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-cotes',
      kind: 'choice',
      prompt: {
        fr: 'Deux angles ont la même ouverture. Les côtés du premier sont tracés sur 3 cm, ceux du second sur 10 cm. Quel angle est le plus grand ?',
        es: 'Dos ángulos tienen la misma abertura. Los lados del primero están trazados con 3 cm y los del segundo con 10 cm. ¿Qué ángulo es más grande?',
      },
      options: [
        { id: 'egaux', text: { fr: 'Ils sont égaux.', es: 'Son iguales.' } },
        { id: 'second', text: { fr: 'Le second', es: 'El segundo' } },
        { id: 'premier', text: { fr: 'Le premier', es: 'El primero' } },
      ],
      answer: 'egaux',
      explanation: {
        fr: 'La taille d’un angle dépend de son ouverture, pas de la longueur de ses côtés. Même ouverture : les deux angles sont égaux.',
        es: 'El tamaño de un ángulo depende de su abertura, no de la longitud de sus lados. La misma abertura: los dos ángulos son iguales.',
      },
    },
    {
      id: 'quiz-nature',
      kind: 'choice',
      prompt: {
        fr: 'Cet angle est…',
        es: 'Este ángulo es…',
      },
      visual: { kind: 'angle', degrees: 140 },
      options: [
        { id: 'obtus', text: { fr: 'obtus', es: 'obtuso' } },
        { id: 'aigu', text: { fr: 'aigu', es: 'agudo' } },
        { id: 'droit', text: { fr: 'droit', es: 'recto' } },
      ],
      answer: 'obtus',
      explanation: {
        fr: 'Il est plus ouvert que l’angle droit de l’équerre : c’est un angle obtus.',
        es: 'Es más abierto que el ángulo recto de la escuadra: es un ángulo obtuso.',
      },
    },
    {
      id: 'quiz-degres',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Combien de degrés mesure un angle droit ?',
        es: '¿Cuántos grados mide un ángulo recto?',
      },
      answers: ['90'],
      suffix: '°',
      explanation: {
        fr: 'Un angle droit mesure 90°.',
        es: 'Un ángulo recto mide 90°.',
      },
    },
    {
      id: 'quiz-triangle',
      kind: 'choice',
      prompt: {
        fr: 'Un triangle a trois côtés de 6 cm. Comment s’appelle-t-il ?',
        es: 'Un triángulo tiene tres lados de 6 cm. ¿Cómo se llama?',
      },
      options: [
        {
          id: 'equilateral',
          text: {
            fr: 'Un triangle équilatéral',
            es: 'Un triángulo equilátero',
          },
        },
        {
          id: 'rectangle',
          text: { fr: 'Un triangle rectangle', es: 'Un triángulo rectángulo' },
        },
        {
          id: 'quelconque',
          text: { fr: 'Un triangle quelconque', es: 'Un triángulo cualquiera' },
        },
      ],
      answer: 'equilateral',
      explanation: {
        fr: 'Ses trois côtés ont la même longueur : il est équilatéral.',
        es: 'Sus tres lados tienen la misma longitud: es equilátero.',
      },
    },
    {
      id: 'quiz-quadrilateres',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque description au bon quadrilatère.',
        es: 'Une cada descripción con el cuadrilátero correcto.',
      },
      pairs: [
        {
          id: 'carre',
          left: {
            fr: '4 côtés égaux et 4 angles droits',
            es: '4 lados iguales y 4 ángulos rectos',
          },
          right: { fr: 'carré', es: 'carré (cuadrado)' },
        },
        {
          id: 'rectangle',
          left: {
            fr: '4 angles droits, longueur et largeur différentes',
            es: '4 ángulos rectos, largo y ancho diferentes',
          },
          right: { fr: 'rectangle', es: 'rectangle (rectángulo)' },
        },
        {
          id: 'losange',
          left: {
            fr: '4 côtés égaux, aucun angle droit',
            es: '4 lados iguales, ningún ángulo recto',
          },
          right: { fr: 'losange', es: 'losange (rombo)' },
        },
        {
          id: 'trapeze',
          left: {
            fr: '2 côtés parallèles seulement',
            es: 'solo 2 lados paralelos',
          },
          right: { fr: 'trapèze', es: 'trapèze (trapecio)' },
        },
      ],
      explanation: {
        fr: 'Le carré réunit les côtés égaux et les angles droits. Le rectangle a les angles droits, le losange les côtés égaux. Le trapèze a une seule paire de côtés parallèles.',
        es: 'El cuadrado reúne los lados iguales y los ángulos rectos. El rectángulo tiene los ángulos rectos y el rombo los lados iguales. El trapecio tiene un solo par de lados paralelos.',
      },
    },
    {
      id: 'quiz-rayon',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Le diamètre d’un cercle mesure 14 cm. Combien mesure son rayon ?',
        es: 'El diámetro de una circunferencia mide 14 cm. ¿Cuánto mide su radio?',
      },
      answers: ['7'],
      suffix: 'cm',
      explanation: {
        fr: 'Le rayon est la moitié du diamètre : 14 ÷ 2 = 7 cm.',
        es: 'El radio es la mitad del diámetro: 14 ÷ 2 = 7 cm.',
      },
    },
    {
      id: 'quiz-cercle',
      kind: 'truefalse',
      prompt: {
        fr: 'Tous les points d’un cercle sont à la même distance de son centre.',
        es: 'Todos los puntos de una circunferencia están a la misma distancia de su centro.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai : cette distance est le rayon. C’est pour cela que le compas garde le même écartement pendant tout le tracé.',
        es: 'Verdadero: esa distancia es el radio. Por eso el compás conserva la misma abertura durante todo el trazo.',
      },
    },
    {
      id: 'quiz-notation',
      kind: 'choice',
      prompt: {
        fr: 'Dans un programme de construction, que désigne [AB] ?',
        es: 'En un programa de construcción, ¿qué designa [AB]?',
      },
      options: [
        {
          id: 'segment',
          text: {
            fr: 'Le segment qui va de A à B',
            es: 'El segmento que va de A a B',
          },
        },
        {
          id: 'droite',
          text: {
            fr: 'La droite qui passe par A et B',
            es: 'La recta que pasa por A y B',
          },
        },
        {
          id: 'longueur',
          text: {
            fr: 'La longueur entre A et B',
            es: 'La longitud entre A y B',
          },
        },
        {
          id: 'milieu',
          text: {
            fr: 'Le milieu de A et B',
            es: 'El punto medio de A y B',
          },
        },
      ],
      answer: 'segment',
      explanation: {
        fr: 'Les crochets désignent le segment, limité par A et B. La droite s’écrit (AB) et la longueur s’écrit AB, sans crochets ni parenthèses.',
        es: 'Los corchetes designan el segmento, limitado por A y B. La recta se escribe (AB) y la longitud se escribe AB, sin corchetes ni paréntesis.',
      },
    },
  ],
  flashcards: [
    {
      id: 'angle-droit',
      front: {
        fr: 'Combien mesure un angle droit ?',
        es: '¿Cuánto mide un ángulo recto?',
      },
      back: '90°',
    },
    {
      id: 'angle-aigu',
      front: {
        fr: 'Qu’est-ce qu’un angle aigu ?',
        es: '¿Qué es un ángulo agudo?',
      },
      back: {
        fr: 'Un angle plus fermé que l’angle droit.',
        es: 'Un ángulo más cerrado que el ángulo recto.',
      },
    },
    {
      id: 'angle-obtus',
      front: {
        fr: 'Qu’est-ce qu’un angle obtus ?',
        es: '¿Qué es un ángulo obtuso?',
      },
      back: {
        fr: 'Un angle plus ouvert que l’angle droit.',
        es: 'Un ángulo más abierto que el ángulo recto.',
      },
    },
    {
      id: 'triangle-isocele',
      front: {
        fr: 'Qu’est-ce qu’un triangle isocèle ?',
        es: '¿Qué es un triángulo isósceles?',
      },
      back: {
        fr: 'Un triangle qui a deux côtés de même longueur.',
        es: 'Un triángulo que tiene dos lados de la misma longitud.',
      },
    },
    {
      id: 'losange',
      front: {
        fr: 'Quelle propriété fait un losange ?',
        es: '¿Qué propiedad hace un rombo?',
      },
      back: {
        fr: 'Quatre côtés de même longueur.',
        es: 'Cuatro lados de la misma longitud.',
      },
    },
    {
      id: 'trapeze',
      front: {
        fr: 'Qu’est-ce qu’un trapèze ?',
        es: '¿Qué es un trapecio?',
      },
      back: {
        fr: 'Un quadrilatère qui a deux côtés parallèles.',
        es: 'Un cuadrilátero que tiene dos lados paralelos.',
      },
    },
    {
      id: 'rayon-diametre',
      front: {
        fr: 'Quel lien y a-t-il entre le rayon et le diamètre ?',
        es: '¿Qué relación hay entre el radio y el diámetro?',
      },
      back: {
        fr: 'Le diamètre mesure deux fois le rayon.',
        es: 'El diámetro mide dos veces el radio.',
      },
    },
    {
      id: 'segment-droite',
      front: {
        fr: 'Quelle différence y a-t-il entre [AB] et (AB) ?',
        es: '¿Qué diferencia hay entre [AB] y (AB)?',
      },
      back: {
        fr: '[AB] est un segment, limité par A et B. (AB) est une droite, sans fin.',
        es: '[AB] es un segmento, limitado por A y B. (AB) es una recta, sin fin.',
      },
    },
  ],
}
