import type { Lesson } from '@/lib/content/schema'

export const SIXIEME_MATHS_ANGLES_ET_RAPPORTEUR: Lesson = {
  slug: 'angles-et-rapporteur',
  title: {
    fr: 'Les angles : nommer, mesurer et tracer avec le rapporteur',
    es: 'Los ángulos: nombrar, medir y trazar con el transportador',
  },
  summary: {
    fr: 'En CM2, tu comparais des angles et tu savais qu’un angle droit mesure 90°. Tu vas maintenant mesurer et tracer n’importe quel angle avec un rapporteur.',
    es: 'En CM2 comparabas ángulos y sabías que un ángulo recto mide 90°. Ahora vas a medir y trazar cualquier ángulo con un transportador.',
  },
  minutes: 50,
  objectives: [
    {
      fr: 'Je sais nommer un angle avec trois lettres et dire s’il est aigu, droit, obtus ou plat.',
      es: 'Sé nombrar un ángulo con tres letras y decir si es agudo, recto, obtuso o llano.',
    },
    {
      fr: 'Je sais mesurer un angle avec un rapporteur et tracer un angle de mesure donnée.',
      es: 'Sé medir un ángulo con un transportador y trazar un ángulo de medida dada.',
    },
    {
      fr: 'Je sais utiliser les angles adjacents, supplémentaires et opposés par le sommet, et la bissectrice.',
      es: 'Sé usar los ángulos adyacentes, suplementarios y opuestos por el vértice, y la bisectriz.',
    },
    {
      fr: 'Je sais que la somme des angles d’un triangle vaut 180° et je m’en sers pour trouver un angle.',
      es: 'Sé que la suma de los ángulos de un triángulo vale 180° y la uso para encontrar un ángulo.',
    },
  ],
  programme: ['maths-cycle3-2025'],
  sections: [
    {
      id: 'nommer',
      title: {
        fr: 'Nommer un angle avec trois lettres',
        es: 'Nombrar un ángulo con tres letras',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Ouvre une paire de ciseaux : les deux lames partent du même point et s’écartent. Cette ouverture est un **angle**. Le point d’où partent les lames est le **sommet**. Les deux lames sont les **côtés** de l’angle.\n\nEn géométrie, les côtés sont deux demi-droites qui ont la même origine. Une demi-droite part d’un point et continue sans s’arrêter. On l’écrit avec un crochet et une parenthèse : **[OA)** part de O et passe par A.',
            es: 'Abre unas tijeras: las dos hojas salen del mismo punto y se separan. Esa abertura es un **ángulo**. El punto de donde salen las hojas es el *sommet* (**vértice**). Las dos hojas son los *côtés* (**lados**) del ángulo.\n\nEn geometría, los lados son dos semirrectas con el mismo origen. Una semirrecta (*demi-droite*) sale de un punto y sigue sin detenerse. Se escribe con un corchete y un paréntesis: **[OA)** sale de O y pasa por A.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: { fr: 'Le nom d’un angle', es: 'El nombre de un ángulo' },
          body: {
            fr: 'On nomme un angle avec trois lettres. La lettre du **sommet** est toujours au milieu, sous un chapeau : **AÔB**. Les deux autres lettres sont un point de chaque côté.\n\nSur ton cahier, le chapeau couvre les trois lettres. Sur cet écran, il est posé sur la lettre du sommet. AÔB et BÔA désignent le même angle.',
            es: 'Un ángulo se nombra con tres letras. La letra del **vértice** va siempre en el medio, debajo de un sombrerito: **AÔB**. Las otras dos letras son un punto de cada lado.\n\nEn tu cuaderno, el sombrerito cubre las tres letras. En esta pantalla está puesto sobre la letra del vértice. AÔB y BÔA designan el mismo ángulo.',
          },
        },
        {
          kind: 'visual',
          title: { fr: 'L’angle AÔB', es: 'El ángulo AÔB' },
          visual: { kind: 'angle', degrees: 50, label: 'AÔB' },
          caption: {
            fr: 'Le point noir est le sommet O. Les deux traits sont les côtés [OA) et [OB). L’arc de couleur montre l’ouverture.',
            es: 'El punto negro es el vértice O. Los dos trazos son los lados [OA) y [OB). El arco de color muestra la abertura.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'La longueur des côtés ne compte pas',
            es: 'La longitud de los lados no cuenta',
          },
          body: {
            fr: 'Un angle mesure une ouverture. Si tu prolonges ses côtés, l’angle ne change pas. Un angle aux côtés courts peut être plus grand qu’un angle aux côtés longs.',
            es: 'Un ángulo mide una abertura. Si prolongas sus lados, el ángulo no cambia. Un ángulo de lados cortos puede ser mayor que un ángulo de lados largos.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-sommet',
            kind: 'choice',
            prompt: {
              fr: 'Quel est le sommet de l’angle RÎT ?',
              es: '¿Cuál es el vértice del ángulo RÎT?',
            },
            options: [
              { id: 'r', text: 'R' },
              { id: 'i', text: 'I' },
              { id: 't', text: 'T' },
            ],
            answer: 'i',
            hint: {
              fr: 'Regarde la lettre du milieu.',
              es: 'Mira la letra del medio.',
            },
            explanation: {
              fr: 'Le sommet est la lettre du milieu, celle qui porte le chapeau : I. Les côtés sont [IR) et [IT).',
              es: 'El vértice es la letra del medio, la que lleva el sombrerito: I. Los lados son [IR) y [IT).',
            },
          },
        },
      ],
    },
    {
      id: 'familles',
      title: {
        fr: 'Reconnaître un angle aigu, droit, obtus ou plat',
        es: 'Reconocer un ángulo agudo, recto, obtuso o llano',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'On mesure un angle en **degrés**. Le signe du degré est un petit rond : 90°. Tu sais déjà qu’un angle droit, le coin d’une feuille, mesure 90°.\n\nUn tour complet fait 360°. Un demi-tour fait 180° : les deux côtés sont alors dans le prolongement l’un de l’autre. Les autres angles se rangent par rapport à ces repères.',
            es: 'Un ángulo se mide en **grados** (*degrés*). El signo del grado es un circulito: 90°. Ya sabes que un ángulo recto, la esquina de una hoja, mide 90°.\n\nUna vuelta completa son 360°. Media vuelta son 180°: entonces los dos lados quedan uno en la prolongación del otro. Los demás ángulos se ordenan con respecto a esas referencias.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les familles d’angles',
            es: 'Las familias de ángulos',
          },
          headers: [
            { fr: 'Nom', es: 'Nombre' },
            { fr: 'Mesure', es: 'Medida' },
            { fr: 'Dans la vie', es: 'En la vida diaria' },
          ],
          rows: [
            [
              { fr: 'angle nul', es: 'ángulo nulo (nul)' },
              '0°',
              { fr: 'des ciseaux fermés', es: 'unas tijeras cerradas' },
            ],
            [
              { fr: 'angle aigu', es: 'ángulo agudo (aigu)' },
              { fr: 'entre 0° et 90°', es: 'entre 0° y 90°' },
              {
                fr: 'la pointe d’une part de pizza',
                es: 'la punta de una porción de pizza',
              },
            ],
            [
              { fr: 'angle droit', es: 'ángulo recto (droit)' },
              '90°',
              { fr: 'le coin d’une feuille', es: 'la esquina de una hoja' },
            ],
            [
              { fr: 'angle obtus', es: 'ángulo obtuso (obtus)' },
              { fr: 'entre 90° et 180°', es: 'entre 90° y 180°' },
              {
                fr: 'un ordinateur portable grand ouvert',
                es: 'una computadora portátil muy abierta',
              },
            ],
            [
              { fr: 'angle plat', es: 'ángulo llano (plat)' },
              '180°',
              {
                fr: 'un livre ouvert posé à plat',
                es: 'un libro abierto sobre la mesa',
              },
            ],
            [
              { fr: 'angle plein', es: 'ángulo completo (plein)' },
              '360°',
              {
                fr: 'un tour complet sur toi-même',
                es: 'una vuelta completa sobre ti mismo',
              },
            ],
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Ouvre et ferme l’angle',
            es: 'Abre y cierra el ángulo',
          },
          lab: { id: 'angle-explorer', mode: 'explorer' },
          caption: {
            fr: 'Fais tourner un côté. Le laboratoire affiche la mesure et le nom de l’angle. Cherche le moment où le nom change.',
            es: 'Haz girar un lado. El laboratorio muestra la medida y el nombre del ángulo. Busca el momento en que cambia el nombre.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-famille',
            kind: 'choice',
            prompt: {
              fr: 'Un angle mesure 91°. Comment s’appelle-t-il ?',
              es: 'Un ángulo mide 91°. ¿Cómo se llama?',
            },
            options: [
              {
                id: 'aigu',
                text: { fr: 'Un angle aigu', es: 'Un ángulo agudo' },
              },
              {
                id: 'droit',
                text: { fr: 'Un angle droit', es: 'Un ángulo recto' },
              },
              {
                id: 'obtus',
                text: { fr: 'Un angle obtus', es: 'Un ángulo obtuso' },
              },
            ],
            answer: 'obtus',
            hint: {
              fr: 'Compare sa mesure à 90°.',
              es: 'Compara su medida con 90°.',
            },
            explanation: {
              fr: 'Il dépasse 90°, même d’un seul degré : il est obtus. Seul l’angle de 90° exactement est droit.',
              es: 'Pasa de 90°, aunque sea por un solo grado: es obtuso. Solo el ángulo de exactamente 90° es recto.',
            },
          },
        },
      ],
    },
    {
      id: 'mesurer',
      title: {
        fr: 'Mesurer un angle avec le rapporteur',
        es: 'Medir un ángulo con el transportador',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le **rapporteur** mesure les angles, comme la règle mesure les longueurs. C’est un demi-disque gradué de 0° à 180°. Il a un **centre**, marqué par un petit trait ou un trou, et une **ligne de zéro**.\n\nLa plupart des rapporteurs portent deux rangées de nombres qui vont en sens contraires. L’une monte de 0 à 180 pendant que l’autre descend de 180 à 0.',
            es: 'El *rapporteur* (**transportador**) mide los ángulos, como la regla mide las longitudes. Es un semicírculo graduado de 0° a 180°. Tiene un **centro**, marcado con una rayita o un agujero, y una **línea de cero**.\n\nLa mayoría de los transportadores tienen dos filas de números que van en sentidos contrarios. Una sube de 0 a 180 mientras la otra baja de 180 a 0.',
          },
        },
        {
          kind: 'steps',
          title: { fr: 'Mesurer l’angle AÔB', es: 'Medir el ángulo AÔB' },
          steps: [
            {
              text: {
                fr: '**Estime d’abord.** L’angle est plus fermé qu’un angle droit : il est aigu. Sa mesure sera inférieure à 90°.',
                es: '**Primero estima.** El ángulo está más cerrado que un ángulo recto: es agudo. Su medida será menor que 90°.',
              },
              visual: { kind: 'angle', degrees: 50 },
            },
            {
              text: {
                fr: 'Pose le **centre** du rapporteur sur le sommet O.',
                es: 'Pon el **centro** del transportador sobre el vértice O.',
              },
            },
            {
              text: {
                fr: 'Fais tourner le rapporteur jusqu’à ce que la **ligne de zéro** recouvre le côté [OA).',
                es: 'Gira el transportador hasta que la **línea de cero** cubra el lado [OA).',
              },
            },
            {
              text: {
                fr: 'Cherche la rangée qui commence à 0 sur le côté [OA). Suis-la jusqu’au côté [OB) et lis le nombre : 50.',
                es: 'Busca la fila que empieza en 0 sobre el lado [OA). Síguela hasta el lado [OB) y lee el número: 50.',
              },
            },
            {
              text: {
                fr: 'Compare avec ton estimation : 50 est bien inférieur à 90. On écrit **AÔB = 50°**.',
                es: 'Compara con tu estimación: 50 es menor que 90. Se escribe **AÔB = 50°**.',
              },
              visual: { kind: 'angle', degrees: 50, label: '50°' },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Deux nombres au même endroit',
            es: 'Dos números en el mismo lugar',
          },
          body: {
            fr: 'Devant le côté [OB), le rapporteur montre deux nombres : 50 et 130. Ils font 180 à eux deux. Si tu lis la mauvaise rangée, tu annonces 130° pour un angle aigu.\n\nTon estimation te protège : un angle aigu mesure toujours moins de 90°.',
            es: 'Frente al lado [OB), el transportador muestra dos números: 50 y 130. Entre los dos suman 180. Si lees la fila equivocada, dices 130° para un ángulo agudo.\n\nTu estimación te protege: un ángulo agudo siempre mide menos de 90°.',
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: { fr: 'Des côtés trop courts', es: 'Lados demasiado cortos' },
          body: {
            fr: 'Si un côté n’atteint pas les graduations, prolonge-le à la règle. L’angle ne change pas.',
            es: 'Si un lado no llega a las graduaciones, prolóngalo con la regla. El ángulo no cambia.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Estime avant de mesurer',
            es: 'Estima antes de medir',
          },
          lab: { id: 'angle-explorer', mode: 'estimer' },
          caption: {
            fr: 'La mesure est cachée. Forme à l’œil l’angle demandé, puis affiche la mesure pour voir ton écart.',
            es: 'La medida está oculta. Forma a ojo el ángulo pedido y luego muestra la medida para ver tu diferencia.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-double-graduation',
            kind: 'choice',
            prompt: {
              fr: 'Tu mesures un angle obtus. Devant le deuxième côté, tu lis 70 et 110. Quelle est sa mesure ?',
              es: 'Mides un ángulo obtuso. Frente al segundo lado lees 70 y 110. ¿Cuál es su medida?',
            },
            options: [
              { id: 'a', text: '70°' },
              { id: 'b', text: '110°' },
              { id: 'c', text: '180°' },
            ],
            answer: 'b',
            hint: {
              fr: 'Un angle obtus est plus ouvert qu’un angle droit.',
              es: 'Un ángulo obtuso está más abierto que un ángulo recto.',
            },
            explanation: {
              fr: 'Un angle obtus mesure plus de 90°. Des deux nombres, seul 110 convient : l’angle mesure 110°.',
              es: 'Un ángulo obtuso mide más de 90°. De los dos números, solo 110 sirve: el ángulo mide 110°.',
            },
          },
        },
      ],
    },
    {
      id: 'tracer',
      title: {
        fr: 'Tracer un angle de mesure donnée',
        es: 'Trazar un ángulo de medida dada',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Pour couper une planche à 65°, une menuisière trace d’abord cet angle sur le bois. Avec le rapporteur, tu fais les mêmes gestes que pour mesurer, dans un autre ordre.',
            es: 'Para cortar una tabla a 65°, una carpintera traza primero ese ángulo en la madera. Con el transportador haces los mismos gestos que para medir, en otro orden.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Tracer un angle AÔB de 65°',
            es: 'Trazar un ángulo AÔB de 65°',
          },
          steps: [
            {
              text: {
                fr: 'Trace à la règle une demi-droite [OA). Le point O sera le sommet.',
                es: 'Traza con la regla una semirrecta [OA). El punto O será el vértice.',
              },
            },
            {
              text: {
                fr: 'Pose le centre du rapporteur sur O et la ligne de zéro sur [OA).',
                es: 'Pon el centro del transportador sobre O y la línea de cero sobre [OA).',
              },
            },
            {
              text: {
                fr: 'Sur la rangée qui commence à 0 du côté de A, cherche 65. Marque un petit point B devant cette graduation.',
                es: 'En la fila que empieza en 0 del lado de A, busca 65. Marca un puntito B frente a esa graduación.',
              },
            },
            {
              text: {
                fr: 'Enlève le rapporteur et trace la demi-droite [OB). L’angle AÔB mesure **65°**.',
                es: 'Quita el transportador y traza la semirrecta [OB). El ángulo AÔB mide **65°**.',
              },
              visual: { kind: 'angle', degrees: 65, label: '65°' },
            },
            {
              text: {
                fr: 'Vérifie à l’œil : 65° est aigu, plus fermé qu’un angle droit. Si ton angle est obtus, tu as lu l’autre rangée.',
                es: 'Comprueba a ojo: 65° es agudo, más cerrado que un ángulo recto. Si tu ángulo es obtuso, leíste la otra fila.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'Couper un angle en deux : la bissectrice',
            es: 'Cortar un ángulo en dos: la bisectriz',
          },
          body: {
            fr: 'La **bissectrice** d’un angle est la demi-droite qui part du sommet et partage l’angle en deux angles de même mesure. En CM2, tu la trouvais en pliant la feuille.\n\nAvec le rapporteur, mesure l’angle, divise sa mesure par 2, puis trace. Pour un angle de 70°, tu marques 35°.',
            es: 'La *bissectrice* (**bisectriz**) de un ángulo es la semirrecta que sale del vértice y divide el ángulo en dos ángulos de la misma medida. En CM2 la encontrabas doblando la hoja.\n\nCon el transportador, mide el ángulo, divide su medida entre 2 y luego traza. Para un ángulo de 70°, marcas 35°.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-bissectrice',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Un angle mesure 124°. Sa bissectrice le partage en deux angles. Combien mesure chacun ?',
              es: 'Un ángulo mide 124°. Su bisectriz lo divide en dos ángulos. ¿Cuánto mide cada uno?',
            },
            answers: ['62'],
            suffix: '°',
            hint: {
              fr: 'Les deux angles ont la même mesure.',
              es: 'Los dos ángulos tienen la misma medida.',
            },
            explanation: {
              fr: 'La bissectrice partage l’angle en deux angles égaux : 124 ÷ 2 = 62. Chacun mesure 62°.',
              es: 'La bisectriz divide el ángulo en dos ángulos iguales: 124 ÷ 2 = 62. Cada uno mide 62°.',
            },
          },
        },
      ],
    },
    {
      id: 'paires',
      title: {
        fr: 'Relier deux angles : adjacents, supplémentaires, opposés par le sommet',
        es: 'Relacionar dos ángulos: adyacentes, suplementarios, opuestos por el vértice',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Pose deux crayons en croix sur la table. Ils dessinent quatre angles autour du même point. Certains se touchent, d’autres se font face. La géométrie a un mot pour chaque cas.',
            es: 'Pon dos lápices cruzados sobre la mesa. Dibujan cuatro ángulos alrededor del mismo punto. Algunos se tocan y otros quedan frente a frente. La geometría tiene una palabra para cada caso.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: '**Adjacents** : deux angles qui ont le même sommet et un côté commun, de part et d’autre de ce côté. Leurs mesures s’additionnent.',
              es: '*Adjacents* (**adyacentes**): dos ángulos con el mismo vértice y un lado común, uno a cada lado de ese lado. Sus medidas se suman.',
            },
            {
              fr: '**Supplémentaires** : deux angles dont les mesures font 180° ensemble. Deux angles adjacents qui forment un angle plat sont supplémentaires.',
              es: '*Supplémentaires* (**suplementarios**): dos ángulos cuyas medidas suman 180°. Dos ángulos adyacentes que forman un ángulo llano son suplementarios.',
            },
            {
              fr: '**Opposés par le sommet** : deux angles qui se font face quand deux droites se coupent. Ils ont la même mesure.',
              es: '*Opposés par le sommet* (**opuestos por el vértice**): dos ángulos que quedan frente a frente cuando dos rectas se cortan. Tienen la misma medida.',
            },
          ],
        },
        {
          kind: 'steps',
          title: {
            fr: 'Pourquoi deux angles opposés par le sommet sont égaux',
            es: 'Por qué dos ángulos opuestos por el vértice son iguales',
          },
          steps: [
            {
              text: {
                fr: 'Deux droites se coupent en O. Un des quatre angles mesure 40°.',
                es: 'Dos rectas se cortan en O. Uno de los cuatro ángulos mide 40°.',
              },
              visual: { kind: 'angle', degrees: 40, label: '40°' },
            },
            {
              text: {
                fr: 'Son voisin forme avec lui un angle plat. Il mesure donc 180 − 40 = **140°**.',
                es: 'Su vecino forma con él un ángulo llano. Mide entonces 180 − 40 = **140°**.',
              },
              visual: { kind: 'angle', degrees: 140, label: '140°' },
            },
            {
              text: {
                fr: 'L’angle d’en face est lui aussi un voisin de l’angle de 140°. Il mesure 180 − 140 = **40°**.',
                es: 'El ángulo de enfrente también es vecino del ángulo de 140°. Mide 180 − 140 = **40°**.',
              },
            },
            {
              text: {
                fr: 'Le calcul marche avec n’importe quelle mesure de départ. Deux angles opposés par le sommet ont donc toujours la même mesure.',
                es: 'El cálculo funciona con cualquier medida inicial. Por eso dos ángulos opuestos por el vértice tienen siempre la misma medida.',
              },
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-angle-plat',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Deux angles adjacents forment un angle plat. L’un mesure 125°. Combien mesure l’autre ?',
              es: 'Dos ángulos adyacentes forman un ángulo llano. Uno mide 125°. ¿Cuánto mide el otro?',
            },
            answers: ['55'],
            suffix: '°',
            hint: {
              fr: 'Un angle plat mesure 180°.',
              es: 'Un ángulo llano mide 180°.',
            },
            explanation: {
              fr: '180 − 125 = 55 : l’autre angle mesure 55°. Les deux angles sont supplémentaires.',
              es: '180 − 125 = 55: el otro ángulo mide 55°. Los dos ángulos son suplementarios.',
            },
          },
        },
      ],
    },
    {
      id: 'triangle',
      title: {
        fr: 'Additionner les angles d’un triangle',
        es: 'Sumar los ángulos de un triángulo',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dessine un triangle sur une feuille, celui que tu veux. Colorie ses trois coins, puis déchire-les. Pose-les côte à côte, sommets réunis : ils forment un angle plat.\n\nL’expérience réussit avec tous les triangles. **La somme des mesures des trois angles d’un triangle est égale à 180°.**',
            es: 'Dibuja un triángulo en una hoja, el que quieras. Colorea sus tres esquinas y luego arráncalas. Ponlas una al lado de la otra, con los vértices juntos: forman un ángulo llano.\n\nEl experimento funciona con todos los triángulos. **La suma de las medidas de los tres ángulos de un triángulo es igual a 180°.**',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Trouver le troisième angle',
            es: 'Encontrar el tercer ángulo',
          },
          steps: [
            {
              text: {
                fr: 'Dans le triangle ABC, l’angle de sommet A mesure 70° et l’angle de sommet B mesure 60°.',
                es: 'En el triángulo ABC, el ángulo de vértice A mide 70° y el ángulo de vértice B mide 60°.',
              },
              visual: { kind: 'polygon', shape: 'triangle-quelconque' },
            },
            {
              text: {
                fr: 'Additionne les deux angles connus : 70 + 60 = 130.',
                es: 'Suma los dos ángulos conocidos: 70 + 60 = 130.',
              },
            },
            {
              text: {
                fr: 'Retire cette somme de 180 : 180 − 130 = 50. L’angle de sommet C mesure **50°**.',
                es: 'Resta esa suma de 180: 180 − 130 = 50. El ángulo de vértice C mide **50°**.',
              },
            },
            {
              text: {
                fr: 'Vérifie : 70 + 60 + 50 = 180.',
                es: 'Comprueba: 70 + 60 + 50 = 180.',
              },
            },
          ],
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les angles des triangles particuliers',
            es: 'Los ángulos de los triángulos particulares',
          },
          headers: [
            { fr: 'Triangle', es: 'Triángulo' },
            { fr: 'Ses côtés', es: 'Sus lados' },
            { fr: 'Ses angles', es: 'Sus ángulos' },
          ],
          rows: [
            [
              { fr: 'rectangle', es: 'rectángulo' },
              {
                fr: 'deux côtés perpendiculaires',
                es: 'dos lados perpendiculares',
              },
              {
                fr: 'un angle de 90° ; les deux autres font 90° ensemble',
                es: 'un ángulo de 90°; los otros dos suman 90°',
              },
            ],
            [
              { fr: 'isocèle', es: 'isósceles (isocèle)' },
              {
                fr: 'deux côtés de même longueur',
                es: 'dos lados de la misma longitud',
              },
              {
                fr: 'les deux angles posés sur le troisième côté sont égaux',
                es: 'los dos ángulos apoyados en el tercer lado son iguales',
              },
            ],
            [
              { fr: 'équilatéral', es: 'equilátero (équilatéral)' },
              {
                fr: 'trois côtés de même longueur',
                es: 'tres lados de la misma longitud',
              },
              {
                fr: 'trois angles de 60°, car 180 ÷ 3 = 60',
                es: 'tres ángulos de 60°, porque 180 ÷ 3 = 60',
              },
            ],
          ],
        },
        {
          kind: 'visual',
          title: {
            fr: 'Un triangle isocèle',
            es: 'Un triángulo isósceles',
          },
          visual: { kind: 'polygon', shape: 'triangle-isocele' },
          caption: {
            fr: 'Les deux côtés qui montent ont la même longueur. Les deux angles du bas ont la même mesure.',
            es: 'Los dos lados que suben tienen la misma longitud. Los dos ángulos de abajo tienen la misma medida.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-triangle',
            kind: 'choice',
            prompt: {
              fr: 'Un triangle a un angle de 90° et un angle de 35°. Combien mesure le troisième ?',
              es: 'Un triángulo tiene un ángulo de 90° y un ángulo de 35°. ¿Cuánto mide el tercero?',
            },
            options: [
              { id: 'a', text: '55°' },
              { id: 'b', text: '125°' },
              { id: 'c', text: '145°' },
              { id: 'd', text: '65°' },
            ],
            answer: 'a',
            hint: {
              fr: 'Les trois angles font 180° ensemble.',
              es: 'Los tres ángulos suman 180°.',
            },
            explanation: {
              fr: '90 + 35 = 125 et 180 − 125 = 55. Dans un triangle rectangle, les deux angles aigus font 90° ensemble : 35 + 55 = 90.',
              es: '90 + 35 = 125 y 180 − 125 = 55. En un triángulo rectángulo, los dos ángulos agudos suman 90°: 35 + 55 = 90.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Un angle se nomme avec trois lettres, le **sommet au milieu** : AÔB.',
      es: 'Un ángulo se nombra con tres letras, con el **vértice en el medio**: AÔB.',
    },
    {
      fr: 'Aigu : moins de 90°. Droit : 90°. Obtus : entre 90° et 180°. Plat : 180°.',
      es: 'Agudo: menos de 90°. Recto: 90°. Obtuso: entre 90° y 180°. Llano: 180°.',
    },
    {
      fr: 'Pour mesurer, je pose le **centre** du rapporteur sur le sommet et le **zéro** sur un côté, puis je lis la rangée qui part de ce zéro.',
      es: 'Para medir, pongo el **centro** del transportador sobre el vértice y el **cero** sobre un lado, y leo la fila que sale de ese cero.',
    },
    {
      fr: 'Deux angles supplémentaires font **180°** ensemble. Deux angles opposés par le sommet ont la **même mesure**.',
      es: 'Dos ángulos suplementarios suman **180°**. Dos ángulos opuestos por el vértice tienen la **misma medida**.',
    },
    {
      fr: 'La somme des angles d’un triangle est égale à **180°**.',
      es: 'La suma de los ángulos de un triángulo es igual a **180°**.',
    },
  ],
  terms: [
    {
      term: { fr: 'sommet', es: 'sommet (vértice)' },
      definition: {
        fr: 'Le point d’où partent les deux côtés d’un angle.',
        es: 'El punto de donde salen los dos lados de un ángulo.',
      },
    },
    {
      term: { fr: 'degré', es: 'degré (grado)' },
      definition: {
        fr: 'L’unité de mesure des angles. Un tour complet fait 360 degrés.',
        es: 'La unidad de medida de los ángulos. Una vuelta completa son 360 grados.',
      },
    },
    {
      term: { fr: 'rapporteur', es: 'rapporteur (transportador)' },
      definition: {
        fr: 'L’instrument en demi-disque, gradué de 0° à 180°, qui mesure les angles.',
        es: 'El instrumento en forma de semicírculo, graduado de 0° a 180°, que mide los ángulos.',
      },
    },
    {
      term: { fr: 'angle aigu', es: 'angle aigu (ángulo agudo)' },
      definition: {
        fr: 'Un angle plus fermé qu’un angle droit : entre 0° et 90°.',
        es: 'Un ángulo más cerrado que un ángulo recto: entre 0° y 90°.',
      },
    },
    {
      term: { fr: 'angle obtus', es: 'angle obtus (ángulo obtuso)' },
      definition: {
        fr: 'Un angle plus ouvert qu’un angle droit et moins qu’un angle plat : entre 90° et 180°.',
        es: 'Un ángulo más abierto que un ángulo recto y menos que un ángulo llano: entre 90° y 180°.',
      },
    },
    {
      term: {
        fr: 'angles supplémentaires',
        es: 'angles supplémentaires (ángulos suplementarios)',
      },
      definition: {
        fr: 'Deux angles dont les mesures font 180° ensemble.',
        es: 'Dos ángulos cuyas medidas suman 180°.',
      },
    },
    {
      term: {
        fr: 'angles opposés par le sommet',
        es: 'angles opposés par le sommet (ángulos opuestos por el vértice)',
      },
      definition: {
        fr: 'Les deux angles qui se font face quand deux droites se coupent. Ils ont la même mesure.',
        es: 'Los dos ángulos que quedan frente a frente cuando dos rectas se cortan. Tienen la misma medida.',
      },
    },
    {
      term: { fr: 'bissectrice', es: 'bissectrice (bisectriz)' },
      definition: {
        fr: 'La demi-droite qui part du sommet et partage un angle en deux angles de même mesure.',
        es: 'La semirrecta que sale del vértice y divide un ángulo en dos ángulos de la misma medida.',
      },
    },
  ],
  practice: [
    {
      id: 'lire-le-nom',
      kind: 'choice',
      prompt: {
        fr: 'Dans l’angle LÛC, quel point est le sommet ?',
        es: 'En el ángulo LÛC, ¿qué punto es el vértice?',
      },
      options: [
        { id: 'l', text: 'L' },
        { id: 'u', text: 'U' },
        { id: 'c', text: 'C' },
      ],
      answer: 'u',
      hint: {
        fr: 'Le sommet porte le chapeau.',
        es: 'El vértice lleva el sombrerito.',
      },
      explanation: {
        fr: 'La lettre du milieu est le sommet : U. Les côtés sont [UL) et [UC).',
        es: 'La letra del medio es el vértice: U. Los lados son [UL) y [UC).',
      },
    },
    {
      id: 'familles-mesures',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque mesure dans la bonne famille.',
        es: 'Coloca cada medida en la familia correcta.',
      },
      categories: [
        { id: 'aigu', label: { fr: 'Aigu', es: 'Agudo' } },
        { id: 'droit', label: { fr: 'Droit', es: 'Recto' } },
        { id: 'obtus', label: { fr: 'Obtus', es: 'Obtuso' } },
        { id: 'plat', label: { fr: 'Plat', es: 'Llano' } },
      ],
      items: [
        { id: 'm1', text: '35°', category: 'aigu' },
        { id: 'm2', text: '90°', category: 'droit' },
        { id: 'm3', text: '120°', category: 'obtus' },
        { id: 'm4', text: '180°', category: 'plat' },
        { id: 'm5', text: '89°', category: 'aigu' },
        { id: 'm6', text: '91°', category: 'obtus' },
        { id: 'm7', text: '5°', category: 'aigu' },
        { id: 'm8', text: '179°', category: 'obtus' },
      ],
      hint: {
        fr: 'Compare chaque mesure à 90° puis à 180°.',
        es: 'Compara cada medida con 90° y luego con 180°.',
      },
      explanation: {
        fr: 'Moins de 90° : aigu. Exactement 90° : droit. Entre 90° et 180° : obtus. Exactement 180° : plat. 89° et 91° sont tout près de l’angle droit sans l’être.',
        es: 'Menos de 90°: agudo. Exactamente 90°: recto. Entre 90° y 180°: obtuso. Exactamente 180°: llano. 89° y 91° están muy cerca del ángulo recto sin serlo.',
      },
    },
    {
      id: 'mesure-vraisemblable',
      kind: 'choice',
      prompt: {
        fr: 'Quelle mesure convient à cet angle ?',
        es: '¿Qué medida le corresponde a este ángulo?',
      },
      visual: { kind: 'angle', degrees: 130 },
      options: [
        { id: 'a', text: '130°' },
        { id: 'b', text: '50°' },
        { id: 'c', text: '90°' },
        { id: 'd', text: '180°' },
      ],
      answer: 'a',
      hint: {
        fr: 'Compare d’abord l’angle à un angle droit.',
        es: 'Compara primero el ángulo con un ángulo recto.',
      },
      explanation: {
        fr: 'L’angle est plus ouvert qu’un angle droit et moins qu’un angle plat : il est obtus. Seule la mesure 130° convient. 50° est le nombre de l’autre rangée du rapporteur.',
        es: 'El ángulo está más abierto que un ángulo recto y menos que un ángulo llano: es obtuso. Solo sirve la medida 130°. 50° es el número de la otra fila del transportador.',
      },
    },
    {
      id: 'gestes-mesure',
      kind: 'order',
      prompt: {
        fr: 'Remets dans l’ordre les gestes pour mesurer un angle.',
        es: 'Ordena los gestos para medir un ángulo.',
      },
      items: [
        {
          id: 'estimer',
          text: {
            fr: 'Estimer : l’angle est-il aigu ou obtus ?',
            es: 'Estimar: ¿el ángulo es agudo u obtuso?',
          },
        },
        {
          id: 'centre',
          text: {
            fr: 'Poser le centre du rapporteur sur le sommet.',
            es: 'Poner el centro del transportador sobre el vértice.',
          },
        },
        {
          id: 'zero',
          text: {
            fr: 'Tourner le rapporteur pour aligner la ligne de zéro sur un côté.',
            es: 'Girar el transportador para alinear la línea de cero con un lado.',
          },
        },
        {
          id: 'lire',
          text: {
            fr: 'Lire le nombre devant l’autre côté, sur la rangée qui part de zéro.',
            es: 'Leer el número frente al otro lado, en la fila que sale de cero.',
          },
        },
        {
          id: 'comparer',
          text: {
            fr: 'Comparer la mesure lue avec l’estimation.',
            es: 'Comparar la medida leída con la estimación.',
          },
        },
      ],
      hint: {
        fr: 'On regarde l’angle avant de sortir le rapporteur, et on contrôle à la fin.',
        es: 'Se mira el ángulo antes de sacar el transportador y se controla al final.',
      },
      explanation: {
        fr: 'On estime, on place le centre, on aligne le zéro, on lit sur la bonne rangée, puis on contrôle avec l’estimation.',
        es: 'Se estima, se coloca el centro, se alinea el cero, se lee en la fila correcta y se controla con la estimación.',
      },
    },
    {
      id: 'deux-rangees',
      kind: 'choice',
      prompt: {
        fr: 'Zoé mesure un angle aigu. Devant le deuxième côté, son rapporteur montre 40 et 140. Quelle est la mesure de l’angle ?',
        es: 'Zoé mide un ángulo agudo. Frente al segundo lado, su transportador muestra 40 y 140. ¿Cuál es la medida del ángulo?',
      },
      options: [
        { id: 'a', text: '40°' },
        { id: 'b', text: '140°' },
        { id: 'c', text: '100°' },
        { id: 'd', text: '180°' },
      ],
      answer: 'a',
      hint: {
        fr: 'Que sais-tu de la mesure d’un angle aigu ?',
        es: '¿Qué sabes de la medida de un ángulo agudo?',
      },
      explanation: {
        fr: 'Un angle aigu mesure moins de 90°. Des deux nombres, seul 40 convient : l’angle mesure 40°.',
        es: 'Un ángulo agudo mide menos de 90°. De los dos números, solo 40 sirve: el ángulo mide 40°.',
      },
    },
    {
      id: 'supplementaire',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Deux angles sont supplémentaires. L’un mesure 65°. Combien mesure l’autre ?',
        es: 'Dos ángulos son suplementarios. Uno mide 65°. ¿Cuánto mide el otro?',
      },
      answers: ['115'],
      suffix: '°',
      hint: {
        fr: 'Les deux mesures font 180° ensemble.',
        es: 'Las dos medidas suman 180°.',
      },
      explanation: {
        fr: '180 − 65 = 115 : l’autre angle mesure 115°.',
        es: '180 − 65 = 115: el otro ángulo mide 115°.',
      },
    },
    {
      id: 'opposes',
      kind: 'truefalse',
      prompt: {
        fr: 'Deux droites se coupent. Un des quatre angles mesure 50°. L’angle opposé par le sommet mesure 130°.',
        es: 'Dos rectas se cortan. Uno de los cuatro ángulos mide 50°. El ángulo opuesto por el vértice mide 130°.',
      },
      answer: false,
      hint: {
        fr: 'L’angle opposé par le sommet est celui d’en face.',
        es: 'El ángulo opuesto por el vértice es el de enfrente.',
      },
      explanation: {
        fr: 'Faux. Deux angles opposés par le sommet ont la même mesure : celui d’en face mesure 50°. Les deux angles voisins mesurent 130°.',
        es: 'Falso. Dos ángulos opuestos por el vértice tienen la misma medida: el de enfrente mide 50°. Los dos ángulos vecinos miden 130°.',
      },
    },
    {
      id: 'vocabulaire-angles',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque mot à sa description.',
        es: 'Une cada palabra con su descripción.',
      },
      pairs: [
        {
          id: 'adjacents',
          left: { fr: 'angles adjacents', es: 'ángulos adyacentes' },
          right: {
            fr: 'même sommet et un côté commun, de part et d’autre de ce côté',
            es: 'mismo vértice y un lado común, uno a cada lado de ese lado',
          },
        },
        {
          id: 'supplementaires',
          left: {
            fr: 'angles supplémentaires',
            es: 'ángulos suplementarios',
          },
          right: {
            fr: 'leurs mesures font 180° ensemble',
            es: 'sus medidas suman 180°',
          },
        },
        {
          id: 'opposes',
          left: {
            fr: 'angles opposés par le sommet',
            es: 'ángulos opuestos por el vértice',
          },
          right: {
            fr: 'face à face quand deux droites se coupent',
            es: 'frente a frente cuando dos rectas se cortan',
          },
        },
        {
          id: 'bissectrice',
          left: { fr: 'bissectrice', es: 'bisectriz' },
          right: {
            fr: 'partage un angle en deux angles de même mesure',
            es: 'divide un ángulo en dos ángulos de la misma medida',
          },
        },
      ],
      hint: {
        fr: 'Commence par le mot dont tu es sûr.',
        es: 'Empieza por la palabra de la que estás seguro.',
      },
      explanation: {
        fr: 'Adjacents : ils se touchent par un côté. Supplémentaires : 180° à eux deux. Opposés par le sommet : face à face. La bissectrice coupe un angle en deux angles égaux.',
        es: 'Adyacentes: se tocan por un lado. Suplementarios: 180° entre los dos. Opuestos por el vértice: frente a frente. La bisectriz corta un ángulo en dos ángulos iguales.',
      },
    },
    {
      id: 'troisieme-angle',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Dans un triangle, deux angles mesurent 45° et 75°. Combien mesure le troisième ?',
        es: 'En un triángulo, dos ángulos miden 45° y 75°. ¿Cuánto mide el tercero?',
      },
      answers: ['60'],
      suffix: '°',
      hint: {
        fr: 'Additionne les deux angles connus, puis complète jusqu’à 180.',
        es: 'Suma los dos ángulos conocidos y luego completa hasta 180.',
      },
      explanation: {
        fr: '45 + 75 = 120 et 180 − 120 = 60 : le troisième angle mesure 60°.',
        es: '45 + 75 = 120 y 180 − 120 = 60: el tercer ángulo mide 60°.',
      },
    },
    {
      id: 'triangles-particuliers',
      kind: 'cloze',
      prompt: {
        fr: 'Complète les deux phrases.',
        es: 'Completa las dos frases.',
      },
      text: {
        fr: 'Dans un triangle équilatéral, chaque angle mesure {1}. Dans un triangle rectangle, les deux angles aigus font ensemble {2}.',
        es: 'En un triángulo equilátero, cada ángulo mide {1}. En un triángulo rectángulo, los dos ángulos agudos suman {2}.',
      },
      gaps: [
        { id: '1', options: ['45°', '60°', '90°'], answer: 1 },
        { id: '2', options: ['90°', '180°', '60°'], answer: 0 },
      ],
      hint: {
        fr: 'Pars de la somme des trois angles : 180°.',
        es: 'Parte de la suma de los tres ángulos: 180°.',
      },
      explanation: {
        fr: 'Trois angles égaux : 180 ÷ 3 = 60°. Dans un triangle rectangle, l’angle droit prend 90° ; il reste 180 − 90 = 90° pour les deux autres.',
        es: 'Tres ángulos iguales: 180 ÷ 3 = 60°. En un triángulo rectángulo, el ángulo recto ocupa 90°; quedan 180 − 90 = 90° para los otros dos.',
      },
    },
    {
      id: 'probleme-echelle',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Une échelle est posée contre un mur. Le mur et le sol font un angle droit. L’échelle fait un angle de 70° avec le sol. Quel angle fait-elle avec le mur ?',
        es: 'Una escalera está apoyada contra una pared. La pared y el suelo forman un ángulo recto. La escalera forma un ángulo de 70° con el suelo. ¿Qué ángulo forma con la pared?',
      },
      answers: ['20'],
      suffix: '°',
      hint: {
        fr: 'L’échelle, le mur et le sol dessinent un triangle. Un de ses angles est droit.',
        es: 'La escalera, la pared y el suelo dibujan un triángulo. Uno de sus ángulos es recto.',
      },
      explanation: {
        fr: 'Le triangle a un angle de 90° et un angle de 70°. 90 + 70 = 160 et 180 − 160 = 20 : l’échelle fait un angle de 20° avec le mur.',
        es: 'El triángulo tiene un ángulo de 90° y un ángulo de 70°. 90 + 70 = 160 y 180 − 160 = 20: la escalera forma un ángulo de 20° con la pared.',
      },
    },
    {
      id: 'probleme-horloge',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Le cadran d’une horloge est un tour complet de 360°, partagé en 12 heures. À 4 heures pile, quel angle font les deux aiguilles ?',
        es: 'La esfera de un reloj es una vuelta completa de 360°, repartida en 12 horas. A las 4 en punto, ¿qué ángulo forman las dos agujas?',
      },
      visual: { kind: 'clock', hour: 4, minute: 0 },
      answers: ['120'],
      suffix: '°',
      hint: {
        fr: 'Cherche d’abord l’angle entre deux heures voisines.',
        es: 'Busca primero el ángulo entre dos horas vecinas.',
      },
      explanation: {
        fr: '360 ÷ 12 = 30 : il y a 30° entre deux heures voisines. Du 12 au 4, on compte 4 intervalles : 4 × 30 = 120°.',
        es: '360 ÷ 12 = 30: hay 30° entre dos horas vecinas. Del 12 al 4 se cuentan 4 intervalos: 4 × 30 = 120°.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-cotes',
      kind: 'choice',
      prompt: {
        fr: 'Quels sont les deux côtés de l’angle MÂT ?',
        es: '¿Cuáles son los dos lados del ángulo MÂT?',
      },
      options: [
        { id: 'a', text: { fr: '[AM) et [AT)', es: '[AM) y [AT)' } },
        { id: 'b', text: { fr: '[MA) et [MT)', es: '[MA) y [MT)' } },
        { id: 'c', text: { fr: '[TM) et [TA)', es: '[TM) y [TA)' } },
      ],
      answer: 'a',
      explanation: {
        fr: 'Le sommet est la lettre du milieu, A. Les deux côtés partent du sommet : [AM) et [AT).',
        es: 'El vértice es la letra del medio, A. Los dos lados salen del vértice: [AM) y [AT).',
      },
    },
    {
      id: 'quiz-famille',
      kind: 'choice',
      prompt: {
        fr: 'Un angle mesure 97°. Il est…',
        es: 'Un ángulo mide 97°. Es…',
      },
      options: [
        { id: 'aigu', text: { fr: 'aigu', es: 'agudo' } },
        { id: 'droit', text: { fr: 'droit', es: 'recto' } },
        { id: 'obtus', text: { fr: 'obtus', es: 'obtuso' } },
        { id: 'plat', text: { fr: 'plat', es: 'llano' } },
      ],
      answer: 'obtus',
      explanation: {
        fr: '97° est entre 90° et 180° : l’angle est obtus.',
        es: '97° está entre 90° y 180°: el ángulo es obtuso.',
      },
    },
    {
      id: 'quiz-gestes',
      kind: 'multi',
      prompt: {
        fr: 'Coche les gestes à faire pour mesurer un angle au rapporteur.',
        es: 'Marca los gestos que hay que hacer para medir un ángulo con el transportador.',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Poser le centre du rapporteur sur le sommet.',
            es: 'Poner el centro del transportador sobre el vértice.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Aligner la ligne de zéro sur un côté de l’angle.',
            es: 'Alinear la línea de cero con un lado del ángulo.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Lire la rangée de nombres qui part de zéro sur ce côté.',
            es: 'Leer la fila de números que sale de cero en ese lado.',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Mesurer la longueur des côtés à la règle.',
            es: 'Medir la longitud de los lados con la regla.',
          },
        },
        {
          id: 'e',
          text: {
            fr: 'Lire toujours le plus grand des deux nombres.',
            es: 'Leer siempre el mayor de los dos números.',
          },
        },
      ],
      answers: ['a', 'b', 'c'],
      explanation: {
        fr: 'Centre sur le sommet, zéro sur un côté, lecture sur la rangée qui part de ce zéro. La longueur des côtés ne change pas l’angle, et le plus grand nombre ne convient qu’aux angles obtus.',
        es: 'Centro sobre el vértice, cero sobre un lado, lectura en la fila que sale de ese cero. La longitud de los lados no cambia el ángulo, y el número mayor solo sirve para los ángulos obtusos.',
      },
    },
    {
      id: 'quiz-lecture',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Malik mesure un angle obtus. Devant le deuxième côté, le rapporteur montre 65 et 115. Quelle est la mesure de l’angle ?',
        es: 'Malik mide un ángulo obtuso. Frente al segundo lado, el transportador muestra 65 y 115. ¿Cuál es la medida del ángulo?',
      },
      answers: ['115'],
      suffix: '°',
      explanation: {
        fr: 'Un angle obtus mesure plus de 90° : c’est 115° qu’il faut lire.',
        es: 'Un ángulo obtuso mide más de 90°: hay que leer 115°.',
      },
    },
    {
      id: 'quiz-tracer',
      kind: 'order',
      prompt: {
        fr: 'Remets dans l’ordre les étapes pour tracer un angle AÔB de 40°.',
        es: 'Ordena los pasos para trazar un ángulo AÔB de 40°.',
      },
      items: [
        {
          id: 'demi-droite',
          text: {
            fr: 'Tracer une demi-droite [OA).',
            es: 'Trazar una semirrecta [OA).',
          },
        },
        {
          id: 'poser',
          text: {
            fr: 'Poser le centre du rapporteur sur O et la ligne de zéro sur [OA).',
            es: 'Poner el centro del transportador sobre O y la línea de cero sobre [OA).',
          },
        },
        {
          id: 'marquer',
          text: {
            fr: 'Marquer un point B devant la graduation 40.',
            es: 'Marcar un punto B frente a la graduación 40.',
          },
        },
        {
          id: 'relier',
          text: {
            fr: 'Tracer la demi-droite [OB).',
            es: 'Trazar la semirrecta [OB).',
          },
        },
      ],
      explanation: {
        fr: 'Il faut un premier côté pour poser le rapporteur. Le point B marque la graduation, et le deuxième côté passe par B.',
        es: 'Hace falta un primer lado para colocar el transportador. El punto B marca la graduación y el segundo lado pasa por B.',
      },
    },
    {
      id: 'quiz-supplementaires',
      kind: 'truefalse',
      prompt: {
        fr: 'Un angle de 110° et un angle de 70° sont supplémentaires.',
        es: 'Un ángulo de 110° y un ángulo de 70° son suplementarios.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai : 110 + 70 = 180. Deux angles dont les mesures font 180° ensemble sont supplémentaires.',
        es: 'Verdadero: 110 + 70 = 180. Dos ángulos cuyas medidas suman 180° son suplementarios.',
      },
    },
    {
      id: 'quiz-croisement',
      kind: 'cloze',
      prompt: {
        fr: 'Deux droites se coupent. Complète la phrase.',
        es: 'Dos rectas se cortan. Completa la frase.',
      },
      text: {
        fr: 'Un des angles mesure 35°. L’angle opposé par le sommet mesure {1} et chaque angle adjacent mesure {2}.',
        es: 'Uno de los ángulos mide 35°. El ángulo opuesto por el vértice mide {1} y cada ángulo adyacente mide {2}.',
      },
      gaps: [
        { id: '1', options: ['35°', '55°', '145°'], answer: 0 },
        { id: '2', options: ['35°', '55°', '145°'], answer: 2 },
      ],
      explanation: {
        fr: 'L’angle d’en face a la même mesure : 35°. Chaque voisin forme un angle plat avec lui : 180 − 35 = 145°.',
        es: 'El ángulo de enfrente tiene la misma medida: 35°. Cada vecino forma con él un ángulo llano: 180 − 35 = 145°.',
      },
    },
    {
      id: 'quiz-isocele',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Dans un triangle isocèle, l’angle entre les deux côtés égaux mesure 40°. Combien mesure chacun des deux autres angles ?',
        es: 'En un triángulo isósceles, el ángulo entre los dos lados iguales mide 40°. ¿Cuánto mide cada uno de los otros dos ángulos?',
      },
      answers: ['70'],
      suffix: '°',
      explanation: {
        fr: 'Les deux autres angles ont la même mesure et font ensemble 180 − 40 = 140°. 140 ÷ 2 = 70 : chacun mesure 70°.',
        es: 'Los otros dos ángulos tienen la misma medida y suman 180 − 40 = 140°. 140 ÷ 2 = 70: cada uno mide 70°.',
      },
    },
  ],
  flashcards: [
    {
      id: 'droit-et-plat',
      front: {
        fr: 'Combien mesurent un angle droit et un angle plat ?',
        es: '¿Cuánto miden un ángulo recto y un ángulo llano?',
      },
      back: { fr: '90° et 180°.', es: '90° y 180°.' },
    },
    {
      id: 'aigu-obtus',
      front: {
        fr: 'Quelle est la différence entre un angle aigu et un angle obtus ?',
        es: '¿Cuál es la diferencia entre un ángulo agudo y un ángulo obtuso?',
      },
      back: {
        fr: 'Aigu : moins de 90°. Obtus : entre 90° et 180°.',
        es: 'Agudo: menos de 90°. Obtuso: entre 90° y 180°.',
      },
    },
    {
      id: 'placer-rapporteur',
      front: {
        fr: 'Comment place-t-on le rapporteur pour mesurer un angle ?',
        es: '¿Cómo se coloca el transportador para medir un ángulo?',
      },
      back: {
        fr: 'Le centre sur le sommet, la ligne de zéro sur un côté.',
        es: 'El centro sobre el vértice y la línea de cero sobre un lado.',
      },
    },
    {
      id: 'supplementaires',
      front: {
        fr: 'Que sait-on de deux angles supplémentaires ?',
        es: '¿Qué se sabe de dos ángulos suplementarios?',
      },
      back: {
        fr: 'Leurs mesures font 180° ensemble.',
        es: 'Sus medidas suman 180°.',
      },
    },
    {
      id: 'opposes-par-le-sommet',
      front: {
        fr: 'Que sait-on de deux angles opposés par le sommet ?',
        es: '¿Qué se sabe de dos ángulos opuestos por el vértice?',
      },
      back: {
        fr: 'Ils ont la même mesure.',
        es: 'Tienen la misma medida.',
      },
    },
    {
      id: 'bissectrice',
      front: {
        fr: 'Que fait la bissectrice d’un angle ?',
        es: '¿Qué hace la bisectriz de un ángulo?',
      },
      back: {
        fr: 'Elle le partage en deux angles de même mesure.',
        es: 'Lo divide en dos ángulos de la misma medida.',
      },
    },
    {
      id: 'somme-triangle',
      front: {
        fr: 'Combien font les trois angles d’un triangle ensemble ?',
        es: '¿Cuánto suman los tres ángulos de un triángulo?',
      },
      back: '180°',
    },
    {
      id: 'equilateral',
      front: {
        fr: 'Combien mesure chaque angle d’un triangle équilatéral ?',
        es: '¿Cuánto mide cada ángulo de un triángulo equilátero?',
      },
      back: {
        fr: '60°, car 180 ÷ 3 = 60.',
        es: '60°, porque 180 ÷ 3 = 60.',
      },
    },
  ],
}
