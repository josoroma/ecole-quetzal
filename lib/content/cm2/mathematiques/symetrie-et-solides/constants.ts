import type { Lesson } from '@/lib/content/schema'

export const CM2_MATHS_SYMETRIE_ET_SOLIDES: Lesson = {
  slug: 'symetrie-et-solides',
  title: {
    fr: 'Plier, compléter par symétrie et décrire des solides',
    es: 'Doblar, completar por simetría y describir sólidos',
  },
  summary: {
    fr: 'Tu vas trouver les axes de symétrie d’une figure et la compléter sur un quadrillage. Puis tu décriras des solides par leurs faces, leurs arêtes et leurs sommets, et tu compteras des cubes.',
    es: 'Vas a encontrar los ejes de simetría de una figura y a completarla en una cuadrícula. Luego describirás sólidos por sus caras, sus aristas y sus vértices, y contarás cubos.',
  },
  minutes: 50,
  objectives: [
    {
      fr: 'Je sais trouver les axes de symétrie d’une figure.',
      es: 'Sé encontrar los ejes de simetría de una figura.',
    },
    {
      fr: 'Je sais compléter une figure par symétrie sur un quadrillage.',
      es: 'Sé completar una figura por simetría en una cuadrícula.',
    },
    {
      fr: 'Je sais nommer le cube, le pavé droit, le prisme et la pyramide, et compter leurs faces, arêtes et sommets.',
      es: 'Sé nombrar el cubo, el prisma rectangular, el prisma y la pirámide, y contar sus caras, aristas y vértices.',
    },
    {
      fr: 'Je sais reconnaître un patron de cube et de pavé droit.',
      es: 'Sé reconocer un desarrollo plano de cubo y de prisma rectangular.',
    },
    {
      fr: 'Je sais compter les petits cubes d’un pavé par couches.',
      es: 'Sé contar por capas los cubitos de un prisma rectangular.',
    },
  ],
  programme: ['maths-cycle3-2025'],
  sections: [
    {
      id: 'axe-de-symetrie',
      title: {
        fr: 'Trouver les axes de symétrie d’une figure',
        es: 'Encontrar los ejes de simetría de una figura',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Plie une feuille en deux. Découpe une forme le long du pli, puis ouvre la feuille. Quand tu replies, les deux moitiés de la forme se superposent exactement. Le pli est un **axe de symétrie** de la figure.\n\nUne figure peut avoir un seul axe de symétrie, plusieurs, ou aucun. La lettre A en a un. Le carré en a quatre. La lettre F n’en a aucun.',
            es: 'Dobla una hoja por la mitad. Recorta una forma a lo largo del doblez y abre la hoja. Cuando vuelves a doblar, las dos mitades de la forma coinciden exactamente. El doblez es un **eje de simetría** (*axe de symétrie*) de la figura.\n\nUna figura puede tener un solo eje de simetría, varios o ninguno. La letra A tiene uno. El cuadrado tiene cuatro. La letra F no tiene ninguno.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Le carré : 4 axes de symétrie',
            es: 'El cuadrado: 4 ejes de simetría',
          },
          visual: { kind: 'polygon', shape: 'carre' },
          caption: {
            fr: 'Deux axes passent par le milieu de côtés opposés. Les deux autres suivent les diagonales.',
            es: 'Dos ejes pasan por el punto medio de lados opuestos. Los otros dos siguen las diagonales.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les axes de symétrie de quelques figures',
            es: 'Los ejes de simetría de algunas figuras',
          },
          headers: [
            { fr: 'Figure', es: 'Figura' },
            { fr: 'Nombre d’axes', es: 'Número de ejes' },
          ],
          rows: [
            [{ fr: 'Carré', es: 'Cuadrado' }, '4'],
            [
              { fr: 'Rectangle (pas carré)', es: 'Rectángulo (no cuadrado)' },
              '2',
            ],
            [{ fr: 'Losange (pas carré)', es: 'Rombo (no cuadrado)' }, '2'],
            [{ fr: 'Triangle équilatéral', es: 'Triángulo equilátero' }, '3'],
            [
              {
                fr: 'Triangle isocèle (pas équilatéral)',
                es: 'Triángulo isósceles (no equilátero)',
              },
              '1',
            ],
            [
              { fr: 'Cercle', es: 'Círculo' },
              { fr: 'une infinité', es: 'infinitos' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'La diagonale du rectangle',
            es: 'La diagonal del rectángulo',
          },
          body: {
            fr: 'La diagonale d’un rectangle qui n’est pas un carré n’est pas un axe de symétrie. Plie un rectangle de papier le long de sa diagonale : les deux moitiés ne se superposent pas. Avec un carré, ça marche.',
            es: 'La diagonal de un rectángulo que no es cuadrado no es un eje de simetría. Dobla un rectángulo de papel por su diagonal: las dos mitades no coinciden. Con un cuadrado sí funciona.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-lettres',
            kind: 'choice',
            prompt: {
              fr: 'Laquelle de ces lettres a un axe de symétrie ?',
              es: '¿Cuál de estas letras tiene un eje de simetría?',
            },
            options: [
              { id: 'a', text: 'A' },
              { id: 'f', text: 'F' },
              { id: 'n', text: 'N' },
              { id: 's', text: 'S' },
            ],
            answer: 'a',
            hint: {
              fr: 'Imagine un pli vertical ou horizontal au milieu de chaque lettre.',
              es: 'Imagina un doblez vertical u horizontal en medio de cada letra.',
            },
            explanation: {
              fr: 'Un pli vertical au milieu du A donne deux moitiés qui se superposent. F, N et S n’ont aucun axe de symétrie.',
              es: 'Un doblez vertical en medio de la A da dos mitades que coinciden. F, N y S no tienen ningún eje de simetría.',
            },
          },
        },
      ],
    },
    {
      id: 'completer',
      title: {
        fr: 'Compléter une figure sur un quadrillage',
        es: 'Completar una figura en una cuadrícula',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Sur un quadrillage, tu peux dessiner l’autre moitié d’une figure sans la plier. Le **symétrique** d’un point est de l’autre côté de l’axe, à la même distance de l’axe.\n\nPour le trouver, va tout droit du point jusqu’à l’axe en comptant les carreaux. Continue tout droit de l’autre côté et compte autant de carreaux.',
            es: 'En una cuadrícula puedes dibujar la otra mitad de una figura sin doblarla. El **simétrico** (*symétrique*) de un punto está del otro lado del eje, a la misma distancia del eje.\n\nPara encontrarlo, ve en línea recta del punto hasta el eje contando los cuadritos. Sigue recto del otro lado y cuenta los mismos cuadritos.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Compléter un dessin avec un axe vertical',
            es: 'Completar un dibujo con un eje vertical',
          },
          steps: [
            {
              text: {
                fr: 'Choisis un sommet de la figure. Compte les carreaux jusqu’à l’axe, tout droit : par exemple 3 carreaux.',
                es: 'Elige un vértice de la figura. Cuenta los cuadritos hasta el eje, en línea recta: por ejemplo, 3 cuadritos.',
              },
            },
            {
              text: {
                fr: 'De l’autre côté de l’axe, sur la même ligne du quadrillage, compte 3 carreaux. Marque le point.',
                es: 'Del otro lado del eje, en la misma línea de la cuadrícula, cuenta 3 cuadritos. Marca el punto.',
              },
            },
            {
              text: {
                fr: 'Recommence avec chaque sommet. Relie les nouveaux points dans le même ordre.',
                es: 'Repite con cada vértice. Une los puntos nuevos en el mismo orden.',
              },
            },
            {
              text: {
                fr: 'Vérifie : en pliant le long de l’axe, les deux moitiés se superposent.',
                es: 'Verifica: al doblar por el eje, las dos mitades coinciden.',
              },
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Complète par symétrie : axe vertical',
            es: 'Completa por simetría: eje vertical',
          },
          lab: { id: 'symmetry', axis: 'vertical' },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'Avec un axe en diagonale',
            es: 'Con un eje en diagonal',
          },
          body: {
            fr: 'Quand l’axe suit la diagonale des carreaux, va du point vers l’axe en suivant l’autre diagonale des carreaux. Tu arrives sur l’axe à angle droit. Compte les carreaux traversés, puis autant de l’autre côté.',
            es: 'Cuando el eje sigue la diagonal de los cuadritos, ve del punto hacia el eje siguiendo la otra diagonal de los cuadritos. Llegas al eje en ángulo recto. Cuenta los cuadritos que atraviesas y luego los mismos del otro lado.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Complète par symétrie : axe en diagonale',
            es: 'Completa por simetría: eje en diagonal',
          },
          lab: { id: 'symmetry', axis: 'oblique' },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-symetrique',
            kind: 'choice',
            prompt: {
              fr: 'Un point est à 4 carreaux à gauche d’un axe vertical. Où se trouve son symétrique ?',
              es: 'Un punto está 4 cuadritos a la izquierda de un eje vertical. ¿Dónde está su simétrico?',
            },
            options: [
              {
                id: 'a',
                text: {
                  fr: 'À 4 carreaux à droite de l’axe, sur la même ligne',
                  es: '4 cuadritos a la derecha del eje, en la misma línea',
                },
              },
              {
                id: 'b',
                text: {
                  fr: 'À 4 carreaux à droite du point',
                  es: '4 cuadritos a la derecha del punto',
                },
              },
              {
                id: 'c',
                text: {
                  fr: 'À 4 carreaux au-dessus du point',
                  es: '4 cuadritos encima del punto',
                },
              },
              {
                id: 'd',
                text: {
                  fr: 'À 8 carreaux à droite de l’axe',
                  es: '8 cuadritos a la derecha del eje',
                },
              },
            ],
            answer: 'a',
            hint: {
              fr: 'Compte à partir de l’axe, pas à partir du point.',
              es: 'Cuenta a partir del eje, no a partir del punto.',
            },
            explanation: {
              fr: 'Le symétrique est de l’autre côté de l’axe, à la même distance : 4 carreaux à droite de l’axe. À 4 carreaux du point, tu tomberais sur l’axe lui-même.',
              es: 'El simétrico está del otro lado del eje, a la misma distancia: 4 cuadritos a la derecha del eje. A 4 cuadritos del punto caerías justo sobre el eje.',
            },
          },
        },
      ],
    },
    {
      id: 'solides',
      title: {
        fr: 'Décrire un solide : faces, arêtes, sommets',
        es: 'Describir un sólido: caras, aristas, vértices',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une boîte de céréales, un dé, une tente : ces objets ont une longueur, une largeur et une hauteur. En géométrie, on les appelle des **solides**.\n\nLes surfaces plates d’un cube sont ses **faces**. Deux faces se touchent le long d’une **arête**. Plusieurs arêtes se rejoignent en un **sommet**, une pointe du solide.',
            es: 'Una caja de cereal, un dado, una tienda de campaña: estos objetos tienen largo, ancho y alto. En geometría se llaman **sólidos** (*solides*).\n\nLas superficies planas de un cubo son sus **caras** (*faces*). Dos caras se tocan a lo largo de una **arista** (*arête*). Varias aristas se juntan en un **vértice** (*sommet*), una punta del sólido.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Un cube : 6 faces, 12 arêtes, 8 sommets',
            es: 'Un cubo: 6 caras, 12 aristas, 8 vértices',
          },
          visual: { kind: 'cubes', length: 1, width: 1, height: 1 },
        },
        {
          kind: 'list',
          items: [
            {
              fr: '**Pavé droit** : 6 faces rectangulaires, comme une boîte à chaussures.',
              es: '**Prisma rectangular** (*pavé droit*): 6 caras rectangulares, como una caja de zapatos.',
            },
            {
              fr: '**Cube** : un pavé droit dont les 6 faces sont des carrés identiques, comme un dé.',
              es: '**Cubo**: un prisma rectangular cuyas 6 caras son cuadrados iguales, como un dado.',
            },
            {
              fr: '**Prisme droit** : deux bases identiques reliées par des rectangles, comme une tente.',
              es: '**Prisma recto** (*prisme droit*): dos bases iguales unidas por rectángulos, como una tienda de campaña.',
            },
            {
              fr: '**Pyramide** : une base et des faces triangulaires qui se rejoignent en un sommet.',
              es: '**Pirámide**: una base y caras triangulares que se juntan en un vértice.',
            },
            {
              fr: 'La boule, le cylindre et le cône ont une surface courbe : ils peuvent rouler.',
              es: 'La esfera, el cilindro y el cono tienen una superficie curva: pueden rodar.',
            },
          ],
        },
        {
          kind: 'table',
          caption: {
            fr: 'Faces, arêtes et sommets de quatre solides',
            es: 'Caras, aristas y vértices de cuatro sólidos',
          },
          headers: [
            { fr: 'Solide', es: 'Sólido' },
            { fr: 'Faces', es: 'Caras' },
            { fr: 'Arêtes', es: 'Aristas' },
            { fr: 'Sommets', es: 'Vértices' },
          ],
          rows: [
            [{ fr: 'Cube', es: 'Cubo' }, '6', '12', '8'],
            [{ fr: 'Pavé droit', es: 'Prisma rectangular' }, '6', '12', '8'],
            [
              {
                fr: 'Prisme droit à base triangulaire',
                es: 'Prisma recto de base triangular',
              },
              '5',
              '9',
              '6',
            ],
            [
              {
                fr: 'Pyramide à base carrée',
                es: 'Pirámide de base cuadrada',
              },
              '5',
              '8',
              '5',
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Compte aussi ce qui est caché',
            es: 'Cuenta también lo que está oculto',
          },
          body: {
            fr: 'Sur un dessin de cube, tu vois 3 faces. Les 3 autres sont cachées derrière. Un cube a toujours 6 faces, 12 arêtes et 8 sommets.',
            es: 'En un dibujo de un cubo ves 3 caras. Las otras 3 están ocultas detrás. Un cubo siempre tiene 6 caras, 12 aristas y 8 vértices.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-aretes',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Une pyramide a pour base un triangle. Combien a-t-elle d’arêtes ?',
              es: 'Una pirámide tiene como base un triángulo. ¿Cuántas aristas tiene?',
            },
            answers: ['6'],
            hint: {
              fr: 'Compte les arêtes de la base, puis celles qui montent vers le sommet.',
              es: 'Cuenta las aristas de la base y luego las que suben hacia el vértice.',
            },
            explanation: {
              fr: 'La base a 3 arêtes. Trois autres arêtes montent vers le sommet : 3 + 3 = 6 arêtes.',
              es: 'La base tiene 3 aristas. Otras tres aristas suben hacia el vértice: 3 + 3 = 6 aristas.',
            },
          },
        },
      ],
    },
    {
      id: 'patrons',
      title: {
        fr: 'Déplier une boîte : les patrons',
        es: 'Desarmar una caja: los desarrollos planos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Découpe une boîte en carton le long de quelques arêtes, puis aplatis-la. Tu obtiens une figure plane, d’un seul morceau. C’est un **patron** de la boîte : replié, il redonne le solide.\n\nUn patron de cube est fait de 6 carrés identiques. Un patron de pavé droit est fait de 6 rectangles, identiques deux par deux.',
            es: 'Recorta una caja de cartón por algunas aristas y aplánala. Obtienes una figura plana, de una sola pieza. Es un **desarrollo plano** (*patron*) de la caja: al volver a doblarlo, da otra vez el sólido.\n\nEl desarrollo plano de un cubo está hecho de 6 cuadrados iguales. El de un prisma rectangular está hecho de 6 rectángulos, iguales de dos en dos.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Tester un patron de cube',
            es: 'Probar un desarrollo plano de cubo',
          },
          steps: [
            {
              text: {
                fr: 'Compte les carrés : il en faut exactement 6, tous identiques.',
                es: 'Cuenta los cuadrados: hacen falta exactamente 6, todos iguales.',
              },
            },
            {
              text: {
                fr: 'Choisis un carré pour le fond de la boîte. Replie en pensée les carrés qui le touchent : ils deviennent les côtés.',
                es: 'Elige un cuadrado para el fondo de la caja. Dobla mentalmente los cuadrados que lo tocan: se vuelven los lados.',
              },
            },
            {
              text: {
                fr: 'Le dernier carré doit fermer le dessus. Si deux carrés tombent sur la même face, ce n’est pas un patron.',
                es: 'El último cuadrado debe cerrar la tapa. Si dos cuadrados caen en la misma cara, no es un desarrollo plano.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'exemple',
          title: { fr: 'Le patron en croix', es: 'El desarrollo en cruz' },
          body: {
            fr: 'Le patron le plus connu a la forme d’une croix : une colonne de 4 carrés, avec un carré à gauche et un carré à droite du deuxième. Il existe 11 patrons de cube différents.',
            es: 'El desarrollo más conocido tiene forma de cruz: una columna de 4 cuadrados, con un cuadrado a la izquierda y otro a la derecha del segundo. Existen 11 desarrollos planos distintos del cubo.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: '6 carrés ne font pas toujours un patron',
            es: '6 cuadrados no siempre forman un desarrollo',
          },
          body: {
            fr: 'Une rangée de 6 carrés ne se replie pas en cube : en la roulant, le 5e carré retombe sur le 1er. Un rectangle de 2 carrés sur 3 ne marche pas non plus.',
            es: 'Una fila de 6 cuadrados no se dobla en cubo: al enrollarla, el 5.º cuadrado cae sobre el 1.º. Un rectángulo de 2 por 3 cuadrados tampoco sirve.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-patron',
            kind: 'choice',
            prompt: {
              fr: 'Quel objet a un patron fait de 6 rectangles identiques deux par deux ?',
              es: '¿Qué objeto tiene un desarrollo plano hecho de 6 rectángulos iguales de dos en dos?',
            },
            options: [
              {
                id: 'a',
                text: {
                  fr: 'Une boîte à chaussures',
                  es: 'Una caja de zapatos',
                },
              },
              {
                id: 'b',
                text: { fr: 'Une tente', es: 'Una tienda de campaña' },
              },
              {
                id: 'c',
                text: { fr: 'Une boîte de conserve', es: 'Una lata' },
              },
              { id: 'd', text: { fr: 'Un ballon', es: 'Una pelota' } },
            ],
            answer: 'a',
            hint: {
              fr: 'Cherche un pavé droit parmi ces objets.',
              es: 'Busca un prisma rectangular entre estos objetos.',
            },
            explanation: {
              fr: 'Une boîte à chaussures est un pavé droit : ses 6 faces sont des rectangles identiques deux par deux. Le patron d’une tente contient des triangles. La boîte de conserve et le ballon ont une surface courbe.',
              es: 'Una caja de zapatos es un prisma rectangular: sus 6 caras son rectángulos iguales de dos en dos. El desarrollo de una tienda de campaña tiene triángulos. La lata y la pelota tienen una superficie curva.',
            },
          },
        },
      ],
    },
    {
      id: 'compter-cubes',
      title: {
        fr: 'Compter les cubes d’un assemblage',
        es: 'Contar los cubos de un bloque',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Mei empile des petits cubes identiques pour construire un pavé droit. Pour savoir combien elle en a utilisé, elle ne les compte pas un par un. Beaucoup de cubes sont cachés à l’intérieur.\n\nElle compte par **couches**. La couche du bas a 3 rangées de 4 cubes : 3 × 4 = 12 cubes. Le pavé a 2 couches : 12 × 2 = 24 cubes.',
            es: 'Mei apila cubitos iguales para construir un prisma rectangular. Para saber cuántos usó, no los cuenta uno por uno. Muchos cubos están ocultos adentro.\n\nLos cuenta por **capas**. La capa de abajo tiene 3 filas de 4 cubos: 3 × 4 = 12 cubos. El prisma tiene 2 capas: 12 × 2 = 24 cubos.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Le pavé de Mei : 2 couches de 12 cubes',
            es: 'El prisma de Mei: 2 capas de 12 cubos',
          },
          visual: { kind: 'cubes', length: 4, width: 3, height: 2 },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Compter les cubes d’un pavé de 5 sur 2 sur 3',
            es: 'Contar los cubos de un prisma de 5 por 2 por 3',
          },
          steps: [
            {
              text: {
                fr: 'Une rangée contient 5 cubes.',
                es: 'Una fila tiene 5 cubos.',
              },
            },
            {
              text: {
                fr: 'Une couche contient 2 rangées de 5 cubes : 5 × 2 = 10 cubes.',
                es: 'Una capa tiene 2 filas de 5 cubos: 5 × 2 = 10 cubos.',
              },
            },
            {
              text: {
                fr: 'Le pavé a 3 couches : 10 × 3 = **30 cubes**.',
                es: 'El prisma tiene 3 capas: 10 × 3 = **30 cubos**.',
              },
              visual: { kind: 'cubes', length: 5, width: 2, height: 3 },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Les cubes cachés comptent aussi',
            es: 'Los cubos ocultos también cuentan',
          },
          body: {
            fr: 'Sur le dessin, tu ne vois pas tous les cubes. Ne compte pas seulement les faces visibles : compte une couche, puis le nombre de couches.',
            es: 'En el dibujo no ves todos los cubos. No cuentes solo las caras visibles: cuenta una capa y luego el número de capas.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Construis des pavés avec des cubes',
            es: 'Construye prismas con cubos',
          },
          lab: { id: 'volume-cubes' },
          caption: {
            fr: 'Le laboratoire appelle « volume » le nombre de petits cubes du pavé.',
            es: 'El laboratorio llama «volumen» al número de cubitos del prisma.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Plus tard, en sixième',
            es: 'Más adelante, en sixième',
          },
          body: {
            fr: 'Le nombre de petits cubes d’un pavé s’appelle son **volume**. En sixième, tu apprendras à le mesurer en centimètres cubes et à le calculer avec une formule.',
            es: 'El número de cubitos de un prisma se llama su **volumen**. En *sixième* (primer año del *collège*) aprenderás a medirlo en centímetros cúbicos y a calcularlo con una fórmula.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-cubes',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Ce pavé a 3 couches. Chaque couche a 2 rangées de 3 cubes. Combien de petits cubes en tout ?',
              es: 'Este prisma tiene 3 capas. Cada capa tiene 2 filas de 3 cubos. ¿Cuántos cubitos hay en total?',
            },
            visual: { kind: 'cubes', length: 3, width: 2, height: 3 },
            answers: ['18'],
            hint: {
              fr: 'Calcule d’abord le nombre de cubes d’une couche.',
              es: 'Calcula primero el número de cubos de una capa.',
            },
            explanation: {
              fr: 'Une couche : 3 × 2 = 6 cubes. Trois couches : 6 × 3 = 18 cubes.',
              es: 'Una capa: 3 × 2 = 6 cubos. Tres capas: 6 × 3 = 18 cubos.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Un **axe de symétrie** partage une figure en deux moitiés qui se superposent quand on plie.',
      es: 'Un **eje de simetría** divide una figura en dos mitades que coinciden al doblar.',
    },
    {
      fr: 'Le symétrique d’un point est de l’autre côté de l’axe, **à la même distance** de l’axe.',
      es: 'El simétrico de un punto está del otro lado del eje, **a la misma distancia** del eje.',
    },
    {
      fr: 'Le cube et le pavé droit ont **6 faces, 12 arêtes et 8 sommets**.',
      es: 'El cubo y el prisma rectangular tienen **6 caras, 12 aristas y 8 vértices**.',
    },
    {
      fr: 'Un **patron** est une figure plane d’un seul morceau qui se replie en solide. Celui du cube a 6 carrés identiques.',
      es: 'Un **desarrollo plano** es una figura plana de una sola pieza que se dobla en un sólido. El del cubo tiene 6 cuadrados iguales.',
    },
    {
      fr: 'Pour compter les cubes d’un pavé, on compte une **couche**, puis on multiplie par le nombre de couches.',
      es: 'Para contar los cubos de un prisma, se cuenta una **capa** y luego se multiplica por el número de capas.',
    },
  ],
  terms: [
    {
      term: { fr: 'axe de symétrie', es: 'axe de symétrie (eje de simetría)' },
      definition: {
        fr: 'Une droite qui partage une figure en deux moitiés qui se superposent par pliage.',
        es: 'Una recta que divide una figura en dos mitades que coinciden al doblar.',
      },
    },
    {
      term: { fr: 'face', es: 'face (cara)' },
      definition: {
        fr: 'Une des surfaces plates d’un solide.',
        es: 'Una de las superficies planas de un sólido.',
      },
    },
    {
      term: { fr: 'arête', es: 'arête (arista)' },
      definition: {
        fr: 'Le segment où deux faces d’un solide se touchent.',
        es: 'El segmento donde se tocan dos caras de un sólido.',
      },
    },
    {
      term: { fr: 'sommet', es: 'sommet (vértice)' },
      definition: {
        fr: 'Une pointe d’un solide, où plusieurs arêtes se rejoignent.',
        es: 'Una punta de un sólido, donde se juntan varias aristas.',
      },
    },
    {
      term: { fr: 'pavé droit', es: 'pavé droit (prisma rectangular)' },
      definition: {
        fr: 'Un solide à 6 faces rectangulaires, comme une boîte à chaussures.',
        es: 'Un sólido de 6 caras rectangulares, como una caja de zapatos.',
      },
    },
    {
      term: { fr: 'prisme droit', es: 'prisme droit (prisma recto)' },
      definition: {
        fr: 'Un solide à deux bases identiques reliées par des faces rectangulaires.',
        es: 'Un sólido con dos bases iguales unidas por caras rectangulares.',
      },
    },
    {
      term: { fr: 'pyramide', es: 'pyramide (pirámide)' },
      definition: {
        fr: 'Un solide avec une base et des faces triangulaires qui se rejoignent en un même sommet.',
        es: 'Un sólido con una base y caras triangulares que se juntan en un mismo vértice.',
      },
    },
    {
      term: { fr: 'patron', es: 'patron (desarrollo plano)' },
      definition: {
        fr: 'Une figure plane d’un seul morceau que l’on replie pour fabriquer un solide.',
        es: 'Una figura plana de una sola pieza que se dobla para fabricar un sólido.',
      },
    },
  ],
  practice: [
    {
      id: 'lettres-axes',
      kind: 'multi',
      prompt: {
        fr: 'Quelles lettres ont au moins un axe de symétrie ?',
        es: '¿Qué letras tienen al menos un eje de simetría?',
      },
      options: [
        { id: 'h', text: 'H' },
        { id: 'm', text: 'M' },
        { id: 'p', text: 'P' },
        { id: 'z', text: 'Z' },
        { id: 't', text: 'T' },
      ],
      answers: ['h', 'm', 't'],
      hint: {
        fr: 'Imagine un pli vertical, puis un pli horizontal, au milieu de chaque lettre.',
        es: 'Imagina un doblez vertical y luego uno horizontal en medio de cada letra.',
      },
      explanation: {
        fr: 'H a un axe vertical et un axe horizontal. M et T ont un axe vertical. P et Z n’en ont aucun.',
        es: 'La H tiene un eje vertical y uno horizontal. La M y la T tienen un eje vertical. La P y la Z no tienen ninguno.',
      },
    },
    {
      id: 'nombre-axes',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque figure à son nombre d’axes de symétrie.',
        es: 'Une cada figura con su número de ejes de simetría.',
      },
      pairs: [
        { id: 'carre', left: { fr: 'Carré', es: 'Cuadrado' }, right: '4' },
        {
          id: 'rectangle',
          left: {
            fr: 'Rectangle (pas carré)',
            es: 'Rectángulo (no cuadrado)',
          },
          right: '2',
        },
        {
          id: 'equilateral',
          left: { fr: 'Triangle équilatéral', es: 'Triángulo equilátero' },
          right: '3',
        },
        {
          id: 'isocele',
          left: {
            fr: 'Triangle isocèle (pas équilatéral)',
            es: 'Triángulo isósceles (no equilátero)',
          },
          right: '1',
        },
      ],
      hint: {
        fr: 'Imagine chaque figure en papier. De combien de façons peux-tu la plier en deux moitiés qui se superposent ?',
        es: 'Imagina cada figura de papel. ¿De cuántas maneras puedes doblarla en dos mitades que coincidan?',
      },
      explanation: {
        fr: 'Carré : 2 axes par les milieux des côtés et 2 diagonales. Rectangle : seulement les 2 axes par les milieux. Triangle équilatéral : un axe par sommet. Triangle isocèle : un seul axe.',
        es: 'Cuadrado: 2 ejes por los puntos medios de los lados y 2 diagonales. Rectángulo: solo los 2 ejes por los puntos medios. Triángulo equilátero: un eje por vértice. Triángulo isósceles: un solo eje.',
      },
    },
    {
      id: 'diagonale-carre',
      kind: 'truefalse',
      prompt: {
        fr: 'La diagonale d’un carré est un axe de symétrie du carré.',
        es: 'La diagonal de un cuadrado es un eje de simetría del cuadrado.',
      },
      answer: true,
      hint: {
        fr: 'Plie en pensée un carré de papier d’un coin au coin opposé.',
        es: 'Dobla mentalmente un cuadrado de papel de una esquina a la esquina opuesta.',
      },
      explanation: {
        fr: 'Vrai. Plié le long de sa diagonale, le carré donne deux triangles qui se superposent. Pour un rectangle qui n’est pas carré, c’est faux.',
        es: 'Verdadero. Doblado por su diagonal, el cuadrado da dos triángulos que coinciden. Para un rectángulo que no es cuadrado, es falso.',
      },
    },
    {
      id: 'distance-symetrique',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Un point est à 3 carreaux à droite d’un axe vertical. À combien de carreaux de ce point se trouve son symétrique ?',
        es: 'Un punto está 3 cuadritos a la derecha de un eje vertical. ¿A cuántos cuadritos de ese punto está su simétrico?',
      },
      answers: ['6'],
      suffix: { fr: 'carreaux', es: 'cuadritos' },
      hint: {
        fr: 'Compte du point jusqu’à l’axe, puis de l’axe jusqu’au symétrique.',
        es: 'Cuenta del punto hasta el eje y luego del eje hasta el simétrico.',
      },
      explanation: {
        fr: 'Le point est à 3 carreaux de l’axe, et son symétrique aussi, de l’autre côté. Entre les deux : 3 + 3 = 6 carreaux.',
        es: 'El punto está a 3 cuadritos del eje, y su simétrico también, del otro lado. Entre los dos: 3 + 3 = 6 cuadritos.',
      },
    },
    {
      id: 'etapes-completer',
      kind: 'order',
      prompt: {
        fr: 'Range les étapes pour compléter une figure par symétrie.',
        es: 'Ordena los pasos para completar una figura por simetría.',
      },
      layout: 'liste',
      items: [
        {
          id: 'reperer',
          text: {
            fr: 'Repérer les sommets de la figure.',
            es: 'Ubicar los vértices de la figura.',
          },
        },
        {
          id: 'compter',
          text: {
            fr: 'Compter les carreaux entre chaque sommet et l’axe.',
            es: 'Contar los cuadritos entre cada vértice y el eje.',
          },
        },
        {
          id: 'reporter',
          text: {
            fr: 'Compter autant de carreaux de l’autre côté de l’axe et marquer les points.',
            es: 'Contar los mismos cuadritos del otro lado del eje y marcar los puntos.',
          },
        },
        {
          id: 'relier',
          text: {
            fr: 'Relier les nouveaux points dans le même ordre.',
            es: 'Unir los puntos nuevos en el mismo orden.',
          },
        },
      ],
      hint: {
        fr: 'On ne peut relier des points qu’après les avoir placés.',
        es: 'Solo se pueden unir puntos después de haberlos colocado.',
      },
      explanation: {
        fr: 'On repère les sommets, on mesure leur distance à l’axe, on reporte cette distance de l’autre côté, puis on relie.',
        es: 'Se ubican los vértices, se mide su distancia al eje, se lleva esa distancia al otro lado y luego se une.',
      },
    },
    {
      id: 'objets-solides',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque objet selon le solide qu’il rappelle.',
        es: 'Clasifica cada objeto según el sólido al que se parece.',
      },
      categories: [
        { id: 'cube', label: { fr: 'Cube', es: 'Cubo' } },
        {
          id: 'pave',
          label: { fr: 'Pavé droit', es: 'Prisma rectangular' },
        },
        {
          id: 'prisme',
          label: {
            fr: 'Prisme à base triangulaire',
            es: 'Prisma de base triangular',
          },
        },
        { id: 'pyramide', label: { fr: 'Pyramide', es: 'Pirámide' } },
      ],
      items: [
        {
          id: 'de',
          text: { fr: 'Un dé à jouer', es: 'Un dado' },
          category: 'cube',
        },
        {
          id: 'sucre',
          text: {
            fr: 'Un cube en bois d’un jeu de construction',
            es: 'Un cubo de madera de un juego de construcción',
          },
          category: 'cube',
        },
        {
          id: 'chaussures',
          text: { fr: 'Une boîte à chaussures', es: 'Una caja de zapatos' },
          category: 'pave',
        },
        {
          id: 'brique',
          text: { fr: 'Une brique', es: 'Un ladrillo' },
          category: 'pave',
        },
        {
          id: 'tente',
          text: {
            fr: 'Une tente à deux pans',
            es: 'Una tienda de campaña de dos lados inclinados',
          },
          category: 'prisme',
        },
        {
          id: 'egypte',
          text: {
            fr: 'Une pyramide d’Égypte',
            es: 'Una pirámide de Egipto',
          },
          category: 'pyramide',
        },
        {
          id: 'toit',
          text: {
            fr: 'Le toit pointu d’une tour à base carrée',
            es: 'El techo puntiagudo de una torre de base cuadrada',
          },
          category: 'pyramide',
        },
      ],
      hint: {
        fr: 'Regarde la forme des faces : carrés, rectangles ou triangles ?',
        es: 'Mira la forma de las caras: ¿cuadrados, rectángulos o triángulos?',
      },
      explanation: {
        fr: 'Le dé et le cube en bois ont 6 faces carrées : des cubes. La boîte et la brique ont des faces rectangulaires : des pavés. La tente a deux triangles reliés par des rectangles : un prisme. Le reste se termine en pointe : des pyramides.',
        es: 'El dado y el cubo de madera tienen 6 caras cuadradas: cubos. La caja y el ladrillo tienen caras rectangulares: prismas rectangulares. La tienda tiene dos triángulos unidos por rectángulos: un prisma triangular. Lo demás termina en punta: pirámides.',
      },
    },
    {
      id: 'pave-compte',
      kind: 'cloze',
      prompt: {
        fr: 'Complète la phrase.',
        es: 'Completa la frase.',
      },
      text: {
        fr: 'Un pavé droit a {1} faces, {2} arêtes et {3} sommets.',
        es: 'Un prisma rectangular tiene {1} caras, {2} aristas y {3} vértices.',
      },
      gaps: [
        { id: '1', options: ['4', '6', '8'], answer: 1 },
        { id: '2', options: ['8', '12', '6'], answer: 1 },
        { id: '3', options: ['8', '6', '12'], answer: 0 },
      ],
      hint: {
        fr: 'Pense à une boîte à chaussures : compte le dessus, le dessous et les côtés.',
        es: 'Piensa en una caja de zapatos: cuenta la tapa, el fondo y los lados.',
      },
      explanation: {
        fr: 'Comme le cube, le pavé droit a 6 faces, 12 arêtes (4 en haut, 4 en bas, 4 debout) et 8 sommets (4 en haut, 4 en bas).',
        es: 'Como el cubo, el prisma rectangular tiene 6 caras, 12 aristas (4 arriba, 4 abajo, 4 verticales) y 8 vértices (4 arriba, 4 abajo).',
      },
    },
    {
      id: 'pyramide-hexagone',
      kind: 'choice',
      prompt: {
        fr: 'Une pyramide a pour base un hexagone (6 côtés). Combien a-t-elle de faces ?',
        es: 'Una pirámide tiene como base un hexágono (6 lados). ¿Cuántas caras tiene?',
      },
      options: [
        { id: 'a', text: '7' },
        { id: 'b', text: '6' },
        { id: 'c', text: '8' },
        { id: 'd', text: '12' },
      ],
      answer: 'a',
      hint: {
        fr: 'Compte la base, puis un triangle par côté de la base.',
        es: 'Cuenta la base y luego un triángulo por cada lado de la base.',
      },
      explanation: {
        fr: 'La base hexagonale compte pour 1 face. Chaque côté de la base porte un triangle : 6 triangles. En tout : 1 + 6 = 7 faces. Ne pas oublier la base.',
        es: 'La base hexagonal cuenta como 1 cara. Cada lado de la base lleva un triángulo: 6 triángulos. En total: 1 + 6 = 7 caras. No hay que olvidar la base.',
      },
    },
    {
      id: 'patron-vrai',
      kind: 'multi',
      prompt: {
        fr: 'Quelles phrases sont vraies pour un patron de cube ?',
        es: '¿Qué frases son verdaderas para un desarrollo plano de cubo?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Il est fait de 6 carrés identiques.',
            es: 'Está hecho de 6 cuadrados iguales.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Il est d’un seul morceau.',
            es: 'Es de una sola pieza.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'N’importe quel assemblage de 6 carrés convient.',
            es: 'Cualquier conjunto de 6 cuadrados sirve.',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Il peut avoir la forme d’une croix.',
            es: 'Puede tener forma de cruz.',
          },
        },
        {
          id: 'e',
          text: {
            fr: 'Il a 8 carrés, un par sommet.',
            es: 'Tiene 8 cuadrados, uno por vértice.',
          },
        },
      ],
      answers: ['a', 'b', 'd'],
      hint: {
        fr: 'Un cube a 6 faces carrées. Pense à la rangée de 6 carrés.',
        es: 'Un cubo tiene 6 caras cuadradas. Piensa en la fila de 6 cuadrados.',
      },
      explanation: {
        fr: 'Un patron de cube a 6 carrés identiques, d’un seul morceau, et la croix en est un. Une rangée de 6 carrés ne se replie pas en cube : tout assemblage ne convient pas.',
        es: 'Un desarrollo de cubo tiene 6 cuadrados iguales, de una sola pieza, y la cruz es uno de ellos. Una fila de 6 cuadrados no se dobla en cubo: no sirve cualquier conjunto.',
      },
    },
    {
      id: 'compter-pave',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Ce pavé a 3 couches de 4 cubes sur 3. Combien de petits cubes contient-il ?',
        es: 'Este prisma tiene 3 capas de 4 cubos por 3. ¿Cuántos cubitos tiene?',
      },
      visual: { kind: 'cubes', length: 4, width: 3, height: 3 },
      answers: ['36'],
      hint: {
        fr: 'Compte les cubes d’une couche, puis multiplie par le nombre de couches.',
        es: 'Cuenta los cubos de una capa y luego multiplica por el número de capas.',
      },
      explanation: {
        fr: 'Une couche : 4 × 3 = 12 cubes. Trois couches : 12 × 3 = 36 cubes.',
        es: 'Una capa: 4 × 3 = 12 cubos. Tres capas: 12 × 3 = 36 cubos.',
      },
    },
    {
      id: 'probleme-boite',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Diego range des cubes dans une boîte en forme de pavé. Le fond de la boîte contient 5 rangées de 4 cubes. La boîte est assez haute pour 3 couches. Combien de cubes peut-elle contenir ?',
        es: 'Diego guarda cubos en una caja con forma de prisma rectangular. En el fondo caben 5 filas de 4 cubos. La caja es lo bastante alta para 3 capas. ¿Cuántos cubos caben?',
      },
      answers: ['60'],
      hint: {
        fr: 'Le fond de la boîte, c’est la première couche.',
        es: 'El fondo de la caja es la primera capa.',
      },
      explanation: {
        fr: 'Une couche : 5 × 4 = 20 cubes. Trois couches : 20 × 3 = 60 cubes.',
        es: 'Una capa: 5 × 4 = 20 cubos. Tres capas: 20 × 3 = 60 cubos.',
      },
    },
    {
      id: 'probleme-pailles',
      kind: 'choice',
      prompt: {
        fr: 'Awa fabrique le squelette d’un cube. Elle met une paille sur chaque arête et une boule de pâte à modeler à chaque sommet. De quoi a-t-elle besoin ?',
        es: 'Awa fabrica el esqueleto de un cubo. Pone una pajilla en cada arista y una bolita de plastilina en cada vértice. ¿Qué necesita?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: '12 pailles et 8 boules',
            es: '12 pajillas y 8 bolitas',
          },
        },
        {
          id: 'b',
          text: {
            fr: '6 pailles et 8 boules',
            es: '6 pajillas y 8 bolitas',
          },
        },
        {
          id: 'c',
          text: {
            fr: '8 pailles et 12 boules',
            es: '8 pajillas y 12 bolitas',
          },
        },
        {
          id: 'd',
          text: {
            fr: '12 pailles et 6 boules',
            es: '12 pajillas y 6 bolitas',
          },
        },
      ],
      answer: 'a',
      hint: {
        fr: 'Les pailles sont les arêtes, les boules sont les sommets.',
        es: 'Las pajillas son las aristas y las bolitas son los vértices.',
      },
      explanation: {
        fr: 'Un cube a 12 arêtes et 8 sommets : il faut 12 pailles et 8 boules. 6, c’est le nombre de faces.',
        es: 'Un cubo tiene 12 aristas y 8 vértices: hacen falta 12 pajillas y 8 bolitas. 6 es el número de caras.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-losange',
      kind: 'choice',
      prompt: {
        fr: 'Combien d’axes de symétrie a un losange qui n’est pas un carré ?',
        es: '¿Cuántos ejes de simetría tiene un rombo que no es cuadrado?',
      },
      options: [
        { id: 'a', text: '2' },
        { id: 'b', text: '4' },
        { id: 'c', text: '0' },
        { id: 'd', text: '1' },
      ],
      answer: 'a',
      explanation: {
        fr: 'Les deux axes de symétrie du losange sont ses diagonales. Seul le carré en a 4.',
        es: 'Los dos ejes de simetría del rombo son sus diagonales. Solo el cuadrado tiene 4.',
      },
    },
    {
      id: 'quiz-axe-horizontal',
      kind: 'choice',
      prompt: {
        fr: 'Un point est à 2 carreaux au-dessus d’un axe horizontal. Où se trouve son symétrique ?',
        es: 'Un punto está 2 cuadritos encima de un eje horizontal. ¿Dónde está su simétrico?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'À 2 carreaux sous l’axe, sur la même colonne',
            es: '2 cuadritos debajo del eje, en la misma columna',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'À 2 carreaux sous le point',
            es: '2 cuadritos debajo del punto',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'À 4 carreaux sous l’axe',
            es: '4 cuadritos debajo del eje',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'À 2 carreaux à droite du point',
            es: '2 cuadritos a la derecha del punto',
          },
        },
      ],
      answer: 'a',
      explanation: {
        fr: 'Le symétrique est de l’autre côté de l’axe, à la même distance de l’axe, en allant tout droit : 2 carreaux sous l’axe.',
        es: 'El simétrico está del otro lado del eje, a la misma distancia del eje, en línea recta: 2 cuadritos debajo del eje.',
      },
    },
    {
      id: 'quiz-meme-taille',
      kind: 'truefalse',
      prompt: {
        fr: 'Une figure et sa symétrique ont la même forme et la même taille.',
        es: 'Una figura y su simétrica tienen la misma forma y el mismo tamaño.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai. En pliant le long de l’axe, elles se superposent exactement : elles sont retournées, mais identiques.',
        es: 'Verdadero. Al doblar por el eje, coinciden exactamente: están volteadas, pero son iguales.',
      },
    },
    {
      id: 'quiz-cube',
      kind: 'cloze',
      prompt: {
        fr: 'Complète la phrase.',
        es: 'Completa la frase.',
      },
      text: {
        fr: 'Un cube a {1} faces, qui sont toutes des {2} identiques.',
        es: 'Un cubo tiene {1} caras, que son todas {2} iguales.',
      },
      gaps: [
        { id: '1', options: ['6', '8', '4'], answer: 0 },
        {
          id: '2',
          options: [
            { fr: 'triangles', es: 'triángulos' },
            { fr: 'carrés', es: 'cuadrados' },
            { fr: 'disques', es: 'círculos' },
          ],
          answer: 1,
        },
      ],
      explanation: {
        fr: 'Un cube a 6 faces, et ce sont 6 carrés identiques, comme sur un dé.',
        es: 'Un cubo tiene 6 caras, y son 6 cuadrados iguales, como en un dado.',
      },
    },
    {
      id: 'quiz-solides',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque solide à sa description.',
        es: 'Une cada sólido con su descripción.',
      },
      pairs: [
        {
          id: 'cube',
          left: { fr: 'Cube', es: 'Cubo' },
          right: {
            fr: '6 faces carrées identiques',
            es: '6 caras cuadradas iguales',
          },
        },
        {
          id: 'pave',
          left: { fr: 'Pavé droit', es: 'Prisma rectangular' },
          right: {
            fr: '6 faces rectangulaires, identiques deux par deux',
            es: '6 caras rectangulares, iguales de dos en dos',
          },
        },
        {
          id: 'prisme',
          left: { fr: 'Prisme droit', es: 'Prisma recto' },
          right: {
            fr: 'Deux bases identiques reliées par des rectangles',
            es: 'Dos bases iguales unidas por rectángulos',
          },
        },
        {
          id: 'pyramide',
          left: { fr: 'Pyramide', es: 'Pirámide' },
          right: {
            fr: 'Une base et des triangles qui se rejoignent en un sommet',
            es: 'Una base y triángulos que se juntan en un vértice',
          },
        },
      ],
      explanation: {
        fr: 'Le cube a des faces carrées, le pavé droit des faces rectangulaires. Le prisme a deux bases identiques. La pyramide se termine en pointe.',
        es: 'El cubo tiene caras cuadradas y el prisma rectangular caras rectangulares. El prisma recto tiene dos bases iguales. La pirámide termina en punta.',
      },
    },
    {
      id: 'quiz-patron-pave',
      kind: 'choice',
      prompt: {
        fr: 'Un patron est fait de 2 carrés identiques et de 4 rectangles identiques. Quel solide obtient-on en le repliant ?',
        es: 'Un desarrollo plano está hecho de 2 cuadrados iguales y 4 rectángulos iguales. ¿Qué sólido se obtiene al doblarlo?',
      },
      options: [
        {
          id: 'a',
          text: { fr: 'Un pavé droit', es: 'Un prisma rectangular' },
        },
        { id: 'b', text: { fr: 'Un cube', es: 'Un cubo' } },
        {
          id: 'c',
          text: {
            fr: 'Une pyramide à base carrée',
            es: 'Una pirámide de base cuadrada',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Un prisme à base triangulaire',
            es: 'Un prisma de base triangular',
          },
        },
      ],
      answer: 'a',
      explanation: {
        fr: '6 faces, toutes des rectangles ou des carrés, identiques deux par deux : c’est un pavé droit. Ce n’est pas un cube, car ses 6 faces ne sont pas toutes des carrés.',
        es: '6 caras, todas rectángulos o cuadrados, iguales de dos en dos: es un prisma rectangular. No es un cubo, porque sus 6 caras no son todas cuadrados.',
      },
    },
    {
      id: 'quiz-compter',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Combien de petits cubes forment ce pavé ?',
        es: '¿Cuántos cubitos forman este prisma?',
      },
      visual: { kind: 'cubes', length: 5, width: 2, height: 2 },
      answers: ['20'],
      explanation: {
        fr: 'Une couche : 5 × 2 = 10 cubes. Deux couches : 10 × 2 = 20 cubes.',
        es: 'Una capa: 5 × 2 = 10 cubos. Dos capas: 10 × 2 = 20 cubos.',
      },
    },
    {
      id: 'quiz-manque',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Léa veut construire un pavé de 2 couches. Chaque couche a 3 rangées de 3 cubes. Elle a 15 cubes. Combien lui en manque-t-il ?',
        es: 'Lea quiere construir un prisma de 2 capas. Cada capa tiene 3 filas de 3 cubos. Tiene 15 cubos. ¿Cuántos le faltan?',
      },
      answers: ['3'],
      explanation: {
        fr: 'Une couche : 3 × 3 = 9 cubes. Deux couches : 9 × 2 = 18 cubes. Il lui en manque 18 − 15 = 3.',
        es: 'Una capa: 3 × 3 = 9 cubos. Dos capas: 9 × 2 = 18 cubos. Le faltan 18 − 15 = 3.',
      },
    },
  ],
  flashcards: [
    {
      id: 'axe',
      front: {
        fr: 'Qu’est-ce qu’un axe de symétrie ?',
        es: '¿Qué es un eje de simetría?',
      },
      back: {
        fr: 'Une droite qui partage la figure en deux moitiés qui se superposent par pliage.',
        es: 'Una recta que divide la figura en dos mitades que coinciden al doblar.',
      },
    },
    {
      id: 'carre-axes',
      front: {
        fr: 'Combien d’axes de symétrie a un carré ?',
        es: '¿Cuántos ejes de simetría tiene un cuadrado?',
      },
      back: {
        fr: '4 : deux par les milieux des côtés et les deux diagonales.',
        es: '4: dos por los puntos medios de los lados y las dos diagonales.',
      },
    },
    {
      id: 'symetrique',
      front: {
        fr: 'Où est le symétrique d’un point ?',
        es: '¿Dónde está el simétrico de un punto?',
      },
      back: {
        fr: 'De l’autre côté de l’axe, à la même distance de l’axe.',
        es: 'Del otro lado del eje, a la misma distancia del eje.',
      },
    },
    {
      id: 'cube-compte',
      front: {
        fr: 'Combien de faces, d’arêtes et de sommets a un cube ?',
        es: '¿Cuántas caras, aristas y vértices tiene un cubo?',
      },
      back: {
        fr: '6 faces, 12 arêtes, 8 sommets.',
        es: '6 caras, 12 aristas, 8 vértices.',
      },
    },
    {
      id: 'patron-cube',
      front: {
        fr: 'De quoi est fait un patron de cube ?',
        es: '¿De qué está hecho un desarrollo plano de cubo?',
      },
      back: {
        fr: 'De 6 carrés identiques, en un seul morceau.',
        es: 'De 6 cuadrados iguales, en una sola pieza.',
      },
    },
    {
      id: 'compter-cubes',
      front: {
        fr: 'Comment compter les cubes d’un pavé ?',
        es: '¿Cómo se cuentan los cubos de un prisma rectangular?',
      },
      back: {
        fr: 'On compte une couche, puis on multiplie par le nombre de couches.',
        es: 'Se cuenta una capa y luego se multiplica por el número de capas.',
      },
    },
  ],
}
