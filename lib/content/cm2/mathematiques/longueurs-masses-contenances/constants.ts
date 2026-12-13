import type { Lesson } from '@/lib/content/schema'

export const CM2_MATHS_LONGUEURS_MASSES_CONTENANCES: Lesson = {
  slug: 'longueurs-masses-contenances',
  title: {
    fr: 'Mesurer et convertir des longueurs, des masses et des contenances',
    es: 'Medir y convertir longitudes, masas y capacidades',
  },
  summary: {
    fr: 'Tu vas choisir l’unité qui convient, passer d’une unité à une autre avec des nombres décimaux et vérifier un résultat grâce à des repères.',
    es: 'Vas a elegir la unidad adecuada, pasar de una unidad a otra con números decimales y comprobar un resultado con ayuda de referencias.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais choisir une unité adaptée pour une longueur, une masse ou une contenance.',
      es: 'Sé elegir una unidad adecuada para una longitud, una masa o una capacidad.',
    },
    {
      fr: 'Je sais ce que veulent dire les préfixes kilo, déci, centi et milli.',
      es: 'Sé qué significan los prefijos kilo, deci, centi y mili.',
    },
    {
      fr: 'Je sais convertir une mesure en multipliant ou en divisant par 10, 100 ou 1 000.',
      es: 'Sé convertir una medida multiplicando o dividiendo entre 10, 100 o 1 000.',
    },
    {
      fr: 'Je sais comparer ou additionner deux mesures après les avoir écrites dans la même unité.',
      es: 'Sé comparar o sumar dos medidas después de escribirlas en la misma unidad.',
    },
    {
      fr: 'Je sais estimer une mesure à l’aide d’un repère.',
      es: 'Sé estimar una medida con ayuda de una referencia.',
    },
  ],
  programme: ['maths-cycle3-2025'],
  sections: [
    {
      id: 'trois-grandeurs',
      title: {
        fr: 'Trois grandeurs, trois familles d’unités',
        es: 'Tres magnitudes, tres familias de unidades',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Au marché, Awa achète du tissu, des mangues et du jus. Le vendeur mesure trois choses différentes.\n\nIl déroule le tissu le long d’une règle : il mesure une **longueur**, en mètres. Il pose les mangues sur la balance : il mesure une **masse**, en kilogrammes. La bouteille de jus indique sa **contenance**, en litres : c’est la quantité de liquide qu’elle peut contenir.\n\nTous les jours, on dit « le poids » des mangues. En mathématiques et en sciences, le mot exact est « masse ».',
            es: 'En el mercado, Awa compra tela, mangos y jugo. El vendedor mide tres cosas diferentes.\n\nExtiende la tela a lo largo de una regla: mide una *longueur* (**longitud**), en metros. Pone los mangos en la balanza: mide una *masse* (**masa**), en kilogramos. La botella de jugo indica su *contenance* (**capacidad**), en litros: es la cantidad de líquido que puede contener.\n\nEn la vida diaria se dice «el peso» de los mangos. En matemáticas y en ciencias, la palabra exacta es «masa».',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Trois grandeurs et leurs unités courantes',
            es: 'Tres magnitudes y sus unidades más usadas',
          },
          headers: [
            { fr: 'Grandeur', es: 'Magnitud' },
            { fr: 'Ce qu’on mesure', es: 'Lo que se mide' },
            { fr: 'Unités courantes', es: 'Unidades más usadas' },
          ],
          rows: [
            [
              { fr: 'Longueur', es: 'Longitud' },
              {
                fr: 'une distance, une taille, une épaisseur',
                es: 'una distancia, una altura, un grosor',
              },
              'km, m, cm, mm',
            ],
            [
              { fr: 'Masse', es: 'Masa' },
              {
                fr: 'ce que la balance indique',
                es: 'lo que indica la balanza',
              },
              't, kg, g, mg',
            ],
            [
              { fr: 'Contenance', es: 'Capacidad' },
              {
                fr: 'ce qu’un récipient peut contenir',
                es: 'lo que puede contener un recipiente',
              },
              'L, cL, mL',
            ],
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-grandeur',
            kind: 'classify',
            prompt: {
              fr: 'Que mesure-t-on dans chaque situation ?',
              es: '¿Qué se mide en cada situación?',
            },
            categories: [
              {
                id: 'longueur',
                label: { fr: 'Une longueur', es: 'Una longitud' },
              },
              { id: 'masse', label: { fr: 'Une masse', es: 'Una masa' } },
              {
                id: 'contenance',
                label: { fr: 'Une contenance', es: 'Una capacidad' },
              },
            ],
            items: [
              {
                id: 'porte',
                text: {
                  fr: 'la hauteur d’une porte',
                  es: 'la altura de una puerta',
                },
                category: 'longueur',
              },
              {
                id: 'riz',
                text: {
                  fr: 'ce que pèse un sac de riz',
                  es: 'lo que pesa un saco de arroz',
                },
                category: 'masse',
              },
              {
                id: 'gourde',
                text: {
                  fr: 'ce que peut contenir une gourde',
                  es: 'lo que puede contener una cantimplora',
                },
                category: 'contenance',
              },
              {
                id: 'villages',
                text: {
                  fr: 'la distance entre deux villages',
                  es: 'la distancia entre dos pueblos',
                },
                category: 'longueur',
              },
              {
                id: 'lettre',
                text: {
                  fr: 'ce que pèse une lettre',
                  es: 'lo que pesa una carta',
                },
                category: 'masse',
              },
              {
                id: 'seau',
                text: {
                  fr: 'ce que peut contenir un seau',
                  es: 'lo que puede contener un balde',
                },
                category: 'contenance',
              },
            ],
            hint: {
              fr: 'Demande-toi quel instrument tu prendrais : une règle, une balance ou un verre doseur.',
              es: 'Pregúntate qué instrumento usarías: una regla, una balanza o una taza medidora.',
            },
            explanation: {
              fr: 'Une hauteur et une distance sont des longueurs. Ce que l’on pèse est une masse. Ce qu’un récipient peut contenir est une contenance.',
              es: 'Una altura y una distancia son longitudes. Lo que se pesa es una masa. Lo que puede contener un recipiente es una capacidad.',
            },
          },
        },
      ],
    },
    {
      id: 'prefixes',
      title: {
        fr: 'Ce que disent kilo, centi et milli',
        es: 'Lo que dicen kilo, centi y mili',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le nom d’une unité se lit en deux morceaux. Dans kilomètre, « kilo » veut dire mille : 1 km, c’est 1 000 m. Dans kilogramme, il veut dire la même chose : 1 kg, c’est 1 000 g.\n\nCes petits mots placés devant l’unité s’appellent des **préfixes**. Ils gardent le même sens pour les mètres, les grammes et les litres.',
            es: 'El nombre de una unidad se lee en dos partes. En kilómetro, «kilo» quiere decir mil: 1 km son 1 000 m. En kilogramo quiere decir lo mismo: 1 kg son 1 000 g.\n\nEsas palabras cortas que van delante de la unidad se llaman *préfixes* (**prefijos**). Conservan el mismo sentido para los metros, los gramos y los litros.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les préfixes et ce qu’ils valent',
            es: 'Los prefijos y lo que valen',
          },
          headers: [
            { fr: 'Préfixe', es: 'Prefijo' },
            { fr: 'Il veut dire', es: 'Quiere decir' },
            { fr: 'Longueur', es: 'Longitud' },
            { fr: 'Masse', es: 'Masa' },
            { fr: 'Contenance', es: 'Capacidad' },
          ],
          rows: [
            [
              'kilo (k)',
              { fr: '1 000 unités', es: '1 000 unidades' },
              '1 km = 1 000 m',
              '1 kg = 1 000 g',
              { fr: 'peu utilisé', es: 'poco usado' },
            ],
            [
              'hecto (h)',
              { fr: '100 unités', es: '100 unidades' },
              '1 hm = 100 m',
              '1 hg = 100 g',
              '1 hL = 100 L',
            ],
            [
              { fr: 'déca (da)', es: 'deca (da)' },
              { fr: '10 unités', es: '10 unidades' },
              '1 dam = 10 m',
              '1 dag = 10 g',
              '1 daL = 10 L',
            ],
            [
              { fr: 'déci (d)', es: 'deci (d)' },
              { fr: 'un dixième', es: 'una décima' },
              '1 dm = 0,1 m',
              '1 dg = 0,1 g',
              '1 dL = 0,1 L',
            ],
            [
              'centi (c)',
              { fr: 'un centième', es: 'una centésima' },
              '1 cm = 0,01 m',
              '1 cg = 0,01 g',
              '1 cL = 0,01 L',
            ],
            [
              { fr: 'milli (m)', es: 'mili (m)' },
              { fr: 'un millième', es: 'una milésima' },
              '1 mm = 0,001 m',
              '1 mg = 0,001 g',
              '1 mL = 0,001 L',
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: { fr: 'De dix en dix', es: 'De diez en diez' },
          body: {
            fr: 'Chaque unité vaut 10 fois celle qui la suit : 1 m = 10 dm, 1 dm = 10 cm, 1 cm = 10 mm. Tu connais déjà cette règle : c’est celle des unités, des dixièmes et des centièmes dans un nombre décimal.',
            es: 'Cada unidad vale 10 veces la que le sigue: 1 m = 10 dm, 1 dm = 10 cm, 1 cm = 10 mm. Ya conoces esta regla: es la de las unidades, las décimas y las centésimas en un número decimal.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-prefixe',
            kind: 'choice',
            prompt: {
              fr: 'Que veut dire « centi » dans centimètre ?',
              es: '¿Qué quiere decir «centi» en centímetro?',
            },
            options: [
              {
                id: 'centieme',
                text: {
                  fr: 'Un centième de mètre',
                  es: 'Una centésima de metro',
                },
              },
              { id: 'cent', text: { fr: 'Cent mètres', es: 'Cien metros' } },
              {
                id: 'dixieme',
                text: { fr: 'Un dixième de mètre', es: 'Una décima de metro' },
              },
              {
                id: 'millieme',
                text: {
                  fr: 'Un millième de mètre',
                  es: 'Una milésima de metro',
                },
              },
            ],
            answer: 'centieme',
            hint: {
              fr: 'Combien de centimètres faut-il pour faire un mètre ?',
              es: '¿Cuántos centímetros hacen falta para formar un metro?',
            },
            explanation: {
              fr: 'Il faut 100 cm pour faire 1 m. Un centimètre est donc un centième de mètre : 1 cm = 0,01 m.',
              es: 'Hacen falta 100 cm para formar 1 m. Un centímetro es entonces una centésima de metro: 1 cm = 0,01 m.',
            },
          },
        },
      ],
    },
    {
      id: 'convertir',
      title: { fr: 'Convertir une longueur', es: 'Convertir una longitud' },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le chemin de l’école de Diego mesure 2,5 km. Combien de mètres cela fait-il ? **Convertir**, c’est écrire la même mesure avec une autre unité. Le chemin ne change pas, seul le nombre change.\n\nPour convertir, pars toujours de la relation entre les deux unités.',
            es: 'El camino a la escuela de Diego mide 2,5 km. ¿Cuántos metros son? **Convertir** es escribir la misma medida con otra unidad. El camino no cambia, solo cambia el número.\n\nPara convertir, parte siempre de la relación entre las dos unidades.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Convertir 2,5 km en mètres',
            es: 'Convertir 2,5 km a metros',
          },
          steps: [
            {
              text: {
                fr: 'Écris la relation entre les deux unités : **1 km = 1 000 m**.',
                es: 'Escribe la relación entre las dos unidades: **1 km = 1 000 m**.',
              },
            },
            {
              text: {
                fr: '2,5 km, c’est 2,5 fois 1 000 m. On multiplie : 2,5 × 1 000 = 2 500.',
                es: '2,5 km son 2,5 veces 1 000 m. Se multiplica: 2,5 × 1 000 = 2 500.',
              },
            },
            {
              text: {
                fr: 'Donc **2,5 km = 2 500 m**. Le mètre est plus petit que le kilomètre : il en faut plus, le nombre a grandi.',
                es: 'Entonces **2,5 km = 2 500 m**. El metro es más pequeño que el kilómetro: hacen falta más, el número creció.',
              },
            },
          ],
        },
        {
          kind: 'steps',
          title: {
            fr: 'Convertir 350 cm en mètres',
            es: 'Convertir 350 cm a metros',
          },
          steps: [
            {
              text: {
                fr: 'La relation est **1 m = 100 cm**. Il faut 100 cm pour faire un seul mètre.',
                es: 'La relación es **1 m = 100 cm**. Hacen falta 100 cm para formar un solo metro.',
              },
            },
            {
              text: {
                fr: 'On cherche combien de paquets de 100 cm il y a dans 350 cm. On divise : 350 ÷ 100 = 3,5.',
                es: 'Se busca cuántos grupos de 100 cm hay en 350 cm. Se divide: 350 ÷ 100 = 3,5.',
              },
            },
            {
              text: {
                fr: 'Donc **350 cm = 3,5 m**. Le mètre est plus grand que le centimètre : il en faut moins, le nombre a diminué.',
                es: 'Entonces **350 cm = 3,5 m**. El metro es más grande que el centímetro: hacen falta menos, el número disminuyó.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'Multiplier ou diviser ?',
            es: '¿Multiplicar o dividir?',
          },
          body: {
            fr: 'Vers une unité **plus petite**, il en faut plus : on **multiplie**. Vers une unité **plus grande**, il en faut moins : on **divise**.\n\nLa relation entre les deux unités dit par combien : 10, 100 ou 1 000.',
            es: 'Hacia una unidad **más pequeña**, hacen falta más: se **multiplica**. Hacia una unidad **más grande**, hacen falta menos: se **divide**.\n\nLa relación entre las dos unidades dice por cuánto: 10, 100 o 1 000.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Le piège', es: 'La trampa' },
          body: {
            fr: 'Écrire 2,5 km = 0,0025 m, c’est avoir divisé au lieu de multiplier. Relis toujours ta réponse : 0,0025 m, c’est 2,5 mm, la taille d’une fourmi. Un chemin d’école est bien plus long.',
            es: 'Escribir 2,5 km = 0,0025 m es haber dividido en lugar de multiplicar. Vuelve a leer siempre tu respuesta: 0,0025 m son 2,5 mm, el tamaño de una hormiga. Un camino a la escuela es mucho más largo.',
          },
        },
        {
          kind: 'lab',
          title: { fr: 'Convertis des longueurs', es: 'Convierte longitudes' },
          lab: { id: 'unit-converter', quantity: 'longueur' },
          caption: {
            fr: 'Choisis deux unités et regarde le nombre grandir ou diminuer quand tu passes de l’une à l’autre.',
            es: 'Elige dos unidades y mira cómo el número crece o disminuye cuando pasas de una a otra.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-m-en-cm',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Convertis 4,2 m en centimètres.',
              es: 'Convierte 4,2 m a centímetros.',
            },
            answers: ['420'],
            suffix: 'cm',
            hint: {
              fr: '1 m = 100 cm. Le centimètre est plus petit que le mètre : le nombre doit grandir.',
              es: '1 m = 100 cm. El centímetro es más pequeño que el metro: el número debe crecer.',
            },
            explanation: {
              fr: '1 m = 100 cm, donc 4,2 m = 4,2 × 100 = 420 cm.',
              es: '1 m = 100 cm, así que 4,2 m = 4,2 × 100 = 420 cm.',
            },
          },
        },
      ],
    },
    {
      id: 'masses-et-contenances',
      title: {
        fr: 'La même méthode pour les masses et les contenances',
        es: 'El mismo método para las masas y las capacidades',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Les préfixes ont le même sens partout, donc la méthode reste la même. Comme 1 kg = 1 000 g, on a 1,75 kg = 1 750 g. Comme 1 L = 100 cL, on a 33 cL = 0,33 L.\n\nPour les masses très lourdes, on utilise la **tonne** : 1 t = 1 000 kg. Un camion chargé de sable transporte plusieurs tonnes.',
            es: 'Los prefijos tienen el mismo sentido en todas partes, así que el método no cambia. Como 1 kg = 1 000 g, entonces 1,75 kg = 1 750 g. Como 1 L = 100 cL, entonces 33 cL = 0,33 L.\n\nPara las masas muy pesadas se usa la *tonne* (**tonelada**): 1 t = 1 000 kg. Un camión cargado de arena transporta varias toneladas.',
          },
        },
        {
          kind: 'lab',
          title: { fr: 'Convertis des masses', es: 'Convierte masas' },
          lab: { id: 'unit-converter', quantity: 'masse' },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Convertis des contenances',
            es: 'Convierte capacidades',
          },
          lab: { id: 'unit-converter', quantity: 'contenance' },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Comparer 1,2 kg et 950 g',
            es: 'Comparar 1,2 kg y 950 g',
          },
          steps: [
            {
              text: {
                fr: 'Deux mesures se comparent dans la **même unité**. On choisit le gramme.',
                es: 'Dos medidas se comparan en la **misma unidad**. Elegimos el gramo.',
              },
            },
            {
              text: {
                fr: '1 kg = 1 000 g, donc 1,2 kg = 1,2 × 1 000 = 1 200 g.',
                es: '1 kg = 1 000 g, así que 1,2 kg = 1,2 × 1 000 = 1 200 g.',
              },
            },
            {
              text: {
                fr: '1 200 g > 950 g. Le sac de 1,2 kg est le plus lourd, même si 950 est un plus grand nombre que 1,2.',
                es: '1 200 g > 950 g. El saco de 1,2 kg es el más pesado, aunque 950 sea un número mayor que 1,2.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: { fr: 'Avant d’additionner', es: 'Antes de sumar' },
          body: {
            fr: 'Deux mesures s’additionnent seulement dans la même unité. Pour 1,5 L + 25 cL, écris d’abord 1,5 L = 150 cL. Puis 150 cL + 25 cL = 175 cL, soit 1,75 L.',
            es: 'Dos medidas solo se suman en la misma unidad. Para 1,5 L + 25 cL, escribe primero 1,5 L = 150 cL. Luego 150 cL + 25 cL = 175 cL, es decir, 1,75 L.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-cl-en-l',
            kind: 'choice',
            prompt: {
              fr: 'Une bouteille contient 75 cL. Combien cela fait-il en litres ?',
              es: 'Una botella contiene 75 cL. ¿Cuánto es en litros?',
            },
            options: [
              { id: 'a', text: '0,75 L' },
              { id: 'b', text: '7,5 L' },
              { id: 'c', text: '750 L' },
              { id: 'd', text: '7 500 L' },
            ],
            answer: 'a',
            hint: {
              fr: 'Il faut 100 cL pour faire 1 L. Le litre est plus grand : le nombre doit diminuer.',
              es: 'Hacen falta 100 cL para formar 1 L. El litro es más grande: el número debe disminuir.',
            },
            explanation: {
              fr: '1 L = 100 cL. 75 ÷ 100 = 0,75. La bouteille contient 0,75 L, un peu moins d’un litre.',
              es: '1 L = 100 cL. 75 ÷ 100 = 0,75. La botella contiene 0,75 L, un poco menos de un litro.',
            },
          },
        },
      ],
    },
    {
      id: 'estimer',
      title: {
        fr: 'Choisir une unité et estimer',
        es: 'Elegir una unidad y estimar',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Avant de mesurer, annonce un **ordre de grandeur** : une valeur approchée, trouvée en comparant avec un objet que tu connais bien. Ces objets sont des repères.\n\nUne unité bien choisie donne un nombre court à lire. On mesure une route en kilomètres et un crayon en centimètres.',
            es: 'Antes de medir, anuncia un *ordre de grandeur* (**orden de magnitud**): un valor aproximado, que encuentras al comparar con un objeto que conoces bien. Esos objetos son referencias.\n\nUna unidad bien elegida da un número corto de leer. Una carretera se mide en kilómetros y un lápiz en centímetros.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Des repères à garder en tête',
            es: 'Referencias para tener en mente',
          },
          headers: [
            { fr: 'Mesure', es: 'Medida' },
            { fr: 'Repère', es: 'Referencia' },
          ],
          rows: [
            [
              { fr: 'environ 1 cm', es: 'cerca de 1 cm' },
              {
                fr: 'la largeur de ton petit doigt',
                es: 'el ancho de tu dedo meñique',
              },
            ],
            [
              { fr: 'environ 1 m', es: 'cerca de 1 m' },
              { fr: 'un grand pas d’adulte', es: 'un paso grande de adulto' },
            ],
            [
              { fr: 'environ 2 m', es: 'cerca de 2 m' },
              { fr: 'la hauteur d’une porte', es: 'la altura de una puerta' },
            ],
            [
              { fr: 'environ 1 km', es: 'cerca de 1 km' },
              {
                fr: '10 à 15 minutes de marche',
                es: 'de 10 a 15 minutos caminando',
              },
            ],
            [
              { fr: 'environ 1 g', es: 'cerca de 1 g' },
              { fr: 'un trombone', es: 'un clip' },
            ],
            [
              { fr: 'environ 1 kg', es: 'cerca de 1 kg' },
              { fr: 'un litre d’eau', es: 'un litro de agua' },
            ],
            [
              { fr: 'environ 1 t', es: 'cerca de 1 t' },
              { fr: 'une petite voiture', es: 'un carro pequeño' },
            ],
            [
              { fr: 'environ 5 mL', es: 'cerca de 5 mL' },
              { fr: 'une cuillère à café', es: 'una cucharadita' },
            ],
            [
              { fr: 'environ 20 cL', es: 'cerca de 20 cL' },
              { fr: 'un verre', es: 'un vaso' },
            ],
            [
              '1 L',
              {
                fr: 'une brique de lait ou de jus',
                es: 'una caja de leche o de jugo',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Vérifier avec un repère',
            es: 'Comprobar con una referencia',
          },
          body: {
            fr: 'Si tu trouves qu’un chat pèse 4 000 kg, compare avec la petite voiture : il y a une erreur d’unité. Un chat pèse environ 4 kg, soit 4 000 g.',
            es: 'Si encuentras que un gato pesa 4 000 kg, compara con el carro pequeño: hay un error de unidad. Un gato pesa cerca de 4 kg, es decir, 4 000 g.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-unite-oeuf',
            kind: 'choice',
            prompt: {
              fr: 'Quelle unité convient pour la masse d’un œuf ?',
              es: '¿Qué unidad conviene para la masa de un huevo?',
            },
            options: [
              { id: 'g', text: { fr: 'Le gramme', es: 'El gramo' } },
              { id: 'kg', text: { fr: 'Le kilogramme', es: 'El kilogramo' } },
              { id: 't', text: { fr: 'La tonne', es: 'La tonelada' } },
              { id: 'cl', text: { fr: 'Le centilitre', es: 'El centilitro' } },
            ],
            answer: 'g',
            hint: {
              fr: 'Un œuf est bien plus léger qu’un litre d’eau, et le centilitre ne mesure pas une masse.',
              es: 'Un huevo es mucho más liviano que un litro de agua, y el centilitro no mide una masa.',
            },
            explanation: {
              fr: 'Un œuf pèse environ 60 g. En kilogrammes, il faudrait écrire 0,06 kg : le gramme donne un nombre plus court à lire.',
              es: 'Un huevo pesa cerca de 60 g. En kilogramos habría que escribir 0,06 kg: el gramo da un número más corto de leer.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'La **longueur** se mesure en mètres, la **masse** en grammes et la **contenance** en litres.',
      es: 'La **longitud** se mide en metros, la **masa** en gramos y la **capacidad** en litros.',
    },
    {
      fr: '**Kilo** veut dire mille, **déci** un dixième, **centi** un centième et **milli** un millième.',
      es: '**Kilo** quiere decir mil, **deci** una décima, **centi** una centésima y **mili** una milésima.',
    },
    {
      fr: 'Vers une unité plus petite, on **multiplie** ; vers une unité plus grande, on **divise**, par 10, 100 ou 1 000.',
      es: 'Hacia una unidad más pequeña se **multiplica**; hacia una unidad más grande se **divide**, entre 10, 100 o 1 000.',
    },
    {
      fr: 'On compare et on additionne deux mesures seulement dans la **même unité**.',
      es: 'Dos medidas solo se comparan y se suman en la **misma unidad**.',
    },
    {
      fr: 'Un repère, comme la porte de 2 m ou le litre d’eau de 1 kg, sert à vérifier un résultat.',
      es: 'Una referencia, como la puerta de 2 m o el litro de agua de 1 kg, sirve para comprobar un resultado.',
    },
  ],
  terms: [
    {
      term: { fr: 'masse', es: 'masse (masa)' },
      definition: {
        fr: 'Ce que la balance indique. Elle se mesure en grammes, en kilogrammes, en tonnes.',
        es: 'Lo que indica la balanza. Se mide en gramos, en kilogramos, en toneladas.',
      },
    },
    {
      term: { fr: 'contenance', es: 'contenance (capacidad)' },
      definition: {
        fr: 'La quantité de liquide qu’un récipient peut contenir. Elle se mesure en litres.',
        es: 'La cantidad de líquido que puede contener un recipiente. Se mide en litros.',
      },
    },
    {
      term: { fr: 'préfixe', es: 'préfixe (prefijo)' },
      definition: {
        fr: 'Le début du nom d’une unité, qui dit combien de fois elle est plus grande ou plus petite : kilo, centi, milli.',
        es: 'El comienzo del nombre de una unidad, que dice cuántas veces es más grande o más pequeña: kilo, centi, mili.',
      },
    },
    {
      term: { fr: 'convertir', es: 'convertir' },
      definition: {
        fr: 'Écrire la même mesure avec une autre unité : 2,5 km = 2 500 m.',
        es: 'Escribir la misma medida con otra unidad: 2,5 km = 2 500 m.',
      },
    },
    {
      term: { fr: 'tonne', es: 'tonne (tonelada)' },
      definition: {
        fr: 'Une unité de masse pour ce qui est très lourd : 1 t = 1 000 kg.',
        es: 'Una unidad de masa para lo que es muy pesado: 1 t = 1 000 kg.',
      },
    },
    {
      term: {
        fr: 'ordre de grandeur',
        es: 'ordre de grandeur (orden de magnitud)',
      },
      definition: {
        fr: 'Une valeur approchée d’une mesure, trouvée en comparant avec un repère.',
        es: 'Un valor aproximado de una medida, que se encuentra al comparar con una referencia.',
      },
    },
  ],
  practice: [
    {
      id: 'famille-unite',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque unité dans sa famille.',
        es: 'Coloca cada unidad en su familia.',
      },
      categories: [
        { id: 'longueur', label: { fr: 'Longueur', es: 'Longitud' } },
        { id: 'masse', label: { fr: 'Masse', es: 'Masa' } },
        { id: 'contenance', label: { fr: 'Contenance', es: 'Capacidad' } },
      ],
      items: [
        { id: 'km', text: 'km', category: 'longueur' },
        { id: 'kg', text: 'kg', category: 'masse' },
        { id: 'cl', text: 'cL', category: 'contenance' },
        { id: 'mm', text: 'mm', category: 'longueur' },
        { id: 't', text: 't', category: 'masse' },
        { id: 'ml', text: 'mL', category: 'contenance' },
      ],
      hint: {
        fr: 'Regarde la dernière lettre : m pour mètre, g pour gramme, L pour litre. La tonne s’écrit t.',
        es: 'Mira la última letra: m de metro, g de gramo, L de litro. La tonelada se escribe t.',
      },
      explanation: {
        fr: 'km et mm sont des unités de longueur. kg et t mesurent des masses. cL et mL mesurent des contenances.',
        es: 'km y mm son unidades de longitud. kg y t miden masas. cL y mL miden capacidades.',
      },
    },
    {
      id: 'sens-prefixe',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque préfixe à ce qu’il veut dire.',
        es: 'Une cada prefijo con lo que quiere decir.',
      },
      pairs: [
        {
          id: 'kilo',
          left: 'kilo',
          right: { fr: '1 000 fois l’unité', es: '1 000 veces la unidad' },
        },
        {
          id: 'deci',
          left: { fr: 'déci', es: 'deci' },
          right: {
            fr: 'un dixième de l’unité',
            es: 'una décima de la unidad',
          },
        },
        {
          id: 'centi',
          left: 'centi',
          right: {
            fr: 'un centième de l’unité',
            es: 'una centésima de la unidad',
          },
        },
        {
          id: 'milli',
          left: { fr: 'milli', es: 'mili' },
          right: {
            fr: 'un millième de l’unité',
            es: 'una milésima de la unidad',
          },
        },
      ],
      hint: {
        fr: 'Pense à des unités que tu connais : le kilomètre, le centimètre, le millimètre.',
        es: 'Piensa en unidades que conoces: el kilómetro, el centímetro, el milímetro.',
      },
      explanation: {
        fr: '1 km = 1 000 m. 1 dm = 0,1 m. 1 cm = 0,01 m. 1 mm = 0,001 m.',
        es: '1 km = 1 000 m. 1 dm = 0,1 m. 1 cm = 0,01 m. 1 mm = 0,001 m.',
      },
    },
    {
      id: 'relations',
      kind: 'cloze',
      prompt: {
        fr: 'Complète chaque relation.',
        es: 'Completa cada relación.',
      },
      text: '1 m = {1} cm     1 kg = {2} g     1 L = {3} mL',
      gaps: [
        { id: '1', options: ['10', '100', '1 000'], answer: 1 },
        { id: '2', options: ['1 000', '100', '10'], answer: 0 },
        { id: '3', options: ['10', '100', '1 000'], answer: 2 },
      ],
      hint: {
        fr: 'Lis le préfixe dans chaque égalité : centi, kilo ou milli.',
        es: 'Lee el prefijo en cada igualdad: centi, kilo o mili.',
      },
      explanation: {
        fr: 'Centi veut dire centième : 1 m = 100 cm. Kilo veut dire mille : 1 kg = 1 000 g. Milli veut dire millième : 1 L = 1 000 mL.',
        es: 'Centi quiere decir centésima: 1 m = 100 cm. Kilo quiere decir mil: 1 kg = 1 000 g. Mili quiere decir milésima: 1 L = 1 000 mL.',
      },
    },
    {
      id: 'km-en-m',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Convertis 3,4 km en mètres.',
        es: 'Convierte 3,4 km a metros.',
      },
      answers: ['3400'],
      suffix: 'm',
      hint: {
        fr: '1 km = 1 000 m. Le mètre est plus petit que le kilomètre.',
        es: '1 km = 1 000 m. El metro es más pequeño que el kilómetro.',
      },
      explanation: {
        fr: '3,4 × 1 000 = 3 400. Donc 3,4 km = 3 400 m.',
        es: '3,4 × 1 000 = 3 400. Entonces 3,4 km = 3 400 m.',
      },
    },
    {
      id: 'cm-en-m',
      kind: 'choice',
      prompt: {
        fr: 'Une table mesure 85 cm de haut. Combien cela fait-il en mètres ?',
        es: 'Una mesa mide 85 cm de alto. ¿Cuánto es en metros?',
      },
      options: [
        { id: 'a', text: '0,85 m' },
        { id: 'b', text: '8,5 m' },
        { id: 'c', text: '8 500 m' },
        { id: 'd', text: '0,085 m' },
      ],
      answer: 'a',
      hint: {
        fr: 'Il faut 100 cm pour faire 1 m. Le nombre doit diminuer.',
        es: 'Hacen falta 100 cm para formar 1 m. El número debe disminuir.',
      },
      explanation: {
        fr: '85 ÷ 100 = 0,85. La table mesure 0,85 m, un peu moins d’un mètre.',
        es: '85 ÷ 100 = 0,85. La mesa mide 0,85 m, un poco menos de un metro.',
      },
    },
    {
      id: 'g-en-kg',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Convertis 2 350 g en kilogrammes.',
        es: 'Convierte 2 350 g a kilogramos.',
      },
      answers: ['2,35'],
      suffix: 'kg',
      hint: {
        fr: 'Combien de grammes faut-il pour faire 1 kg ?',
        es: '¿Cuántos gramos hacen falta para formar 1 kg?',
      },
      explanation: {
        fr: '1 kg = 1 000 g. 2 350 ÷ 1 000 = 2,35. Donc 2 350 g = 2,35 kg.',
        es: '1 kg = 1 000 g. 2 350 ÷ 1 000 = 2,35. Entonces 2 350 g = 2,35 kg.',
      },
    },
    {
      id: 'litres-centilitres',
      kind: 'truefalse',
      prompt: '1,5 L = 150 cL',
      answer: true,
      hint: {
        fr: 'Pars de la relation 1 L = 100 cL.',
        es: 'Parte de la relación 1 L = 100 cL.',
      },
      explanation: {
        fr: 'Vrai : 1,5 × 100 = 150. Une bouteille de 1,5 L contient 150 cL.',
        es: 'Verdadero: 1,5 × 100 = 150. Una botella de 1,5 L contiene 150 cL.',
      },
    },
    {
      id: 'ranger-longueurs',
      kind: 'order',
      prompt: {
        fr: 'Range ces longueurs de la plus courte à la plus longue.',
        es: 'Ordena estas longitudes de la más corta a la más larga.',
      },
      items: [
        { id: 'a', text: '9 mm' },
        { id: 'b', text: '1,2 cm' },
        { id: 'c', text: '0,3 m' },
        { id: 'd', text: '45 cm' },
      ],
      hint: {
        fr: 'Écris-les toutes en centimètres avant de comparer.',
        es: 'Escríbelas todas en centímetros antes de comparar.',
      },
      explanation: {
        fr: 'En centimètres : 0,9 cm, 1,2 cm, 30 cm et 45 cm. L’ordre est donc 9 mm < 1,2 cm < 0,3 m < 45 cm.',
        es: 'En centímetros: 0,9 cm, 1,2 cm, 30 cm y 45 cm. El orden es entonces 9 mm < 1,2 cm < 0,3 m < 45 cm.',
      },
    },
    {
      id: 'mesures-plausibles',
      kind: 'multi',
      prompt: {
        fr: 'Quelles phrases donnent une mesure plausible ?',
        es: '¿Qué frases dan una medida creíble?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Une porte mesure environ 2 m de haut.',
            es: 'Una puerta mide cerca de 2 m de alto.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Un crayon pèse environ 5 kg.',
            es: 'Un lápiz pesa cerca de 5 kg.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Un verre contient environ 20 cL.',
            es: 'Un vaso contiene cerca de 20 cL.',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Dix minutes de marche font environ 15 km.',
            es: 'Diez minutos caminando son cerca de 15 km.',
          },
        },
        {
          id: 'e',
          text: {
            fr: 'Une pomme pèse environ 150 g.',
            es: 'Una manzana pesa cerca de 150 g.',
          },
        },
      ],
      answers: ['a', 'c', 'e'],
      hint: {
        fr: 'Compare chaque phrase à un repère : la porte, le litre d’eau, le verre, la marche.',
        es: 'Compara cada frase con una referencia: la puerta, el litro de agua, el vaso, la caminata.',
      },
      explanation: {
        fr: 'Un crayon pèse quelques grammes, et dix minutes de marche font au plus 1 km. Les trois autres mesures sont plausibles.',
        es: 'Un lápiz pesa unos pocos gramos, y diez minutos caminando son como máximo 1 km. Las otras tres medidas son creíbles.',
      },
    },
    {
      id: 'comparer-masses',
      kind: 'choice',
      prompt: {
        fr: 'Quel fruit est le plus lourd : un melon de 1,4 kg ou un ananas de 900 g ?',
        es: '¿Qué fruta es más pesada: un melón de 1,4 kg o una piña de 900 g?',
      },
      options: [
        { id: 'melon', text: { fr: 'Le melon', es: 'El melón' } },
        { id: 'ananas', text: { fr: 'L’ananas', es: 'La piña' } },
        {
          id: 'egal',
          text: {
            fr: 'Ils ont la même masse.',
            es: 'Tienen la misma masa.',
          },
        },
      ],
      answer: 'melon',
      hint: {
        fr: 'Écris les deux masses en grammes.',
        es: 'Escribe las dos masas en gramos.',
      },
      explanation: {
        fr: '1,4 kg = 1 400 g. 1 400 g > 900 g : le melon est le plus lourd, même si 900 est un plus grand nombre que 1,4.',
        es: '1,4 kg = 1 400 g. 1 400 g > 900 g: el melón es el más pesado, aunque 900 sea un número mayor que 1,4.',
      },
    },
    {
      id: 'probleme-ruban',
      kind: 'choice',
      prompt: {
        fr: 'Linh a un ruban de 2 m. Elle coupe trois morceaux de 45 cm. Quelle longueur de ruban reste-t-il ?',
        es: 'Linh tiene una cinta de 2 m. Corta tres pedazos de 45 cm. ¿Qué longitud de cinta queda?',
      },
      options: [
        { id: 'a', text: '65 cm' },
        { id: 'b', text: '155 cm' },
        { id: 'c', text: '133 cm' },
        { id: 'd', text: '335 cm' },
      ],
      answer: 'a',
      hint: {
        fr: 'Écris d’abord la longueur du ruban en centimètres, puis calcule la longueur coupée.',
        es: 'Escribe primero la longitud de la cinta en centímetros y luego calcula la longitud cortada.',
      },
      explanation: {
        fr: '2 m = 200 cm. Les trois morceaux mesurent 3 × 45 = 135 cm. Il reste 200 − 135 = 65 cm.',
        es: '2 m = 200 cm. Los tres pedazos miden 3 × 45 = 135 cm. Quedan 200 − 135 = 65 cm.',
      },
    },
    {
      id: 'probleme-jus',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Pour une fête, Mateo a 3 bouteilles de 1,5 L de jus. Il remplit des verres de 25 cL. Combien de verres peut-il remplir ?',
        es: 'Para una fiesta, Mateo tiene 3 botellas de 1,5 L de jugo. Llena vasos de 25 cL. ¿Cuántos vasos puede llenar?',
      },
      answers: ['18'],
      hint: {
        fr: 'Calcule la quantité totale de jus, puis écris-la en centilitres.',
        es: 'Calcula la cantidad total de jugo y luego escríbela en centilitros.',
      },
      explanation: {
        fr: '3 × 1,5 L = 4,5 L, soit 450 cL. 450 ÷ 25 = 18. Mateo peut remplir 18 verres.',
        es: '3 × 1,5 L = 4,5 L, es decir, 450 cL. 450 ÷ 25 = 18. Mateo puede llenar 18 vasos.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-grandeur',
      kind: 'choice',
      prompt: {
        fr: 'Que mesure-t-on en centilitres ?',
        es: '¿Qué se mide en centilitros?',
      },
      options: [
        {
          id: 'contenance',
          text: { fr: 'Une contenance', es: 'Una capacidad' },
        },
        { id: 'masse', text: { fr: 'Une masse', es: 'Una masa' } },
        { id: 'longueur', text: { fr: 'Une longueur', es: 'Una longitud' } },
      ],
      answer: 'contenance',
      explanation: {
        fr: 'Le centilitre est un centième de litre, et le litre mesure les contenances.',
        es: 'El centilitro es una centésima de litro, y el litro mide las capacidades.',
      },
    },
    {
      id: 'quiz-prefixes',
      kind: 'cloze',
      prompt: {
        fr: 'Complète chaque relation.',
        es: 'Completa cada relación.',
      },
      text: '1 kg = {1} g     1 cm = {2} m     1 L = {3} cL',
      gaps: [
        { id: '1', options: ['100', '1 000', '10'], answer: 1 },
        { id: '2', options: ['0,01', '0,1', '100'], answer: 0 },
        { id: '3', options: ['10', '1 000', '100'], answer: 2 },
      ],
      explanation: {
        fr: 'Kilo veut dire mille : 1 kg = 1 000 g. Centi veut dire centième : 1 cm = 0,01 m et 1 L = 100 cL.',
        es: 'Kilo quiere decir mil: 1 kg = 1 000 g. Centi quiere decir centésima: 1 cm = 0,01 m y 1 L = 100 cL.',
      },
    },
    {
      id: 'quiz-m-en-cm',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Convertis 0,75 m en centimètres.',
        es: 'Convierte 0,75 m a centímetros.',
      },
      answers: ['75'],
      suffix: 'cm',
      explanation: {
        fr: '1 m = 100 cm. 0,75 × 100 = 75, donc 0,75 m = 75 cm.',
        es: '1 m = 100 cm. 0,75 × 100 = 75, así que 0,75 m = 75 cm.',
      },
    },
    {
      id: 'quiz-ml-en-l',
      kind: 'choice',
      prompt: {
        fr: 'Une brique contient 250 mL de jus. Combien cela fait-il en litres ?',
        es: 'Una caja contiene 250 mL de jugo. ¿Cuánto es en litros?',
      },
      options: [
        { id: 'a', text: '0,25 L' },
        { id: 'b', text: '2,5 L' },
        { id: 'c', text: '25 L' },
        { id: 'd', text: '0,025 L' },
      ],
      answer: 'a',
      explanation: {
        fr: '1 L = 1 000 mL. 250 ÷ 1 000 = 0,25. La brique contient 0,25 L, un quart de litre.',
        es: '1 L = 1 000 mL. 250 ÷ 1 000 = 0,25. La caja contiene 0,25 L, un cuarto de litro.',
      },
    },
    {
      id: 'quiz-tonne',
      kind: 'truefalse',
      prompt: '3 t = 300 kg',
      answer: false,
      explanation: {
        fr: 'Faux : 1 t = 1 000 kg, donc 3 t = 3 000 kg.',
        es: 'Falso: 1 t = 1 000 kg, así que 3 t = 3 000 kg.',
      },
    },
    {
      id: 'quiz-addition',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Un colis contient un livre de 450 g et une boîte de 1,2 kg. Quelle est la masse totale, en grammes ?',
        es: 'Un paquete contiene un libro de 450 g y una caja de 1,2 kg. ¿Cuál es la masa total, en gramos?',
      },
      answers: ['1650'],
      suffix: 'g',
      explanation: {
        fr: '1,2 kg = 1 200 g. 450 g + 1 200 g = 1 650 g.',
        es: '1,2 kg = 1 200 g. 450 g + 1 200 g = 1 650 g.',
      },
    },
    {
      id: 'quiz-estimation',
      kind: 'choice',
      prompt: {
        fr: 'Quelle longueur est plausible pour un autobus ?',
        es: '¿Qué longitud es creíble para un autobús?',
      },
      options: [
        { id: 'a', text: '12 m' },
        { id: 'b', text: '12 cm' },
        { id: 'c', text: '12 km' },
        { id: 'd', text: '120 m' },
      ],
      answer: 'a',
      explanation: {
        fr: 'Une porte mesure environ 2 m. Un autobus est long comme six portes couchées bout à bout : environ 12 m.',
        es: 'Una puerta mide cerca de 2 m. Un autobús es tan largo como seis puertas acostadas una tras otra: cerca de 12 m.',
      },
    },
    {
      id: 'quiz-ordre',
      kind: 'order',
      prompt: {
        fr: 'Range ces contenances de la plus petite à la plus grande.',
        es: 'Ordena estas capacidades de la menor a la mayor.',
      },
      items: [
        { id: 'a', text: '5 mL' },
        { id: 'b', text: '33 cL' },
        { id: 'c', text: '0,5 L' },
        { id: 'd', text: '1,5 L' },
      ],
      explanation: {
        fr: 'En millilitres : 5 mL, 330 mL, 500 mL et 1 500 mL.',
        es: 'En mililitros: 5 mL, 330 mL, 500 mL y 1 500 mL.',
      },
    },
  ],
  flashcards: [
    {
      id: 'kilo',
      front: {
        fr: 'Que veut dire le préfixe kilo ?',
        es: '¿Qué quiere decir el prefijo kilo?',
      },
      back: {
        fr: 'Mille : 1 km = 1 000 m et 1 kg = 1 000 g.',
        es: 'Mil: 1 km = 1 000 m y 1 kg = 1 000 g.',
      },
    },
    {
      id: 'centi',
      front: {
        fr: 'Que veut dire le préfixe centi ?',
        es: '¿Qué quiere decir el prefijo centi?',
      },
      back: {
        fr: 'Un centième : il faut 100 cm pour faire 1 m.',
        es: 'Una centésima: hacen falta 100 cm para formar 1 m.',
      },
    },
    {
      id: 'millilitres',
      front: {
        fr: 'Combien de millilitres y a-t-il dans 1 L ?',
        es: '¿Cuántos mililitros hay en 1 L?',
      },
      back: '1 000 mL',
    },
    {
      id: 'tonne',
      front: {
        fr: 'Combien de kilogrammes y a-t-il dans 1 tonne ?',
        es: '¿Cuántos kilogramos hay en 1 tonelada?',
      },
      back: '1 000 kg',
    },
    {
      id: 'sens-conversion',
      front: {
        fr: 'Pour passer à une unité plus petite, faut-il multiplier ou diviser ?',
        es: 'Para pasar a una unidad más pequeña, ¿hay que multiplicar o dividir?',
      },
      back: {
        fr: 'Multiplier : il faut plus de petites unités pour la même mesure.',
        es: 'Multiplicar: hacen falta más unidades pequeñas para la misma medida.',
      },
    },
    {
      id: 'metres-centimetres',
      front: {
        fr: 'Convertis 3,5 m en centimètres.',
        es: 'Convierte 3,5 m a centímetros.',
      },
      back: {
        fr: '350 cm, car 1 m = 100 cm.',
        es: '350 cm, porque 1 m = 100 cm.',
      },
    },
    {
      id: 'meme-unite',
      front: {
        fr: 'Que faut-il faire avant de comparer 1,2 kg et 950 g ?',
        es: '¿Qué hay que hacer antes de comparar 1,2 kg y 950 g?',
      },
      back: {
        fr: 'Les écrire dans la même unité : 1 200 g et 950 g.',
        es: 'Escribirlas en la misma unidad: 1 200 g y 950 g.',
      },
    },
  ],
}
