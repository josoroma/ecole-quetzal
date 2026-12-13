import type { Lesson } from '@/lib/content/schema'

export const CM2_SCIENCES_CLASSER_LES_ETRES_VIVANTS: Lesson = {
  slug: 'classer-les-etres-vivants',
  title: {
    fr: 'Classer les êtres vivants d’après ce qu’ils possèdent',
    es: 'Clasificar los seres vivos según lo que poseen',
  },
  summary: {
    fr: 'Un colibri, un manguier, un champignon et toi : vous êtes tous vivants. Tu vas chercher ce que les êtres vivants ont en commun, puis ranger des animaux dans des groupes emboîtés.',
    es: 'Un colibrí, un árbol de mango, un hongo y tú: todos están vivos. Vas a buscar lo que los seres vivos tienen en común y luego a colocar animales en grupos encajados unos dentro de otros.',
  },
  minutes: 40,
  objectives: [
    {
      fr: 'Je sais dire ce que tous les êtres vivants ont en commun.',
      es: 'Sé decir lo que todos los seres vivos tienen en común.',
    },
    {
      fr: 'Je sais décrire un animal par les attributs qu’il possède.',
      es: 'Sé describir un animal por los atributos que posee.',
    },
    {
      fr: 'Je sais ranger des animaux dans des groupes emboîtés.',
      es: 'Sé colocar animales en grupos encajados.',
    },
    {
      fr: 'Je sais expliquer que deux êtres vivants qui partagent beaucoup d’attributs sont de proches parents.',
      es: 'Sé explicar que dos seres vivos que comparten muchos atributos son parientes cercanos.',
    },
  ],
  programme: ['cycle3-2023'],
  sections: [
    {
      id: 'vivant',
      title: {
        fr: 'Reconnaître ce qui est vivant',
        es: 'Reconocer lo que está vivo',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dans une cour, après la pluie, tu vois un colibri, un manguier, un champignon sur une vieille branche, un caillou et un vélo. Lesquels sont vivants ?\n\nLe vélo roule et le caillou reste immobile. Le manguier reste immobile lui aussi, et pourtant il est vivant. Bouger ne permet donc pas de décider. Il faut poser d’autres questions.',
            es: 'En un patio, después de la lluvia, ves un colibrí, un árbol de mango, un hongo sobre una rama vieja, una piedra y una bicicleta. ¿Cuáles están vivos?\n\nLa bicicleta rueda y la piedra se queda quieta. El árbol de mango también se queda quieto y, sin embargo, está vivo. Moverse no sirve entonces para decidir. Hay que hacer otras preguntas.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'Un être vivant **naît** d’un autre être vivant : d’un œuf, d’une graine, du ventre de sa mère.',
              es: 'Un ser vivo **nace** de otro ser vivo: de un huevo, de una semilla, del vientre de su madre.',
            },
            {
              fr: 'Il **se nourrit** et il **respire** : il prend de la matière autour de lui et il en rejette.',
              es: '**Se alimenta** y **respira**: toma materia de su alrededor y expulsa otra.',
            },
            {
              fr: 'Il **grandit** et change au cours de sa vie.',
              es: '**Crece** y cambia a lo largo de su vida.',
            },
            {
              fr: 'Il peut **se reproduire** : donner de nouveaux êtres vivants qui lui ressemblent.',
              es: 'Puede **reproducirse**: dar nuevos seres vivos que se le parecen.',
            },
            {
              fr: 'Un jour, il **meurt**.',
              es: 'Un día **muere**.',
            },
          ],
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les mêmes questions pour tout ce qu’on voit dans la cour',
            es: 'Las mismas preguntas para todo lo que se ve en el patio',
          },
          headers: [
            { fr: 'Dans la cour', es: 'En el patio' },
            { fr: 'Se nourrit ?', es: '¿Se alimenta?' },
            { fr: 'Grandit ?', es: '¿Crece?' },
            { fr: 'Se reproduit ?', es: '¿Se reproduce?' },
            { fr: 'Vivant ?', es: '¿Vivo?' },
          ],
          rows: [
            [
              { fr: 'Colibri', es: 'Colibrí' },
              { fr: 'oui', es: 'sí' },
              { fr: 'oui', es: 'sí' },
              { fr: 'oui', es: 'sí' },
              { fr: 'oui', es: 'sí' },
            ],
            [
              { fr: 'Manguier', es: 'Árbol de mango' },
              { fr: 'oui', es: 'sí' },
              { fr: 'oui', es: 'sí' },
              { fr: 'oui', es: 'sí' },
              { fr: 'oui', es: 'sí' },
            ],
            [
              { fr: 'Champignon', es: 'Hongo' },
              { fr: 'oui', es: 'sí' },
              { fr: 'oui', es: 'sí' },
              { fr: 'oui', es: 'sí' },
              { fr: 'oui', es: 'sí' },
            ],
            [
              { fr: 'Caillou', es: 'Piedra' },
              'non',
              'non',
              'non',
              'non',
            ],
            [
              { fr: 'Vélo', es: 'Bicicleta' },
              'non',
              'non',
              'non',
              'non',
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Bouger n’est pas le bon indice',
            es: 'Moverse no es la pista correcta',
          },
          body: {
            fr: 'Un arbre, une mousse ou un corail restent à la même place toute leur vie et ils sont vivants. Une graine sèche est vivante aussi : elle attend de l’eau pour germer.\n\nUne voiture, un nuage ou une rivière bougent sans être vivants : ils ne se nourrissent pas et ne se reproduisent pas.',
            es: 'Un árbol, un musgo o un coral se quedan en el mismo lugar toda su vida y están vivos. Una semilla seca también está viva: espera agua para germinar.\n\nUn carro, una nube o un río se mueven sin estar vivos: no se alimentan ni se reproducen.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: { fr: 'En sixième', es: 'En sixième' },
          body: {
            fr: 'Au collège, tu regarderas des êtres vivants au microscope. Tu verras un autre point commun : ils sont tous faits de cellules.',
            es: 'En *sixième* (primer año de secundaria) vas a mirar seres vivos con el microscopio. Verás otro punto en común: todos están hechos de células.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-vivant',
            kind: 'choice',
            prompt: {
              fr: 'Lequel est un être vivant ?',
              es: '¿Cuál es un ser vivo?',
            },
            options: [
              {
                id: 'graine',
                text: { fr: 'Une graine de haricot', es: 'Una semilla de frijol' },
              },
              { id: 'nuage', text: { fr: 'Un nuage', es: 'Una nube' } },
              { id: 'riviere', text: { fr: 'Une rivière', es: 'Un río' } },
              { id: 'robot', text: { fr: 'Un robot', es: 'Un robot' } },
            ],
            answer: 'graine',
            hint: {
              fr: 'Cherche celui qui peut grandir et donner un jour de nouveaux êtres vivants.',
              es: 'Busca el que puede crecer y dar algún día nuevos seres vivos.',
            },
            explanation: {
              fr: 'La graine vient d’une plante. Avec de l’eau, elle germe, grandit et donne une plante qui fera d’autres graines. Le nuage, la rivière et le robot bougent, mais ne se nourrissent pas et ne se reproduisent pas.',
              es: 'La semilla viene de una planta. Con agua germina, crece y da una planta que hará otras semillas. La nube, el río y el robot se mueven, pero no se alimentan ni se reproducen.',
            },
          },
        },
      ],
    },
    {
      id: 'attributs',
      title: {
        fr: 'Décrire un animal par ce qu’il possède',
        es: 'Describir un animal por lo que posee',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Les scientifiques ont décrit plus d’un million d’espèces d’êtres vivants. Pour s’y retrouver, ils les classent : ils les rangent en groupes.\n\nPour cela, ils regardent le corps de chaque animal et notent ses **attributs**. Un attribut est quelque chose que l’animal **possède** et qu’on peut observer : des plumes, des poils, un squelette fait d’os, six pattes, une coquille.',
            es: 'Los científicos han descrito más de un millón de especies de seres vivos. Para orientarse, las clasifican: las ordenan en grupos.\n\nPara eso miran el cuerpo de cada animal y anotan sus **atributos** (*attributs*). Un atributo es algo que el animal **posee** y que se puede observar: plumas, pelos, un esqueleto de huesos, seis patas, una concha.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Trois idées de classement qui ne tiennent pas',
            es: 'Tres ideas de clasificación que no se sostienen',
          },
          headers: [
            { fr: 'L’idée', es: 'La idea' },
            { fr: 'Qui se retrouve ensemble', es: 'Quiénes quedan juntos' },
            { fr: 'Le problème', es: 'El problema' },
          ],
          rows: [
            [
              {
                fr: 'Ce que l’animal fait : « il vole »',
                es: 'Lo que el animal hace: «vuela»',
              },
              {
                fr: 'Le colibri, la chauve-souris, le papillon',
                es: 'El colibrí, el murciélago, la mariposa',
              },
              {
                fr: 'Leurs corps sont très différents : plumes, poils, six pattes.',
                es: 'Sus cuerpos son muy diferentes: plumas, pelos, seis patas.',
              },
            ],
            [
              {
                fr: 'L’endroit où il vit : « il vit dans la mer »',
                es: 'El lugar donde vive: «vive en el mar»',
              },
              {
                fr: 'Le requin, le dauphin, la méduse',
                es: 'El tiburón, el delfín, la medusa',
              },
              {
                fr: 'Le dauphin respire avec des poumons et allaite ses petits. Le requin et la méduse, non.',
                es: 'El delfín respira con pulmones y amamanta a sus crías. El tiburón y la medusa, no.',
              },
            ],
            [
              {
                fr: 'Ce qui lui manque : « il n’a pas d’os »',
                es: 'Lo que le falta: «no tiene huesos»',
              },
              {
                fr: 'La fourmi, l’escargot, la méduse',
                es: 'La hormiga, el caracol, la medusa',
              },
              {
                fr: 'Un vélo non plus n’a pas d’os. Une absence ne dit rien de ce que l’animal est.',
                es: 'Una bicicleta tampoco tiene huesos. Una ausencia no dice nada de lo que el animal es.',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: { fr: 'La règle', es: 'La regla' },
          body: {
            fr: 'On classe les êtres vivants d’après ce qu’ils **ont**. On laisse de côté ce qu’ils n’ont pas, ce qu’ils font et l’endroit où ils vivent.',
            es: 'Los seres vivos se clasifican según lo que **tienen**. Se deja de lado lo que no tienen, lo que hacen y el lugar donde viven.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-attribut',
            kind: 'choice',
            prompt: {
              fr: 'Quelle phrase donne un attribut du toucan ?',
              es: '¿Qué frase da un atributo del tucán?',
            },
            options: [
              {
                id: 'plumes',
                text: { fr: 'Il a des plumes.', es: 'Tiene plumas.' },
              },
              {
                id: 'foret',
                text: {
                  fr: 'Il vit dans la forêt.',
                  es: 'Vive en el bosque.',
                },
              },
              { id: 'vole', text: { fr: 'Il vole.', es: 'Vuela.' } },
              {
                id: 'dents',
                text: { fr: 'Il n’a pas de dents.', es: 'No tiene dientes.' },
              },
            ],
            answer: 'plumes',
            hint: {
              fr: 'Un attribut, c’est quelque chose que l’animal possède sur son corps.',
              es: 'Un atributo es algo que el animal posee en su cuerpo.',
            },
            explanation: {
              fr: 'Les plumes sont sur le corps du toucan : c’est un attribut. Les autres phrases disent où il vit, ce qu’il fait ou ce qui lui manque.',
              es: 'Las plumas están en el cuerpo del tucán: es un atributo. Las otras frases dicen dónde vive, lo que hace o lo que le falta.',
            },
          },
        },
      ],
    },
    {
      id: 'groupes-emboites',
      title: {
        fr: 'Ranger dans des boîtes emboîtées',
        es: 'Colocar en cajas encajadas',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Prenons six animaux : une fourmi, une truite, une grenouille, un toucan, un paresseux et un chat. Pour chacun, on cherche quatre attributs.',
            es: 'Tomemos seis animales: una hormiga, una trucha, una rana, un tucán, un perezoso y un gato. En cada uno se buscan cuatro atributos.',
          },
        },
        {
          kind: 'table',
          caption: { fr: 'Qui possède quoi ?', es: '¿Quién posee qué?' },
          headers: [
            'Animal',
            {
              fr: 'Squelette interne (os)',
              es: 'Esqueleto interno (huesos)',
            },
            { fr: 'Quatre membres', es: 'Cuatro extremidades' },
            { fr: 'Poils', es: 'Pelos' },
            { fr: 'Plumes', es: 'Plumas' },
          ],
          rows: [
            [
              { fr: 'Fourmi', es: 'Hormiga' },
              'non',
              'non',
              'non',
              'non',
            ],
            [
              { fr: 'Truite', es: 'Trucha' },
              { fr: 'oui', es: 'sí' },
              'non',
              'non',
              'non',
            ],
            [
              { fr: 'Grenouille', es: 'Rana' },
              { fr: 'oui', es: 'sí' },
              { fr: 'oui', es: 'sí' },
              'non',
              'non',
            ],
            [
              { fr: 'Toucan', es: 'Tucán' },
              { fr: 'oui', es: 'sí' },
              { fr: 'oui', es: 'sí' },
              'non',
              { fr: 'oui', es: 'sí' },
            ],
            [
              { fr: 'Paresseux', es: 'Perezoso' },
              { fr: 'oui', es: 'sí' },
              { fr: 'oui', es: 'sí' },
              { fr: 'oui', es: 'sí' },
              'non',
            ],
            [
              { fr: 'Chat', es: 'Gato' },
              { fr: 'oui', es: 'sí' },
              { fr: 'oui', es: 'sí' },
              { fr: 'oui', es: 'sí' },
              'non',
            ],
          ],
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              fr: 'Tous ceux qui ont un squelette interne entrent dans une grande boîte : les **vertébrés**. La fourmi reste dehors.',
              es: 'Todos los que tienen esqueleto interno entran en una caja grande: los **vertebrados** (*vertébrés*). La hormiga se queda afuera.',
            },
            {
              fr: 'Dans cette boîte, ceux qui ont quatre membres forment une boîte plus petite : les **tétrapodes**. La truite, avec ses nageoires, n’y entre pas.',
              es: 'Dentro de esa caja, los que tienen cuatro extremidades forman una caja más pequeña: los **tetrápodos** (*tétrapodes*). La trucha, con sus aletas, no entra.',
            },
            {
              fr: 'Dans la boîte des tétrapodes, ceux qui ont des poils forment la boîte des **mammifères** : le paresseux et le chat.',
              es: 'Dentro de la caja de los tetrápodos, los que tienen pelos forman la caja de los **mamíferos** (*mammifères*): el perezoso y el gato.',
            },
            {
              fr: 'Toujours chez les tétrapodes, ceux qui ont des plumes forment la boîte des **oiseaux** : le toucan. La grenouille reste dans la boîte des tétrapodes, en dehors de ces deux petites boîtes.',
              es: 'También entre los tetrápodos, los que tienen plumas forman la caja de las **aves** (*oiseaux*): el tucán. La rana se queda en la caja de los tetrápodos, fuera de esas dos cajas pequeñas.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Une boîte dans une boîte',
            es: 'Una caja dentro de otra',
          },
          body: {
            fr: 'Un animal rangé dans une petite boîte est aussi dans toutes les boîtes qui l’entourent. Le chat est un mammifère, donc aussi un tétrapode, donc aussi un vertébré.\n\nLes ailes comptent parmi les membres : le toucan en a quatre, deux ailes et deux pattes. Toi aussi, avec tes deux bras et tes deux jambes.',
            es: 'Un animal colocado en una caja pequeña está también en todas las cajas que la rodean. El gato es un mamífero, entonces también un tetrápodo, entonces también un vertebrado.\n\nLas alas cuentan como extremidades: el tucán tiene cuatro, dos alas y dos patas. Tú también, con tus dos brazos y tus dos piernas.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Range les animaux dans leurs boîtes',
            es: 'Coloca los animales en sus cajas',
          },
          lab: { id: 'classification' },
          caption: {
            fr: 'Avant de choisir une boîte, regarde ce que l’animal possède.',
            es: 'Antes de elegir una caja, mira lo que el animal posee.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-boites',
            kind: 'multi',
            prompt: {
              fr: 'Dans quelles boîtes se trouve le paresseux ?',
              es: '¿En qué cajas está el perezoso?',
            },
            options: [
              {
                id: 'vertebres',
                text: { fr: 'Les vertébrés', es: 'Los vertebrados' },
              },
              {
                id: 'tetrapodes',
                text: { fr: 'Les tétrapodes', es: 'Los tetrápodos' },
              },
              {
                id: 'mammiferes',
                text: { fr: 'Les mammifères', es: 'Los mamíferos' },
              },
              { id: 'oiseaux', text: { fr: 'Les oiseaux', es: 'Las aves' } },
            ],
            answers: ['vertebres', 'tetrapodes', 'mammiferes'],
            hint: {
              fr: 'Relis sa ligne dans le tableau : chaque « oui » ouvre une boîte.',
              es: 'Vuelve a leer su fila en la tabla: cada «sí» abre una caja.',
            },
            explanation: {
              fr: 'Le paresseux a un squelette interne, quatre membres et des poils. Il est dans la boîte des mammifères, elle-même dans celle des tétrapodes, elle-même dans celle des vertébrés. Il n’a pas de plumes.',
              es: 'El perezoso tiene esqueleto interno, cuatro extremidades y pelos. Está en la caja de los mamíferos, que está dentro de la de los tetrápodos, que está dentro de la de los vertebrados. No tiene plumas.',
            },
          },
        },
      ],
    },
    {
      id: 'parente',
      title: {
        fr: 'Attributs partagés, proches parents',
        es: 'Atributos compartidos, parientes cercanos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Pourquoi le chat et le paresseux ont-ils tous les deux des poils ? Les scientifiques l’expliquent ainsi : ils les ont hérités d’un même **ancêtre commun**, un animal très ancien qui avait déjà des poils. Partager un attribut, c’est avoir un lien de **parenté**.\n\nPlus deux êtres vivants partagent d’attributs, plus ils sont proches parents. Le chat est plus proche du paresseux que de la grenouille. Il est plus proche de la grenouille que de la fourmi.',
            es: '¿Por qué el gato y el perezoso tienen pelos los dos? Los científicos lo explican así: los heredaron de un mismo **ancestro común** (*ancêtre commun*), un animal muy antiguo que ya tenía pelos. Compartir un atributo es tener un lazo de **parentesco** (*parenté*).\n\nCuantos más atributos comparten dos seres vivos, más cercano es su parentesco. El gato es pariente más cercano del perezoso que de la rana. Y es más cercano de la rana que de la hormiga.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Qui est le plus proche parent de la chauve-souris ?',
            es: '¿Quién es el pariente más cercano del murciélago?',
          },
          steps: [
            {
              text: {
                fr: 'On note trois attributs de la chauve-souris : un squelette interne, quatre membres (deux ailes et deux pattes), des poils.',
                es: 'Se anotan tres atributos del murciélago: esqueleto interno, cuatro extremidades (dos alas y dos patas), pelos.',
              },
              visual: {
                kind: 'picture',
                glyph: '🦇',
                label: { fr: 'chauve-souris', es: 'murciélago' },
              },
            },
            {
              text: {
                fr: 'Le colibri vole comme elle. Il a un squelette interne et quatre membres, mais des plumes. Il partage **deux** de ces attributs.',
                es: 'El colibrí vuela como él. Tiene esqueleto interno y cuatro extremidades, pero plumas. Comparte **dos** de esos atributos.',
              },
            },
            {
              text: {
                fr: 'Le chat ne vole pas. Il a un squelette interne, quatre membres et des poils. Il partage les **trois** attributs.',
                es: 'El gato no vuela. Tiene esqueleto interno, cuatro extremidades y pelos. Comparte los **tres** atributos.',
              },
              visual: {
                kind: 'picture',
                glyph: '🐈',
                label: { fr: 'chat', es: 'gato' },
              },
            },
            {
              text: {
                fr: 'La chauve-souris est donc plus proche parente du chat que du colibri. Voler ne compte pas : c’est ce qu’elle fait, pas ce qu’elle possède.',
                es: 'El murciélago es entonces pariente más cercano del gato que del colibrí. Volar no cuenta: es lo que hace, no lo que posee.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Trois erreurs fréquentes',
            es: 'Tres errores frecuentes',
          },
          body: {
            fr: 'Le **dauphin** vit dans la mer. Il respire pourtant avec des poumons et allaite ses petits : c’est un mammifère, comme la vache.\n\nL’**araignée** a huit pattes et aucune antenne. Un insecte a six pattes et deux antennes. L’araignée n’est donc pas un insecte.\n\nL’**être humain** a un squelette interne, quatre membres, des poils, et les mères peuvent allaiter leur bébé. Nous sommes des mammifères, donc des animaux.',
            es: 'El **delfín** vive en el mar. Sin embargo, respira con pulmones y amamanta a sus crías: es un mamífero, como la vaca.\n\nLa **araña** tiene ocho patas y ninguna antena. Un insecto tiene seis patas y dos antenas. La araña no es entonces un insecto.\n\nEl **ser humano** tiene esqueleto interno, cuatro extremidades, pelos, y las madres pueden amamantar a su bebé. Somos mamíferos y, por lo tanto, animales.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Une classification qui a changé',
            es: 'Una clasificación que cambió',
          },
          body: {
            fr: 'On a longtemps rangé ensemble les « invertébrés », les animaux sans squelette interne. Le mot reste pratique, mais ce n’est plus un groupe de la classification : il réunissait une fourmi, un escargot et une méduse autour d’une absence.',
            es: 'Durante mucho tiempo se pusieron juntos los «invertebrados», los animales sin esqueleto interno. La palabra sigue siendo práctica, pero ya no es un grupo de la clasificación: reunía a una hormiga, un caracol y una medusa alrededor de una ausencia.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-manchot',
            kind: 'choice',
            prompt: {
              fr: 'Le manchot ne vole pas et nage très bien. Son corps est couvert de plumes. Dans quel groupe le ranges-tu ?',
              es: 'El pingüino no vuela y nada muy bien. Su cuerpo está cubierto de plumas. ¿En qué grupo lo colocas?',
            },
            options: [
              { id: 'oiseaux', text: { fr: 'Les oiseaux', es: 'Las aves' } },
              {
                id: 'poissons',
                text: { fr: 'Les poissons', es: 'Los peces' },
              },
              {
                id: 'mammiferes',
                text: { fr: 'Les mammifères', es: 'Los mamíferos' },
              },
            ],
            answer: 'oiseaux',
            hint: {
              fr: 'Laisse de côté ce qu’il fait. Que possède-t-il ?',
              es: 'Deja de lado lo que hace. ¿Qué posee?',
            },
            explanation: {
              fr: 'Le manchot a des plumes : c’est un oiseau. Nager et ne pas voler décrivent ce qu’il fait, pas ce qu’il possède.',
              es: 'El pingüino tiene plumas: es un ave. Nadar y no volar describen lo que hace, no lo que posee.',
            },
          },
        },
      ],
    },
    {
      id: 'enquete',
      title: {
        fr: 'Mener l’enquête près de chez toi',
        es: 'Investigar cerca de tu casa',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'En sciences, on part d’une question. On écrit ce qu’on pense trouver, on observe, puis on conclut. Tu peux le faire avec un carnet, un crayon et, si tu en as une, une loupe.',
            es: 'En ciencias se parte de una pregunta. Se escribe lo que uno cree que va a encontrar, se observa y luego se concluye. Puedes hacerlo con una libreta, un lápiz y, si tienes, una lupa.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Trois petits animaux, trois fiches',
            es: 'Tres animales pequeños, tres fichas',
          },
          steps: [
            {
              text: {
                fr: '**La question.** Les petits animaux qui vivent près de chez toi vont-ils tous dans la même boîte ?',
                es: '**La pregunta.** ¿Los animales pequeños que viven cerca de tu casa van todos en la misma caja?',
              },
            },
            {
              text: {
                fr: '**Ta prévision.** Avant d’observer, écris ce que tu penses : « Je pense que…, parce que… ».',
                es: '**Tu predicción.** Antes de observar, escribe lo que piensas: «Creo que…, porque…».',
              },
            },
            {
              text: {
                fr: '**L’observation.** Cherche trois petits animaux dans une cour, un jardin ou près d’une lampe le soir : une fourmi, une araignée, un gecko. Regarde-les là où ils sont, sans les toucher.',
                es: '**La observación.** Busca tres animales pequeños en un patio, un jardín o cerca de una lámpara por la noche: una hormiga, una araña, un geco. Míralos donde están, sin tocarlos.',
              },
            },
            {
              text: {
                fr: '**Les fiches.** Pour chacun, note ce qu’il possède : combien de pattes ? des antennes ? des ailes ? Qu’est-ce qui couvre son corps ?',
                es: '**Las fichas.** Para cada uno, anota lo que posee: ¿cuántas patas?, ¿antenas?, ¿alas? ¿Qué cubre su cuerpo?',
              },
              visual: {
                kind: 'table',
                headers: [
                  'Animal',
                  { fr: 'Pattes', es: 'Patas' },
                  { fr: 'Antennes', es: 'Antenas' },
                  { fr: 'Sur le corps', es: 'Sobre el cuerpo' },
                ],
                rows: [
                  [
                    { fr: 'Fourmi', es: 'Hormiga' },
                    '6',
                    '2',
                    { fr: 'une carapace dure', es: 'una coraza dura' },
                  ],
                  [
                    { fr: 'Araignée', es: 'Araña' },
                    '8',
                    '0',
                    { fr: 'une carapace dure', es: 'una coraza dura' },
                  ],
                  [
                    { fr: 'Gecko', es: 'Geco' },
                    '4',
                    '0',
                    { fr: 'des écailles', es: 'escamas' },
                  ],
                ],
              },
            },
            {
              text: {
                fr: '**La conclusion.** Compare tes fiches. Deux animaux qui possèdent les mêmes attributs vont dans la même boîte. Relis ta prévision : si elle était fausse, écris ce que l’observation t’a appris.',
                es: '**La conclusión.** Compara tus fichas. Dos animales que poseen los mismos atributos van en la misma caja. Vuelve a leer tu predicción: si era falsa, escribe lo que la observación te enseñó.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: { fr: 'Regarder sans toucher', es: 'Mirar sin tocar' },
          body: {
            fr: 'Certains petits animaux piquent ou mordent, et tous sont fragiles. Ne soulève pas une pierre ou un morceau de bois à mains nues : demande à un adulte de le faire avec un bâton.',
            es: 'Algunos animales pequeños pican o muerden, y todos son frágiles. No levantes una piedra o un pedazo de madera con las manos: pídele a un adulto que lo haga con un palo.',
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Tous les êtres vivants **naissent, se nourrissent, respirent, grandissent, se reproduisent et meurent**. Bouger ne suffit pas pour être vivant.',
      es: 'Todos los seres vivos **nacen, se alimentan, respiran, crecen, se reproducen y mueren**. Moverse no basta para estar vivo.',
    },
    {
      fr: 'On classe les êtres vivants d’après les **attributs qu’ils possèdent** : ni d’après ce qui leur manque, ni d’après ce qu’ils font, ni d’après l’endroit où ils vivent.',
      es: 'Los seres vivos se clasifican según los **atributos que poseen**: ni por lo que les falta, ni por lo que hacen, ni por el lugar donde viven.',
    },
    {
      fr: 'Les groupes sont **emboîtés** : un mammifère est aussi un tétrapode et un vertébré.',
      es: 'Los grupos están **encajados**: un mamífero es también un tetrápodo y un vertebrado.',
    },
    {
      fr: 'Deux êtres vivants qui partagent beaucoup d’attributs sont de **proches parents** : ils les tiennent d’un ancêtre commun.',
      es: 'Dos seres vivos que comparten muchos atributos son **parientes cercanos**: los heredaron de un ancestro común.',
    },
    {
      fr: 'L’être humain est un **mammifère** : il fait partie des animaux.',
      es: 'El ser humano es un **mamífero**: forma parte de los animales.',
    },
  ],
  terms: [
    {
      term: { fr: 'être vivant', es: 'être vivant (ser vivo)' },
      definition: {
        fr: 'Ce qui naît, se nourrit, respire, grandit, peut se reproduire et meurt.',
        es: 'Lo que nace, se alimenta, respira, crece, puede reproducirse y muere.',
      },
    },
    {
      term: { fr: 'attribut', es: 'attribut (atributo)' },
      definition: {
        fr: 'Quelque chose qu’un être vivant possède et qu’on peut observer : des plumes, des poils, six pattes.',
        es: 'Algo que un ser vivo posee y que se puede observar: plumas, pelos, seis patas.',
      },
    },
    {
      term: { fr: 'classer', es: 'classer (clasificar)' },
      definition: {
        fr: 'Ranger des êtres vivants en groupes d’après les attributs qu’ils partagent.',
        es: 'Ordenar seres vivos en grupos según los atributos que comparten.',
      },
    },
    {
      term: {
        fr: 'groupes emboîtés',
        es: 'groupes emboîtés (grupos encajados)',
      },
      definition: {
        fr: 'Des groupes rangés les uns dans les autres, comme des boîtes : les mammifères dans les tétrapodes, les tétrapodes dans les vertébrés.',
        es: 'Grupos colocados unos dentro de otros, como cajas: los mamíferos en los tetrápodos, los tetrápodos en los vertebrados.',
      },
    },
    {
      term: { fr: 'vertébré', es: 'vertébré (vertebrado)' },
      definition: {
        fr: 'Un animal qui a un squelette interne fait d’os ou de cartilage.',
        es: 'Un animal que tiene un esqueleto interno de huesos o de cartílago.',
      },
    },
    {
      term: { fr: 'mammifère', es: 'mammifère (mamífero)' },
      definition: {
        fr: 'Un animal qui a des poils et dont la mère allaite les petits.',
        es: 'Un animal que tiene pelos y cuya madre amamanta a las crías.',
      },
    },
    {
      term: { fr: 'ancêtre commun', es: 'ancêtre commun (ancestro común)' },
      definition: {
        fr: 'Un être vivant très ancien dont descendent plusieurs espèces d’aujourd’hui.',
        es: 'Un ser vivo muy antiguo del que descienden varias especies de hoy.',
      },
    },
  ],
  practice: [
    {
      id: 'vivant-ou-pas',
      kind: 'classify',
      prompt: {
        fr: 'Vivant ou non vivant ? Range chaque élément.',
        es: '¿Vivo o no vivo? Coloca cada elemento.',
      },
      categories: [
        { id: 'vivant', label: { fr: 'Vivant', es: 'Vivo' } },
        { id: 'non-vivant', label: { fr: 'Non vivant', es: 'No vivo' } },
      ],
      items: [
        {
          id: 'colibri',
          text: { fr: 'un colibri', es: 'un colibrí' },
          category: 'vivant',
        },
        {
          id: 'nuage',
          text: { fr: 'un nuage', es: 'una nube' },
          category: 'non-vivant',
        },
        {
          id: 'champignon',
          text: { fr: 'un champignon', es: 'un hongo' },
          category: 'vivant',
        },
        {
          id: 'caillou',
          text: { fr: 'un caillou', es: 'una piedra' },
          category: 'non-vivant',
        },
        {
          id: 'mais',
          text: { fr: 'une graine de maïs', es: 'una semilla de maíz' },
          category: 'vivant',
        },
        {
          id: 'riviere',
          text: { fr: 'une rivière', es: 'un río' },
          category: 'non-vivant',
        },
        {
          id: 'mousse',
          text: { fr: 'de la mousse sur un mur', es: 'musgo en una pared' },
          category: 'vivant',
        },
        {
          id: 'robot',
          text: { fr: 'un robot', es: 'un robot' },
          category: 'non-vivant',
        },
      ],
      hint: {
        fr: 'Pour chacun, demande-toi : se nourrit-il ? grandit-il ? peut-il se reproduire ?',
        es: 'Para cada uno, pregúntate: ¿se alimenta?, ¿crece?, ¿puede reproducirse?',
      },
      explanation: {
        fr: 'Le colibri, le champignon, la graine et la mousse se nourrissent, grandissent et se reproduisent. Le nuage, le caillou, la rivière et le robot ne font rien de cela, même quand ils bougent.',
        es: 'El colibrí, el hongo, la semilla y el musgo se alimentan, crecen y se reproducen. La nube, la piedra, el río y el robot no hacen nada de eso, aunque se muevan.',
      },
    },
    {
      id: 'points-communs',
      kind: 'multi',
      prompt: {
        fr: 'Que font tous les êtres vivants, sans exception ?',
        es: '¿Qué hacen todos los seres vivos, sin excepción?',
      },
      options: [
        { id: 'nourrir', text: { fr: 'Se nourrir', es: 'Alimentarse' } },
        { id: 'deplacer', text: { fr: 'Se déplacer', es: 'Desplazarse' } },
        { id: 'grandir', text: { fr: 'Grandir', es: 'Crecer' } },
        { id: 'voir', text: { fr: 'Voir', es: 'Ver' } },
        {
          id: 'reproduire',
          text: { fr: 'Pouvoir se reproduire', es: 'Poder reproducirse' },
        },
      ],
      answers: ['nourrir', 'grandir', 'reproduire'],
      hint: {
        fr: 'Pense à un arbre : que fait-il, que ne fait-il pas ?',
        es: 'Piensa en un árbol: ¿qué hace y qué no hace?',
      },
      explanation: {
        fr: 'Un arbre se nourrit, grandit et se reproduit, mais il ne se déplace pas et ne voit pas. Se déplacer et voir ne sont donc pas communs à tous les êtres vivants.',
        es: 'Un árbol se alimenta, crece y se reproduce, pero no se desplaza ni ve. Desplazarse y ver no son entonces comunes a todos los seres vivos.',
      },
    },
    {
      id: 'groupe-eau',
      kind: 'truefalse',
      prompt: {
        fr: '« Les animaux qui vivent dans l’eau » forment un groupe de la classification scientifique.',
        es: '«Los animales que viven en el agua» forman un grupo de la clasificación científica.',
      },
      answer: false,
      hint: {
        fr: 'Un groupe se construit-il sur un endroit ou sur un attribut ?',
        es: '¿Un grupo se construye sobre un lugar o sobre un atributo?',
      },
      explanation: {
        fr: 'Faux. L’endroit où vit un animal n’est pas un attribut. Dans l’eau vivent la truite, le dauphin, la grenouille et la méduse, dont les corps sont très différents.',
        es: 'Falso. El lugar donde vive un animal no es un atributo. En el agua viven la trucha, el delfín, la rana y la medusa, cuyos cuerpos son muy diferentes.',
      },
    },
    {
      id: 'attribut-groupe',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque attribut au groupe qu’il permet de reconnaître.',
        es: 'Une cada atributo con el grupo que permite reconocer.',
      },
      pairs: [
        {
          id: 'plumes',
          left: { fr: 'des plumes', es: 'plumas' },
          right: { fr: 'les oiseaux', es: 'las aves' },
        },
        {
          id: 'poils',
          left: { fr: 'des poils', es: 'pelos' },
          right: { fr: 'les mammifères', es: 'los mamíferos' },
        },
        {
          id: 'six-pattes',
          left: {
            fr: 'six pattes et deux antennes',
            es: 'seis patas y dos antenas',
          },
          right: { fr: 'les insectes', es: 'los insectos' },
        },
        {
          id: 'squelette',
          left: { fr: 'un squelette interne', es: 'un esqueleto interno' },
          right: { fr: 'les vertébrés', es: 'los vertebrados' },
        },
      ],
      hint: {
        fr: 'Commence par ceux dont tu es sûr, puis regarde ce qui reste.',
        es: 'Empieza por los que tienes seguros y luego mira lo que queda.',
      },
      explanation: {
        fr: 'Les plumes désignent les oiseaux, les poils les mammifères, six pattes et deux antennes les insectes. Le squelette interne désigne les vertébrés, une grande boîte qui contient les oiseaux et les mammifères.',
        es: 'Las plumas señalan a las aves, los pelos a los mamíferos, seis patas y dos antenas a los insectos. El esqueleto interno señala a los vertebrados, una caja grande que contiene a las aves y a los mamíferos.',
      },
    },
    {
      id: 'trois-groupes',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque animal dans son groupe.',
        es: 'Coloca cada animal en su grupo.',
      },
      categories: [
        { id: 'mammiferes', label: { fr: 'Mammifères', es: 'Mamíferos' } },
        { id: 'oiseaux', label: { fr: 'Oiseaux', es: 'Aves' } },
        { id: 'insectes', label: { fr: 'Insectes', es: 'Insectos' } },
      ],
      items: [
        {
          id: 'chauve-souris',
          text: { fr: 'la chauve-souris', es: 'el murciélago' },
          category: 'mammiferes',
        },
        {
          id: 'colibri',
          text: { fr: 'le colibri', es: 'el colibrí' },
          category: 'oiseaux',
        },
        {
          id: 'fourmi',
          text: { fr: 'la fourmi', es: 'la hormiga' },
          category: 'insectes',
        },
        {
          id: 'dauphin',
          text: { fr: 'le dauphin', es: 'el delfín' },
          category: 'mammiferes',
        },
        {
          id: 'manchot',
          text: { fr: 'le manchot', es: 'el pingüino' },
          category: 'oiseaux',
        },
        {
          id: 'morpho',
          text: { fr: 'le papillon morpho', es: 'la mariposa morfo' },
          category: 'insectes',
        },
        {
          id: 'paresseux',
          text: { fr: 'le paresseux', es: 'el perezoso' },
          category: 'mammiferes',
        },
        {
          id: 'abeille',
          text: { fr: 'l’abeille', es: 'la abeja' },
          category: 'insectes',
        },
      ],
      hint: {
        fr: 'Oublie où ils vivent et ce qu’ils font. Cherche les poils, les plumes ou les six pattes.',
        es: 'Olvida dónde viven y lo que hacen. Busca los pelos, las plumas o las seis patas.',
      },
      explanation: {
        fr: 'La chauve-souris, le dauphin et le paresseux allaitent leurs petits : mammifères. Le colibri et le manchot ont des plumes : oiseaux. La fourmi, le papillon et l’abeille ont six pattes et deux antennes : insectes.',
        es: 'El murciélago, el delfín y el perezoso amamantan a sus crías: mamíferos. El colibrí y el pingüino tienen plumas: aves. La hormiga, la mariposa y la abeja tienen seis patas y dos antenas: insectos.',
      },
    },
    {
      id: 'texte-attributs',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec le bon attribut et le bon groupe.',
        es: 'Completa con el atributo y el grupo correctos.',
      },
      text: {
        fr: 'Le toucan a des {1} : c’est un {2}. Le singe hurleur a des {3} : c’est un {4}.',
        es: 'El tucán tiene {1}: es un {2}. El mono aullador tiene {3}: es un {4}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'plumes', es: 'plumas' },
            { fr: 'poils', es: 'pelos' },
            { fr: 'écailles', es: 'escamas' },
          ],
          answer: 0,
        },
        {
          id: '2',
          options: [
            { fr: 'oiseau', es: 'ave' },
            { fr: 'mammifère', es: 'mamífero' },
            { fr: 'insecte', es: 'insecto' },
          ],
          answer: 0,
        },
        {
          id: '3',
          options: [
            { fr: 'plumes', es: 'plumas' },
            { fr: 'poils', es: 'pelos' },
            { fr: 'antennes', es: 'antenas' },
          ],
          answer: 1,
        },
        {
          id: '4',
          options: [
            { fr: 'oiseau', es: 'ave' },
            { fr: 'mammifère', es: 'mamífero' },
            { fr: 'insecte', es: 'insecto' },
          ],
          answer: 1,
        },
      ],
      hint: {
        fr: 'L’attribut donne le groupe : plumes pour les oiseaux, poils pour les mammifères.',
        es: 'El atributo da el grupo: plumas para las aves, pelos para los mamíferos.',
      },
      explanation: {
        fr: 'Le toucan a des plumes, c’est un oiseau. Le singe hurleur a des poils, c’est un mammifère.',
        es: 'El tucán tiene plumas, es un ave. El mono aullador tiene pelos, es un mamífero.',
      },
    },
    {
      id: 'ordre-boites',
      kind: 'order',
      prompt: {
        fr: 'Range ces boîtes de la plus grande à la plus petite.',
        es: 'Ordena estas cajas de la más grande a la más pequeña.',
      },
      items: [
        { id: 'animaux', text: { fr: 'les animaux', es: 'los animales' } },
        {
          id: 'vertebres',
          text: {
            fr: 'les vertébrés (squelette interne)',
            es: 'los vertebrados (esqueleto interno)',
          },
        },
        {
          id: 'tetrapodes',
          text: {
            fr: 'les tétrapodes (quatre membres)',
            es: 'los tetrápodos (cuatro extremidades)',
          },
        },
        {
          id: 'mammiferes',
          text: { fr: 'les mammifères (poils)', es: 'los mamíferos (pelos)' },
        },
      ],
      hint: {
        fr: 'Pense au chat : il est dans les quatre boîtes. Laquelle contient toutes les autres ?',
        es: 'Piensa en el gato: está en las cuatro cajas. ¿Cuál contiene a todas las demás?',
      },
      explanation: {
        fr: 'Les mammifères sont dans la boîte des tétrapodes, qui est dans celle des vertébrés, qui est dans celle des animaux.',
        es: 'Los mamíferos están en la caja de los tetrápodos, que está en la de los vertebrados, que está en la de los animales.',
      },
    },
    {
      id: 'compter-tetrapodes',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Une grenouille, une truite, un chat, une fourmi, un toucan. Combien de ces animaux ont quatre membres ?',
        es: 'Una rana, una trucha, un gato, una hormiga, un tucán. ¿Cuántos de estos animales tienen cuatro extremidades?',
      },
      answers: ['3'],
      hint: {
        fr: 'Les ailes comptent parmi les membres. Les nageoires de la truite et les six pattes de la fourmi, non.',
        es: 'Las alas cuentan como extremidades. Las aletas de la trucha y las seis patas de la hormiga, no.',
      },
      explanation: {
        fr: 'La grenouille et le chat ont quatre pattes, le toucan a deux ailes et deux pattes : 3 animaux. La truite a des nageoires et la fourmi six pattes.',
        es: 'La rana y el gato tienen cuatro patas, el tucán tiene dos alas y dos patas: 3 animales. La trucha tiene aletas y la hormiga seis patas.',
      },
    },
    {
      id: 'huit-pattes',
      kind: 'choice',
      prompt: {
        fr: 'Maya trouve un petit animal sur un mur : huit pattes, pas d’antennes, pas d’ailes. Son frère dit : « C’est un insecte. » Que lui réponds-tu ?',
        es: 'Maya encuentra un animal pequeño en una pared: ocho patas, sin antenas, sin alas. Su hermano dice: «Es un insecto». ¿Qué le respondes?',
      },
      options: [
        {
          id: 'araignee',
          text: {
            fr: 'Non : un insecte a six pattes et deux antennes. Cet animal va avec les araignées.',
            es: 'No: un insecto tiene seis patas y dos antenas. Este animal va con las arañas.',
          },
        },
        {
          id: 'petit',
          text: {
            fr: 'Oui : tous les petits animaux sont des insectes.',
            es: 'Sí: todos los animales pequeños son insectos.',
          },
        },
        {
          id: 'ailes',
          text: {
            fr: 'Oui : c’est un insecte qui a perdu ses ailes.',
            es: 'Sí: es un insecto que perdió las alas.',
          },
        },
      ],
      answer: 'araignee',
      hint: {
        fr: 'Compte les pattes d’un insecte, puis compare.',
        es: 'Cuenta las patas de un insecto y luego compara.',
      },
      explanation: {
        fr: 'Un insecte a six pattes et deux antennes. Huit pattes et aucune antenne : l’animal de Maya appartient au groupe des araignées. La taille n’est pas un attribut qui classe.',
        es: 'Un insecto tiene seis patas y dos antenas. Ocho patas y ninguna antena: el animal de Maya pertenece al grupo de las arañas. El tamaño no es un atributo que clasifique.',
      },
    },
    {
      id: 'parent-tortue',
      kind: 'choice',
      prompt: {
        fr: 'Une tortue verte nage dans la mer. Elle a un squelette interne et quatre membres. De qui est-elle la plus proche parente ?',
        es: 'Una tortuga verde nada en el mar. Tiene esqueleto interno y cuatro extremidades. ¿De quién es pariente más cercana?',
      },
      options: [
        {
          id: 'iguane',
          text: {
            fr: 'De l’iguane, qui a un squelette interne et quatre membres.',
            es: 'De la iguana, que tiene esqueleto interno y cuatro extremidades.',
          },
        },
        {
          id: 'sardine',
          text: {
            fr: 'De la sardine, qui a un squelette interne et des nageoires.',
            es: 'De la sardina, que tiene esqueleto interno y aletas.',
          },
        },
        {
          id: 'meduse',
          text: {
            fr: 'De la méduse, qui vit aussi dans la mer.',
            es: 'De la medusa, que también vive en el mar.',
          },
        },
      ],
      answer: 'iguane',
      hint: {
        fr: 'Compte les attributs partagés. L’endroit où vit l’animal ne compte pas.',
        es: 'Cuenta los atributos compartidos. El lugar donde vive el animal no cuenta.',
      },
      explanation: {
        fr: 'La tortue partage deux attributs avec l’iguane : le squelette interne et les quatre membres. Elle n’en partage qu’un avec la sardine et aucun avec la méduse. Vivre dans la mer ne crée pas de parenté.',
        es: 'La tortuga comparte dos atributos con la iguana: el esqueleto interno y las cuatro extremidades. Solo comparte uno con la sardina y ninguno con la medusa. Vivir en el mar no crea parentesco.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-vivants',
      kind: 'choice',
      prompt: {
        fr: 'Quelle phrase est vraie pour tous les êtres vivants ?',
        es: '¿Qué frase es verdadera para todos los seres vivos?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Ils se nourrissent, grandissent et peuvent se reproduire.',
            es: 'Se alimentan, crecen y pueden reproducirse.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Ils se déplacent d’un endroit à un autre.',
            es: 'Se desplazan de un lugar a otro.',
          },
        },
        { id: 'c', text: { fr: 'Ils ont des yeux.', es: 'Tienen ojos.' } },
        {
          id: 'd',
          text: { fr: 'Ils ont un squelette.', es: 'Tienen esqueleto.' },
        },
      ],
      answer: 'a',
      explanation: {
        fr: 'Une plante ne se déplace pas, n’a ni yeux ni squelette, et elle est vivante. Se nourrir, grandir et se reproduire sont communs à tous les êtres vivants.',
        es: 'Una planta no se desplaza, no tiene ojos ni esqueleto, y está viva. Alimentarse, crecer y reproducirse son comunes a todos los seres vivos.',
      },
    },
    {
      id: 'quiz-graine',
      kind: 'truefalse',
      prompt: {
        fr: 'Une graine sèche de haricot est vivante.',
        es: 'Una semilla seca de frijol está viva.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai. La graine ne bouge pas et semble ne rien faire, mais avec de l’eau elle germe et devient une plante.',
        es: 'Verdadero. La semilla no se mueve y parece no hacer nada, pero con agua germina y se convierte en una planta.',
      },
    },
    {
      id: 'quiz-plumes',
      kind: 'choice',
      prompt: {
        fr: 'Quelle observation permet de ranger un animal chez les oiseaux ?',
        es: '¿Qué observación permite colocar un animal entre las aves?',
      },
      options: [
        { id: 'a', text: { fr: 'Il vole.', es: 'Vuela.' } },
        { id: 'b', text: { fr: 'Il a des plumes.', es: 'Tiene plumas.' } },
        { id: 'c', text: { fr: 'Il pond des œufs.', es: 'Pone huevos.' } },
        {
          id: 'd',
          text: { fr: 'Il vit dans les arbres.', es: 'Vive en los árboles.' },
        },
      ],
      answer: 'b',
      explanation: {
        fr: 'Seuls les oiseaux ont des plumes. La chauve-souris vole, la tortue pond des œufs et le paresseux vit dans les arbres : aucun n’est un oiseau.',
        es: 'Solo las aves tienen plumas. El murciélago vuela, la tortuga pone huevos y el perezoso vive en los árboles: ninguno es un ave.',
      },
    },
    {
      id: 'quiz-vertebres',
      kind: 'multi',
      prompt: {
        fr: 'Quels animaux entrent dans la boîte des vertébrés ?',
        es: '¿Qué animales entran en la caja de los vertebrados?',
      },
      options: [
        { id: 'grenouille', text: { fr: 'La grenouille', es: 'La rana' } },
        { id: 'fourmi', text: { fr: 'La fourmi', es: 'La hormiga' } },
        { id: 'sardine', text: { fr: 'La sardine', es: 'La sardina' } },
        { id: 'escargot', text: { fr: 'L’escargot', es: 'El caracol' } },
        { id: 'ara', text: { fr: 'L’ara rouge', es: 'La guacamaya roja' } },
      ],
      answers: ['grenouille', 'sardine', 'ara'],
      explanation: {
        fr: 'La grenouille, la sardine et l’ara ont un squelette interne. La fourmi a une carapace à l’extérieur et l’escargot un corps mou dans une coquille.',
        es: 'La rana, la sardina y la guacamaya tienen esqueleto interno. La hormiga tiene una coraza por fuera y el caracol un cuerpo blando dentro de una concha.',
      },
    },
    {
      id: 'quiz-boites',
      kind: 'cloze',
      prompt: {
        fr: 'Complète le chemin du chat à travers les boîtes.',
        es: 'Completa el camino del gato a través de las cajas.',
      },
      text: {
        fr: 'Le chat a un squelette interne : il est chez les {1}. Il a quatre membres : il est aussi chez les {2}. Il a des poils : c’est un {3}.',
        es: 'El gato tiene esqueleto interno: está entre los {1}. Tiene cuatro extremidades: está también entre los {2}. Tiene pelos: es un {3}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'vertébrés', es: 'vertebrados' },
            { fr: 'insectes', es: 'insectos' },
            { fr: 'oiseaux', es: 'pájaros' },
          ],
          answer: 0,
        },
        {
          id: '2',
          options: [
            { fr: 'insectes', es: 'insectos' },
            { fr: 'tétrapodes', es: 'tetrápodos' },
            { fr: 'poissons', es: 'peces' },
          ],
          answer: 1,
        },
        {
          id: '3',
          options: [
            { fr: 'oiseau', es: 'pájaro' },
            { fr: 'insecte', es: 'insecto' },
            { fr: 'mammifère', es: 'mamífero' },
          ],
          answer: 2,
        },
      ],
      explanation: {
        fr: 'Squelette interne : vertébrés. Quatre membres : tétrapodes. Poils : mammifère. Chaque attribut ouvre une boîte plus petite.',
        es: 'Esqueleto interno: vertebrados. Cuatro extremidades: tetrápodos. Pelos: mamífero. Cada atributo abre una caja más pequeña.',
      },
    },
    {
      id: 'quiz-dauphin',
      kind: 'choice',
      prompt: {
        fr: 'Le dauphin respire avec des poumons et allaite ses petits. De qui est-il le plus proche parent ?',
        es: 'El delfín respira con pulmones y amamanta a sus crías. ¿De quién es pariente más cercano?',
      },
      options: [
        { id: 'requin', text: { fr: 'Du requin', es: 'Del tiburón' } },
        { id: 'vache', text: { fr: 'De la vache', es: 'De la vaca' } },
        { id: 'manchot', text: { fr: 'Du manchot', es: 'Del pingüino' } },
      ],
      answer: 'vache',
      explanation: {
        fr: 'Le dauphin et la vache allaitent leurs petits : ce sont deux mammifères. Le requin et le manchot nagent, mais nager n’est pas un attribut.',
        es: 'El delfín y la vaca amamantan a sus crías: son dos mamíferos. El tiburón y el pingüino nadan, pero nadar no es un atributo.',
      },
    },
    {
      id: 'quiz-humain',
      kind: 'truefalse',
      prompt: {
        fr: 'L’être humain fait partie des animaux : c’est un mammifère.',
        es: 'El ser humano forma parte de los animales: es un mamífero.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai. Nous avons un squelette interne, quatre membres et des poils, et les mères peuvent allaiter : ce sont les attributs des mammifères.',
        es: 'Verdadero. Tenemos esqueleto interno, cuatro extremidades y pelos, y las madres pueden amamantar: son los atributos de los mamíferos.',
      },
    },
    {
      id: 'quiz-insecte',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Combien de pattes un insecte possède-t-il ?',
        es: '¿Cuántas patas posee un insecto?',
      },
      answers: ['6'],
      explanation: {
        fr: 'Un insecte a six pattes et deux antennes. Avec huit pattes, un animal va dans le groupe des araignées.',
        es: 'Un insecto tiene seis patas y dos antenas. Con ocho patas, un animal va en el grupo de las arañas.',
      },
    },
  ],
  flashcards: [
    {
      id: 'vivant',
      front: {
        fr: 'Que font tous les êtres vivants ?',
        es: '¿Qué hacen todos los seres vivos?',
      },
      back: {
        fr: 'Ils naissent, se nourrissent, respirent, grandissent, se reproduisent et meurent.',
        es: 'Nacen, se alimentan, respiran, crecen, se reproducen y mueren.',
      },
    },
    {
      id: 'attribut',
      front: {
        fr: 'Qu’est-ce qu’un attribut ?',
        es: '¿Qué es un atributo?',
      },
      back: {
        fr: 'Quelque chose que l’animal possède et qu’on peut observer : des plumes, des poils, six pattes.',
        es: 'Algo que el animal posee y que se puede observar: plumas, pelos, seis patas.',
      },
    },
    {
      id: 'critere',
      front: {
        fr: 'D’après quoi classe-t-on les êtres vivants ?',
        es: '¿Según qué se clasifican los seres vivos?',
      },
      back: {
        fr: 'D’après ce qu’ils possèdent. Ni ce qui leur manque, ni ce qu’ils font, ni l’endroit où ils vivent.',
        es: 'Según lo que poseen. Ni lo que les falta, ni lo que hacen, ni el lugar donde viven.',
      },
    },
    {
      id: 'oiseau',
      front: {
        fr: 'Quel attribut ont tous les oiseaux ?',
        es: '¿Qué atributo tienen todas las aves?',
      },
      back: {
        fr: 'Des plumes. Aucun autre animal d’aujourd’hui n’en a.',
        es: 'Plumas. Ningún otro animal de hoy las tiene.',
      },
    },
    {
      id: 'mammifere',
      front: {
        fr: 'À quoi reconnaît-on un mammifère ?',
        es: '¿Cómo se reconoce un mamífero?',
      },
      back: {
        fr: 'Il a des poils et la mère allaite ses petits.',
        es: 'Tiene pelos y la madre amamanta a sus crías.',
      },
    },
    {
      id: 'insecte-araignee',
      front: {
        fr: 'Combien de pattes pour un insecte ? Pour une araignée ?',
        es: '¿Cuántas patas tiene un insecto? ¿Y una araña?',
      },
      back: {
        fr: 'Six pour l’insecte, huit pour l’araignée.',
        es: 'Seis el insecto, ocho la araña.',
      },
    },
    {
      id: 'parente',
      front: {
        fr: 'Que veut dire « proches parents » pour deux espèces ?',
        es: '¿Qué significa «parientes cercanos» para dos especies?',
      },
      back: {
        fr: 'Elles partagent beaucoup d’attributs, hérités d’un ancêtre commun.',
        es: 'Comparten muchos atributos, heredados de un ancestro común.',
      },
    },
  ],
}
