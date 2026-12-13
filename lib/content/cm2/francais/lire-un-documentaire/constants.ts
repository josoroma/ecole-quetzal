import type { Lesson } from '@/lib/content/schema'

export const CM2_FRANCAIS_LIRE_UN_DOCUMENTAIRE: Lesson = {
  slug: 'lire-un-documentaire',
  title: {
    fr: 'Lire un documentaire : idées principales, informations et tableau',
    es: 'Leer un texto informativo: ideas principales, datos y tabla',
  },
  summary: {
    fr: 'Un documentaire t’apprend quelque chose sur le monde réel. Avec un texte sur le quetzal, tu vas trouver l’idée de chaque paragraphe et chercher une information. Tu vas aussi lire un tableau et séparer les faits des opinions.',
    es: 'Un texto informativo te enseña algo sobre el mundo real. Con un texto en francés sobre el quetzal, vas a encontrar la idea de cada párrafo, buscar un dato, leer una tabla y separar los hechos de las opiniones.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais reconnaître un texte documentaire et dire à quoi il sert.',
      es: 'Sé reconocer un texto informativo y decir para qué sirve.',
    },
    {
      fr: 'Je sais trouver l’idée principale d’un paragraphe.',
      es: 'Sé encontrar la idea principal de un párrafo.',
    },
    {
      fr: 'Je sais trouver vite une information dans un texte ou dans un tableau.',
      es: 'Sé encontrar rápido un dato en un texto o en una tabla.',
    },
    {
      fr: 'Je sais distinguer un fait d’une opinion.',
      es: 'Sé distinguir un hecho de una opinión.',
    },
    {
      fr: 'Je sais lire un documentaire à voix haute, à un rythme régulier.',
      es: 'Sé leer un texto informativo en voz alta, a un ritmo regular.',
    },
  ],
  programme: ['francais-cycle3-2025'],
  sections: [
    {
      id: 'reconnaitre',
      title: {
        fr: 'Reconnaître un texte documentaire',
        es: 'Reconocer un texto informativo',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un récit raconte une histoire, souvent inventée. Un **documentaire** donne des informations vraies sur le monde réel : un animal, un pays, une machine, le corps humain.\n\nOn le lit pour **apprendre**. On peut le lire dans l’ordre, ou aller tout de suite à la partie qui répond à sa question.',
            es: 'Un relato cuenta una historia, a menudo inventada. Un **texto informativo** (*documentaire*) da información verdadera sobre el mundo real: un animal, un país, una máquina, el cuerpo humano.\n\nSe lee para **aprender**. Se puede leer en orden o ir directo a la parte que responde a la pregunta que uno tiene.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Ce qui distingue un récit d’un documentaire.',
            es: 'Lo que distingue un relato de un texto informativo.',
          },
          headers: [
            { fr: 'Ce que l’on regarde', es: 'Lo que se observa' },
            { fr: 'Le récit', es: 'El relato' },
            { fr: 'Le documentaire', es: 'El texto informativo' },
          ],
          rows: [
            [
              { fr: 'À quoi il sert', es: 'Para qué sirve' },
              { fr: 'Raconter une histoire', es: 'Contar una historia' },
              {
                fr: 'Informer, expliquer',
                es: 'Informar, explicar',
              },
            ],
            [
              { fr: 'De qui il parle', es: 'De quién habla' },
              {
                fr: 'De personnages, souvent inventés',
                es: 'De personajes, a menudo inventados',
              },
              {
                fr: 'D’êtres, de lieux et de choses réels',
                es: 'De seres, lugares y cosas reales',
              },
            ],
            [
              { fr: 'Le temps des verbes', es: 'El tiempo de los verbos' },
              {
                fr: 'Souvent le passé',
                es: 'A menudo el pasado',
              },
              {
                fr: 'Surtout le présent',
                es: 'Sobre todo el presente',
              },
            ],
            [
              { fr: 'Ce qui l’accompagne', es: 'Lo que lo acompaña' },
              { fr: 'Des illustrations', es: 'Ilustraciones' },
              {
                fr: 'Titres, photos et légendes, tableaux, cartes',
                es: 'Títulos, fotos con pie de foto, tablas, mapas',
              },
            ],
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-genre',
            kind: 'choice',
            prompt: {
              fr: 'Lequel de ces débuts vient d’un documentaire ?',
              es: '¿Cuál de estos comienzos viene de un texto informativo?',
            },
            options: [
              {
                id: 'quetzal',
                text: 'Le quetzal vit dans les forêts de montagne d’Amérique centrale.',
              },
              {
                id: 'lune',
                text: 'Il était une fois un oiseau vert qui rêvait d’aller sur la lune.',
              },
              {
                id: 'ana',
                text: 'Ce matin-là, Ana entendit un cri au fond de la forêt.',
              },
            ],
            answer: 'quetzal',
            hint: {
              fr: 'Cherche la phrase au présent qui donne une information vraie.',
              es: 'Busca la oración en presente que da un dato verdadero.',
            },
            explanation: {
              fr: 'La première phrase informe sur un oiseau réel, au présent. « Il était une fois » ouvre un conte, et « Ce matin-là, Ana… » ouvre un récit avec un personnage.',
              es: 'La primera oración informa sobre un ave real, en presente. « Il était une fois » (había una vez) abre un cuento, y « Ce matin-là, Ana… » (esa mañana, Ana…) abre un relato con un personaje.',
            },
          },
        },
      ],
    },
    {
      id: 'lire-le-texte',
      title: {
        fr: 'Lire le texte sur le quetzal',
        es: 'Leer el texto sobre el quetzal',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Avant de lire, regarde le **titre** : il annonce le sujet. Lis ensuite tout le texte une première fois, sans t’arrêter sur chaque détail. Si un mot te bloque, le petit lexique sous le texte l’explique.\n\nTu peux aussi appuyer sur le bouton d’écoute et suivre le texte des yeux.',
            es: 'Antes de leer, mira el **título**: anuncia el tema. Luego lee todo el texto una primera vez, sin detenerte en cada detalle. Si una palabra te traba, el pequeño glosario debajo del texto la explica.\n\nTambién puedes pulsar el botón de escucha y seguir el texto con la vista.',
          },
        },
        {
          kind: 'reading',
          language: 'fr',
          title: 'Le quetzal, oiseau des forêts de nuages',
          credit: {
            fr: 'Texte écrit pour ce cours.',
            es: 'Texto escrito para este curso.',
          },
          paragraphs: [
            'Le quetzal resplendissant est un oiseau d’Amérique centrale. Il vit du sud du Mexique jusqu’à l’ouest du Panama, dans les forêts de montagne. Ces forêts sont souvent couvertes de brouillard : on les appelle des forêts de nuages.',
            'Le mâle est d’un vert brillant, avec le ventre rouge vif. Selon la lumière, son vert paraît parfois bleu. Deux longues plumes vertes prolongent sa queue. Elles peuvent être plus longues que son corps. La femelle a des couleurs plus ternes, et elle n’a pas ces longues plumes.',
            'Le quetzal se nourrit surtout de fruits. Il aime ceux des avocatiers sauvages, de petits avocats qu’il avale en entier. Plus tard, il rejette le gros noyau, parfois loin de l’arbre. Une nouvelle plante peut alors pousser à cet endroit. Il mange aussi des insectes, de petites grenouilles et des lézards.',
            'Pour faire son nid, le couple creuse un trou dans un vieux tronc qui pourrit. Le mâle et la femelle couvent les œufs chacun à leur tour. Quand le mâle est dans le nid, on voit parfois ses longues plumes dépasser du trou.',
            'Pour les Mayas et les Aztèques, le quetzal était un oiseau sacré. Ses plumes ornaient les coiffes des rois et des nobles. Aujourd’hui, c’est l’oiseau national du Guatemala, et la monnaie de ce pays s’appelle aussi le quetzal. Quand on abat les forêts de nuages, le quetzal perd son abri et sa nourriture. Protéger ces forêts, c’est donc protéger l’oiseau.',
          ],
          glossary: [
            {
              word: 'le brouillard',
              meaning: {
                fr: 'un nuage tout près du sol',
                es: 'la niebla, una nube pegada al suelo',
              },
            },
            {
              word: 'terne',
              meaning: { fr: 'qui ne brille pas', es: 'apagado, sin brillo' },
            },
            {
              word: 'avaler',
              meaning: {
                fr: 'faire passer dans la gorge sans mâcher',
                es: 'tragar',
              },
            },
            {
              word: 'le noyau',
              meaning: {
                fr: 'la grosse graine dure au milieu d’un fruit',
                es: 'el hueso o semilla grande de un fruto',
              },
            },
            {
              word: 'pourrir',
              meaning: {
                fr: 's’abîmer et se défaire peu à peu',
                es: 'pudrirse',
              },
            },
            {
              word: 'couver',
              meaning: {
                fr: 'rester sur les œufs pour les tenir au chaud',
                es: 'empollar, echarse sobre los huevos',
              },
            },
            {
              word: 'sacré',
              meaning: {
                fr: 'très respecté, lié aux dieux',
                es: 'sagrado',
              },
            },
            {
              word: 'la monnaie',
              meaning: {
                fr: 'l’argent d’un pays',
                es: 'la moneda de un país',
              },
            },
            {
              word: 'abattre',
              meaning: {
                fr: 'faire tomber un arbre en le coupant',
                es: 'talar, derribar un árbol',
              },
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-sujet',
            kind: 'choice',
            prompt: {
              fr: 'De quoi parle ce texte, en une phrase ?',
              es: '¿De qué habla este texto, en una oración?',
            },
            options: [
              {
                id: 'oiseau',
                text: {
                  fr: 'D’un oiseau d’Amérique centrale : où il vit, ce qu’il mange, comment il fait son nid.',
                  es: 'De un ave de Centroamérica: dónde vive, qué come, cómo hace su nido.',
                },
              },
              {
                id: 'voyage',
                text: {
                  fr: 'D’un voyage au Guatemala.',
                  es: 'De un viaje a Guatemala.',
                },
              },
              {
                id: 'avocats',
                text: {
                  fr: 'De la culture des avocats.',
                  es: 'Del cultivo de aguacates.',
                },
              },
            ],
            answer: 'oiseau',
            hint: {
              fr: 'Le titre annonce le sujet. Les paragraphes en disent plusieurs choses.',
              es: 'El título anuncia el tema. Los párrafos dicen varias cosas sobre él.',
            },
            explanation: {
              fr: 'Tout le texte parle du quetzal. Le Guatemala et les avocats n’apparaissent que dans un paragraphe chacun : ce sont des détails.',
              es: 'Todo el texto habla del quetzal. Guatemala y los aguacates (*avocats*) aparecen en un solo párrafo cada uno: son detalles.',
            },
          },
        },
      ],
    },
    {
      id: 'idee-principale',
      title: {
        fr: 'Trouver l’idée principale de chaque paragraphe',
        es: 'Encontrar la idea principal de cada párrafo',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un **paragraphe** est un bloc de phrases qui commence à la ligne. Dans un documentaire, chaque paragraphe parle d’une seule chose : c’est son **idée principale**. Les autres phrases donnent des détails.\n\nSi tu peux donner un petit titre à un paragraphe, tu as trouvé son idée principale.',
            es: 'Un **párrafo** (*paragraphe*) es un bloque de oraciones que empieza en una línea nueva. En un texto informativo, cada párrafo habla de una sola cosa: es su **idea principal** (*idée principale*). Las demás oraciones dan detalles.\n\nSi puedes ponerle un pequeño título a un párrafo, encontraste su idea principal.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'L’idée principale du troisième paragraphe',
            es: 'La idea principal del tercer párrafo',
          },
          steps: [
            {
              text: {
                fr: 'Je relis le paragraphe et je repère les mots qui reviennent : *se nourrit*, *fruits*, *avocats*, *mange*.',
                es: 'Releo el párrafo y ubico las palabras que se repiten: *se nourrit* (se alimenta), *fruits* (frutas), *avocats* (aguacates), *mange* (come).',
              },
            },
            {
              text: {
                fr: 'Je me demande : **de quoi parle ce paragraphe ?** De ce que mange le quetzal.',
                es: 'Me pregunto: **¿de qué habla este párrafo?** De lo que come el quetzal.',
              },
            },
            {
              text: {
                fr: 'Je trie : « il avale les avocats en entier » est un détail. Il précise l’idée, il ne la remplace pas.',
                es: 'Clasifico: « il avale les avocats en entier » (se traga los aguacates enteros) es un detalle. Precisa la idea, no la reemplaza.',
              },
            },
            {
              text: {
                fr: 'Je donne un titre court : **La nourriture du quetzal**.',
                es: 'Pongo un título corto: **La comida del quetzal** (*La nourriture du quetzal*).',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Ni trop petit, ni trop large',
            es: 'Ni muy pequeño ni muy amplio',
          },
          body: {
            fr: '« Les avocats » est un titre trop petit : il ne parle que d’un détail. « La forêt » est trop large : le paragraphe ne parle pas de toute la forêt. Le bon titre couvre tout le paragraphe, et seulement lui.',
            es: '« Les avocats » (los aguacates) es un título demasiado pequeño: solo habla de un detalle. « La forêt » (el bosque) es demasiado amplio: el párrafo no habla de todo el bosque. El buen título cubre todo el párrafo, y solo ese párrafo.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-paragraphe-4',
            kind: 'choice',
            prompt: {
              fr: 'Quel est le meilleur titre pour le quatrième paragraphe ?',
              es: '¿Cuál es el mejor título para el cuarto párrafo?',
            },
            options: [
              { id: 'nid', text: 'Le nid et les œufs' },
              { id: 'plumes', text: 'Les plumes qui dépassent' },
              { id: 'arbres', text: 'Les arbres de la forêt' },
              { id: 'couleurs', text: 'Les couleurs du mâle' },
            ],
            answer: 'nid',
            hint: {
              fr: 'Relis le paragraphe qui commence par « Pour faire son nid ». De quoi parlent toutes ses phrases ?',
              es: 'Vuelve a leer el párrafo que empieza con « Pour faire son nid ». ¿De qué hablan todas sus oraciones?',
            },
            explanation: {
              fr: 'Les trois phrases parlent du nid : où il est, qui couve, ce qu’on voit dépasser. Les plumes qui dépassent sont un détail.',
              es: 'Las tres oraciones hablan del nido: dónde está, quién empolla, qué se ve sobresalir. Las plumas que sobresalen son un detalle.',
            },
          },
        },
      ],
    },
    {
      id: 'trouver-une-information',
      title: {
        fr: 'Trouver une information dans le texte et dans un tableau',
        es: 'Encontrar un dato en el texto y en una tabla',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Pour répondre à une question, inutile de tout relire. Choisis un **mot-clé** dans la question, puis balaie le texte des yeux pour le retrouver. Lis ensuite la phrase entière autour de lui.\n\nUn **tableau à double entrée** range les informations en lignes et en colonnes. Pour lire une case, pars de la ligne et de la colonne, et regarde où elles se croisent.',
            es: 'Para responder una pregunta, no hace falta releerlo todo. Elige una **palabra clave** (*mot-clé*) en la pregunta y recorre el texto con la vista para encontrarla. Luego lee la oración completa a su alrededor.\n\nUna **tabla de doble entrada** (*tableau à double entrée*) ordena los datos en filas y columnas. Para leer una casilla, parte de la fila y de la columna, y mira dónde se cruzan.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Le mâle et la femelle quetzal, d’après le texte.',
            es: 'El macho y la hembra del quetzal, según el texto.',
          },
          headers: [
            { fr: 'Ce que l’on compare', es: 'Lo que se compara' },
            { fr: 'Le mâle', es: 'El macho' },
            { fr: 'La femelle', es: 'La hembra' },
          ],
          rows: [
            [
              { fr: 'Couleurs', es: 'Colores' },
              {
                fr: 'Vert brillant, ventre rouge vif',
                es: 'Verde brillante, vientre rojo vivo',
              },
              { fr: 'Plus ternes', es: 'Más apagados' },
            ],
            [
              {
                fr: 'Longues plumes de queue',
                es: 'Plumas largas en la cola',
              },
              { fr: 'Oui', es: 'Sí' },
              { fr: 'Non', es: 'No' },
            ],
            [
              { fr: 'Creuse le nid', es: 'Cava el nido' },
              { fr: 'Oui', es: 'Sí' },
              { fr: 'Oui', es: 'Sí' },
            ],
            [
              { fr: 'Couve les œufs', es: 'Empolla los huevos' },
              { fr: 'Oui', es: 'Sí' },
              { fr: 'Oui', es: 'Sí' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'Le mot-clé',
            es: 'La palabra clave',
          },
          body: {
            fr: 'Question : « Où le quetzal fait-il son nid ? » Le mot-clé est **nid**. On le trouve au début du quatrième paragraphe : « le couple creuse un trou dans un vieux tronc qui pourrit ».',
            es: 'Pregunta: « ¿Dónde hace su nido el quetzal? » La palabra clave es **nid** (nido). Se encuentra al comienzo del cuarto párrafo: « le couple creuse un trou dans un vieux tronc qui pourrit » (la pareja cava un agujero en un tronco viejo que se está pudriendo).',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-tableau',
            kind: 'choice',
            prompt: {
              fr: 'D’après le tableau, qui couve les œufs ?',
              es: 'Según la tabla, ¿quién empolla los huevos?',
            },
            options: [
              {
                id: 'deux',
                text: {
                  fr: 'Le mâle et la femelle',
                  es: 'El macho y la hembra',
                },
              },
              {
                id: 'femelle',
                text: { fr: 'Seulement la femelle', es: 'Solo la hembra' },
              },
              {
                id: 'male',
                text: { fr: 'Seulement le mâle', es: 'Solo el macho' },
              },
            ],
            answer: 'deux',
            hint: {
              fr: 'Trouve la ligne « Couve les œufs », puis lis les deux colonnes.',
              es: 'Encuentra la fila « Empolla los huevos » y luego lee las dos columnas.',
            },
            explanation: {
              fr: 'Sur la ligne « Couve les œufs », les deux colonnes disent « Oui ». Le texte le dit aussi : « chacun à leur tour ».',
              es: 'En la fila « Empolla los huevos », las dos columnas dicen « Sí ». El texto también lo dice: « chacun à leur tour » (cada uno por turnos).',
            },
          },
        },
      ],
    },
    {
      id: 'fait-ou-opinion',
      title: {
        fr: 'Distinguer un fait d’une opinion',
        es: 'Distinguir un hecho de una opinión',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un **fait** est une information que l’on peut vérifier : dans un livre, en observant, en mesurant. « Le quetzal mange des fruits » est un fait.\n\nUne **opinion** dit ce que quelqu’un pense ou ressent. Une autre personne peut penser le contraire. « Le quetzal est le plus bel oiseau du monde » est une opinion.',
            es: 'Un **hecho** (*fait*) es un dato que se puede comprobar: en un libro, observando, midiendo. « Le quetzal mange des fruits » (el quetzal come frutas) es un hecho.\n\nUna **opinión** (*opinion*) dice lo que alguien piensa o siente. Otra persona puede pensar lo contrario. « Le quetzal est le plus bel oiseau du monde » (el quetzal es el ave más bella del mundo) es una opinión.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Des phrases sur le quetzal, triées.',
            es: 'Oraciones sobre el quetzal, clasificadas.',
          },
          headers: [
            { fr: 'Phrase', es: 'Oración' },
            { fr: 'Fait ou opinion ?', es: '¿Hecho u opinión?' },
            { fr: 'L’indice', es: 'La pista' },
          ],
          rows: [
            [
              'Le mâle a le ventre rouge.',
              { fr: 'Fait', es: 'Hecho' },
              {
                fr: 'On peut le vérifier en regardant l’oiseau.',
                es: 'Se puede comprobar mirando el ave.',
              },
            ],
            [
              'Je trouve que la femelle est plus jolie.',
              { fr: 'Opinion', es: 'Opinión' },
              {
                fr: '« Je trouve que » : quelqu’un donne son avis.',
                es: '« Je trouve que » (me parece que): alguien da su parecer.',
              },
            ],
            [
              'Le quetzal vit en Amérique centrale.',
              { fr: 'Fait', es: 'Hecho' },
              {
                fr: 'On peut le vérifier sur une carte de répartition.',
                es: 'Se puede comprobar en un mapa de distribución.',
              },
            ],
            [
              'Les forêts de nuages sont des endroits magnifiques.',
              { fr: 'Opinion', es: 'Opinión' },
              {
                fr: '« magnifiques » : un mot qui juge.',
                es: '« magnifiques » (magníficos): una palabra que juzga.',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Les mots qui signalent une opinion',
            es: 'Las palabras que señalan una opinión',
          },
          body: {
            fr: '*Je pense que*, *je trouve que*, *à mon avis*, et les mots qui jugent : *beau*, *magnifique*, *horrible*, *le meilleur*, *le plus joli*. Un bon documentaire donne surtout des faits.',
            es: '*Je pense que* (pienso que), *je trouve que* (me parece que), *à mon avis* (en mi opinión), y las palabras que juzgan: *beau* (bonito), *magnifique* (magnífico), *horrible*, *le meilleur* (el mejor), *le plus joli* (el más lindo). Un buen texto informativo da sobre todo hechos.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-opinion',
            kind: 'truefalse',
            prompt: {
              fr: '« Le quetzal est l’oiseau le plus élégant de la forêt » est un fait.',
              es: '« Le quetzal est l’oiseau le plus élégant de la forêt » (el quetzal es el ave más elegante del bosque) es un hecho.',
            },
            answer: false,
            hint: {
              fr: 'Peut-on mesurer ou vérifier qu’un oiseau est « le plus élégant » ?',
              es: '¿Se puede medir o comprobar que un ave es « la más elegante »?',
            },
            explanation: {
              fr: 'Faux : « le plus élégant » est un jugement. Quelqu’un d’autre peut préférer un autre oiseau. C’est une opinion.',
              es: 'Falso: « le plus élégant » (el más elegante) es un juicio. Otra persona puede preferir otra ave. Es una opinión.',
            },
          },
        },
      ],
    },
    {
      id: 'lire-a-voix-haute',
      title: {
        fr: 'Lire le documentaire à voix haute',
        es: 'Leer el texto informativo en voz alta',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un documentaire se lit à voix haute un peu plus posément qu’une histoire : celui qui écoute doit retenir des informations. Écoute d’abord le texte avec le bouton d’écoute. Repère comment se disent les noms difficiles : *quetzal* se prononce « ketzal » ou « ketsal ».\n\nLe programme de français en vigueur en CM2 depuis la rentrée 2026 fixe un objectif pour l’année : lire à voix haute environ **120 mots en une minute** en moyenne, correctement. Tu peux mesurer où tu en es avec un adulte.',
            es: 'Un texto informativo se lee en voz alta un poco más despacio que una historia: quien escucha debe retener datos. Escucha primero el texto con el botón de escucha. Fíjate en cómo se dicen los nombres difíciles: en francés, *quetzal* se pronuncia « ketzal » o « ketsal ».\n\nEl programa francés de lengua que se aplica en CM2 (último año de primaria) desde septiembre de 2026 fija un objetivo para el año: leer en voz alta unas **120 palabras por minuto** en promedio, correctamente. Puedes medir con un adulto en qué punto estás.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Une minute de lecture avec un adulte',
            es: 'Un minuto de lectura con un adulto',
          },
          steps: [
            {
              text: {
                fr: 'L’adulte règle un minuteur sur **une minute**. Tu commences au début du texte sur le quetzal.',
                es: 'El adulto programa un temporizador en **un minuto**. Empiezas al comienzo del texto sobre el quetzal.',
              },
            },
            {
              text: {
                fr: 'Lis comme si tu présentais un exposé : une voix claire, une petite pause à la fin de chaque paragraphe.',
                es: 'Lee como si presentaras una exposición: una voz clara y una pequeña pausa al final de cada párrafo.',
              },
            },
            {
              text: {
                fr: 'Au « stop », l’adulte marque le mot atteint. Avec lui, compte les mots bien lus ; ceux que tu as corrigés toi-même comptent aussi.',
                es: 'Al oír « stop », el adulto marca la palabra a la que llegaste. Con él, cuenta las palabras bien leídas; las que corregiste tú mismo también cuentan.',
              },
            },
            {
              text: {
                fr: 'Note le résultat avec la date. La prochaine fois, compare-le à ton propre résultat, pas à celui d’un autre enfant.',
                es: 'Anota el resultado con la fecha. La próxima vez, compáralo con tu propio resultado, no con el de otro niño.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Une minute calme',
            es: 'Un minuto tranquilo',
          },
          body: {
            fr: 'Personne ne gagne cette minute. Elle sert à voir tes progrès d’un mois sur l’autre. Si tu accélères au point de sauter des mots, le nombre baisse et tu ne comprends plus ce que tu lis.',
            es: 'Nadie gana este minuto. Sirve para ver tus avances de un mes a otro. Si aceleras hasta saltarte palabras, el número baja y ya no entiendes lo que lees.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-nom-difficile',
            kind: 'choice',
            prompt: {
              fr: 'Pendant ta lecture, tu arrives au mot « Guatemala » et tu hésites. Que fais-tu ?',
              es: 'Durante tu lectura llegas a la palabra « Guatemala » y dudas. ¿Qué haces?',
            },
            options: [
              {
                id: 'ralentir',
                text: {
                  fr: 'Je ralentis et je le lis syllabe par syllabe.',
                  es: 'Bajo la velocidad y la leo sílaba por sílaba.',
                },
              },
              {
                id: 'sauter',
                text: {
                  fr: 'Je le saute pour ne pas perdre de temps.',
                  es: 'Me la salto para no perder tiempo.',
                },
              },
              {
                id: 'inventer',
                text: {
                  fr: 'Je dis un autre mot qui lui ressemble.',
                  es: 'Digo otra palabra que se le parece.',
                },
              },
            ],
            answer: 'ralentir',
            hint: {
              fr: 'Un mot sauté ou remplacé compte-t-il comme bien lu ?',
              es: '¿Una palabra saltada o cambiada cuenta como bien leída?',
            },
            explanation: {
              fr: 'Gua-te-ma-la : en ralentissant, tu lis le mot juste et il compte. Un mot sauté ou remplacé ne compte pas, et celui qui t’écoute perd l’information.',
              es: 'Gua-te-ma-la: si bajas la velocidad, lees la palabra correcta y cuenta. Una palabra saltada o cambiada no cuenta, y quien te escucha pierde el dato.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Un **documentaire** donne des informations vraies sur le monde réel. On le lit pour apprendre.',
      es: 'Un **texto informativo** da datos verdaderos sobre el mundo real. Se lee para aprender.',
    },
    {
      fr: 'Chaque paragraphe a une **idée principale**. Je la trouve en lui donnant un titre court qui couvre tout le paragraphe.',
      es: 'Cada párrafo tiene una **idea principal**. La encuentro poniéndole un título corto que cubra todo el párrafo.',
    },
    {
      fr: 'Pour trouver une information, je choisis un **mot-clé** et je le cherche des yeux. Dans un tableau, je croise une ligne et une colonne.',
      es: 'Para encontrar un dato, elijo una **palabra clave** y la busco con la vista. En una tabla, cruzo una fila y una columna.',
    },
    {
      fr: 'Un **fait** peut se vérifier. Une **opinion** dit ce que quelqu’un pense : *je trouve que*, *magnifique*, *le plus beau*.',
      es: 'Un **hecho** se puede comprobar. Una **opinión** dice lo que alguien piensa: *je trouve que*, *magnifique*, *le plus beau*.',
    },
    {
      fr: 'À voix haute, je lis posément et clairement. L’objectif du CM2 est d’environ 120 mots par minute en moyenne.',
      es: 'En voz alta leo con calma y claridad. El objetivo del CM2 es de unas 120 palabras por minuto en promedio.',
    },
  ],
  terms: [
    {
      term: { fr: 'documentaire', es: 'documentaire (texto informativo)' },
      definition: {
        fr: 'Un texte qui donne des informations vraies sur le monde réel.',
        es: 'Un texto que da datos verdaderos sobre el mundo real.',
      },
    },
    {
      term: { fr: 'idée principale', es: 'idée principale (idea principal)' },
      definition: {
        fr: 'Ce dont parle tout un paragraphe, en quelques mots.',
        es: 'Aquello de lo que habla todo un párrafo, en pocas palabras.',
      },
    },
    {
      term: { fr: 'mot-clé', es: 'mot-clé (palabra clave)' },
      definition: {
        fr: 'Le mot important d’une question, que l’on cherche dans le texte.',
        es: 'La palabra importante de una pregunta, que se busca en el texto.',
      },
    },
    {
      term: { fr: 'fait', es: 'fait (hecho)' },
      definition: {
        fr: 'Une information que l’on peut vérifier.',
        es: 'Un dato que se puede comprobar.',
      },
    },
    {
      term: { fr: 'opinion', es: 'opinion (opinión)' },
      definition: {
        fr: 'Ce que quelqu’un pense ou ressent ; une autre personne peut penser le contraire.',
        es: 'Lo que alguien piensa o siente; otra persona puede pensar lo contrario.',
      },
    },
    {
      term: { fr: 'couver', es: 'couver (empollar)' },
      definition: {
        fr: 'Rester sur ses œufs pour les tenir au chaud jusqu’à l’éclosion.',
        es: 'Echarse sobre los huevos para mantenerlos calientes hasta que nazcan las crías.',
      },
    },
    {
      term: { fr: 'terne', es: 'terne (apagado)' },
      definition: {
        fr: 'Qui ne brille pas, aux couleurs peu vives.',
        es: 'Que no brilla, de colores poco vivos.',
      },
    },
    {
      term: { fr: 'le noyau', es: 'le noyau (el hueso del fruto)' },
      definition: {
        fr: 'La grosse graine dure au milieu de certains fruits, comme l’avocat.',
        es: 'La semilla grande y dura en el centro de algunos frutos, como el aguacate.',
      },
    },
  ],
  practice: [
    {
      id: 'but-documentaire',
      kind: 'choice',
      prompt: {
        fr: 'À quoi sert un texte documentaire ?',
        es: '¿Para qué sirve un texto informativo?',
      },
      options: [
        {
          id: 'informer',
          text: {
            fr: 'À donner des informations vraies',
            es: 'Para dar datos verdaderos',
          },
        },
        {
          id: 'raconter',
          text: {
            fr: 'À raconter une histoire inventée',
            es: 'Para contar una historia inventada',
          },
        },
        {
          id: 'faire-rire',
          text: {
            fr: 'À faire rire avec des devinettes',
            es: 'Para hacer reír con adivinanzas',
          },
        },
      ],
      answer: 'informer',
      hint: {
        fr: 'Pense au texte sur le quetzal : qu’as-tu appris ?',
        es: 'Piensa en el texto sobre el quetzal: ¿qué aprendiste?',
      },
      explanation: {
        fr: 'Un documentaire informe sur le monde réel. Raconter une histoire, c’est le rôle du récit.',
        es: 'Un texto informativo informa sobre el mundo real. Contar una historia es el papel del relato.',
      },
    },
    {
      id: 'idees-paragraphes',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque paragraphe du texte à son idée principale.',
        es: 'Une cada párrafo del texto con su idea principal.',
      },
      pairs: [
        {
          id: 'p1',
          left: { fr: 'Paragraphe 1', es: 'Párrafo 1' },
          right: { fr: 'Où vit le quetzal', es: 'Dónde vive el quetzal' },
        },
        {
          id: 'p2',
          left: { fr: 'Paragraphe 2', es: 'Párrafo 2' },
          right: { fr: 'À quoi il ressemble', es: 'Cómo es' },
        },
        {
          id: 'p3',
          left: { fr: 'Paragraphe 3', es: 'Párrafo 3' },
          right: { fr: 'Ce qu’il mange', es: 'Qué come' },
        },
        {
          id: 'p4',
          left: { fr: 'Paragraphe 4', es: 'Párrafo 4' },
          right: { fr: 'Son nid', es: 'Su nido' },
        },
        {
          id: 'p5',
          left: { fr: 'Paragraphe 5', es: 'Párrafo 5' },
          right: {
            fr: 'Ce qu’il représente pour les humains, et sa protection',
            es: 'Lo que representa para los seres humanos y su protección',
          },
        },
      ],
      hint: {
        fr: 'Pour chaque paragraphe, demande-toi de quoi parlent toutes ses phrases.',
        es: 'Para cada párrafo, pregúntate de qué hablan todas sus oraciones.',
      },
      explanation: {
        fr: 'Le texte avance dans l’ordre : le lieu de vie, l’aspect, la nourriture, le nid, puis la place du quetzal dans l’histoire des humains.',
        es: 'El texto avanza en orden: el lugar donde vive, el aspecto, la comida, el nido y luego el lugar del quetzal en la historia de los seres humanos.',
      },
    },
    {
      id: 'titre-paragraphe-2',
      kind: 'choice',
      prompt: {
        fr: 'Quel titre convient le mieux au deuxième paragraphe ?',
        es: '¿Qué título le queda mejor al segundo párrafo?',
      },
      options: [
        { id: 'aspect', text: 'Un oiseau vert aux longues plumes' },
        { id: 'bleu', text: 'Un vert qui paraît bleu' },
        { id: 'animaux', text: 'Les animaux d’Amérique centrale' },
        { id: 'nourriture', text: 'Un mangeur de fruits' },
      ],
      answer: 'aspect',
      hint: {
        fr: 'Un bon titre n’est ni un simple détail, ni un sujet bien plus large que le paragraphe.',
        es: 'Un buen título no es un simple detalle ni un tema mucho más amplio que el párrafo.',
      },
      explanation: {
        fr: 'Le paragraphe décrit l’aspect du quetzal : couleurs et longues plumes. « Un vert qui paraît bleu » est un détail. « Les animaux d’Amérique centrale » est trop large. La nourriture est le sujet du paragraphe suivant.',
        es: 'El párrafo describe el aspecto del quetzal: colores y plumas largas. « Un vert qui paraît bleu » (un verde que parece azul) es un detalle, « Les animaux d’Amérique centrale » es demasiado amplio, y la comida es el tema del párrafo siguiente.',
      },
    },
    {
      id: 'pays-monnaie',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Dans quel pays la monnaie s’appelle-t-elle le quetzal ? Écris le nom du pays.',
        es: '¿En qué país la moneda se llama quetzal? Escribe el nombre del país.',
      },
      answers: ['Guatemala', 'le Guatemala', 'au Guatemala'],
      hint: {
        fr: 'Prends le mot-clé « monnaie » et cherche-le dans le dernier paragraphe.',
        es: 'Toma la palabra clave « monnaie » (moneda) y búscala en el último párrafo.',
      },
      explanation: {
        fr: 'Le texte dit : « c’est l’oiseau national du Guatemala, et la monnaie de ce pays s’appelle aussi le quetzal ».',
        es: 'El texto dice: « c’est l’oiseau national du Guatemala, et la monnaie de ce pays s’appelle aussi le quetzal » (es el ave nacional de Guatemala, y la moneda de ese país también se llama quetzal).',
      },
    },
    {
      id: 'femelle-plumes',
      kind: 'truefalse',
      prompt: {
        fr: 'La femelle quetzal a, elle aussi, deux longues plumes de queue.',
        es: 'La hembra del quetzal también tiene dos plumas largas en la cola.',
      },
      answer: false,
      hint: {
        fr: 'Regarde la ligne « Longues plumes de queue » du tableau.',
        es: 'Mira la fila « Plumas largas en la cola » de la tabla.',
      },
      explanation: {
        fr: 'Faux : seul le mâle a ces longues plumes. Le texte dit de la femelle : « elle n’a pas ces longues plumes ».',
        es: 'Falso: solo el macho tiene esas plumas largas. El texto dice de la hembra: « elle n’a pas ces longues plumes » (no tiene esas plumas largas).',
      },
    },
    {
      id: 'nourriture',
      kind: 'multi',
      prompt: {
        fr: 'D’après le texte, que mange le quetzal ?',
        es: 'Según el texto, ¿qué come el quetzal?',
      },
      options: [
        {
          id: 'avocats',
          text: {
            fr: 'De petits avocats sauvages',
            es: 'Aguacates silvestres pequeños',
          },
        },
        { id: 'insectes', text: { fr: 'Des insectes', es: 'Insectos' } },
        { id: 'lezards', text: { fr: 'Des lézards', es: 'Lagartijas' } },
        { id: 'poissons', text: { fr: 'Des poissons', es: 'Peces' } },
        {
          id: 'mais',
          text: { fr: 'Des grains de maïs', es: 'Granos de maíz' },
        },
      ],
      answers: ['avocats', 'insectes', 'lezards'],
      hint: {
        fr: 'Le mot-clé est « mange » ou « se nourrit ». Tout est dans le même paragraphe.',
        es: 'La palabra clave es « mange » (come) o « se nourrit » (se alimenta). Todo está en el mismo párrafo.',
      },
      explanation: {
        fr: 'Le troisième paragraphe cite les fruits des avocatiers sauvages, les insectes, les petites grenouilles et les lézards. Il ne parle ni de poissons ni de maïs.',
        es: 'El tercer párrafo menciona los frutos de los aguacates silvestres, los insectos, las ranitas y las lagartijas. No habla de peces ni de maíz.',
      },
    },
    {
      id: 'lire-tableau',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec les informations du tableau sur le mâle et la femelle.',
        es: 'Completa con los datos de la tabla sobre el macho y la hembra. Las opciones están en francés.',
      },
      visual: {
        kind: 'table',
        headers: [
          { fr: 'Ce que l’on compare', es: 'Lo que se compara' },
          { fr: 'Le mâle', es: 'El macho' },
          { fr: 'La femelle', es: 'La hembra' },
        ],
        rows: [
          [
            { fr: 'Couleurs', es: 'Colores' },
            {
              fr: 'Vert brillant, ventre rouge vif',
              es: 'Verde brillante, vientre rojo vivo',
            },
            { fr: 'Plus ternes', es: 'Más apagados' },
          ],
          [
            { fr: 'Longues plumes de queue', es: 'Plumas largas en la cola' },
            { fr: 'Oui', es: 'Sí' },
            { fr: 'Non', es: 'No' },
          ],
          [
            { fr: 'Creuse le nid', es: 'Cava el nido' },
            { fr: 'Oui', es: 'Sí' },
            { fr: 'Oui', es: 'Sí' },
          ],
        ],
      },
      text: 'Le ventre rouge vif est celui {1}. Le nid est creusé par {2}.',
      gaps: [
        {
          id: '1',
          options: ['du mâle', 'de la femelle', 'des petits'],
          answer: 0,
        },
        {
          id: '2',
          options: [
            'le mâle seul',
            'la femelle seule',
            'le mâle et la femelle',
          ],
          answer: 2,
        },
      ],
      hint: {
        fr: 'Pour chaque phrase, trouve la bonne ligne, puis lis les deux colonnes.',
        es: 'Para cada oración, encuentra la fila correcta y luego lee las dos columnas.',
      },
      explanation: {
        fr: 'Ligne « Couleurs » : le ventre rouge vif est dans la colonne du mâle. Ligne « Creuse le nid » : « Oui » dans les deux colonnes.',
        es: 'Fila « Colores »: el vientre rojo vivo está en la columna del macho. Fila « Cava el nido »: « Sí » en las dos columnas.',
      },
    },
    {
      id: 'methode-recherche',
      kind: 'order',
      prompt: {
        fr: 'Range les étapes pour trouver vite une information.',
        es: 'Ordena los pasos para encontrar rápido un dato.',
      },
      items: [
        {
          id: 'question',
          text: {
            fr: 'Je lis bien la question.',
            es: 'Leo bien la pregunta.',
          },
        },
        {
          id: 'mot-cle',
          text: {
            fr: 'Je choisis un mot-clé.',
            es: 'Elijo una palabra clave.',
          },
        },
        {
          id: 'balayer',
          text: {
            fr: 'Je balaie le texte des yeux pour le retrouver.',
            es: 'Recorro el texto con la vista para encontrarla.',
          },
        },
        {
          id: 'phrase',
          text: {
            fr: 'Je lis toute la phrase autour du mot-clé.',
            es: 'Leo toda la oración alrededor de la palabra clave.',
          },
        },
        {
          id: 'repondre',
          text: {
            fr: 'Je réponds par une phrase.',
            es: 'Respondo con una oración.',
          },
        },
      ],
      hint: {
        fr: 'On ne peut pas chercher un mot-clé avant de savoir ce que l’on cherche.',
        es: 'No se puede buscar una palabra clave antes de saber qué se busca.',
      },
      explanation: {
        fr: 'La question donne le mot-clé ; le mot-clé mène à la bonne phrase ; la phrase donne la réponse.',
        es: 'La pregunta da la palabra clave; la palabra clave lleva a la oración correcta; la oración da la respuesta.',
      },
    },
    {
      id: 'trier-fait-opinion',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque phrase : fait ou opinion ?',
        es: 'Clasifica cada oración: ¿hecho u opinión?',
      },
      categories: [
        { id: 'fait', label: { fr: 'Fait', es: 'Hecho' } },
        { id: 'opinion', label: { fr: 'Opinion', es: 'Opinión' } },
      ],
      items: [
        {
          id: 'nid-tronc',
          text: 'Le quetzal fait son nid dans un tronc.',
          category: 'fait',
        },
        {
          id: 'guatemala',
          text: 'Le quetzal est l’oiseau national du Guatemala.',
          category: 'fait',
        },
        {
          id: 'insectes',
          text: 'Le quetzal mange aussi des insectes.',
          category: 'fait',
        },
        {
          id: 'chance',
          text: 'Voir un quetzal, c’est la plus belle chose qui puisse arriver.',
          category: 'opinion',
        },
        {
          id: 'avis',
          text: 'À mon avis, la femelle est plus discrète et plus jolie.',
          category: 'opinion',
        },
        {
          id: 'merveilleux',
          text: 'Le chant du quetzal est merveilleux.',
          category: 'opinion',
        },
      ],
      hint: {
        fr: 'Cherche les mots qui jugent ou qui donnent un avis.',
        es: 'Busca las palabras que juzgan o que dan un parecer.',
      },
      explanation: {
        fr: 'Le nid, le titre d’oiseau national et les insectes se vérifient. « La plus belle chose », « à mon avis » et « merveilleux » donnent l’avis de quelqu’un.',
        es: 'El nido, el título de ave nacional y los insectos se pueden comprobar. « La plus belle chose » (lo más bonito), « à mon avis » (en mi opinión) y « merveilleux » (maravilloso) dan el parecer de alguien.',
      },
    },
    {
      id: 'aide-foret',
      kind: 'choice',
      prompt: {
        fr: 'Comment le quetzal aide-t-il de nouveaux arbres à pousser ?',
        es: '¿Cómo ayuda el quetzal a que crezcan árboles nuevos?',
      },
      options: [
        {
          id: 'noyau',
          text: {
            fr: 'Il rejette les noyaux des fruits, parfois loin de l’arbre.',
            es: 'Expulsa los huesos de los frutos, a veces lejos del árbol.',
          },
        },
        {
          id: 'trou',
          text: {
            fr: 'Il creuse des trous dans les vieux troncs.',
            es: 'Cava agujeros en los troncos viejos.',
          },
        },
        {
          id: 'insectes',
          text: {
            fr: 'Il mange les insectes qui abîment les feuilles.',
            es: 'Se come los insectos que dañan las hojas.',
          },
        },
      ],
      answer: 'noyau',
      hint: {
        fr: 'Relis la phrase qui suit « il rejette le gros noyau ».',
        es: 'Vuelve a leer la oración que sigue a « il rejette le gros noyau ».',
      },
      explanation: {
        fr: 'Le noyau est la graine de l’avocat. Rejeté ailleurs, il peut donner « une nouvelle plante ». Le texte ne dit pas que le quetzal protège les feuilles.',
        es: 'El hueso es la semilla del aguacate. Expulsado en otro lugar, puede dar « une nouvelle plante » (una planta nueva). El texto no dice que el quetzal proteja las hojas.',
      },
    },
    {
      id: 'idee-pluie',
      kind: 'choice',
      prompt: {
        fr: 'Lis ce nouveau paragraphe : « Dans la forêt tropicale, les arbres puisent l’eau du sol avec leurs racines. Une partie de cette eau ressort par leurs feuilles, sous forme de vapeur. Cette vapeur monte, forme des nuages, puis retombe en pluie. » Quelle est son idée principale ?',
        es: 'Lee este nuevo párrafo en francés: « Dans la forêt tropicale, les arbres puisent l’eau du sol avec leurs racines. Une partie de cette eau ressort par leurs feuilles, sous forme de vapeur. Cette vapeur monte, forme des nuages, puis retombe en pluie. » (En el bosque tropical, los árboles toman el agua del suelo con sus raíces. Parte de esa agua sale por sus hojas en forma de vapor. Ese vapor sube, forma nubes y luego vuelve a caer como lluvia.) ¿Cuál es su idea principal?',
      },
      options: [
        {
          id: 'pluie',
          text: {
            fr: 'Les arbres de la forêt aident à faire la pluie.',
            es: 'Los árboles del bosque ayudan a formar la lluvia.',
          },
        },
        {
          id: 'racines',
          text: {
            fr: 'Les arbres ont des racines.',
            es: 'Los árboles tienen raíces.',
          },
        },
        {
          id: 'meteo',
          text: {
            fr: 'Le temps qu’il fera demain.',
            es: 'El tiempo que hará mañana.',
          },
        },
      ],
      answer: 'pluie',
      hint: {
        fr: 'Suis le chemin de l’eau, de la première à la dernière phrase.',
        es: 'Sigue el camino del agua, de la primera a la última oración.',
      },
      explanation: {
        fr: 'Les trois phrases suivent l’eau : du sol aux feuilles, puis aux nuages, puis à la pluie. Les racines ne sont qu’un détail du trajet.',
        es: 'Las tres oraciones siguen el agua: del suelo a las hojas, luego a las nubes y luego a la lluvia. Las raíces son solo un detalle del recorrido.',
      },
    },
    {
      id: 'volcan-opinion',
      kind: 'choice',
      prompt: {
        fr: 'Un documentaire sur les volcans contient ces phrases. Laquelle est une opinion ?',
        es: 'Un texto informativo sobre los volcanes contiene estas oraciones. ¿Cuál es una opinión?',
      },
      options: [
        {
          id: 'paysage',
          text: 'Les volcans sont les plus beaux paysages de la Terre.',
        },
        {
          id: 'lave',
          text: 'La lave est de la roche fondue.',
        },
        {
          id: 'cendres',
          text: 'Un volcan peut rejeter des cendres et des gaz.',
        },
        {
          id: 'amerique',
          text: 'Il y a des volcans en Amérique centrale.',
        },
      ],
      answer: 'paysage',
      hint: {
        fr: 'Laquelle de ces phrases peut-on vérifier ? Laquelle donne un avis ?',
        es: '¿Cuál de estas oraciones se puede comprobar? ¿Cuál da un parecer?',
      },
      explanation: {
        fr: '« Les plus beaux paysages » est un jugement : chacun peut préférer autre chose. Les trois autres phrases se vérifient dans un livre de sciences ou sur une carte.',
        es: '« Les plus beaux paysages » (los paisajes más bellos) es un juicio: cada cual puede preferir otra cosa. Las otras tres oraciones se comprueban en un libro de ciencias o en un mapa.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-genre',
      kind: 'multi',
      prompt: {
        fr: 'Qu’est-ce qui est vrai pour un texte documentaire ?',
        es: '¿Qué es verdad para un texto informativo?',
      },
      options: [
        {
          id: 'reel',
          text: {
            fr: 'Il parle du monde réel.',
            es: 'Habla del mundo real.',
          },
        },
        {
          id: 'tableau',
          text: {
            fr: 'Il peut contenir un tableau.',
            es: 'Puede contener una tabla.',
          },
        },
        {
          id: 'personnages',
          text: {
            fr: 'Il raconte les aventures de personnages inventés.',
            es: 'Cuenta las aventuras de personajes inventados.',
          },
        },
        {
          id: 'il-etait',
          text: {
            fr: 'Il commence toujours par « Il était une fois ».',
            es: 'Siempre empieza con « Il était une fois » (había una vez).',
          },
        },
      ],
      answers: ['reel', 'tableau'],
      explanation: {
        fr: 'Un documentaire informe sur le réel et s’accompagne souvent de tableaux, de photos ou de cartes. Les personnages inventés et « Il était une fois » appartiennent aux récits et aux contes.',
        es: 'Un texto informativo informa sobre lo real y a menudo va acompañado de tablas, fotos o mapas. Los personajes inventados y « Il était une fois » pertenecen a los relatos y a los cuentos.',
      },
    },
    {
      id: 'quiz-idee-p1',
      kind: 'choice',
      prompt: {
        fr: 'Quelle est l’idée principale du premier paragraphe ?',
        es: '¿Cuál es la idea principal del primer párrafo?',
      },
      options: [
        {
          id: 'lieu',
          text: {
            fr: 'Le quetzal vit dans les forêts de montagne d’Amérique centrale.',
            es: 'El quetzal vive en los bosques de montaña de Centroamérica.',
          },
        },
        {
          id: 'brouillard',
          text: {
            fr: 'Il y a souvent du brouillard en montagne.',
            es: 'En la montaña suele haber niebla.',
          },
        },
        {
          id: 'mexique',
          text: {
            fr: 'Le Mexique est au nord du Panama.',
            es: 'México está al norte de Panamá.',
          },
        },
      ],
      answer: 'lieu',
      explanation: {
        fr: 'Tout le paragraphe dit où vit l’oiseau. Le brouillard explique le nom « forêt de nuages » : c’est un détail.',
        es: 'Todo el párrafo dice dónde vive el ave. La niebla explica el nombre « forêt de nuages » (bosque nuboso): es un detalle.',
      },
    },
    {
      id: 'quiz-noyau',
      kind: 'choice',
      prompt: {
        fr: 'Que fait le quetzal du noyau des petits avocats ?',
        es: '¿Qué hace el quetzal con el hueso de los aguacates pequeños?',
      },
      options: [
        {
          id: 'rejette',
          text: { fr: 'Il le rejette.', es: 'Lo expulsa.' },
        },
        {
          id: 'casse',
          text: {
            fr: 'Il le casse avec son bec.',
            es: 'Lo rompe con el pico.',
          },
        },
        {
          id: 'nid',
          text: {
            fr: 'Il le garde dans son nid.',
            es: 'Lo guarda en su nido.',
          },
        },
      ],
      answer: 'rejette',
      explanation: {
        fr: 'Avec le mot-clé « noyau », on trouve la phrase : « il rejette le gros noyau, parfois loin de l’arbre ».',
        es: 'Con la palabra clave « noyau » (hueso) se encuentra la oración: « il rejette le gros noyau, parfois loin de l’arbre ».',
      },
    },
    {
      id: 'quiz-tableau',
      kind: 'choice',
      prompt: {
        fr: 'D’après ce tableau, lequel des deux a de longues plumes de queue ?',
        es: 'Según esta tabla, ¿cuál de los dos tiene plumas largas en la cola?',
      },
      visual: {
        kind: 'table',
        headers: [
          { fr: 'Ce que l’on compare', es: 'Lo que se compara' },
          { fr: 'Le mâle', es: 'El macho' },
          { fr: 'La femelle', es: 'La hembra' },
        ],
        rows: [
          [
            { fr: 'Longues plumes de queue', es: 'Plumas largas en la cola' },
            { fr: 'Oui', es: 'Sí' },
            { fr: 'Non', es: 'No' },
          ],
          [
            { fr: 'Couve les œufs', es: 'Empolla los huevos' },
            { fr: 'Oui', es: 'Sí' },
            { fr: 'Oui', es: 'Sí' },
          ],
        ],
      },
      options: [
        { id: 'male', text: { fr: 'Le mâle', es: 'El macho' } },
        { id: 'femelle', text: { fr: 'La femelle', es: 'La hembra' } },
        { id: 'deux', text: { fr: 'Les deux', es: 'Los dos' } },
      ],
      answer: 'male',
      explanation: {
        fr: 'Sur la ligne « Longues plumes de queue », seul le mâle a « Oui ». Les deux couvent, mais ce n’était pas la question.',
        es: 'En la fila « Plumas largas en la cola », solo el macho tiene « Sí ». Los dos empollan, pero esa no era la pregunta.',
      },
    },
    {
      id: 'quiz-avis',
      kind: 'truefalse',
      prompt: {
        fr: '« À mon avis, le quetzal est plus beau que le perroquet » est une opinion.',
        es: '« À mon avis, le quetzal est plus beau que le perroquet » (en mi opinión, el quetzal es más bonito que el loro) es una opinión.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai : « à mon avis » et « plus beau » montrent un jugement personnel. Quelqu’un d’autre peut préférer le perroquet.',
        es: 'Verdadero: « à mon avis » (en mi opinión) y « plus beau » (más bonito) muestran un juicio personal. Otra persona puede preferir el loro.',
      },
    },
    {
      id: 'quiz-sacre',
      kind: 'choice',
      prompt: {
        fr: 'Pour quels peuples le quetzal était-il un oiseau sacré ?',
        es: '¿Para qué pueblos el quetzal era un ave sagrada?',
      },
      options: [
        {
          id: 'mayas',
          text: {
            fr: 'Les Mayas et les Aztèques',
            es: 'Los mayas y los aztecas',
          },
        },
        {
          id: 'guatemala',
          text: {
            fr: 'Seulement les habitants actuels du Guatemala',
            es: 'Solo los habitantes actuales de Guatemala',
          },
        },
        {
          id: 'panama',
          text: {
            fr: 'Les habitants du Panama',
            es: 'Los habitantes de Panamá',
          },
        },
      ],
      answer: 'mayas',
      explanation: {
        fr: 'Le dernier paragraphe dit : « Pour les Mayas et les Aztèques, le quetzal était un oiseau sacré. » Aujourd’hui, il est l’oiseau national du Guatemala : ce n’est pas la même chose.',
        es: 'El último párrafo dice: « Pour les Mayas et les Aztèques, le quetzal était un oiseau sacré » (para los mayas y los aztecas, el quetzal era un ave sagrada). Hoy es el ave nacional de Guatemala: no es lo mismo.',
      },
    },
    {
      id: 'quiz-voix-haute',
      kind: 'choice',
      prompt: {
        fr: 'À quoi sert la minute de lecture à voix haute avec un adulte ?',
        es: '¿Para qué sirve el minuto de lectura en voz alta con un adulto?',
      },
      options: [
        {
          id: 'progres',
          text: {
            fr: 'À voir mes progrès d’un mois sur l’autre',
            es: 'Para ver mis avances de un mes a otro',
          },
        },
        {
          id: 'gagner',
          text: {
            fr: 'À battre les autres enfants',
            es: 'Para ganarles a los otros niños',
          },
        },
        {
          id: 'vite',
          text: {
            fr: 'À lire le plus de mots possible, même mal lus',
            es: 'Para leer la mayor cantidad de palabras, aunque estén mal leídas',
          },
        },
      ],
      answer: 'progres',
      explanation: {
        fr: 'Je me compare à moi-même, à des dates différentes. Les mots mal lus ne comptent pas, donc lire trop vite ne sert à rien.',
        es: 'Me comparo conmigo mismo, en fechas distintas. Las palabras mal leídas no cuentan, así que leer demasiado rápido no sirve de nada.',
      },
    },
  ],
  flashcards: [
    {
      id: 'role-documentaire',
      front: {
        fr: 'À quoi sert un documentaire ?',
        es: '¿Para qué sirve un texto informativo?',
      },
      back: {
        fr: 'À donner des informations vraies sur le monde réel.',
        es: 'Para dar datos verdaderos sobre el mundo real.',
      },
    },
    {
      id: 'idee-principale',
      front: {
        fr: 'Comment trouver l’idée principale d’un paragraphe ?',
        es: '¿Cómo encontrar la idea principal de un párrafo?',
      },
      back: {
        fr: 'Je cherche de quoi parlent toutes ses phrases et je lui donne un titre court.',
        es: 'Busco de qué hablan todas sus oraciones y le pongo un título corto.',
      },
    },
    {
      id: 'mot-cle',
      front: {
        fr: 'Comment trouver vite une information ?',
        es: '¿Cómo encontrar rápido un dato?',
      },
      back: {
        fr: 'Je choisis un mot-clé dans la question et je le cherche des yeux dans le texte.',
        es: 'Elijo una palabra clave en la pregunta y la busco con la vista en el texto.',
      },
    },
    {
      id: 'double-entree',
      front: {
        fr: 'Comment lire une case d’un tableau à double entrée ?',
        es: '¿Cómo se lee una casilla de una tabla de doble entrada?',
      },
      back: {
        fr: 'Je pars de la ligne et de la colonne, et je regarde où elles se croisent.',
        es: 'Parto de la fila y de la columna, y miro dónde se cruzan.',
      },
    },
    {
      id: 'fait-opinion',
      front: {
        fr: 'Quelle différence entre un fait et une opinion ?',
        es: '¿Qué diferencia hay entre un hecho y una opinión?',
      },
      back: {
        fr: 'Un fait se vérifie. Une opinion dit ce que quelqu’un pense.',
        es: 'Un hecho se comprueba. Una opinión dice lo que alguien piensa.',
      },
    },
    {
      id: 'repere-fluence',
      front: {
        fr: 'Combien de mots par minute vise-t-on en CM2, à voix haute ?',
        es: '¿Cuántas palabras por minuto se buscan en CM2, en voz alta?',
      },
      back: {
        fr: 'Environ 120 mots bien lus.',
        es: 'Unas 120 palabras bien leídas.',
      },
    },
  ],
}
