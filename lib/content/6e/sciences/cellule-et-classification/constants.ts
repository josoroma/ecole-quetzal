import type { Lesson } from '@/lib/content/schema'

export const SIXIEME_SCIENCES_CELLULE_ET_CLASSIFICATION: Lesson = {
  slug: 'cellule-et-classification',
  title: {
    fr: 'Classer les êtres vivants : cellules, espèces et parenté',
    es: 'Clasificar los seres vivos: células, especies y parentesco',
  },
  summary: {
    fr: 'Un chêne, une fourmi et toi êtes faits de cellules. Tu vas voir ce qui réunit les êtres vivants, mesurer ce qui les distingue et lire leurs liens de parenté.',
    es: 'Un roble, una hormiga y tú están hechos de células. Vas a ver qué une a los seres vivos, medir qué los distingue y leer sus lazos de parentesco.',
  },
  minutes: 45,
  objectives: [
    {
      fr: "Je sais dire que tous les êtres vivants sont faits de cellules et nommer les parties d'une cellule.",
      es: 'Sé decir que todos los seres vivos están hechos de células y nombrar las partes de una célula.',
    },
    {
      fr: "Je sais expliquer ce qu'est une espèce et montrer que ses individus ne sont pas identiques.",
      es: 'Sé explicar qué es una especie y mostrar que sus individuos no son idénticos.',
    },
    {
      fr: "Je sais classer des êtres vivants en groupes emboîtés à partir de ce qu'ils possèdent.",
      es: 'Sé clasificar seres vivos en grupos anidados a partir de lo que poseen.',
    },
    {
      fr: 'Je sais lire un arbre de parenté et dire quelles espèces sont les plus proches.',
      es: 'Sé leer un árbol de parentesco y decir qué especies son las más cercanas.',
    },
  ],
  programme: ['sciences-cycle3-2026'],
  sections: [
    {
      id: 'cellule',
      title: {
        fr: 'Tous faits de cellules',
        es: 'Todos hechos de células',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Détache la fine peau transparente qui sépare deux couches d'un oignon. À l'œil nu, elle paraît lisse. Sous un microscope qui grossit cent fois, elle ressemble à un mur de briques. Chaque « brique » est une **cellule**.\n\nOn a trouvé des cellules chez tous les êtres vivants observés jusqu'ici : dans une feuille, dans un muscle, dans une goutte d'eau de mare. La cellule est l'**unité du vivant**.",
            es: 'Desprende la piel fina y transparente que separa dos capas de una cebolla. A simple vista parece lisa. Bajo un microscopio que aumenta cien veces, se parece a una pared de ladrillos. Cada «ladrillo» es una **célula** (*cellule*).\n\nSe han encontrado células en todos los seres vivos observados hasta hoy: en una hoja, en un músculo, en una gota de agua de charco. La célula es la **unidad de lo vivo** (*unité du vivant*).',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: "La **membrane** entoure la cellule et la sépare de l'extérieur.",
              es: 'La **membrana** (*membrane*) rodea la célula y la separa del exterior.',
            },
            {
              fr: "Le **cytoplasme** remplit l'intérieur de la cellule.",
              es: 'El **citoplasma** (*cytoplasme*) llena el interior de la célula.',
            },
            {
              fr: 'Le **noyau** se voit souvent comme une tache plus foncée dans le cytoplasme.',
              es: 'El **núcleo** (*noyau*) se ve a menudo como una mancha más oscura en el citoplasma.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Les cellules des animaux, des plantes et des champignons ont ces trois parties. Celles des plantes et des champignons ont en plus une paroi rigide autour de la membrane. Les bactéries sont des cellules sans noyau.',
            es: 'Las células de los animales, de las plantas y de los hongos tienen esas tres partes. Las de las plantas y de los hongos tienen además una pared rígida alrededor de la membrana. Las bacterias son células sin núcleo.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Une cellule ou beaucoup ?',
            es: '¿Una célula o muchas?',
          },
          headers: [
            { fr: 'Être vivant', es: 'Ser vivo' },
            { fr: 'Nombre de cellules', es: 'Número de células' },
            { fr: "On dit qu'il est", es: 'Se dice que es' },
          ],
          rows: [
            [
              { fr: 'Bactérie', es: 'Bacteria' },
              { fr: 'une seule', es: 'una sola' },
              { fr: 'unicellulaire', es: 'unicelular' },
            ],
            [
              { fr: 'Levure du boulanger', es: 'Levadura de pan' },
              { fr: 'une seule', es: 'una sola' },
              { fr: 'unicellulaire', es: 'unicelular' },
            ],
            [
              {
                fr: 'Paramécie (eau de mare)',
                es: 'Paramecio (agua de charco)',
              },
              { fr: 'une seule', es: 'una sola' },
              { fr: 'unicellulaire', es: 'unicelular' },
            ],
            [
              {
                fr: 'Fourmi, chêne, champignon',
                es: 'Hormiga, roble, hongo',
              },
              { fr: 'un très grand nombre', es: 'un número muy grande' },
              { fr: 'pluricellulaire', es: 'pluricelular' },
            ],
            [
              { fr: 'Être humain', es: 'Ser humano' },
              {
                fr: 'des dizaines de milliers de milliards',
                es: 'decenas de billones',
              },
              { fr: 'pluricellulaire', es: 'pluricelular' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: { fr: 'Un mot né en 1665', es: 'Una palabra nacida en 1665' },
          body: {
            fr: "En 1665, l'Anglais Robert Hooke regarde une lamelle de liège au microscope. Il y voit de petites cases vides et les nomme « cellules ».\n\nLa plupart des cellules d’animaux et de plantes mesurent entre 0,01 mm et 0,1 mm. Il en faut de dix à cent, côte à côte, pour couvrir un millimètre.",
            es: 'En 1665, el inglés Robert Hooke mira una lámina de corcho con el microscopio. Ve pequeñas celdas vacías y las llama «células».\n\nLa mayoría de las células de animales y de plantas miden entre 0,01 mm y 0,1 mm. Hacen falta de diez a cien, una al lado de otra, para cubrir un milímetro.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Deux idées fausses', es: 'Dos ideas equivocadas' },
          body: {
            fr: "Ton corps ne **contient** pas des cellules comme un sac contient des billes : il **est fait** de cellules. La peau, les os, les muscles et le sang sont des assemblages de cellules.\n\nLes plantes sont vivantes et faites de cellules, elles aussi. La peau d'oignon vue au microscope le montre.",
            es: 'Tu cuerpo no **contiene** células como una bolsa contiene canicas: **está hecho** de células. La piel, los huesos, los músculos y la sangre son conjuntos de células.\n\nLas plantas también están vivas y hechas de células. La piel de cebolla vista con el microscopio lo muestra.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-cellules-communes',
            kind: 'choice',
            prompt: {
              fr: "Qu'ont en commun une cellule d'oignon et une cellule de ta joue ?",
              es: '¿Qué tienen en común una célula de cebolla y una célula de tu mejilla?',
            },
            options: [
              {
                id: 'parties',
                text: {
                  fr: 'Une membrane, un cytoplasme et un noyau.',
                  es: 'Una membrana, un citoplasma y un núcleo.',
                },
              },
              {
                id: 'forme',
                text: {
                  fr: 'La même forme et la même taille.',
                  es: 'La misma forma y el mismo tamaño.',
                },
              },
              {
                id: 'rien',
                text: {
                  fr: "Rien : l'une vient d'une plante, l'autre d'un animal.",
                  es: 'Nada: una viene de una planta y la otra de un animal.',
                },
              },
            ],
            answer: 'parties',
            hint: {
              fr: 'Reprends la liste des parties que partagent les cellules des plantes et des animaux.',
              es: 'Repasa la lista de las partes que comparten las células de las plantas y de los animales.',
            },
            explanation: {
              fr: "Les cellules des plantes et des animaux ont une membrane, un cytoplasme et un noyau. Leur forme et leur taille varient, et la cellule d'oignon a une paroi en plus.",
              es: 'Las células de las plantas y de los animales tienen una membrana, un citoplasma y un núcleo. Su forma y su tamaño varían, y la célula de cebolla tiene además una pared.',
            },
          },
        },
      ],
    },
    {
      id: 'espece',
      title: {
        fr: 'Une espèce, des individus tous différents',
        es: 'Una especie, individuos todos diferentes',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Un chihuahua et un saint-bernard se ressemblent peu. Ils appartiennent pourtant à la même **espèce**, le chien : ils peuvent avoir des petits ensemble, et ces petits pourront se reproduire à leur tour.\n\nUn cheval et un âne se ressemblent davantage. Leur petit, le mulet, est presque toujours stérile : il n'aura pas de descendants. Le cheval et l'âne sont donc deux espèces différentes.",
            es: 'Un chihuahua y un san bernardo se parecen poco. Sin embargo, pertenecen a la misma **especie** (*espèce*), el perro: pueden tener crías juntos, y esas crías podrán reproducirse a su vez.\n\nUn caballo y un burro se parecen más. Su cría, la mula, es casi siempre estéril: no tendrá descendientes. El caballo y el burro son entonces dos especies diferentes.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: { fr: "Ce qu'est une espèce", es: 'Qué es una especie' },
          body: {
            fr: "Une **espèce** réunit des êtres vivants qui se ressemblent, peuvent se reproduire entre eux et ont des petits **fertiles**, c'est-à-dire capables de se reproduire eux aussi.",
            es: 'Una **especie** reúne seres vivos que se parecen, pueden reproducirse entre sí y tienen crías **fértiles**, es decir, capaces de reproducirse también.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: "À l'intérieur d'une espèce, aucun individu n'est la copie d'un autre. Taille, couleur, forme : ces différences s'appellent la **variation**. Tu peux la mesurer sur des graines, car chaque graine contient une future plante, donc un individu.",
            es: 'Dentro de una especie, ningún individuo es la copia de otro. Tamaño, color, forma: esas diferencias se llaman **variación** (*variation*). Puedes medirla en semillas, porque cada semilla contiene una futura planta, es decir, un individuo.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'À faire à la maison : mesurer la variation',
            es: 'Para hacer en casa: medir la variación',
          },
          steps: [
            {
              text: {
                fr: "**Matériel** : 20 haricots secs d'un même paquet, une règle graduée en millimètres, ton cahier.\n\n**Sécurité** : ne mets aucune graine dans ta bouche, ton nez ou tes oreilles. Les haricots secs crus ne se mangent pas.",
                es: '**Material**: 20 frijoles secos de un mismo paquete, una regla graduada en milímetros, tu cuaderno.\n\n**Seguridad**: no te metas ninguna semilla en la boca, la nariz o los oídos. Los frijoles secos crudos no se comen.',
              },
            },
            {
              text: {
                fr: 'Avant de mesurer, écris ta prévision : les 20 haricots auront-ils tous la même longueur ?',
                es: 'Antes de medir, escribe tu predicción: ¿los 20 frijoles tendrán todos la misma longitud?',
              },
            },
            {
              text: {
                fr: 'Pose chaque haricot le long de la règle et lis sa longueur au millimètre près. Mesure-les tous de la même façon, dans le sens de la longueur.',
                es: 'Coloca cada frijol a lo largo de la regla y lee su longitud con precisión de un milímetro. Mídelos todos de la misma manera, a lo largo.',
              },
            },
            {
              text: {
                fr: 'Recopie ce tableau, avec une ligne par longueur trouvée, et compte les haricots de chaque longueur.',
                es: 'Copia esta tabla, con una fila por cada longitud encontrada, y cuenta los frijoles de cada longitud.',
              },
              visual: {
                kind: 'table',
                headers: [
                  { fr: 'Longueur (mm)', es: 'Longitud (mm)' },
                  { fr: 'Nombre de haricots', es: 'Número de frijoles' },
                ],
                rows: [
                  ['…', '…'],
                  ['…', '…'],
                  ['…', '…'],
                  ['…', '…'],
                ],
              },
            },
            {
              text: {
                fr: 'Trace un diagramme en barres : les longueurs en bas, le nombre de haricots en hauteur.',
                es: 'Traza un diagrama de barras: las longitudes abajo, el número de frijoles en altura.',
              },
            },
            {
              text: {
                fr: 'Compare avec ta prévision. Quelle longueur revient le plus souvent ? Quel écart y a-t-il entre le haricot le plus court et le plus long ?',
                es: 'Compara con tu predicción. ¿Qué longitud aparece más veces? ¿Qué diferencia hay entre el frijol más corto y el más largo?',
              },
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Un exemple de résultat',
            es: 'Un ejemplo de resultado',
          },
          lab: {
            id: 'bar-chart',
            title: {
              fr: "Longueur de 20 haricots noirs d'un même paquet",
              es: 'Longitud de 20 frijoles negros de un mismo paquete',
            },
            unit: { fr: 'haricots', es: 'frijoles' },
            data: [
              { label: '8 mm', value: 2 },
              { label: '9 mm', value: 5 },
              { label: '10 mm', value: 7 },
              { label: '11 mm', value: 4 },
              { label: '12 mm', value: 2 },
            ],
          },
          caption: {
            fr: 'Les 20 graines sont de la même espèce, et leurs longueurs vont de 8 à 12 mm. Compare avec ton propre diagramme.',
            es: 'Las 20 semillas son de la misma especie, y sus longitudes van de 8 a 12 mm. Compara con tu propio diagrama.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Se ressembler ne suffit pas',
            es: 'Parecerse no basta',
          },
          body: {
            fr: "Deux êtres vivants qui se ressemblent ne sont pas toujours de la même espèce : pense au cheval et à l'âne. Deux êtres vivants très différents peuvent en faire partie : pense au chihuahua et au saint-bernard. Ce qui compte, c'est de pouvoir avoir ensemble des petits fertiles.",
            es: 'Dos seres vivos que se parecen no siempre son de la misma especie: piensa en el caballo y el burro. Dos seres vivos muy diferentes pueden serlo: piensa en el chihuahua y el san bernardo. Lo que cuenta es poder tener juntos crías fértiles.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-races',
            kind: 'truefalse',
            prompt: {
              fr: 'Deux chiens de races différentes appartiennent à deux espèces différentes.',
              es: 'Dos perros de razas diferentes pertenecen a dos especies diferentes.',
            },
            answer: false,
            hint: {
              fr: 'Leurs petits pourront-ils se reproduire ?',
              es: '¿Sus crías podrán reproducirse?',
            },
            explanation: {
              fr: "Faux. Deux chiens de races différentes peuvent avoir des petits fertiles : ils sont de la même espèce. Les races montrent la variation à l'intérieur de l'espèce.",
              es: 'Falso. Dos perros de razas diferentes pueden tener crías fértiles: son de la misma especie. Las razas muestran la variación dentro de la especie.',
            },
          },
        },
      ],
    },
    {
      id: 'groupes-emboites',
      title: {
        fr: 'Classer par ce que les êtres vivants possèdent',
        es: 'Clasificar por lo que los seres vivos poseen',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Pour ranger une bibliothèque, on choisit une règle : par taille, par couleur ou par auteur. Pour les êtres vivants, les scientifiques ont choisi une règle unique. Ils regroupent ceux qui **possèdent** les mêmes caractères, appelés **attributs** : des poils, des plumes, un squelette avec des vertèbres, six pattes.',
            es: 'Para ordenar una biblioteca, se elige una regla: por tamaño, por color o por autor. Para los seres vivos, los científicos eligieron una regla única. Agrupan a los que **poseen** los mismos caracteres, llamados **atributos** (*attributs*): pelos, plumas, un esqueleto con vértebras, seis patas.',
          },
        },
        {
          kind: 'table',
          caption: { fr: 'Qui possède quoi ?', es: '¿Quién posee qué?' },
          headers: [
            'Animal',
            { fr: 'Vertèbres', es: 'Vértebras' },
            { fr: 'Quatre membres', es: 'Cuatro extremidades' },
            { fr: 'Poils et mamelles', es: 'Pelos y mamas' },
            { fr: 'Plumes', es: 'Plumas' },
          ],
          rows: [
            [
              { fr: 'Truite', es: 'Trucha' },
              { fr: 'oui', es: 'sí' },
              { fr: 'non', es: 'no' },
              { fr: 'non', es: 'no' },
              { fr: 'non', es: 'no' },
            ],
            [
              { fr: 'Grenouille', es: 'Rana' },
              { fr: 'oui', es: 'sí' },
              { fr: 'oui', es: 'sí' },
              { fr: 'non', es: 'no' },
              { fr: 'non', es: 'no' },
            ],
            [
              { fr: 'Pigeon', es: 'Paloma' },
              { fr: 'oui', es: 'sí' },
              { fr: 'oui', es: 'sí' },
              { fr: 'non', es: 'no' },
              { fr: 'oui', es: 'sí' },
            ],
            [
              { fr: 'Chat', es: 'Gato' },
              { fr: 'oui', es: 'sí' },
              { fr: 'oui', es: 'sí' },
              { fr: 'oui', es: 'sí' },
              { fr: 'non', es: 'no' },
            ],
            [
              { fr: 'Chauve-souris', es: 'Murciélago' },
              { fr: 'oui', es: 'sí' },
              { fr: 'oui', es: 'sí' },
              { fr: 'oui', es: 'sí' },
              { fr: 'non', es: 'no' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: "Les cinq animaux ont des vertèbres : ils forment le groupe des **vertébrés**. Quatre d'entre eux ont quatre membres, qu'il s'agisse de pattes, de bras ou d'ailes : ce sont les **tétrapodes**, un groupe placé à l'intérieur du premier. Parmi les tétrapodes, le chat et la chauve-souris ont des poils et des mamelles : ce sont des **mammifères**. Le pigeon a des plumes : c'est un **oiseau**.\n\nLes groupes rentrent les uns dans les autres comme des boîtes. On parle de **groupes emboîtés**.",
            es: 'Los cinco animales tienen vértebras: forman el grupo de los **vertebrados**. Cuatro de ellos tienen cuatro extremidades, sean patas, brazos o alas: son los **tetrápodos**, un grupo situado dentro del primero. Entre los tetrápodos, el gato y el murciélago tienen pelos y mamas: son **mamíferos**. La paloma tiene plumas: es un **ave**.\n\nLos grupos entran unos dentro de otros como cajas. Se habla de **grupos anidados** (*groupes emboîtés*).',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Range les êtres vivants dans les boîtes',
            es: 'Coloca los seres vivos en las cajas',
          },
          lab: { id: 'classification' },
          caption: {
            fr: 'Regarde ce que chaque être vivant possède avant de le placer.',
            es: 'Mira lo que posee cada ser vivo antes de colocarlo.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Ce qui ne sert pas à classer',
            es: 'Lo que no sirve para clasificar',
          },
          body: {
            fr: "On ne classe pas d'après ce qu'un animal **fait** ni d'après l'endroit où il vit. La chauve-souris vole, mais elle a des poils et allaite ses petits : c'est un mammifère, comme le chat. Le dauphin nage et allaite aussi : c'est un mammifère.\n\nOn ne classe pas non plus d'après ce qui **manque**. « Invertébrés » veut dire « sans vertèbres ». Ce mot réunit des animaux aussi différents qu'une méduse et une abeille : les scientifiques n'en font pas un groupe.",
            es: 'No se clasifica según lo que un animal **hace** ni según el lugar donde vive. El murciélago vuela, pero tiene pelos y amamanta a sus crías: es un mamífero, como el gato. El delfín nada y también amamanta: es un mamífero.\n\nTampoco se clasifica según lo que **falta**. «Invertebrados» quiere decir «sin vértebras». Esa palabra reúne animales tan diferentes como una medusa y una abeja: los científicos no lo consideran un grupo.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-chauve-souris',
            kind: 'choice',
            prompt: {
              fr: 'La chauve-souris vole comme le pigeon. Dans quel groupe la place-t-on ?',
              es: 'El murciélago vuela como la paloma. ¿En qué grupo se coloca?',
            },
            options: [
              {
                id: 'mammiferes',
                text: {
                  fr: 'Avec le chat, dans les mammifères : elle a des poils et des mamelles.',
                  es: 'Con el gato, en los mamíferos: tiene pelos y mamas.',
                },
              },
              {
                id: 'oiseaux',
                text: {
                  fr: 'Avec le pigeon, dans les oiseaux : elle vole.',
                  es: 'Con la paloma, en las aves: vuela.',
                },
              },
              {
                id: 'a-part',
                text: {
                  fr: 'Dans un groupe à part, celui des animaux qui volent la nuit.',
                  es: 'En un grupo aparte, el de los animales que vuelan de noche.',
                },
              },
            ],
            answer: 'mammiferes',
            hint: {
              fr: 'Cherche ce que la chauve-souris possède, pas ce qu’elle fait.',
              es: 'Busca lo que el murciélago posee, no lo que hace.',
            },
            explanation: {
              fr: 'Voler est une action, pas un attribut. La chauve-souris possède des poils et des mamelles : elle est dans le groupe des mammifères. Elle n’a pas de plumes.',
              es: 'Volar es una acción, no un atributo. El murciélago posee pelos y mamas: está en el grupo de los mamíferos. No tiene plumas.',
            },
          },
        },
      ],
    },
    {
      id: 'parente',
      title: {
        fr: 'Lire qui est proche de qui',
        es: 'Leer quién está cerca de quién',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dans une famille, on ressemble souvent plus à ses frères et sœurs qu’à des cousins éloignés. Les ancêtres communs sont plus proches : ce sont les parents. Entre espèces, le raisonnement est le même. Plus deux espèces partagent d’attributs, plus elles sont **proches parentes** : leur **ancêtre commun** est plus récent.',
            es: 'En una familia, uno suele parecerse más a sus hermanos que a unos primos lejanos. Los ancestros comunes son más cercanos: son los padres. Entre especies, el razonamiento es el mismo. Cuantos más atributos comparten dos especies, más **emparentadas** están: su **ancestro común** (*ancêtre commun*) es más reciente.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Qui est le plus proche du chat : le pigeon ou la truite ?',
            es: '¿Quién está más cerca del gato: la paloma o la trucha?',
          },
          steps: [
            {
              text: {
                fr: 'Compte les attributs partagés dans le tableau. Chat et truite : un seul, les vertèbres.',
                es: 'Cuenta los atributos compartidos en la tabla. Gato y trucha: uno solo, las vértebras.',
              },
            },
            {
              text: {
                fr: 'Chat et pigeon : deux, les vertèbres et les quatre membres.',
                es: 'Gato y paloma: dos, las vértebras y las cuatro extremidades.',
              },
            },
            {
              text: {
                fr: 'Le chat et le pigeon sont réunis dans un groupe plus petit, les tétrapodes, où la truite n’entre pas.',
                es: 'El gato y la paloma están reunidos en un grupo más pequeño, los tetrápodos, donde la trucha no entra.',
              },
            },
            {
              text: {
                fr: 'Le chat est donc **plus proche parent du pigeon** que de la truite. L’ancêtre commun au chat et au pigeon a vécu après l’ancêtre commun aux trois.',
                es: 'El gato está entonces **más emparentado con la paloma** que con la trucha. El ancestro común del gato y la paloma vivió después del ancestro común de los tres.',
              },
            },
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'On dessine ces liens sous la forme d’un **arbre de parenté**. Chaque bout de branche porte une espèce. Chaque point où deux branches se rejoignent est un ancêtre commun. On y note l’attribut nouveau que cet ancêtre a transmis à ses descendants.',
            es: 'Estos lazos se dibujan en forma de **árbol de parentesco** (*arbre de parenté*). Cada punta de rama lleva una especie. Cada punto donde se unen dos ramas es un ancestro común. Allí se anota el atributo nuevo que ese ancestro transmitió a sus descendientes.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: "L'arbre de parenté des cinq animaux, écrit en mots",
            es: 'El árbol de parentesco de los cinco animales, escrito con palabras',
          },
          headers: [
            { fr: 'Ancêtre commun', es: 'Ancestro común' },
            { fr: 'Attribut nouveau', es: 'Atributo nuevo' },
            {
              fr: 'Espèces qui en descendent',
              es: 'Especies que descienden de él',
            },
          ],
          rows: [
            [
              { fr: 'le plus ancien', es: 'el más antiguo' },
              { fr: 'vertèbres', es: 'vértebras' },
              {
                fr: 'truite, grenouille, pigeon, chat, chauve-souris',
                es: 'trucha, rana, paloma, gato, murciélago',
              },
            ],
            [
              { fr: 'plus récent', es: 'más reciente' },
              { fr: 'quatre membres', es: 'cuatro extremidades' },
              {
                fr: 'grenouille, pigeon, chat, chauve-souris',
                es: 'rana, paloma, gato, murciélago',
              },
            ],
            [
              { fr: 'le plus récent', es: 'el más reciente' },
              { fr: 'poils et mamelles', es: 'pelos y mamas' },
              { fr: 'chat, chauve-souris', es: 'gato, murciélago' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: "L'erreur à éviter", es: 'El error que hay que evitar' },
          body: {
            fr: "Sur un arbre de parenté, aucune espèce d'aujourd'hui n'est l'ancêtre d'une autre. L'être humain ne descend pas du chimpanzé. Les deux espèces ont un ancêtre commun, qui n'était ni l'un ni l'autre et qui a disparu depuis des millions d'années.",
            es: 'En un árbol de parentesco, ninguna especie de hoy es el ancestro de otra. El ser humano no desciende del chimpancé. Las dos especies tienen un ancestro común, que no era ni uno ni otro y que desapareció hace millones de años.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-proche-parent',
            kind: 'choice',
            prompt: {
              fr: "D'après le tableau des attributs, quel animal est le plus proche parent de la chauve-souris ?",
              es: 'Según la tabla de atributos, ¿qué animal es el pariente más cercano del murciélago?',
            },
            options: [
              { id: 'chat', text: { fr: 'le chat', es: 'el gato' } },
              { id: 'pigeon', text: { fr: 'le pigeon', es: 'la paloma' } },
              {
                id: 'grenouille',
                text: { fr: 'la grenouille', es: 'la rana' },
              },
              { id: 'truite', text: { fr: 'la truite', es: 'la trucha' } },
            ],
            answer: 'chat',
            hint: {
              fr: 'Compte les attributs que chaque animal partage avec la chauve-souris.',
              es: 'Cuenta los atributos que cada animal comparte con el murciélago.',
            },
            explanation: {
              fr: 'Le chat partage trois attributs avec la chauve-souris : vertèbres, quatre membres, poils et mamelles. Le pigeon et la grenouille en partagent deux, la truite un seul.',
              es: 'El gato comparte tres atributos con el murciélago: vértebras, cuatro extremidades, pelos y mamas. La paloma y la rana comparten dos, la trucha uno solo.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: "Tous les êtres vivants sont faits de **cellules**. Une cellule d'animal ou de plante a une membrane, un cytoplasme et un noyau.",
      es: 'Todos los seres vivos están hechos de **células**. Una célula de animal o de planta tiene una membrana, un citoplasma y un núcleo.',
    },
    {
      fr: 'Une **espèce** réunit des individus qui se ressemblent et peuvent avoir ensemble des petits fertiles. Ces individus ne sont jamais identiques : c’est la **variation**.',
      es: 'Una **especie** reúne individuos que se parecen y pueden tener juntos crías fértiles. Esos individuos nunca son idénticos: es la **variación**.',
    },
    {
      fr: "On classe les êtres vivants d'après les **attributs** qu'ils possèdent, en **groupes emboîtés**.",
      es: 'Los seres vivos se clasifican según los **atributos** que poseen, en **grupos anidados**.',
    },
    {
      fr: 'Plus deux espèces partagent d’attributs, plus leur **ancêtre commun** est récent : elles sont proches parentes.',
      es: 'Cuantos más atributos comparten dos especies, más reciente es su **ancestro común**: están muy emparentadas.',
    },
    {
      fr: "Aucune espèce d'aujourd'hui n'est l'ancêtre d'une autre.",
      es: 'Ninguna especie de hoy es el ancestro de otra.',
    },
  ],
  terms: [
    {
      term: { fr: 'cellule', es: 'cellule (célula)' },
      definition: {
        fr: 'La plus petite unité vivante. Tous les êtres vivants en sont faits.',
        es: 'La unidad viva más pequeña. Todos los seres vivos están hechos de ellas.',
      },
    },
    {
      term: { fr: 'membrane', es: 'membrane (membrana)' },
      definition: {
        fr: "L'enveloppe qui entoure la cellule.",
        es: 'La envoltura que rodea la célula.',
      },
    },
    {
      term: { fr: 'noyau', es: 'noyau (núcleo)' },
      definition: {
        fr: 'Partie de la cellule, souvent visible comme une tache foncée dans le cytoplasme.',
        es: 'Parte de la célula, a menudo visible como una mancha oscura en el citoplasma.',
      },
    },
    {
      term: { fr: 'espèce', es: 'espèce (especie)' },
      definition: {
        fr: 'Ensemble d’êtres vivants qui se ressemblent et peuvent avoir ensemble des petits fertiles.',
        es: 'Conjunto de seres vivos que se parecen y pueden tener juntos crías fértiles.',
      },
    },
    {
      term: { fr: 'variation', es: 'variation (variación)' },
      definition: {
        fr: "Les différences entre les individus d'une même espèce.",
        es: 'Las diferencias entre los individuos de una misma especie.',
      },
    },
    {
      term: { fr: 'attribut', es: 'attribut (atributo)' },
      definition: {
        fr: "Un caractère qu'un être vivant possède et qui sert à le classer : des plumes, des poils, six pattes.",
        es: 'Un carácter que un ser vivo posee y que sirve para clasificarlo: plumas, pelos, seis patas.',
      },
    },
    {
      term: {
        fr: 'groupes emboîtés',
        es: 'groupes emboîtés (grupos anidados)',
      },
      definition: {
        fr: 'Des groupes rangés les uns dans les autres : les mammifères dans les tétrapodes, les tétrapodes dans les vertébrés.',
        es: 'Grupos colocados unos dentro de otros: los mamíferos en los tetrápodos, los tetrápodos en los vertebrados.',
      },
    },
    {
      term: { fr: 'ancêtre commun', es: 'ancêtre commun (ancestro común)' },
      definition: {
        fr: 'Un être vivant du passé dont descendent deux espèces ou plus.',
        es: 'Un ser vivo del pasado del que descienden dos o más especies.',
      },
    },
  ],
  practice: [
    {
      id: 'plantes-cellules',
      kind: 'truefalse',
      prompt: {
        fr: 'Seuls les animaux sont faits de cellules ; les plantes n’en ont pas.',
        es: 'Solo los animales están hechos de células; las plantas no tienen.',
      },
      answer: false,
      hint: {
        fr: 'Rappelle-toi ce que montre la peau d’oignon au microscope.',
        es: 'Recuerda lo que muestra la piel de cebolla con el microscopio.',
      },
      explanation: {
        fr: 'Faux. Tous les êtres vivants sont faits de cellules : animaux, plantes, champignons, bactéries. La peau d’oignon en est un assemblage.',
        es: 'Falso. Todos los seres vivos están hechos de células: animales, plantas, hongos, bacterias. La piel de cebolla es un conjunto de ellas.',
      },
    },
    {
      id: 'parties-cellule',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque partie de la cellule à sa description.',
        es: 'Une cada parte de la célula con su descripción.',
      },
      pairs: [
        {
          id: 'membrane',
          left: { fr: 'membrane', es: 'membrana' },
          right: {
            fr: 'entoure la cellule',
            es: 'rodea la célula',
          },
        },
        {
          id: 'cytoplasme',
          left: { fr: 'cytoplasme', es: 'citoplasma' },
          right: {
            fr: "remplit l'intérieur de la cellule",
            es: 'llena el interior de la célula',
          },
        },
        {
          id: 'noyau',
          left: { fr: 'noyau', es: 'núcleo' },
          right: {
            fr: 'tache plus foncée dans le cytoplasme',
            es: 'mancha más oscura en el citoplasma',
          },
        },
        {
          id: 'paroi',
          left: { fr: 'paroi', es: 'pared' },
          right: {
            fr: 'enveloppe rigide en plus, chez les plantes',
            es: 'envoltura rígida adicional, en las plantas',
          },
        },
      ],
      hint: {
        fr: 'Va de l’extérieur vers l’intérieur : enveloppe, contenu, tache.',
        es: 'Ve de afuera hacia adentro: envoltura, contenido, mancha.',
      },
      explanation: {
        fr: 'La membrane délimite la cellule, le cytoplasme la remplit, le noyau s’y trouve. Les cellules des plantes ont une paroi autour de la membrane.',
        es: 'La membrana delimita la célula, el citoplasma la llena, el núcleo está dentro. Las células de las plantas tienen una pared alrededor de la membrana.',
      },
    },
    {
      id: 'uni-pluri',
      kind: 'classify',
      prompt: {
        fr: 'Une seule cellule ou un très grand nombre ?',
        es: '¿Una sola célula o un número muy grande?',
      },
      categories: [
        { id: 'uni', label: { fr: 'Unicellulaire', es: 'Unicelular' } },
        { id: 'pluri', label: { fr: 'Pluricellulaire', es: 'Pluricelular' } },
      ],
      items: [
        {
          id: 'bacterie',
          text: { fr: 'bactérie', es: 'bacteria' },
          category: 'uni',
        },
        {
          id: 'levure',
          text: { fr: 'levure du boulanger', es: 'levadura de pan' },
          category: 'uni',
        },
        {
          id: 'paramecie',
          text: { fr: 'paramécie', es: 'paramecio' },
          category: 'uni',
        },
        {
          id: 'fourmi',
          text: { fr: 'fourmi', es: 'hormiga' },
          category: 'pluri',
        },
        {
          id: 'fougere',
          text: { fr: 'fougère', es: 'helecho' },
          category: 'pluri',
        },
        {
          id: 'humain',
          text: { fr: 'être humain', es: 'ser humano' },
          category: 'pluri',
        },
      ],
      hint: {
        fr: 'Les êtres vivants visibles à l’œil nu sont faits de très nombreuses cellules.',
        es: 'Los seres vivos visibles a simple vista están hechos de muchísimas células.',
      },
      explanation: {
        fr: 'La bactérie, la levure et la paramécie sont faites d’une seule cellule : on ne les voit qu’au microscope. La fourmi, la fougère et l’être humain en ont un très grand nombre.',
        es: 'La bacteria, la levadura y el paramecio están hechos de una sola célula: solo se ven con el microscopio. La hormiga, el helecho y el ser humano tienen un número muy grande.',
      },
    },
    {
      id: 'cellules-alignees',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Une cellule mesure 0,05 mm de long. Combien de cellules faut-il aligner pour atteindre 1 mm ?',
        es: 'Una célula mide 0,05 mm de largo. ¿Cuántas células hay que alinear para llegar a 1 mm?',
      },
      answers: ['20'],
      hint: {
        fr: 'Combien de fois 0,05 dans 1 ? Pense à 5 centièmes dans 100 centièmes.',
        es: '¿Cuántas veces cabe 0,05 en 1? Piensa en 5 centésimas dentro de 100 centésimas.',
      },
      explanation: {
        fr: '0,05 mm, c’est 5 centièmes de millimètre. Il en faut 20 pour faire 100 centièmes : 20 × 0,05 = 1 mm.',
        es: '0,05 mm son 5 centésimas de milímetro. Hacen falta 20 para tener 100 centésimas: 20 × 0,05 = 1 mm.',
      },
    },
    {
      id: 'cheval-ane',
      kind: 'choice',
      prompt: {
        fr: "Pourquoi dit-on que le cheval et l'âne sont deux espèces différentes ?",
        es: '¿Por qué se dice que el caballo y el burro son dos especies diferentes?',
      },
      options: [
        {
          id: 'sterile',
          text: {
            fr: 'Leur petit, le mulet, est presque toujours stérile.',
            es: 'Su cría, la mula, es casi siempre estéril.',
          },
        },
        {
          id: 'taille',
          text: {
            fr: "Ils n'ont pas la même taille.",
            es: 'No tienen el mismo tamaño.',
          },
        },
        {
          id: 'aucun-petit',
          text: {
            fr: 'Ils ne peuvent avoir aucun petit ensemble.',
            es: 'No pueden tener ninguna cría juntos.',
          },
        },
        {
          id: 'pays',
          text: {
            fr: 'Ils ne vivent pas dans les mêmes pays.',
            es: 'No viven en los mismos países.',
          },
        },
      ],
      answer: 'sterile',
      hint: {
        fr: 'Relis la définition : que doivent pouvoir faire les petits ?',
        es: 'Vuelve a leer la definición: ¿qué deben poder hacer las crías?',
      },
      explanation: {
        fr: 'Le cheval et l’âne peuvent avoir un petit, mais ce mulet ne peut presque jamais se reproduire. Les petits ne sont pas fertiles : ce sont deux espèces.',
        es: 'El caballo y el burro pueden tener una cría, pero esa mula casi nunca puede reproducirse. Las crías no son fértiles: son dos especies.',
      },
    },
    {
      id: 'lecture-haricots',
      kind: 'choice',
      prompt: {
        fr: 'Ce diagramme montre la longueur de 20 haricots. Quelle longueur est la plus fréquente ?',
        es: 'Este diagrama muestra la longitud de 20 frijoles. ¿Qué longitud es la más frecuente?',
      },
      visual: {
        kind: 'bars',
        unit: { fr: 'haricots', es: 'frijoles' },
        data: [
          { label: '8 mm', value: 2 },
          { label: '9 mm', value: 5 },
          { label: '10 mm', value: 7 },
          { label: '11 mm', value: 4 },
          { label: '12 mm', value: 2 },
        ],
      },
      options: [
        { id: 'a', text: '10 mm' },
        { id: 'b', text: '12 mm' },
        { id: 'c', text: '7 mm' },
        { id: 'd', text: '9 mm' },
      ],
      answer: 'a',
      hint: {
        fr: 'Cherche la barre la plus haute, puis lis la longueur écrite dessous.',
        es: 'Busca la barra más alta y luego lee la longitud escrita debajo.',
      },
      explanation: {
        fr: 'La barre la plus haute est celle de 10 mm : 7 haricots ont cette longueur. 12 mm est la plus grande longueur, pas la plus fréquente, et 7 est un nombre de haricots.',
        es: 'La barra más alta es la de 10 mm: 7 frijoles tienen esa longitud. 12 mm es la mayor longitud, no la más frecuente, y 7 es un número de frijoles.',
      },
    },
    {
      id: 'vrais-attributs',
      kind: 'multi',
      prompt: {
        fr: 'Quels critères sont des attributs utilisables pour classer ?',
        es: '¿Qué criterios son atributos que sirven para clasificar?',
      },
      options: [
        { id: 'a', text: { fr: 'avoir des plumes', es: 'tener plumas' } },
        { id: 'b', text: { fr: 'voler', es: 'volar' } },
        { id: 'c', text: { fr: 'avoir six pattes', es: 'tener seis patas' } },
        { id: 'd', text: { fr: "vivre dans l'eau", es: 'vivir en el agua' } },
        {
          id: 'e',
          text: {
            fr: 'avoir un squelette avec des vertèbres',
            es: 'tener un esqueleto con vértebras',
          },
        },
        {
          id: 'f',
          text: { fr: 'ne pas avoir de pattes', es: 'no tener patas' },
        },
      ],
      answers: ['a', 'c', 'e'],
      hint: {
        fr: 'Un attribut est quelque chose que l’être vivant possède sur lui.',
        es: 'Un atributo es algo que el ser vivo posee en su cuerpo.',
      },
      explanation: {
        fr: 'Les plumes, les six pattes et les vertèbres sont des attributs : l’animal les possède. Voler est une action, vivre dans l’eau un milieu, et « ne pas avoir » décrit un manque.',
        es: 'Las plumas, las seis patas y las vértebras son atributos: el animal los posee. Volar es una acción, vivir en el agua un medio, y «no tener» describe una falta.',
      },
    },
    {
      id: 'boites-du-chat',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec le nom du bon groupe.',
        es: 'Completa con el nombre del grupo correcto.',
      },
      text: {
        fr: 'Le chat a des vertèbres : il est dans les {1}. Il a quatre membres : il est aussi dans les {2}. Il a des poils et des mamelles : il est enfin dans les {3}.',
        es: 'El gato tiene vértebras: está en los {1}. Tiene cuatro extremidades: también está en los {2}. Tiene pelos y mamas: está por último en los {3}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'insectes', es: 'insectos' },
            { fr: 'vertébrés', es: 'vertebrados' },
            { fr: 'mammifères', es: 'mamíferos' },
          ],
          answer: 1,
        },
        {
          id: '2',
          options: [
            { fr: 'tétrapodes', es: 'tetrápodos' },
            { fr: 'oiseaux', es: 'pájaros' },
            { fr: 'insectes', es: 'insectos' },
          ],
          answer: 0,
        },
        {
          id: '3',
          options: [
            { fr: 'vertébrés', es: 'vertebrados' },
            { fr: 'tétrapodes', es: 'tetrápodos' },
            { fr: 'mammifères', es: 'mamíferos' },
          ],
          answer: 2,
        },
      ],
      hint: {
        fr: 'Chaque attribut ouvre une boîte plus petite, rangée dans la précédente.',
        es: 'Cada atributo abre una caja más pequeña, colocada dentro de la anterior.',
      },
      explanation: {
        fr: 'Vertèbres : vertébrés. Quatre membres : tétrapodes. Poils et mamelles : mammifères. Le chat appartient aux trois groupes à la fois, car ils sont emboîtés.',
        es: 'Vértebras: vertebrados. Cuatro extremidades: tetrápodos. Pelos y mamas: mamíferos. El gato pertenece a los tres grupos a la vez, porque están anidados.',
      },
    },
    {
      id: 'du-plus-grand',
      kind: 'order',
      prompt: {
        fr: 'Range ces groupes du plus grand au plus petit : chaque groupe contient le suivant.',
        es: 'Ordena estos grupos del más grande al más pequeño: cada grupo contiene al siguiente.',
      },
      items: [
        { id: 'animaux', text: { fr: 'animaux', es: 'animales' } },
        { id: 'vertebres', text: { fr: 'vertébrés', es: 'vertebrados' } },
        { id: 'tetrapodes', text: { fr: 'tétrapodes', es: 'tetrápodos' } },
        { id: 'mammiferes', text: { fr: 'mammifères', es: 'mamíferos' } },
      ],
      hint: {
        fr: 'Demande-toi lequel des groupes contient tous les autres.',
        es: 'Pregúntate cuál de los grupos contiene a todos los demás.',
      },
      explanation: {
        fr: 'Tous les mammifères sont des tétrapodes, tous les tétrapodes sont des vertébrés, et tous les vertébrés sont des animaux.',
        es: 'Todos los mamíferos son tetrápodos, todos los tetrápodos son vertebrados y todos los vertebrados son animales.',
      },
    },
    {
      id: 'parent-fourmi',
      kind: 'choice',
      prompt: {
        fr: "D'après ce tableau, quel animal est le plus proche parent de la fourmi ?",
        es: 'Según esta tabla, ¿qué animal es el pariente más cercano de la hormiga?',
      },
      visual: {
        kind: 'table',
        headers: [
          'Animal',
          { fr: 'Pattes articulées', es: 'Patas articuladas' },
          { fr: 'Six pattes et antennes', es: 'Seis patas y antenas' },
        ],
        rows: [
          [
            { fr: 'Fourmi', es: 'Hormiga' },
            { fr: 'oui', es: 'sí' },
            { fr: 'oui', es: 'sí' },
          ],
          [
            { fr: 'Abeille', es: 'Abeja' },
            { fr: 'oui', es: 'sí' },
            { fr: 'oui', es: 'sí' },
          ],
          [
            { fr: 'Araignée', es: 'Araña' },
            { fr: 'oui', es: 'sí' },
            { fr: 'non', es: 'no' },
          ],
          [
            { fr: 'Escargot', es: 'Caracol' },
            { fr: 'non', es: 'no' },
            { fr: 'non', es: 'no' },
          ],
        ],
      },
      options: [
        { id: 'abeille', text: { fr: "l'abeille", es: 'la abeja' } },
        { id: 'araignee', text: { fr: "l'araignée", es: 'la araña' } },
        { id: 'escargot', text: { fr: "l'escargot", es: 'el caracol' } },
      ],
      answer: 'abeille',
      hint: {
        fr: 'Compte les « oui » que chaque animal partage avec la fourmi.',
        es: 'Cuenta los «sí» que cada animal comparte con la hormiga.',
      },
      explanation: {
        fr: "L'abeille partage deux attributs avec la fourmi, l'araignée un seul, l'escargot aucun. La fourmi et l'abeille sont des insectes : elles sont les plus proches parentes.",
        es: 'La abeja comparte dos atributos con la hormiga, la araña uno solo, el caracol ninguno. La hormiga y la abeja son insectos: son las más emparentadas.',
      },
    },
    {
      id: 'probleme-dauphin',
      kind: 'choice',
      prompt: {
        fr: 'Yuki pense que le dauphin est un poisson : il vit dans la mer et il a des nageoires. Or la femelle dauphin allaite son petit avec ses mamelles. Dans quel groupe classer le dauphin ?',
        es: 'Yuki piensa que el delfín es un pez: vive en el mar y tiene aletas. Pero la hembra del delfín amamanta a su cría con sus mamas. ¿En qué grupo se clasifica el delfín?',
      },
      options: [
        {
          id: 'mammiferes',
          text: {
            fr: 'Dans les mammifères : il possède des mamelles, comme le chat.',
            es: 'En los mamíferos: posee mamas, como el gato.',
          },
        },
        {
          id: 'poissons',
          text: {
            fr: 'Avec la truite : il nage dans la mer.',
            es: 'Con la trucha: nada en el mar.',
          },
        },
        {
          id: 'deux',
          text: {
            fr: 'Dans un groupe spécial, celui des animaux marins.',
            es: 'En un grupo especial, el de los animales marinos.',
          },
        },
      ],
      answer: 'mammiferes',
      hint: {
        fr: 'Sépare ce que le dauphin fait, où il vit, et ce qu’il possède.',
        es: 'Separa lo que el delfín hace, dónde vive y lo que posee.',
      },
      explanation: {
        fr: 'Vivre dans la mer et nager ne sont pas des attributs. Les mamelles en sont un : le dauphin est un mammifère, plus proche parent du chat que de la truite.',
        es: 'Vivir en el mar y nadar no son atributos. Las mamas sí lo son: el delfín es un mamífero, más emparentado con el gato que con la trucha.',
      },
    },
    {
      id: 'probleme-chimpanze',
      kind: 'choice',
      prompt: {
        fr: "Sur un arbre de parenté, la branche de l'être humain et celle du chimpanzé partent du même point. Que représente ce point ?",
        es: 'En un árbol de parentesco, la rama del ser humano y la del chimpancé salen del mismo punto. ¿Qué representa ese punto?',
      },
      options: [
        {
          id: 'ancetre',
          text: {
            fr: 'Un ancêtre commun aux deux espèces, aujourd’hui disparu.',
            es: 'Un ancestro común de las dos especies, hoy desaparecido.',
          },
        },
        {
          id: 'chimpanze',
          text: {
            fr: "Un chimpanzé d'autrefois, dont l'être humain descend.",
            es: 'Un chimpancé de otro tiempo, del que desciende el ser humano.',
          },
        },
        {
          id: 'humain',
          text: {
            fr: "Un être humain d'autrefois, dont le chimpanzé descend.",
            es: 'Un ser humano de otro tiempo, del que desciende el chimpancé.',
          },
        },
      ],
      answer: 'ancetre',
      hint: {
        fr: 'Les espèces d’aujourd’hui sont au bout des branches. Qui se trouve aux croisements ?',
        es: 'Las especies de hoy están en la punta de las ramas. ¿Quién está en los cruces?',
      },
      explanation: {
        fr: "Le point où deux branches se rejoignent est un ancêtre commun. Il n'était ni un chimpanzé ni un être humain : les deux espèces ont changé depuis.",
        es: 'El punto donde se unen dos ramas es un ancestro común. No era ni un chimpancé ni un ser humano: las dos especies han cambiado desde entonces.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-unite',
      kind: 'choice',
      prompt: {
        fr: 'Que veut dire « la cellule est l’unité du vivant » ?',
        es: '¿Qué quiere decir «la célula es la unidad de lo vivo»?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Tous les êtres vivants sont faits d’une ou de plusieurs cellules.',
            es: 'Todos los seres vivos están hechos de una o de varias células.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Tous les êtres vivants ont le même nombre de cellules.',
            es: 'Todos los seres vivos tienen el mismo número de células.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Chaque être vivant n’a qu’une seule cellule.',
            es: 'Cada ser vivo tiene una sola célula.',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Les cellules ne se trouvent que chez les animaux.',
            es: 'Las células solo se encuentran en los animales.',
          },
        },
      ],
      answer: 'a',
      explanation: {
        fr: 'Une bactérie a une seule cellule, un être humain en a des dizaines de milliers de milliards. Tous sont faits de cellules.',
        es: 'Una bacteria tiene una sola célula, un ser humano tiene decenas de billones. Todos están hechos de células.',
      },
    },
    {
      id: 'quiz-parties',
      kind: 'multi',
      prompt: {
        fr: 'Quelles parties trouve-t-on dans une cellule de ta peau ?',
        es: '¿Qué partes se encuentran en una célula de tu piel?',
      },
      options: [
        { id: 'a', text: { fr: 'une membrane', es: 'una membrana' } },
        { id: 'b', text: { fr: 'un cytoplasme', es: 'un citoplasma' } },
        { id: 'c', text: { fr: 'un noyau', es: 'un núcleo' } },
        { id: 'd', text: { fr: 'une paroi rigide', es: 'una pared rígida' } },
        { id: 'e', text: { fr: 'des vertèbres', es: 'vértebras' } },
      ],
      answers: ['a', 'b', 'c'],
      explanation: {
        fr: 'Une cellule animale a une membrane, un cytoplasme et un noyau. La paroi rigide existe chez les plantes et les champignons. Les vertèbres sont des os, faits eux-mêmes de cellules.',
        es: 'Una célula animal tiene una membrana, un citoplasma y un núcleo. La pared rígida existe en las plantas y en los hongos. Las vértebras son huesos, hechos a su vez de células.',
      },
    },
    {
      id: 'quiz-espece',
      kind: 'truefalse',
      prompt: {
        fr: 'Deux animaux qui peuvent avoir ensemble des petits fertiles appartiennent à la même espèce.',
        es: 'Dos animales que pueden tener juntos crías fértiles pertenecen a la misma especie.',
      },
      answer: true,
      explanation: {
        fr: "Vrai. C'est ce qui réunit les individus d'une espèce, même quand ils ne se ressemblent pas beaucoup.",
        es: 'Verdadero. Es lo que une a los individuos de una especie, incluso cuando no se parecen mucho.',
      },
    },
    {
      id: 'quiz-variation',
      kind: 'choice',
      prompt: {
        fr: "Maya mesure 20 grains de maïs d'un même épi. Elle trouve des longueurs de 9 à 13 mm. Que montre sa mesure ?",
        es: 'Maya mide 20 granos de maíz de una misma mazorca. Encuentra longitudes de 9 a 13 mm. ¿Qué muestra su medida?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: "Les individus d'une même espèce ne sont pas identiques.",
            es: 'Los individuos de una misma especie no son idénticos.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Les grains appartiennent à plusieurs espèces.',
            es: 'Los granos pertenecen a varias especies.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Sa règle est forcément fausse.',
            es: 'Su regla está mal, sin duda.',
          },
        },
      ],
      answer: 'a',
      explanation: {
        fr: 'Tous les grains viennent de la même plante de maïs, donc de la même espèce. Leurs différences de taille montrent la variation entre individus.',
        es: 'Todos los granos vienen de la misma planta de maíz, por lo tanto de la misma especie. Sus diferencias de tamaño muestran la variación entre individuos.',
      },
    },
    {
      id: 'quiz-critere',
      kind: 'choice',
      prompt: {
        fr: "Sur quoi s'appuie-t-on pour classer les êtres vivants ?",
        es: '¿En qué se basa la clasificación de los seres vivos?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: "Sur les attributs qu'ils possèdent.",
            es: 'En los atributos que poseen.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Sur leur milieu de vie.',
            es: 'En el medio donde viven.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Sur leur façon de se déplacer.',
            es: 'En su manera de desplazarse.',
          },
        },
        {
          id: 'd',
          text: { fr: "Sur ce qu'ils mangent.", es: 'En lo que comen.' },
        },
      ],
      answer: 'a',
      explanation: {
        fr: "On classe d'après ce que les êtres vivants possèdent : plumes, poils, vertèbres. Le milieu, le déplacement et la nourriture ne disent rien de leur parenté.",
        es: 'Se clasifica según lo que los seres vivos poseen: plumas, pelos, vértebras. El medio, el desplazamiento y el alimento no dicen nada de su parentesco.',
      },
    },
    {
      id: 'quiz-emboites',
      kind: 'order',
      prompt: {
        fr: 'Range ces groupes du plus grand au plus petit.',
        es: 'Ordena estos grupos del más grande al más pequeño.',
      },
      items: [
        { id: 'vertebres', text: { fr: 'vertébrés', es: 'vertebrados' } },
        { id: 'tetrapodes', text: { fr: 'tétrapodes', es: 'tetrápodos' } },
        { id: 'oiseaux', text: { fr: 'oiseaux', es: 'aves' } },
      ],
      explanation: {
        fr: 'Les oiseaux ont quatre membres : ils sont dans les tétrapodes. Les tétrapodes ont des vertèbres : ils sont dans les vertébrés.',
        es: 'Las aves tienen cuatro extremidades: están en los tetrápodos. Los tetrápodos tienen vértebras: están en los vertebrados.',
      },
    },
    {
      id: 'quiz-grenouille',
      kind: 'choice',
      prompt: {
        fr: 'La grenouille partage deux attributs avec le pigeon (vertèbres, quatre membres) et un seul avec la truite (vertèbres). Quelle phrase est juste ?',
        es: 'La rana comparte dos atributos con la paloma (vértebras, cuatro extremidades) y uno solo con la trucha (vértebras). ¿Qué frase es correcta?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'La grenouille est plus proche parente du pigeon que de la truite.',
            es: 'La rana está más emparentada con la paloma que con la trucha.',
          },
        },
        {
          id: 'b',
          text: {
            fr: "La grenouille est plus proche de la truite, car toutes deux vivent dans l'eau.",
            es: 'La rana está más cerca de la trucha, porque las dos viven en el agua.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Le pigeon descend de la grenouille.',
            es: 'La paloma desciende de la rana.',
          },
        },
      ],
      answer: 'a',
      explanation: {
        fr: "Plus d'attributs partagés, c'est un ancêtre commun plus récent. Le milieu de vie ne compte pas, et aucune espèce actuelle ne descend d'une autre.",
        es: 'Más atributos compartidos significa un ancestro común más reciente. El medio donde viven no cuenta, y ninguna especie actual desciende de otra.',
      },
    },
    {
      id: 'quiz-ancetre',
      kind: 'truefalse',
      prompt: {
        fr: "Sur un arbre de parenté, une espèce d'aujourd'hui peut être l'ancêtre d'une autre espèce d'aujourd'hui.",
        es: 'En un árbol de parentesco, una especie de hoy puede ser el ancestro de otra especie de hoy.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. Les espèces actuelles sont au bout des branches. Leurs ancêtres communs, aux croisements, ont vécu dans le passé.',
        es: 'Falso. Las especies actuales están en la punta de las ramas. Sus ancestros comunes, en los cruces, vivieron en el pasado.',
      },
    },
  ],
  flashcards: [
    {
      id: 'faits-de',
      front: {
        fr: 'De quoi sont faits tous les êtres vivants ?',
        es: '¿De qué están hechos todos los seres vivos?',
      },
      back: {
        fr: 'De cellules : une seule (unicellulaires) ou un très grand nombre (pluricellulaires).',
        es: 'De células: una sola (unicelulares) o un número muy grande (pluricelulares).',
      },
    },
    {
      id: 'trois-parties',
      front: {
        fr: "Quelles sont les trois parties d'une cellule d'animal ou de plante ?",
        es: '¿Cuáles son las tres partes de una célula de animal o de planta?',
      },
      back: {
        fr: 'La membrane, le cytoplasme et le noyau.',
        es: 'La membrana, el citoplasma y el núcleo.',
      },
    },
    {
      id: 'espece',
      front: {
        fr: "Qu'est-ce qu'une espèce ?",
        es: '¿Qué es una especie?',
      },
      back: {
        fr: 'Des individus qui se ressemblent et peuvent avoir ensemble des petits fertiles.',
        es: 'Individuos que se parecen y pueden tener juntos crías fértiles.',
      },
    },
    {
      id: 'variation',
      front: {
        fr: "Qu'est-ce que la variation ?",
        es: '¿Qué es la variación?',
      },
      back: {
        fr: "Les différences entre les individus d'une même espèce : taille, couleur, forme.",
        es: 'Las diferencias entre los individuos de una misma especie: tamaño, color, forma.',
      },
    },
    {
      id: 'critere',
      front: {
        fr: 'Sur quoi classe-t-on les êtres vivants ?',
        es: '¿En qué se basa la clasificación de los seres vivos?',
      },
      back: {
        fr: "Sur les attributs qu'ils possèdent, pas sur ce qu'ils font ni sur ce qui leur manque.",
        es: 'En los atributos que poseen, no en lo que hacen ni en lo que les falta.',
      },
    },
    {
      id: 'proches-parents',
      front: {
        fr: 'Que veut dire « proches parents » pour deux espèces ?',
        es: '¿Qué quiere decir «muy emparentadas» para dos especies?',
      },
      back: {
        fr: "Elles partagent beaucoup d'attributs : leur ancêtre commun est récent.",
        es: 'Comparten muchos atributos: su ancestro común es reciente.',
      },
    },
  ],
}
