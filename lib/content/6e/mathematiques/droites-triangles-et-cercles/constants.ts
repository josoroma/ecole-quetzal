import type { Lesson } from '@/lib/content/schema'

export const SIXIEME_MATHS_DROITES_TRIANGLES_ET_CERCLES: Lesson = {
  slug: 'droites-triangles-et-cercles',
  title: {
    fr: 'Droites, cercles et triangles : construire et justifier',
    es: 'Rectas, circunferencias y triángulos: construir y justificar',
  },
  summary: {
    fr: 'Tu connais déjà les droites perpendiculaires, les parallèles et le cercle. Tu vas écrire la géométrie avec ses signes, tracer une médiatrice, construire un triangle au compas et le symétrique d’un point.',
    es: 'Ya conoces las rectas perpendiculares, las paralelas y la circunferencia. Vas a escribir la geometría con sus signos, trazar una mediatriz, construir un triángulo con compás y el simétrico de un punto.',
  },
  minutes: 55,
  objectives: [
    {
      fr: 'Je sais lire et écrire [AB], (AB), [AB), AB, ⊥ et //.',
      es: 'Sé leer y escribir [AB], (AB), [AB), AB, ⊥ y //.',
    },
    {
      fr: 'Je sais décrire un cercle comme l’ensemble des points situés à une même distance du centre, et nommer un rayon, un diamètre, une corde.',
      es: 'Sé describir una circunferencia como el conjunto de los puntos situados a una misma distancia del centro, y nombrar un radio, un diámetro, una cuerda.',
    },
    {
      fr: 'Je sais tracer la médiatrice d’un segment et utiliser sa propriété pour justifier.',
      es: 'Sé trazar la mediatriz de un segmento y usar su propiedad para justificar.',
    },
    {
      fr: 'Je sais construire un triangle dont je connais les trois côtés, et trouver le centre de son cercle circonscrit.',
      es: 'Sé construir un triángulo del que conozco los tres lados y encontrar el centro de su circunferencia circunscrita.',
    },
    {
      fr: 'Je sais construire le symétrique d’un point par rapport à une droite et utiliser ce que la symétrie conserve.',
      es: 'Sé construir el simétrico de un punto con respecto a una recta y usar lo que la simetría conserva.',
    },
  ],
  programme: ['maths-cycle3-2025'],
  sections: [
    {
      id: 'notations',
      title: {
        fr: 'Lire et écrire les signes de la géométrie',
        es: 'Leer y escribir los signos de la geometría',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Sur une carte, une route relie deux villages, Azur et Brisa. Le morceau de route entre les deux villages a un début et une fin : on peut le mesurer. La route entière continue bien au-delà de chaque village.\n\nEn géométrie, des crochets et des parenthèses distinguent ces objets. Un **crochet** dit « je m’arrête à ce point ». Une **parenthèse** dit « je continue ».',
            es: 'En un mapa, una carretera une dos pueblos, Azur y Brisa. El tramo de carretera entre los dos pueblos tiene un principio y un final: se puede medir. La carretera entera sigue mucho más allá de cada pueblo.\n\nEn geometría, los corchetes y los paréntesis distinguen estos objetos. Un **corchete** dice «me detengo en este punto». Un **paréntesis** dice «sigo».',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Six écritures à connaître',
            es: 'Seis escrituras que hay que conocer',
          },
          headers: [
            { fr: 'Écriture', es: 'Escritura' },
            { fr: 'On lit', es: 'Se lee' },
            { fr: 'Ce que c’est', es: 'Lo que es' },
          ],
          rows: [
            [
              '(AB)',
              { fr: 'la droite AB', es: 'la recta AB' },
              {
                fr: 'elle passe par A et B, sans début ni fin',
                es: 'pasa por A y B, sin principio ni final',
              },
            ],
            [
              '[AB]',
              { fr: 'le segment AB', es: 'el segmento AB' },
              {
                fr: 'la partie de la droite entre A et B, extrémités comprises',
                es: 'la parte de la recta entre A y B, con los extremos incluidos',
              },
            ],
            [
              '[AB)',
              {
                fr: 'la demi-droite d’origine A passant par B',
                es: 'la semirrecta de origen A que pasa por B',
              },
              {
                fr: 'elle part de A, passe par B et continue',
                es: 'sale de A, pasa por B y sigue',
              },
            ],
            [
              'AB',
              { fr: 'la longueur AB', es: 'la longitud AB' },
              {
                fr: 'un nombre avec une unité : AB = 5 cm',
                es: 'un número con una unidad: AB = 5 cm',
              },
            ],
            [
              '(d) ⊥ (AB)',
              {
                fr: '(d) est perpendiculaire à (AB)',
                es: '(d) es perpendicular a (AB)',
              },
              {
                fr: 'les deux droites se coupent en formant un angle droit',
                es: 'las dos rectas se cortan formando un ángulo recto',
              },
            ],
            [
              '(d) // (AB)',
              {
                fr: '(d) est parallèle à (AB)',
                es: '(d) es paralela a (AB)',
              },
              {
                fr: 'les deux droites ne se coupent jamais, même prolongées',
                es: 'las dos rectas no se cortan nunca, aunque se prolonguen',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Une droite ne se mesure pas',
            es: 'Una recta no se mide',
          },
          body: {
            fr: 'Écrire « (AB) = 5 cm » est une erreur : une droite n’a pas de fin, donc pas de longueur. La longueur s’écrit sans crochets ni parenthèses : AB = 5 cm.',
            es: 'Escribir «(AB) = 5 cm» es un error: una recta no tiene final, así que no tiene longitud. La longitud se escribe sin corchetes ni paréntesis: AB = 5 cm.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'La **distance** entre deux points A et B est la longueur du segment [AB]. Le **milieu** de [AB] est le point du segment situé à la même distance de A et de B. Si I est le milieu de [AB], alors I est sur [AB] et IA = IB.\n\nSur une figure, on code deux longueurs égales par le même petit trait sur chaque segment.',
            es: 'La **distancia** entre dos puntos A y B es la longitud del segmento [AB]. El *milieu* (**punto medio**) de [AB] es el punto del segmento situado a la misma distancia de A y de B. Si I es el punto medio de [AB], entonces I está en [AB] e IA = IB.\n\nEn una figura, dos longitudes iguales se marcan con la misma rayita en cada segmento.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Le milieu I du segment [AB]',
            es: 'El punto medio I del segmento [AB]',
          },
          visual: {
            kind: 'number-line',
            min: 0,
            max: 6,
            step: 1,
            marks: [
              { value: 0, label: 'A' },
              { value: 3, label: 'I' },
              { value: 6, label: 'B' },
            ],
          },
          caption: {
            fr: 'AB = 6 cm. Le milieu I est à 3 cm de A et à 3 cm de B.',
            es: 'AB = 6 cm. El punto medio I está a 3 cm de A y a 3 cm de B.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-ecriture',
            kind: 'choice',
            prompt: {
              fr: 'Que désigne l’écriture AB, sans crochets ni parenthèses ?',
              es: '¿Qué designa la escritura AB, sin corchetes ni paréntesis?',
            },
            options: [
              {
                id: 'longueur',
                text: {
                  fr: 'La longueur du segment [AB]',
                  es: 'La longitud del segmento [AB]',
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
                id: 'segment',
                text: {
                  fr: 'Le segment d’extrémités A et B',
                  es: 'El segmento de extremos A y B',
                },
              },
              {
                id: 'demi-droite',
                text: {
                  fr: 'La demi-droite d’origine A',
                  es: 'La semirrecta de origen A',
                },
              },
            ],
            answer: 'longueur',
            hint: {
              fr: 'Pense à l’égalité AB = 5 cm.',
              es: 'Piensa en la igualdad AB = 5 cm.',
            },
            explanation: {
              fr: 'Sans crochets ni parenthèses, AB est un nombre : la longueur du segment [AB], avec son unité.',
              es: 'Sin corchetes ni paréntesis, AB es un número: la longitud del segmento [AB], con su unidad.',
            },
          },
        },
      ],
    },
    {
      id: 'cercle',
      title: {
        fr: 'Voir le cercle comme un ensemble de points',
        es: 'Ver la circunferencia como un conjunto de puntos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dans la cour, pose un plot. Demande à tes camarades de se placer chacun à exactement 3 pas du plot. Peu à peu, ils dessinent un rond autour de lui.\n\nLe **cercle** de centre O et de rayon 3 cm est l’ensemble de tous les points situés à 3 cm de O. Tu connais cette idée depuis le CM2. Elle sert maintenant à construire et à justifier.\n\nLes points situés à 3 cm de O **ou moins** forment le **disque** : le cercle et tout son intérieur.',
            es: 'En el patio, pon un cono. Pide a tus compañeros que se coloquen cada uno a exactamente 3 pasos del cono. Poco a poco dibujan una ronda a su alrededor.\n\nEl *cercle* (**circunferencia**) de centro O y radio 3 cm es el conjunto de todos los puntos situados a 3 cm de O. Conoces esta idea desde CM2. Ahora sirve para construir y para justificar.\n\nLos puntos situados a 3 cm de O **o menos** forman el *disque* (**círculo**): la circunferencia y todo su interior.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'Un **rayon** est un segment qui joint le centre à un point du cercle. Le mot désigne aussi sa longueur.',
              es: 'Un *rayon* (**radio**) es un segmento que une el centro con un punto de la circunferencia. La palabra designa también su longitud.',
            },
            {
              fr: 'Une **corde** est un segment qui joint deux points du cercle.',
              es: 'Una *corde* (**cuerda**) es un segmento que une dos puntos de la circunferencia.',
            },
            {
              fr: 'Un **diamètre** est une corde qui passe par le centre. Sa longueur est le double du rayon, et aucune corde n’est plus longue.',
              es: 'Un *diamètre* (**diámetro**) es una cuerda que pasa por el centro. Su longitud es el doble del radio, y ninguna cuerda es más larga.',
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Rayon, diamètre, corde',
            es: 'Radio, diámetro, cuerda',
          },
          lab: { id: 'shape-explorer', family: 'cercle' },
          caption: {
            fr: 'Déplace le point sur le cercle. Compare la longueur de la corde à celle du diamètre.',
            es: 'Mueve el punto sobre la circunferencia. Compara la longitud de la cuerda con la del diámetro.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-disque',
            kind: 'choice',
            prompt: {
              fr: 'Un cercle a pour centre O et pour rayon 5 cm. Le point M vérifie OM = 4 cm. Où est M ?',
              es: 'Una circunferencia tiene centro O y radio 5 cm. El punto M cumple OM = 4 cm. ¿Dónde está M?',
            },
            options: [
              {
                id: 'dedans',
                text: {
                  fr: 'Dans le disque, à l’intérieur du cercle',
                  es: 'En el círculo, dentro de la circunferencia',
                },
              },
              {
                id: 'sur',
                text: { fr: 'Sur le cercle', es: 'Sobre la circunferencia' },
              },
              {
                id: 'dehors',
                text: {
                  fr: 'À l’extérieur du disque',
                  es: 'Fuera del círculo',
                },
              },
            ],
            answer: 'dedans',
            hint: {
              fr: 'Compare la distance OM au rayon.',
              es: 'Compara la distancia OM con el radio.',
            },
            explanation: {
              fr: '4 cm est plus petit que le rayon : M est dans le disque, à l’intérieur du cercle. Les points du cercle sont à 5 cm exactement de O.',
              es: '4 cm es menor que el radio: M está en el círculo, dentro de la circunferencia. Los puntos de la circunferencia están a exactamente 5 cm de O.',
            },
          },
        },
      ],
    },
    {
      id: 'mediatrice',
      title: {
        fr: 'Tracer la médiatrice d’un segment et utiliser sa propriété',
        es: 'Trazar la mediatriz de un segmento y usar su propiedad',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Awa et Bao habitent deux maisons, A et B. Ils cherchent un endroit où se retrouver en marchant chacun la même distance. Le milieu du chemin convient. D’autres points conviennent aussi, plus loin du chemin.\n\nTous ces points sont alignés. Ils forment une droite : la **médiatrice** du segment [AB].',
            es: 'Awa y Bao viven en dos casas, A y B. Buscan un lugar donde encontrarse caminando cada uno la misma distancia. El punto medio del camino sirve. Otros puntos también sirven, más lejos del camino.\n\nTodos esos puntos están alineados. Forman una recta: la *médiatrice* (**mediatriz**) del segmento [AB].',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'La définition et la propriété',
            es: 'La definición y la propiedad',
          },
          body: {
            fr: 'La **médiatrice** d’un segment est la droite perpendiculaire à ce segment qui passe par son milieu.\n\n**Propriété.** Si un point est sur la médiatrice de [AB], alors il est à la même distance de A et de B. Et si un point est à la même distance de A et de B, alors il est sur la médiatrice de [AB].',
            es: 'La **mediatriz** de un segmento es la recta perpendicular a ese segmento que pasa por su punto medio.\n\n**Propiedad.** Si un punto está en la mediatriz de [AB], entonces está a la misma distancia de A y de B. Y si un punto está a la misma distancia de A y de B, entonces está en la mediatriz de [AB].',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Tracer la médiatrice de [AB] au compas',
            es: 'Trazar la mediatriz de [AB] con compás',
          },
          steps: [
            {
              text: {
                fr: 'Ouvre le compas à plus de la moitié de la longueur AB.',
                es: 'Abre el compás más de la mitad de la longitud AB.',
              },
            },
            {
              text: {
                fr: 'Pique la pointe sur A. Trace un arc de cercle au-dessus du segment et un autre au-dessous.',
                es: 'Pincha la punta en A. Traza un arco por encima del segmento y otro por debajo.',
              },
            },
            {
              text: {
                fr: 'Garde le même écartement. Pique sur B et trace deux arcs qui coupent les premiers. Nomme M et N les deux points d’intersection.',
                es: 'Mantén la misma abertura. Pincha en B y traza dos arcos que corten a los primeros. Llama M y N a los dos puntos de intersección.',
              },
            },
            {
              text: {
                fr: 'Trace la droite (MN) : c’est la **médiatrice** de [AB].',
                es: 'Traza la recta (MN): es la **mediatriz** de [AB].',
              },
            },
            {
              text: {
                fr: 'Pourquoi ? L’écartement du compas n’a pas changé, donc MA = MB et NA = NB. Les points M et N sont tous deux sur la médiatrice.',
                es: '¿Por qué? La abertura del compás no cambió, así que MA = MB y NA = NB. Los puntos M y N están los dos en la mediatriz.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'Écrire un raisonnement en trois temps',
            es: 'Escribir un razonamiento en tres tiempos',
          },
          body: {
            fr: 'En sixième, tu commences à **justifier** ce que tu affirmes. Un raisonnement court tient en trois temps.\n\n**Je sais que** P est sur la médiatrice de [AB]. **Or** tout point de la médiatrice d’un segment est à la même distance de ses extrémités. **Donc** PA = PB.',
            es: 'En *sixième* (primer año de colegio) empiezas a **justificar** lo que afirmas. Un razonamiento corto tiene tres tiempos, que en francés empiezan con *Je sais que*, *Or* y *Donc*.\n\n**Sé que** P está en la mediatriz de [AB]. **Ahora bien**, todo punto de la mediatriz de un segmento está a la misma distancia de sus extremos. **Por lo tanto**, PA = PB.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-mediatrice',
            kind: 'choice',
            prompt: {
              fr: 'Le point K vérifie KA = 7 cm et KB = 7 cm. Que peux-tu affirmer ?',
              es: 'El punto K cumple KA = 7 cm y KB = 7 cm. ¿Qué puedes afirmar?',
            },
            options: [
              {
                id: 'mediatrice',
                text: {
                  fr: 'K est sur la médiatrice de [AB].',
                  es: 'K está en la mediatriz de [AB].',
                },
              },
              {
                id: 'milieu',
                text: {
                  fr: 'K est le milieu de [AB].',
                  es: 'K es el punto medio de [AB].',
                },
              },
              {
                id: 'droite',
                text: {
                  fr: 'K est sur la droite (AB).',
                  es: 'K está en la recta (AB).',
                },
              },
            ],
            answer: 'mediatrice',
            hint: {
              fr: 'K est à la même distance de A et de B. Relis la propriété.',
              es: 'K está a la misma distancia de A y de B. Vuelve a leer la propiedad.',
            },
            explanation: {
              fr: 'K est à la même distance de A et de B : il est sur la médiatrice de [AB]. Il serait le milieu seulement s’il était aussi sur le segment [AB].',
              es: 'K está a la misma distancia de A y de B: está en la mediatriz de [AB]. Sería el punto medio solo si estuviera también en el segmento [AB].',
            },
          },
        },
      ],
    },
    {
      id: 'triangle-au-compas',
      title: {
        fr: 'Construire un triangle dont on connaît les trois côtés',
        es: 'Construir un triángulo conociendo sus tres lados',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Tu veux tracer un triangle ABC avec AB = 6 cm, AC = 4 cm et BC = 5 cm. Le point C doit respecter deux distances à la fois : 4 cm de A et 5 cm de B. Le compas trouve ce point, car un cercle rassemble tous les points situés à une même distance de son centre.\n\nTrois longueurs ne donnent pas toujours un triangle. Avec AB = 6 cm, AC = 2 cm et BC = 3 cm, les deux arcs ne se coupent pas : 2 + 3 = 5, et 5 est plus petit que 6. Les deux plus petits côtés réunis doivent être plus longs que le plus grand.',
            es: 'Quieres trazar un triángulo ABC con AB = 6 cm, AC = 4 cm y BC = 5 cm. El punto C debe respetar dos distancias a la vez: 4 cm de A y 5 cm de B. El compás encuentra ese punto, porque una circunferencia reúne todos los puntos situados a una misma distancia de su centro.\n\nTres longitudes no siempre forman un triángulo. Con AB = 6 cm, AC = 2 cm y BC = 3 cm, los dos arcos no se cortan: 2 + 3 = 5, y 5 es menor que 6. Los dos lados más cortos juntos deben ser más largos que el lado más largo.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Construire le triangle ABC',
            es: 'Construir el triángulo ABC',
          },
          steps: [
            {
              text: {
                fr: 'Trace à la règle le segment [AB] de 6 cm.',
                es: 'Traza con la regla el segmento [AB] de 6 cm.',
              },
            },
            {
              text: {
                fr: 'C est à 4 cm de A : il est sur le cercle de centre A et de rayon 4 cm. Trace un arc de ce cercle.',
                es: 'C está a 4 cm de A: está en la circunferencia de centro A y radio 4 cm. Traza un arco de esa circunferencia.',
              },
            },
            {
              text: {
                fr: 'C est à 5 cm de B : il est aussi sur le cercle de centre B et de rayon 5 cm. Trace un arc qui coupe le premier.',
                es: 'C está a 5 cm de B: está también en la circunferencia de centro B y radio 5 cm. Traza un arco que corte al primero.',
              },
            },
            {
              text: {
                fr: 'Le point où les deux arcs se coupent est à la bonne distance de A et de B : c’est C. Trace [AC] et [BC].',
                es: 'El punto donde se cortan los dos arcos está a la distancia correcta de A y de B: es C. Traza [AC] y [BC].',
              },
              visual: { kind: 'polygon', shape: 'triangle-quelconque' },
            },
            {
              text: {
                fr: 'Vérifie à la règle : AC = 4 cm et BC = 5 cm. Laisse les arcs visibles, ils montrent ta méthode.',
                es: 'Comprueba con la regla: AC = 4 cm y BC = 5 cm. Deja los arcos visibles: muestran tu método.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'exemple',
          title: {
            fr: 'Triangle équilatéral, triangle isocèle',
            es: 'Triángulo equilátero, triángulo isósceles',
          },
          body: {
            fr: 'Pour un triangle équilatéral de côté 5 cm, le compas reste ouvert à 5 cm. Trace [AB], puis un arc de centre A et un arc de centre B.\n\nPour un triangle isocèle, les deux arcs ont le même rayon, mais ce rayon peut être différent de AB.',
            es: 'Para un triángulo equilátero de lado 5 cm, el compás queda abierto a 5 cm. Traza [AB] y luego un arco de centro A y un arco de centro B.\n\nPara un triángulo isósceles, los dos arcos tienen el mismo radio, pero ese radio puede ser diferente de AB.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Reconnais le triangle que tu fabriques',
            es: 'Reconoce el triángulo que fabricas',
          },
          lab: { id: 'shape-explorer', family: 'triangles' },
          caption: {
            fr: 'Déplace les trois sommets. Le laboratoire nomme le triangle et marque les côtés égaux et l’angle droit.',
            es: 'Mueve los tres vértices. El laboratorio nombra el triángulo y marca los lados iguales y el ángulo recto.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-arc',
            kind: 'choice',
            prompt: {
              fr: 'Tu construis un triangle DEF avec DE = 8 cm, DF = 3 cm et EF = 7 cm. Le segment [DE] est tracé. Quel arc traces-tu en piquant le compas sur D ?',
              es: 'Construyes un triángulo DEF con DE = 8 cm, DF = 3 cm y EF = 7 cm. El segmento [DE] ya está trazado. ¿Qué arco trazas pinchando el compás en D?',
            },
            options: [
              {
                id: 'a',
                text: {
                  fr: 'Un arc de rayon 3 cm',
                  es: 'Un arco de radio 3 cm',
                },
              },
              {
                id: 'b',
                text: {
                  fr: 'Un arc de rayon 7 cm',
                  es: 'Un arco de radio 7 cm',
                },
              },
              {
                id: 'c',
                text: {
                  fr: 'Un arc de rayon 8 cm',
                  es: 'Un arco de radio 8 cm',
                },
              },
            ],
            answer: 'a',
            hint: {
              fr: 'À quelle distance de D se trouve le point F ?',
              es: '¿A qué distancia de D está el punto F?',
            },
            explanation: {
              fr: 'DF = 3 cm : le point F est à 3 cm de D. On pique donc sur D avec un écartement de 3 cm. L’arc de rayon 7 cm se trace depuis E.',
              es: 'DF = 3 cm: el punto F está a 3 cm de D. Por eso se pincha en D con una abertura de 3 cm. El arco de radio 7 cm se traza desde E.',
            },
          },
        },
      ],
    },
    {
      id: 'cercle-circonscrit',
      title: {
        fr: 'Trouver le cercle qui passe par les trois sommets',
        es: 'Encontrar la circunferencia que pasa por los tres vértices',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Trois amies habitent en A, B et C, trois points qui ne sont pas alignés. Elles cherchent un lieu de rendez-vous à la même distance des trois maisons. Les médiatrices donnent ce point.',
            es: 'Tres amigas viven en A, B y C, tres puntos que no están alineados. Buscan un lugar de encuentro a la misma distancia de las tres casas. Las mediatrices dan ese punto.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Un raisonnement avec deux médiatrices',
            es: 'Un razonamiento con dos mediatrices',
          },
          steps: [
            {
              text: {
                fr: 'Trace la médiatrice de [AB] et celle de [BC]. Elles se coupent en un point O.',
                es: 'Traza la mediatriz de [AB] y la de [BC]. Se cortan en un punto O.',
              },
            },
            {
              text: {
                fr: 'O est sur la médiatrice de [AB], donc OA = OB.',
                es: 'O está en la mediatriz de [AB], así que OA = OB.',
              },
            },
            {
              text: {
                fr: 'O est sur la médiatrice de [BC], donc OB = OC.',
                es: 'O está en la mediatriz de [BC], así que OB = OC.',
              },
            },
            {
              text: {
                fr: 'Les trois longueurs sont égales : OA = OB = OC. Le cercle de centre O qui passe par A passe aussi par B et par C.',
                es: 'Las tres longitudes son iguales: OA = OB = OC. La circunferencia de centro O que pasa por A pasa también por B y por C.',
              },
            },
            {
              text: {
                fr: 'Comme OA = OC, le point O est aussi sur la médiatrice de [AC]. Les trois médiatrices se coupent en O.',
                es: 'Como OA = OC, el punto O está también en la mediatriz de [AC]. Las tres mediatrices se cortan en O.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Le cercle circonscrit',
            es: 'La circunferencia circunscrita',
          },
          body: {
            fr: 'Le **cercle circonscrit** à un triangle est le cercle qui passe par ses trois sommets. Son centre est le point où se coupent les médiatrices des trois côtés.',
            es: 'El *cercle circonscrit* (**circunferencia circunscrita**) a un triángulo es la circunferencia que pasa por sus tres vértices. Su centro es el punto donde se cortan las mediatrices de los tres lados.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-circonscrit',
            kind: 'truefalse',
            prompt: {
              fr: 'Le centre du cercle circonscrit à un triangle est à la même distance des trois sommets.',
              es: 'El centro de la circunferencia circunscrita a un triángulo está a la misma distancia de los tres vértices.',
            },
            answer: true,
            hint: {
              fr: 'Ce centre est sur les trois médiatrices.',
              es: 'Ese centro está en las tres mediatrices.',
            },
            explanation: {
              fr: 'Vrai. Il est sur les trois médiatrices, donc à la même distance de A, de B et de C. Cette distance est le rayon du cercle.',
              es: 'Verdadero. Está en las tres mediatrices, así que está a la misma distancia de A, de B y de C. Esa distancia es el radio de la circunferencia.',
            },
          },
        },
      ],
    },
    {
      id: 'symetrie',
      title: {
        fr: 'Construire le symétrique d’un point par rapport à une droite',
        es: 'Construir el simétrico de un punto con respecto a una recta',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'En CM2, tu complétais une figure symétrique sur un quadrillage, en comptant les carreaux de chaque côté de l’axe. Sur une feuille blanche, il n’y a plus de carreaux. La médiatrice les remplace.\n\nPlie une feuille le long d’une droite (d), puis perce-la avec la pointe du compas. En dépliant, tu vois deux trous, M et M′. La droite (d) coupe le segment [MM′] en son milieu, à angle droit.',
            es: 'En CM2 completabas una figura simétrica en una cuadrícula, contando los cuadros a cada lado del eje. En una hoja blanca ya no hay cuadros. La mediatriz los reemplaza.\n\nDobla una hoja a lo largo de una recta (d) y luego perfórala con la punta del compás. Al desdoblarla ves dos agujeros, M y M′. La recta (d) corta el segmento [MM′] en su punto medio, en ángulo recto.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Le symétrique d’un point',
            es: 'El simétrico de un punto',
          },
          body: {
            fr: 'Le point M′ est le **symétrique** de M par rapport à la droite (d) quand (d) est la médiatrice du segment [MM′]. Un point situé sur (d) est son propre symétrique.',
            es: 'El punto M′ es el *symétrique* (**simétrico**) de M con respecto a la recta (d) cuando (d) es la mediatriz del segmento [MM′]. Un punto situado en (d) es su propio simétrico.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Construire M′ à l’équerre et au compas',
            es: 'Construir M′ con escuadra y compás',
          },
          steps: [
            {
              text: {
                fr: 'Pose l’équerre contre la droite (d). Trace la perpendiculaire à (d) qui passe par M. Elle coupe (d) en H.',
                es: 'Apoya la escuadra contra la recta (d). Traza la perpendicular a (d) que pasa por M. Corta a (d) en H.',
              },
            },
            {
              text: {
                fr: 'Pique le compas sur H et prends l’écartement HM.',
                es: 'Pincha el compás en H y toma la abertura HM.',
              },
            },
            {
              text: {
                fr: 'Reporte cette longueur de l’autre côté de (d), sur la perpendiculaire. Tu obtiens M′, avec HM′ = HM.',
                es: 'Lleva esa longitud al otro lado de (d), sobre la perpendicular. Obtienes M′, con HM′ = HM.',
              },
            },
            {
              text: {
                fr: 'Code la figure : l’angle droit en H et le même petit trait sur [HM] et [HM′].',
                es: 'Marca la figura: el ángulo recto en H y la misma rayita en [HM] y [HM′].',
              },
            },
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Une figure et sa symétrique se superposent quand on plie le long de l’axe. La symétrie axiale conserve donc quatre choses.',
            es: 'Una figura y su simétrica se superponen cuando se dobla a lo largo del eje. Por eso la simetría axial conserva cuatro cosas.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'Les **longueurs** : le symétrique d’un segment est un segment de même longueur.',
              es: 'Las **longitudes**: el simétrico de un segmento es un segmento de la misma longitud.',
            },
            {
              fr: 'Les **mesures des angles** : un angle de 40° a pour symétrique un angle de 40°.',
              es: 'Las **medidas de los ángulos**: el simétrico de un ángulo de 40° es un ángulo de 40°.',
            },
            {
              fr: 'L’**alignement** : trois points alignés ont des symétriques alignés.',
              es: 'La **alineación**: tres puntos alineados tienen simétricos alineados.',
            },
            {
              fr: 'Les **aires** : une figure et sa symétrique ont la même aire.',
              es: 'Las **áreas**: una figura y su simétrica tienen la misma área.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Peu de points à construire',
            es: 'Pocos puntos que construir',
          },
          body: {
            fr: 'Pour le symétrique d’un segment, construis le symétrique de ses deux extrémités, puis relie-les. Pour un cercle, construis le symétrique du centre et garde le même rayon.',
            es: 'Para el simétrico de un segmento, construye el simétrico de sus dos extremos y luego únelos. Para una circunferencia, construye el simétrico del centro y conserva el mismo radio.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Complète la figure par symétrie',
            es: 'Completa la figura por simetría',
          },
          lab: { id: 'symmetry', axis: 'oblique' },
          caption: {
            fr: 'L’axe est penché. Pour chaque case coloriée, cherche la case d’en face, à la même distance de l’axe.',
            es: 'El eje está inclinado. Para cada casilla coloreada, busca la casilla de enfrente, a la misma distancia del eje.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-symetrie',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Le segment [AB] mesure 4,2 cm. On trace son symétrique [A′B′] par rapport à une droite. Combien mesure [A′B′] ?',
              es: 'El segmento [AB] mide 4,2 cm. Se traza su simétrico [A′B′] con respecto a una recta. ¿Cuánto mide [A′B′]?',
            },
            answers: ['4,2'],
            suffix: 'cm',
            hint: {
              fr: 'Que devient une longueur dans une symétrie axiale ?',
              es: '¿Qué pasa con una longitud en una simetría axial?',
            },
            explanation: {
              fr: 'La symétrie axiale conserve les longueurs : A′B′ = AB = 4,2 cm.',
              es: 'La simetría axial conserva las longitudes: A′B′ = AB = 4,2 cm.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: '[AB] est un segment, (AB) une droite, [AB) une demi-droite et AB une longueur.',
      es: '[AB] es un segmento, (AB) una recta, [AB) una semirrecta y AB una longitud.',
    },
    {
      fr: 'Le **cercle** de centre O et de rayon 3 cm est l’ensemble des points situés à 3 cm de O.',
      es: 'La **circunferencia** de centro O y radio 3 cm es el conjunto de los puntos situados a 3 cm de O.',
    },
    {
      fr: 'La **médiatrice** d’un segment est perpendiculaire à ce segment et passe par son milieu. Ses points sont à la même distance des deux extrémités.',
      es: 'La **mediatriz** de un segmento es perpendicular a ese segmento y pasa por su punto medio. Sus puntos están a la misma distancia de los dos extremos.',
    },
    {
      fr: 'Pour construire un triangle dont on connaît les trois côtés, on trace un côté, puis **deux arcs de cercle**.',
      es: 'Para construir un triángulo del que se conocen los tres lados, se traza un lado y luego **dos arcos de circunferencia**.',
    },
    {
      fr: 'Les médiatrices des côtés d’un triangle se coupent au centre de son **cercle circonscrit**.',
      es: 'Las mediatrices de los lados de un triángulo se cortan en el centro de su **circunferencia circunscrita**.',
    },
    {
      fr: 'M′ est le **symétrique** de M par rapport à (d) quand (d) est la médiatrice de [MM′]. La symétrie conserve les longueurs, les angles et les aires.',
      es: 'M′ es el **simétrico** de M con respecto a (d) cuando (d) es la mediatriz de [MM′]. La simetría conserva las longitudes, los ángulos y las áreas.',
    },
  ],
  terms: [
    {
      term: { fr: 'milieu', es: 'milieu (punto medio)' },
      definition: {
        fr: 'Le point d’un segment situé à la même distance de ses deux extrémités.',
        es: 'El punto de un segmento situado a la misma distancia de sus dos extremos.',
      },
    },
    {
      term: { fr: 'cercle', es: 'cercle (circunferencia)' },
      definition: {
        fr: 'L’ensemble des points situés à une même distance d’un point appelé centre.',
        es: 'El conjunto de los puntos situados a una misma distancia de un punto llamado centro.',
      },
    },
    {
      term: { fr: 'rayon', es: 'rayon (radio)' },
      definition: {
        fr: 'Un segment qui joint le centre à un point du cercle, ou sa longueur.',
        es: 'Un segmento que une el centro con un punto de la circunferencia, o su longitud.',
      },
    },
    {
      term: { fr: 'diamètre', es: 'diamètre (diámetro)' },
      definition: {
        fr: 'Une corde qui passe par le centre. Sa longueur est le double du rayon.',
        es: 'Una cuerda que pasa por el centro. Su longitud es el doble del radio.',
      },
    },
    {
      term: { fr: 'corde', es: 'corde (cuerda)' },
      definition: {
        fr: 'Un segment qui joint deux points d’un cercle.',
        es: 'Un segmento que une dos puntos de una circunferencia.',
      },
    },
    {
      term: { fr: 'médiatrice', es: 'médiatrice (mediatriz)' },
      definition: {
        fr: 'La droite perpendiculaire à un segment qui passe par son milieu.',
        es: 'La recta perpendicular a un segmento que pasa por su punto medio.',
      },
    },
    {
      term: {
        fr: 'cercle circonscrit',
        es: 'cercle circonscrit (circunferencia circunscrita)',
      },
      definition: {
        fr: 'Le cercle qui passe par les trois sommets d’un triangle.',
        es: 'La circunferencia que pasa por los tres vértices de un triángulo.',
      },
    },
    {
      term: { fr: 'symétrique', es: 'symétrique (simétrico)' },
      definition: {
        fr: 'Le point que l’on obtient de l’autre côté d’un axe, à la même distance, comme après un pliage.',
        es: 'El punto que se obtiene al otro lado de un eje, a la misma distancia, como después de doblar la hoja.',
      },
    },
  ],
  practice: [
    {
      id: 'signes',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque écriture à ce qu’elle désigne.',
        es: 'Une cada escritura con lo que designa.',
      },
      pairs: [
        {
          id: 'droite',
          left: '(EF)',
          right: { fr: 'une droite', es: 'una recta' },
        },
        {
          id: 'segment',
          left: '[EF]',
          right: { fr: 'un segment', es: 'un segmento' },
        },
        {
          id: 'demi-droite',
          left: '[EF)',
          right: {
            fr: 'une demi-droite d’origine E',
            es: 'una semirrecta de origen E',
          },
        },
        {
          id: 'longueur',
          left: 'EF',
          right: { fr: 'une longueur', es: 'una longitud' },
        },
      ],
      hint: {
        fr: 'Un crochet arrête, une parenthèse continue.',
        es: 'Un corchete detiene, un paréntesis sigue.',
      },
      explanation: {
        fr: 'Deux parenthèses : la droite continue des deux côtés. Deux crochets : le segment s’arrête en E et en F. Un crochet puis une parenthèse : la demi-droite part de E. Sans rien : la longueur.',
        es: 'Dos paréntesis: la recta sigue por los dos lados. Dos corchetes: el segmento se detiene en E y en F. Un corchete y luego un paréntesis: la semirrecta sale de E. Sin nada: la longitud.',
      },
    },
    {
      id: 'perpendiculaire-parallele',
      kind: 'cloze',
      prompt: {
        fr: 'Lis les deux signes.',
        es: 'Lee los dos signos.',
      },
      text: {
        fr: '(d) ⊥ (AB) se lit : la droite (d) est {1} à la droite (AB). (EF) // (GH) se lit : la droite (EF) est {2} à la droite (GH).',
        es: '(d) ⊥ (AB) se lee: la recta (d) es {1} a la recta (AB). (EF) // (GH) se lee: la recta (EF) es {2} a la recta (GH).',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'perpendiculaire', es: 'perpendicular' },
            { fr: 'parallèle', es: 'paralela' },
            { fr: 'égale', es: 'igual' },
          ],
          answer: 0,
        },
        {
          id: '2',
          options: [
            { fr: 'perpendiculaire', es: 'perpendicular' },
            { fr: 'parallèle', es: 'paralela' },
            { fr: 'égale', es: 'igual' },
          ],
          answer: 1,
        },
      ],
      hint: {
        fr: 'Le signe ⊥ dessine un angle droit. Le signe // dessine deux traits qui ne se touchent pas.',
        es: 'El signo ⊥ dibuja un ángulo recto. El signo // dibuja dos trazos que no se tocan.',
      },
      explanation: {
        fr: '⊥ se lit « est perpendiculaire à » : les droites se coupent à angle droit. // se lit « est parallèle à » : les droites ne se coupent jamais.',
        es: '⊥ se lee «es perpendicular a»: las rectas se cortan en ángulo recto. // se lee «es paralela a»: las rectas no se cortan nunca.',
      },
    },
    {
      id: 'milieu',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'I est le milieu du segment [AB] et AB = 9 cm. Combien mesure AI ?',
        es: 'I es el punto medio del segmento [AB] y AB = 9 cm. ¿Cuánto mide AI?',
      },
      answers: ['4,5'],
      suffix: 'cm',
      hint: {
        fr: 'Le milieu partage le segment en deux longueurs égales.',
        es: 'El punto medio divide el segmento en dos longitudes iguales.',
      },
      explanation: {
        fr: 'IA = IB, donc AI est la moitié de AB : 9 ÷ 2 = 4,5 cm.',
        es: 'IA = IB, así que AI es la mitad de AB: 9 ÷ 2 = 4,5 cm.',
      },
    },
    {
      id: 'ou-est-le-point',
      kind: 'classify',
      prompt: {
        fr: 'Un cercle a pour centre O et pour rayon 3 cm. Range chaque point selon sa distance à O.',
        es: 'Una circunferencia tiene centro O y radio 3 cm. Coloca cada punto según su distancia a O.',
      },
      categories: [
        {
          id: 'sur',
          label: { fr: 'Sur le cercle', es: 'Sobre la circunferencia' },
        },
        {
          id: 'dedans',
          label: {
            fr: 'À l’intérieur du cercle',
            es: 'Dentro de la circunferencia',
          },
        },
        {
          id: 'dehors',
          label: {
            fr: 'À l’extérieur du cercle',
            es: 'Fuera de la circunferencia',
          },
        },
      ],
      items: [
        { id: 'a', text: 'OA = 3 cm', category: 'sur' },
        { id: 'b', text: 'OB = 2 cm', category: 'dedans' },
        { id: 'c', text: 'OC = 3,5 cm', category: 'dehors' },
        { id: 'd', text: 'OD = 0,5 cm', category: 'dedans' },
        { id: 'e', text: 'OE = 30 mm', category: 'sur' },
        { id: 'f', text: 'OF = 6 cm', category: 'dehors' },
      ],
      hint: {
        fr: 'Compare chaque distance au rayon, dans la même unité.',
        es: 'Compara cada distancia con el radio, en la misma unidad.',
      },
      explanation: {
        fr: 'À 3 cm exactement, le point est sur le cercle : c’est le cas de A et de E, car 30 mm = 3 cm. Plus près, il est à l’intérieur. Plus loin, à l’extérieur : 6 cm est le diamètre, pas le rayon.',
        es: 'A exactamente 3 cm, el punto está sobre la circunferencia: es el caso de A y de E, porque 30 mm = 3 cm. Más cerca, está dentro. Más lejos, fuera: 6 cm es el diámetro, no el radio.',
      },
    },
    {
      id: 'cordes',
      kind: 'truefalse',
      prompt: {
        fr: 'Dans un cercle, toutes les cordes ont la même longueur.',
        es: 'En una circunferencia, todas las cuerdas tienen la misma longitud.',
      },
      answer: false,
      hint: {
        fr: 'Imagine une corde entre deux points très proches l’un de l’autre.',
        es: 'Imagina una cuerda entre dos puntos muy cercanos entre sí.',
      },
      explanation: {
        fr: 'Faux. Une corde joint deux points du cercle : elle peut être très courte. La plus longue passe par le centre, c’est un diamètre.',
        es: 'Falso. Una cuerda une dos puntos de la circunferencia: puede ser muy corta. La más larga pasa por el centro y es un diámetro.',
      },
    },
    {
      id: 'mediatrice-vrai',
      kind: 'multi',
      prompt: {
        fr: '(d) est la médiatrice du segment [AB]. Quelles phrases sont vraies ?',
        es: '(d) es la mediatriz del segmento [AB]. ¿Qué frases son verdaderas?',
      },
      options: [
        { id: 'a', text: '(d) ⊥ (AB)' },
        {
          id: 'b',
          text: {
            fr: '(d) passe par le milieu de [AB].',
            es: '(d) pasa por el punto medio de [AB].',
          },
        },
        { id: 'c', text: '(d) // (AB)' },
        {
          id: 'd',
          text: {
            fr: 'Tout point de (d) est à la même distance de A et de B.',
            es: 'Todo punto de (d) está a la misma distancia de A y de B.',
          },
        },
        {
          id: 'e',
          text: { fr: '(d) passe par A.', es: '(d) pasa por A.' },
        },
      ],
      answers: ['a', 'b', 'd'],
      hint: {
        fr: 'Relis la définition, puis la propriété.',
        es: 'Vuelve a leer la definición y luego la propiedad.',
      },
      explanation: {
        fr: 'La médiatrice est perpendiculaire au segment et passe par son milieu : c’est la définition. Ses points sont à la même distance de A et de B : c’est la propriété. Elle coupe (AB), donc elle ne lui est pas parallèle, et elle ne passe pas par A.',
        es: 'La mediatriz es perpendicular al segmento y pasa por su punto medio: es la definición. Sus puntos están a la misma distancia de A y de B: es la propiedad. Corta a (AB), así que no es paralela a ella, y no pasa por A.',
      },
    },
    {
      id: 'mediatrice-distance',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'M est un point de la médiatrice de [AB]. MA = 6,5 cm. Combien mesure MB ?',
        es: 'M es un punto de la mediatriz de [AB]. MA = 6,5 cm. ¿Cuánto mide MB?',
      },
      answers: ['6,5'],
      suffix: 'cm',
      hint: {
        fr: 'Que sait-on d’un point de la médiatrice d’un segment ?',
        es: '¿Qué se sabe de un punto de la mediatriz de un segmento?',
      },
      explanation: {
        fr: 'Je sais que M est sur la médiatrice de [AB]. Or tout point de la médiatrice est à la même distance de A et de B. Donc MB = MA = 6,5 cm.',
        es: 'Sé que M está en la mediatriz de [AB]. Ahora bien, todo punto de la mediatriz está a la misma distancia de A y de B. Por lo tanto, MB = MA = 6,5 cm.',
      },
    },
    {
      id: 'tracer-mediatrice',
      kind: 'order',
      prompt: {
        fr: 'Remets dans l’ordre le tracé de la médiatrice de [AB] au compas.',
        es: 'Ordena el trazado de la mediatriz de [AB] con compás.',
      },
      items: [
        {
          id: 'ouvrir',
          text: {
            fr: 'Ouvrir le compas à plus de la moitié de AB.',
            es: 'Abrir el compás más de la mitad de AB.',
          },
        },
        {
          id: 'arcs-a',
          text: {
            fr: 'Piquer sur A et tracer un arc de chaque côté du segment.',
            es: 'Pinchar en A y trazar un arco a cada lado del segmento.',
          },
        },
        {
          id: 'arcs-b',
          text: {
            fr: 'Garder l’écartement, piquer sur B et tracer deux arcs qui coupent les premiers.',
            es: 'Mantener la abertura, pinchar en B y trazar dos arcos que corten a los primeros.',
          },
        },
        {
          id: 'droite',
          text: {
            fr: 'Tracer la droite qui passe par les deux points d’intersection.',
            es: 'Trazar la recta que pasa por los dos puntos de intersección.',
          },
        },
      ],
      hint: {
        fr: 'Les arcs de B doivent couper des arcs déjà tracés.',
        es: 'Los arcos de B deben cortar arcos ya trazados.',
      },
      explanation: {
        fr: 'On règle le compas, on trace les arcs de centre A, puis ceux de centre B avec le même écartement. La droite qui joint les deux croisements est la médiatrice.',
        es: 'Se ajusta el compás, se trazan los arcos de centro A y luego los de centro B con la misma abertura. La recta que une los dos cruces es la mediatriz.',
      },
    },
    {
      id: 'sommet-du-triangle',
      kind: 'choice',
      prompt: {
        fr: 'Pour construire le triangle ABC avec AB = 7 cm, AC = 5 cm et BC = 4 cm, tu as tracé [AB]. Où se trouve C ?',
        es: 'Para construir el triángulo ABC con AB = 7 cm, AC = 5 cm y BC = 4 cm, ya trazaste [AB]. ¿Dónde está C?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Sur le cercle de centre A et de rayon 5 cm, et sur le cercle de centre B et de rayon 4 cm.',
            es: 'En la circunferencia de centro A y radio 5 cm, y en la circunferencia de centro B y radio 4 cm.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Sur le cercle de centre A et de rayon 4 cm, et sur le cercle de centre B et de rayon 5 cm.',
            es: 'En la circunferencia de centro A y radio 4 cm, y en la circunferencia de centro B y radio 5 cm.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Sur la médiatrice de [AB].',
            es: 'En la mediatriz de [AB].',
          },
        },
        {
          id: 'd',
          text: { fr: 'Au milieu de [AB].', es: 'En el punto medio de [AB].' },
        },
      ],
      answer: 'a',
      hint: {
        fr: 'AC est la distance de A à C. BC est la distance de B à C.',
        es: 'AC es la distancia de A a C. BC es la distancia de B a C.',
      },
      explanation: {
        fr: 'AC = 5 cm : C est à 5 cm de A. BC = 4 cm : C est à 4 cm de B. C est donc au croisement de ces deux cercles. Il n’est pas sur la médiatrice, puisque AC et BC sont différents.',
        es: 'AC = 5 cm: C está a 5 cm de A. BC = 4 cm: C está a 4 cm de B. Por eso C está en el cruce de esas dos circunferencias. No está en la mediatriz, porque AC y BC son diferentes.',
      },
    },
    {
      id: 'axe-et-mediatrice',
      kind: 'choice',
      prompt: {
        fr: 'M′ est le symétrique de M par rapport à la droite (d), et M n’est pas sur (d). Que peux-tu dire de (d) ?',
        es: 'M′ es el simétrico de M con respecto a la recta (d), y M no está en (d). ¿Qué puedes decir de (d)?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: '(d) est la médiatrice de [MM′].',
            es: '(d) es la mediatriz de [MM′].',
          },
        },
        {
          id: 'b',
          text: {
            fr: '(d) est parallèle à (MM′).',
            es: '(d) es paralela a (MM′).',
          },
        },
        {
          id: 'c',
          text: {
            fr: '(d) passe par M et par M′.',
            es: '(d) pasa por M y por M′.',
          },
        },
      ],
      answer: 'a',
      hint: {
        fr: 'Pense au pliage : où passe le pli par rapport aux deux trous ?',
        es: 'Piensa en el doblez: ¿por dónde pasa con respecto a los dos agujeros?',
      },
      explanation: {
        fr: 'C’est la définition : (d) coupe [MM′] en son milieu et à angle droit. (d) est la médiatrice de [MM′].',
        es: 'Es la definición: (d) corta [MM′] en su punto medio y en ángulo recto. (d) es la mediatriz de [MM′].',
      },
    },
    {
      id: 'probleme-puits',
      kind: 'choice',
      prompt: {
        fr: 'Deux villages, A et B, veulent creuser un puits à la même distance de chacun. Où peuvent-ils le creuser ?',
        es: 'Dos pueblos, A y B, quieren cavar un pozo a la misma distancia de cada uno. ¿Dónde pueden cavarlo?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'N’importe où sur la médiatrice de [AB].',
            es: 'En cualquier lugar de la mediatriz de [AB].',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Seulement au milieu de [AB].',
            es: 'Solo en el punto medio de [AB].',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'N’importe où sur la droite (AB).',
            es: 'En cualquier lugar de la recta (AB).',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'N’importe où sur le cercle de centre A qui passe par B.',
            es: 'En cualquier lugar de la circunferencia de centro A que pasa por B.',
          },
        },
      ],
      answer: 'a',
      hint: {
        fr: 'Quels sont tous les points situés à la même distance de A et de B ?',
        es: '¿Cuáles son todos los puntos situados a la misma distancia de A y de B?',
      },
      explanation: {
        fr: 'Les points à la même distance de A et de B sont exactement ceux de la médiatrice de [AB]. Le milieu en fait partie, mais il n’est pas le seul.',
        es: 'Los puntos que están a la misma distancia de A y de B son exactamente los de la mediatriz de [AB]. El punto medio es uno de ellos, pero no es el único.',
      },
    },
    {
      id: 'probleme-antenne',
      kind: 'choice',
      prompt: {
        fr: 'Trois maisons A, B et C ne sont pas alignées. On installe une antenne à la même distance des trois. Quel point faut-il choisir ?',
        es: 'Tres casas A, B y C no están alineadas. Se instala una antena a la misma distancia de las tres. ¿Qué punto hay que elegir?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Le centre du cercle circonscrit au triangle ABC.',
            es: 'El centro de la circunferencia circunscrita al triángulo ABC.',
          },
        },
        {
          id: 'b',
          text: { fr: 'Le milieu de [AB].', es: 'El punto medio de [AB].' },
        },
        {
          id: 'c',
          text: {
            fr: 'N’importe quel point de la médiatrice de [AB].',
            es: 'Cualquier punto de la mediatriz de [AB].',
          },
        },
        {
          id: 'd',
          text: { fr: 'Le sommet C.', es: 'El vértice C.' },
        },
      ],
      answer: 'a',
      hint: {
        fr: 'Le point doit être sur la médiatrice de [AB] et aussi sur celle de [BC].',
        es: 'El punto debe estar en la mediatriz de [AB] y también en la de [BC].',
      },
      explanation: {
        fr: 'Un point de la médiatrice de [AB] est à la même distance de A et de B, mais pas forcément de C. Le seul point à la même distance des trois est le croisement des médiatrices : le centre du cercle circonscrit.',
        es: 'Un punto de la mediatriz de [AB] está a la misma distancia de A y de B, pero no necesariamente de C. El único punto a la misma distancia de las tres es el cruce de las mediatrices: el centro de la circunferencia circunscrita.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-segment',
      kind: 'choice',
      prompt: {
        fr: 'Quelle écriture désigne le segment d’extrémités E et F ?',
        es: '¿Qué escritura designa el segmento de extremos E y F?',
      },
      options: [
        { id: 'a', text: '[EF]' },
        { id: 'b', text: '(EF)' },
        { id: 'c', text: '[EF)' },
        { id: 'd', text: 'EF' },
      ],
      answer: 'a',
      explanation: {
        fr: 'Le segment s’arrête à ses deux extrémités : deux crochets, [EF]. (EF) est la droite, [EF) la demi-droite et EF la longueur.',
        es: 'El segmento se detiene en sus dos extremos: dos corchetes, [EF]. (EF) es la recta, [EF) la semirrecta y EF la longitud.',
      },
    },
    {
      id: 'quiz-rayon',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Un cercle a un diamètre de 9 cm. Combien mesure son rayon ?',
        es: 'Una circunferencia tiene un diámetro de 9 cm. ¿Cuánto mide su radio?',
      },
      answers: ['4,5'],
      suffix: 'cm',
      explanation: {
        fr: 'Le rayon est la moitié du diamètre : 9 ÷ 2 = 4,5 cm.',
        es: 'El radio es la mitad del diámetro: 9 ÷ 2 = 4,5 cm.',
      },
    },
    {
      id: 'quiz-ensemble',
      kind: 'choice',
      prompt: {
        fr: 'Quel est l’ensemble de tous les points situés à exactement 4 cm d’un point O ?',
        es: '¿Cuál es el conjunto de todos los puntos situados a exactamente 4 cm de un punto O?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Le cercle de centre O et de rayon 4 cm',
            es: 'La circunferencia de centro O y radio 4 cm',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Le disque de centre O et de rayon 4 cm',
            es: 'El círculo de centro O y radio 4 cm',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Le cercle de centre O et de diamètre 4 cm',
            es: 'La circunferencia de centro O y diámetro 4 cm',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'La médiatrice d’un segment de 4 cm',
            es: 'La mediatriz de un segmento de 4 cm',
          },
        },
      ],
      answer: 'a',
      explanation: {
        fr: 'Les points à 4 cm exactement de O forment le cercle de centre O et de rayon 4 cm. Le disque contient aussi les points plus proches de O.',
        es: 'Los puntos a exactamente 4 cm de O forman la circunferencia de centro O y radio 4 cm. El círculo contiene también los puntos más cercanos a O.',
      },
    },
    {
      id: 'quiz-mediatrice',
      kind: 'choice',
      prompt: {
        fr: 'S est à 3 cm de E et à 3 cm de F. T est à 3 cm de E et à 4 cm de F. Quel point est sur la médiatrice de [EF] ?',
        es: 'S está a 3 cm de E y a 3 cm de F. T está a 3 cm de E y a 4 cm de F. ¿Qué punto está en la mediatriz de [EF]?',
      },
      options: [
        { id: 'a', text: { fr: 'S seulement', es: 'Solo S' } },
        { id: 'b', text: { fr: 'T seulement', es: 'Solo T' } },
        { id: 'c', text: { fr: 'S et T', es: 'S y T' } },
        { id: 'd', text: { fr: 'Aucun des deux', es: 'Ninguno de los dos' } },
      ],
      answer: 'a',
      explanation: {
        fr: 'Un point est sur la médiatrice de [EF] quand il est à la même distance de E et de F. C’est vrai pour S (3 cm et 3 cm), pas pour T (3 cm et 4 cm).',
        es: 'Un punto está en la mediatriz de [EF] cuando está a la misma distancia de E y de F. Es cierto para S (3 cm y 3 cm), no para T (3 cm y 4 cm).',
      },
    },
    {
      id: 'quiz-construction',
      kind: 'order',
      prompt: {
        fr: 'Remets dans l’ordre la construction du triangle ABC avec AB = 6 cm, AC = 4 cm et BC = 5 cm.',
        es: 'Ordena la construcción del triángulo ABC con AB = 6 cm, AC = 4 cm y BC = 5 cm.',
      },
      items: [
        {
          id: 'segment',
          text: {
            fr: 'Tracer le segment [AB] de 6 cm.',
            es: 'Trazar el segmento [AB] de 6 cm.',
          },
        },
        {
          id: 'arcs',
          text: {
            fr: 'Tracer un arc de centre A et de rayon 4 cm, puis un arc de centre B et de rayon 5 cm.',
            es: 'Trazar un arco de centro A y radio 4 cm, y luego un arco de centro B y radio 5 cm.',
          },
        },
        {
          id: 'nommer',
          text: {
            fr: 'Nommer C le point où les deux arcs se coupent.',
            es: 'Llamar C al punto donde se cortan los dos arcos.',
          },
        },
        {
          id: 'cotes',
          text: {
            fr: 'Tracer les segments [AC] et [BC].',
            es: 'Trazar los segmentos [AC] y [BC].',
          },
        },
      ],
      explanation: {
        fr: 'Il faut d’abord un côté pour piquer le compas sur ses extrémités. Les deux arcs donnent le point C, puis on trace les deux derniers côtés.',
        es: 'Primero hace falta un lado para pinchar el compás en sus extremos. Los dos arcos dan el punto C y luego se trazan los dos últimos lados.',
      },
    },
    {
      id: 'quiz-circonscrit',
      kind: 'cloze',
      prompt: {
        fr: 'Complète la phrase sur le cercle circonscrit.',
        es: 'Completa la frase sobre la circunferencia circunscrita.',
      },
      text: {
        fr: 'Le centre du cercle circonscrit à un triangle est le point où se coupent les {1} des côtés. Il est à la même distance des trois {2}.',
        es: 'El centro de la circunferencia circunscrita a un triángulo es el punto donde se cortan las {1} de los lados. Está a la misma distancia de los tres {2}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'moitiés', es: 'mitades' },
            { fr: 'médiatrices', es: 'mediatrices' },
            { fr: 'parallèles', es: 'paralelas' },
          ],
          answer: 1,
        },
        {
          id: '2',
          options: [
            { fr: 'sommets', es: 'vértices' },
            { fr: 'côtés', es: 'lados' },
            { fr: 'angles', es: 'ángulos' },
          ],
          answer: 0,
        },
      ],
      explanation: {
        fr: 'Les médiatrices des trois côtés se coupent en un point. Ce point est à la même distance des trois sommets : c’est le centre du cercle circonscrit.',
        es: 'Las mediatrices de los tres lados se cortan en un punto. Ese punto está a la misma distancia de los tres vértices: es el centro de la circunferencia circunscrita.',
      },
    },
    {
      id: 'quiz-symetrique',
      kind: 'truefalse',
      prompt: {
        fr: 'M′ est le symétrique de M par rapport à (d). La droite (MM′) coupe (d) en H, et MH = 2,5 cm. Alors MM′ = 5 cm.',
        es: 'M′ es el simétrico de M con respecto a (d). La recta (MM′) corta a (d) en H, y MH = 2,5 cm. Entonces MM′ = 5 cm.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai. (d) est la médiatrice de [MM′], donc H est le milieu de [MM′]. HM′ = HM = 2,5 cm et MM′ = 2 × 2,5 = 5 cm.',
        es: 'Verdadero. (d) es la mediatriz de [MM′], así que H es el punto medio de [MM′]. HM′ = HM = 2,5 cm y MM′ = 2 × 2,5 = 5 cm.',
      },
    },
    {
      id: 'quiz-conserve',
      kind: 'multi',
      prompt: {
        fr: 'Le triangle A′B′C′ est le symétrique du triangle ABC par rapport à une droite. Qu’est-ce qui est conservé ?',
        es: 'El triángulo A′B′C′ es el simétrico del triángulo ABC con respecto a una recta. ¿Qué se conserva?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Les longueurs des côtés',
            es: 'Las longitudes de los lados',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Les mesures des angles',
            es: 'Las medidas de los ángulos',
          },
        },
        { id: 'c', text: { fr: 'L’aire', es: 'El área' } },
        {
          id: 'd',
          text: {
            fr: 'La place de chaque sommet sur la feuille',
            es: 'El lugar de cada vértice en la hoja',
          },
        },
      ],
      answers: ['a', 'b', 'c'],
      explanation: {
        fr: 'La symétrie axiale conserve les longueurs, les mesures des angles et les aires. Les points changent de place, sauf ceux qui sont sur l’axe.',
        es: 'La simetría axial conserva las longitudes, las medidas de los ángulos y las áreas. Los puntos cambian de lugar, salvo los que están en el eje.',
      },
    },
  ],
  flashcards: [
    {
      id: 'crochets',
      front: {
        fr: 'Que désignent [AB], (AB) et AB ?',
        es: '¿Qué designan [AB], (AB) y AB?',
      },
      back: {
        fr: 'Le segment, la droite et la longueur.',
        es: 'El segmento, la recta y la longitud.',
      },
    },
    {
      id: 'cercle',
      front: {
        fr: 'Qu’est-ce que le cercle de centre O et de rayon 3 cm ?',
        es: '¿Qué es la circunferencia de centro O y radio 3 cm?',
      },
      back: {
        fr: 'L’ensemble des points situés à 3 cm de O.',
        es: 'El conjunto de los puntos situados a 3 cm de O.',
      },
    },
    {
      id: 'diametre',
      front: {
        fr: 'Quel lien y a-t-il entre le diamètre et le rayon ?',
        es: '¿Qué relación hay entre el diámetro y el radio?',
      },
      back: {
        fr: 'Le diamètre est le double du rayon.',
        es: 'El diámetro es el doble del radio.',
      },
    },
    {
      id: 'mediatrice-definition',
      front: {
        fr: 'Qu’est-ce que la médiatrice d’un segment ?',
        es: '¿Qué es la mediatriz de un segmento?',
      },
      back: {
        fr: 'La droite perpendiculaire au segment qui passe par son milieu.',
        es: 'La recta perpendicular al segmento que pasa por su punto medio.',
      },
    },
    {
      id: 'mediatrice-propriete',
      front: {
        fr: 'Que sait-on d’un point de la médiatrice de [AB] ?',
        es: '¿Qué se sabe de un punto de la mediatriz de [AB]?',
      },
      back: {
        fr: 'Il est à la même distance de A et de B.',
        es: 'Está a la misma distancia de A y de B.',
      },
    },
    {
      id: 'circonscrit',
      front: {
        fr: 'Où est le centre du cercle circonscrit à un triangle ?',
        es: '¿Dónde está el centro de la circunferencia circunscrita a un triángulo?',
      },
      back: {
        fr: 'Au point où se coupent les médiatrices des côtés.',
        es: 'En el punto donde se cortan las mediatrices de los lados.',
      },
    },
    {
      id: 'symetrique',
      front: {
        fr: 'Quand M′ est-il le symétrique de M par rapport à (d) ?',
        es: '¿Cuándo es M′ el simétrico de M con respecto a (d)?',
      },
      back: {
        fr: 'Quand (d) est la médiatrice de [MM′].',
        es: 'Cuando (d) es la mediatriz de [MM′].',
      },
    },
    {
      id: 'conserve',
      front: {
        fr: 'Que conserve la symétrie axiale ?',
        es: '¿Qué conserva la simetría axial?',
      },
      back: {
        fr: 'Les longueurs, les mesures des angles, l’alignement et les aires.',
        es: 'Las longitudes, las medidas de los ángulos, la alineación y las áreas.',
      },
    },
  ],
}
