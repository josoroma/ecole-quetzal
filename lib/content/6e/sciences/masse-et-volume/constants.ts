import type { Lesson } from '@/lib/content/schema'

export const SIXIEME_SCIENCES_MASSE_ET_VOLUME: Lesson = {
  slug: 'masse-et-volume',
  title: {
    fr: 'Mesurer la matière : masse, volume et mélanges',
    es: 'Medir la materia: masa, volumen y mezclas',
  },
  summary: {
    fr: "Un litre d'huile et un litre d'eau occupent la même place, mais n'ont pas la même masse. Tu vas mesurer, comparer et expliquer pourquoi l'huile flotte.",
    es: 'Un litro de aceite y un litro de agua ocupan el mismo espacio, pero no tienen la misma masa. Vas a medir, comparar y explicar por qué el aceite flota.',
  },
  minutes: 50,
  objectives: [
    {
      fr: "Je sais distinguer la masse et le volume d'un objet et choisir la bonne unité.",
      es: 'Sé distinguir la masa y el volumen de un objeto y elegir la unidad adecuada.',
    },
    {
      fr: "Je sais mesurer le volume d'un solide par déplacement d'eau.",
      es: 'Sé medir el volumen de un sólido por desplazamiento de agua.',
    },
    {
      fr: 'Je sais que, pour une même matière, la masse est proportionnelle au volume.',
      es: 'Sé que, para una misma materia, la masa es proporcional al volumen.',
    },
    {
      fr: 'Je sais expliquer pourquoi deux liquides non miscibles se rangent en couches et comment les séparer.',
      es: 'Sé explicar por qué dos líquidos no miscibles se ordenan en capas y cómo separarlos.',
    },
    {
      fr: 'Je sais reconnaître une solution saturée.',
      es: 'Sé reconocer una solución saturada.',
    },
  ],
  programme: ['sciences-cycle3-2026'],
  sections: [
    {
      id: 'masse-ou-volume',
      title: {
        fr: 'Deux mesures pour un même objet',
        es: 'Dos medidas para un mismo objeto',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Remplis un sac de riz et un sac de pop-corn de la même taille. Ils prennent la même place dans le placard. Pourtant, le sac de riz est bien plus dur à soulever.\n\nLa place qu'un objet occupe s'appelle son **volume**. La quantité de matière qu'il contient s'appelle sa **masse**. Ce sont deux grandeurs différentes : chacune a son instrument et ses unités.",
            es: 'Llena una bolsa de arroz y una bolsa de palomitas de maíz del mismo tamaño. Ocupan el mismo espacio en la alacena. Sin embargo, la bolsa de arroz cuesta mucho más levantarla.\n\nEl espacio que ocupa un objeto se llama su **volumen** (*volume*). La cantidad de materia que contiene se llama su **masa** (*masse*). Son dos magnitudes diferentes: cada una tiene su instrumento y sus unidades.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Masse et volume : qui mesure quoi',
            es: 'Masa y volumen: qué mide cada una',
          },
          headers: [
            { fr: 'Grandeur', es: 'Magnitud' },
            { fr: 'Masse', es: 'Masa' },
            { fr: 'Volume', es: 'Volumen' },
          ],
          rows: [
            [
              { fr: "Ce qu'elle dit", es: 'Lo que indica' },
              { fr: 'la quantité de matière', es: 'la cantidad de materia' },
              { fr: 'la place occupée', es: 'el espacio ocupado' },
            ],
            [
              { fr: 'Instrument', es: 'Instrumento' },
              { fr: 'une balance', es: 'una balanza' },
              {
                fr: 'un verre doseur ou une éprouvette graduée',
                es: 'una taza medidora o una probeta graduada',
              },
            ],
            [{ fr: 'Unités', es: 'Unidades' }, 'g, kg, t', 'L, mL, cm³'],
            [
              { fr: 'Égalités utiles', es: 'Igualdades útiles' },
              '1 kg = 1 000 g',
              {
                fr: '1 L = 1 000 mL et 1 mL = 1 cm³',
                es: '1 L = 1 000 mL y 1 mL = 1 cm³',
              },
            ],
          ],
        },
        {
          kind: 'visual',
          title: {
            fr: 'Compter des centimètres cubes',
            es: 'Contar centímetros cúbicos',
          },
          visual: { kind: 'cubes', length: 3, width: 2, height: 2 },
          caption: {
            fr: 'Un cube de 1 cm de côté a un volume de 1 cm³. Ce bloc en contient 12 : son volume est de 12 cm³, soit 12 mL.',
            es: 'Un cubo de 1 cm de lado tiene un volumen de 1 cm³. Este bloque contiene 12: su volumen es de 12 cm³, es decir, 12 mL.',
          },
        },
        {
          kind: 'lab',
          title: { fr: 'Convertis des masses', es: 'Convierte masas' },
          lab: { id: 'unit-converter', quantity: 'masse' },
          caption: {
            fr: "Passe d'une unité de masse à une autre.",
            es: 'Pasa de una unidad de masa a otra.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Convertis des volumes de liquide',
            es: 'Convierte volúmenes de líquido',
          },
          lab: { id: 'unit-converter', quantity: 'contenance' },
          caption: {
            fr: "Un litre, c'est 100 centilitres ou 1 000 millilitres.",
            es: 'Un litro son 100 centilitros o 1 000 mililitros.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Le piège', es: 'La trampa' },
          body: {
            fr: "Un objet plus gros n'est pas forcément plus lourd. Un ballon de plage a un grand volume et une petite masse. Une boule d'acier a un petit volume et une grande masse.\n\nDans la vie courante, on dit « poids » pour ce que la balance affiche. En sciences, ce nombre de grammes ou de kilogrammes s'appelle la **masse**.",
            es: 'Un objeto más grande no siempre es más pesado. Una pelota de playa tiene un gran volumen y poca masa. Una bola de acero tiene poco volumen y mucha masa.\n\nEn la vida diaria se dice «peso» para lo que marca la balanza. En ciencias, ese número de gramos o de kilogramos se llama **masa**.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-grandeur',
            kind: 'choice',
            prompt: {
              fr: "Sur une bouteille d'eau, on lit « 1,5 L ». Que mesure ce nombre ?",
              es: 'En una botella de agua se lee «1,5 L». ¿Qué mide ese número?',
            },
            options: [
              {
                id: 'volume',
                text: {
                  fr: "Le volume d'eau qu'elle contient.",
                  es: 'El volumen de agua que contiene.',
                },
              },
              {
                id: 'masse',
                text: {
                  fr: 'La masse de la bouteille vide.',
                  es: 'La masa de la botella vacía.',
                },
              },
              {
                id: 'hauteur',
                text: {
                  fr: 'La hauteur de la bouteille.',
                  es: 'La altura de la botella.',
                },
              },
            ],
            answer: 'volume',
            hint: {
              fr: 'Le litre est une unité de quelle grandeur ?',
              es: '¿De qué magnitud es unidad el litro?',
            },
            explanation: {
              fr: "Le litre mesure un volume : la place que l'eau occupe. Sa masse se lirait en grammes ou en kilogrammes.",
              es: 'El litro mide un volumen: el espacio que ocupa el agua. Su masa se leería en gramos o en kilogramos.',
            },
          },
        },
      ],
    },
    {
      id: 'deplacement-eau',
      title: {
        fr: "Mesurer le volume d'un caillou",
        es: 'Medir el volumen de una piedra',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Pour un liquide, le verre doseur donne le volume directement. Un caillou n'a pas de forme régulière : impossible de mesurer ses côtés. On le plonge alors dans l'eau. Il prend la place d'une partie de l'eau, et le niveau monte.\n\nLe volume lu augmente exactement du volume du caillou. Cette méthode s'appelle le **déplacement d'eau**.",
            es: 'Para un líquido, la taza medidora da el volumen directamente. Una piedra no tiene forma regular: es imposible medir sus lados. Entonces se sumerge en agua. Ocupa el lugar de una parte del agua, y el nivel sube.\n\nEl volumen leído aumenta exactamente en el volumen de la piedra. Este método se llama **desplazamiento de agua** (*déplacement d’eau*).',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: "Trouver le volume d'un caillou",
            es: 'Hallar el volumen de una piedra',
          },
          steps: [
            {
              text: {
                fr: "Verse de l'eau dans une éprouvette graduée. Place ton œil à la hauteur de la surface et lis le niveau : **150 mL**.",
                es: 'Vierte agua en una probeta graduada. Pon el ojo a la altura de la superficie y lee el nivel: **150 mL**.',
              },
              visual: {
                kind: 'number-line',
                min: 0,
                max: 250,
                step: 10,
                labelEvery: 5,
                marks: [{ value: 150, label: '150 mL' }],
              },
            },
            {
              text: {
                fr: "Plonge le caillou doucement, sans éclabousser. Il doit être entièrement sous l'eau. Lis le nouveau niveau : **185 mL**.",
                es: 'Sumerge la piedra con cuidado, sin salpicar. Debe quedar completamente bajo el agua. Lee el nuevo nivel: **185 mL**.',
              },
              visual: {
                kind: 'number-line',
                min: 0,
                max: 250,
                step: 10,
                labelEvery: 5,
                marks: [
                  { value: 150, label: '150 mL' },
                  { value: 185, label: '185 mL' },
                ],
              },
            },
            {
              text: {
                fr: "Soustrais : 185 − 150 = 35. Le caillou a un volume de **35 mL**, c'est-à-dire **35 cm³**.",
                es: 'Resta: 185 − 150 = 35. La piedra tiene un volumen de **35 mL**, es decir, **35 cm³**.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: { fr: 'Et pour un gaz ?', es: '¿Y para un gas?' },
          body: {
            fr: "On mesure aussi le volume d'un gaz en déplaçant de l'eau. On remplit d'eau une éprouvette et on la retourne dans une bassine. On envoie ensuite le gaz dessous avec un tuyau. Le gaz monte et chasse l'eau : le volume d'eau chassée est le volume du gaz.",
            es: 'El volumen de un gas también se mide desplazando agua. Se llena de agua una probeta y se le da vuelta dentro de una palangana. Luego se envía el gas por debajo con un tubo. El gas sube y expulsa el agua: el volumen de agua expulsada es el volumen del gas.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Le volume, pas la masse',
            es: 'El volumen, no la masa',
          },
          body: {
            fr: "Le niveau monte selon le **volume** de l'objet, pas selon sa masse. Une bille d'acier et une bille de verre de même taille font monter l'eau de la même hauteur.\n\nL'objet doit couler entièrement. Un bouchon qui flotte ne déplace qu'une partie de son volume : il faut l'enfoncer avec une tige fine.",
            es: 'El nivel sube según el **volumen** del objeto, no según su masa. Una canica de acero y una canica de vidrio del mismo tamaño hacen subir el agua la misma altura.\n\nEl objeto debe hundirse por completo. Un corcho que flota solo desplaza una parte de su volumen: hay que hundirlo con una varilla fina.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-deplacement',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: "Le niveau de l'eau passe de 120 mL à 164 mL quand on plonge une clé. Quel est le volume de la clé ?",
              es: 'El nivel del agua pasa de 120 mL a 164 mL cuando se sumerge una llave. ¿Cuál es el volumen de la llave?',
            },
            answers: ['44'],
            suffix: 'mL',
            hint: {
              fr: 'Compare le niveau après et le niveau avant.',
              es: 'Compara el nivel de después con el de antes.',
            },
            explanation: {
              fr: 'Le niveau a monté de 164 − 120 = 44 mL. La clé a donc un volume de 44 mL, soit 44 cm³.',
              es: 'El nivel subió 164 − 120 = 44 mL. La llave tiene entonces un volumen de 44 mL, es decir, 44 cm³.',
            },
          },
        },
      ],
    },
    {
      id: 'masse-proportionnelle',
      title: {
        fr: "Deux fois plus d'eau, deux fois plus de masse",
        es: 'El doble de agua, el doble de masa',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Quelle est la masse de 100 mL d'eau ? Et celle de 200 mL ? Avec une balance de cuisine et un verre doseur, tu peux le mesurer toi-même.",
            es: '¿Cuál es la masa de 100 mL de agua? ¿Y la de 200 mL? Con una balanza de cocina y una taza medidora puedes medirlo tú mismo.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: "À faire à la maison : peser de l'eau",
            es: 'Para hacer en casa: pesar agua',
          },
          steps: [
            {
              text: {
                fr: "**Matériel** : une balance de cuisine, un verre doseur, un grand verre, de l'eau, un torchon.\n\n**Sécurité** : garde la balance au sec et essuie tout de suite l'eau renversée, pour que personne ne glisse.",
                es: '**Material**: una balanza de cocina, una taza medidora, un vaso grande, agua, un paño.\n\n**Seguridad**: mantén la balanza seca y limpia enseguida el agua derramada, para que nadie resbale.',
              },
            },
            {
              text: {
                fr: "Pose le verre vide sur la balance et appuie sur la touche de remise à zéro (tare). La balance affiche 0 g : elle ne comptera que l'eau. Sans cette touche, note la masse du verre vide et soustrais-la à chaque mesure.",
                es: 'Coloca el vaso vacío sobre la balanza y presiona el botón de puesta a cero (tara). La balanza marca 0 g: solo contará el agua. Si no tiene ese botón, anota la masa del vaso vacío y réstala en cada medida.',
              },
            },
            {
              text: {
                fr: "Mesure 50 mL d'eau avec le verre doseur, verse-les dans le verre et note la masse affichée. Ajoute encore 50 mL, note, et recommence jusqu'à 200 mL.",
                es: 'Mide 50 mL de agua con la taza medidora, viértelos en el vaso y anota la masa que marca. Agrega otros 50 mL, anota, y repite hasta llegar a 200 mL.',
              },
            },
            {
              text: {
                fr: 'Recopie ce tableau dans ton cahier et remplis la deuxième ligne avec tes mesures.',
                es: 'Copia esta tabla en tu cuaderno y llena la segunda fila con tus medidas.',
              },
              visual: {
                kind: 'table',
                headers: [
                  { fr: "Volume d'eau (mL)", es: 'Volumen de agua (mL)' },
                  '50',
                  '100',
                  '150',
                  '200',
                ],
                rows: [
                  [
                    { fr: 'Masse mesurée (g)', es: 'Masa medida (g)' },
                    '…',
                    '…',
                    '…',
                    '…',
                  ],
                ],
              },
            },
            {
              text: {
                fr: 'Quand le volume double, que fait la masse ? Divise chaque masse par son volume : trouves-tu à peu près le même nombre ?',
                es: 'Cuando el volumen se duplica, ¿qué hace la masa? Divide cada masa entre su volumen: ¿obtienes más o menos el mismo número?',
              },
            },
            {
              text: {
                fr: "Tes masses ne tombent sans doute pas exactement sur 50, 100, 150 et 200 g. Un verre doseur de cuisine est peu précis, et toute mesure a une petite incertitude. Refais l'expérience une deuxième fois pour voir de combien tes résultats bougent.",
                es: 'Es probable que tus masas no den exactamente 50, 100, 150 y 200 g. Una taza medidora de cocina es poco precisa, y toda medida tiene una pequeña incertidumbre. Repite el experimento una segunda vez para ver cuánto cambian tus resultados.',
              },
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Le graphique des mesures attendues',
            es: 'El gráfico de las medidas esperadas',
          },
          lab: {
            id: 'bar-chart',
            title: {
              fr: "Masse de l'eau selon son volume",
              es: 'Masa del agua según su volumen',
            },
            unit: 'g',
            data: [
              { label: '50 mL', value: 50 },
              { label: '100 mL', value: 100 },
              { label: '150 mL', value: 150 },
              { label: '200 mL', value: 200 },
            ],
          },
          caption: {
            fr: "Chaque fois qu'on ajoute 50 mL d'eau, la barre monte de 50 g. Compare avec tes propres mesures.",
            es: 'Cada vez que se agregan 50 mL de agua, la barra sube 50 g. Compara con tus propias medidas.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: { fr: 'La règle', es: 'La regla' },
          body: {
            fr: "Pour une même matière, la masse est **proportionnelle** au volume : deux fois plus de volume, deux fois plus de masse.\n\nPour l'eau, 1 mL a une masse de 1 g. Donc 1 L d'eau a une masse de 1 kg.",
            es: 'Para una misma materia, la masa es **proporcional** al volumen: el doble de volumen, el doble de masa.\n\nPara el agua, 1 mL tiene una masa de 1 g. Entonces 1 L de agua tiene una masa de 1 kg.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: "Chaque matière a son propre nombre. 100 mL d'huile de cuisine ont une masse d'environ 92 g. 100 mL de miel ont une masse d'environ 140 g. À volume égal, le miel a plus de masse que l'eau, et l'huile en a moins.",
            es: 'Cada materia tiene su propio número. 100 mL de aceite de cocina tienen una masa de unos 92 g. 100 mL de miel tienen una masa de unos 140 g. A igual volumen, la miel tiene más masa que el agua, y el aceite tiene menos.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Masse de 100 mL de trois liquides',
            es: 'Masa de 100 mL de tres líquidos',
          },
          visual: {
            kind: 'bars',
            unit: 'g',
            data: [
              { label: { fr: 'huile', es: 'aceite' }, value: 92 },
              { label: { fr: 'eau', es: 'agua' }, value: 100 },
              { label: { fr: 'miel', es: 'miel' }, value: 140 },
            ],
          },
          caption: {
            fr: 'Le volume est le même pour les trois barres. Seule la matière change.',
            es: 'El volumen es el mismo en las tres barras. Solo cambia la materia.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Dans les classes suivantes',
            es: 'En los cursos siguientes',
          },
          body: {
            fr: 'Ce nombre de grammes pour un millilitre porte un nom : la masse volumique. Tu apprendras à la calculer plus tard au collège. En sixième, tu compares des masses à volume égal.',
            es: 'Ese número de gramos por mililitro tiene un nombre: la *masse volumique* (densidad). Aprenderás a calcularla más adelante en el *collège* (los cuatro primeros años de secundaria). En *sixième*, el primero de esos años, comparas masas a igual volumen.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-proportion',
            kind: 'choice',
            prompt: {
              fr: "200 mL d'un jus ont une masse de 210 g. Quelle est la masse de 600 mL du même jus ?",
              es: '200 mL de un jugo tienen una masa de 210 g. ¿Cuál es la masa de 600 mL del mismo jugo?',
            },
            options: [
              { id: 'a', text: '630 g' },
              { id: 'b', text: '610 g' },
              { id: 'c', text: '420 g' },
              { id: 'd', text: '600 g' },
            ],
            answer: 'a',
            hint: {
              fr: 'Combien de fois 200 mL dans 600 mL ?',
              es: '¿Cuántas veces cabe 200 mL en 600 mL?',
            },
            explanation: {
              fr: "600 mL, c'est 3 fois 200 mL. La masse est donc 3 fois plus grande : 3 × 210 = 630 g. Ajouter 400 aux deux nombres ne respecte pas la proportionnalité.",
              es: '600 mL son 3 veces 200 mL. La masa es entonces 3 veces mayor: 3 × 210 = 630 g. Sumar 400 a los dos números no respeta la proporcionalidad.',
            },
          },
        },
      ],
    },
    {
      id: 'liquides-en-couches',
      title: {
        fr: "Expliquer pourquoi l'huile flotte sur l'eau",
        es: 'Explicar por qué el aceite flota sobre el agua',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Verse de l'huile dans un verre d'eau et remue fort. Pendant quelques secondes, tout paraît mélangé. Puis des gouttes d'huile remontent et une couche jaune se reforme au-dessus de l'eau.\n\nL'eau et l'huile sont **non miscibles** : elles ne restent pas mélangées. Le mélange est **hétérogène**, car on y distingue plusieurs parties à l'œil nu.\n\nLe liquide du dessus est celui qui a la plus petite masse pour un même volume. 100 mL d'huile ont une masse de 92 g, contre 100 g pour l'eau : l'huile se place au-dessus.",
            es: 'Vierte aceite en un vaso de agua y revuelve con fuerza. Durante unos segundos todo parece mezclado. Luego suben gotas de aceite y se forma otra vez una capa amarilla sobre el agua.\n\nEl agua y el aceite son **no miscibles** (*non miscibles*): no se quedan mezclados. La mezcla es **heterogénea**, porque se distinguen varias partes a simple vista.\n\nEl líquido de arriba es el que tiene la menor masa para un mismo volumen. 100 mL de aceite tienen una masa de 92 g, frente a 100 g para el agua: el aceite se coloca arriba.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Mélange, laisse reposer, sépare',
            es: 'Mezcla, deja reposar, separa',
          },
          lab: { id: 'mixtures' },
          caption: {
            fr: 'Essaie plusieurs mélanges et cherche comment séparer leurs constituants.',
            es: 'Prueba varias mezclas y busca cómo separar sus componentes.',
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: { fr: 'La décantation', es: 'La decantación' },
          body: {
            fr: "Pour séparer deux liquides non miscibles, on laisse reposer le mélange : c'est la **décantation**. Les couches se forment toutes seules. On verse ensuite doucement la couche du dessus dans un autre récipient.\n\nTu connais déjà cette méthode pour l'eau boueuse : la terre tombe au fond.",
            es: 'Para separar dos líquidos no miscibles, se deja reposar la mezcla: es la **decantación** (*décantation*). Las capas se forman solas. Después se vierte con cuidado la capa de arriba en otro recipiente.\n\nYa conoces este método para el agua con barro: la tierra cae al fondo.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Une phrase incomplète',
            es: 'Una frase incompleta',
          },
          body: {
            fr: "« L'huile flotte parce qu'elle est légère » ne dit pas tout. Un bidon de 5 L d'huile a une masse de plus de 4 kg, bien plus qu'un verre d'eau. Il faut comparer des volumes égaux : à volume égal, l'huile a moins de masse que l'eau.\n\nLa quantité versée ne change rien à l'ordre des couches. Une cuillère d'eau versée dans une bouteille d'huile coule au fond.",
            es: '«El aceite flota porque es liviano» no lo dice todo. Un bidón de 5 L de aceite tiene una masa de más de 4 kg, mucho más que un vaso de agua. Hay que comparar volúmenes iguales: a igual volumen, el aceite tiene menos masa que el agua.\n\nLa cantidad vertida no cambia el orden de las capas. Una cucharada de agua vertida en una botella de aceite se va al fondo.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-couches',
            kind: 'choice',
            prompt: {
              fr: "On verse 10 mL d'eau dans un bocal qui contient 500 mL d'huile. Où va l'eau ?",
              es: 'Se vierten 10 mL de agua en un frasco que contiene 500 mL de aceite. ¿Adónde va el agua?',
            },
            options: [
              {
                id: 'fond',
                text: {
                  fr: "Au fond, sous l'huile.",
                  es: 'Al fondo, debajo del aceite.',
                },
              },
              {
                id: 'dessus',
                text: {
                  fr: "Au-dessus, car il y a moins d'eau que d'huile.",
                  es: 'Arriba, porque hay menos agua que aceite.',
                },
              },
              {
                id: 'melange',
                text: {
                  fr: "Elle se mélange à l'huile et disparaît.",
                  es: 'Se mezcla con el aceite y desaparece.',
                },
              },
            ],
            answer: 'fond',
            hint: {
              fr: "Compare la masse de 100 mL d'eau et celle de 100 mL d'huile.",
              es: 'Compara la masa de 100 mL de agua con la de 100 mL de aceite.',
            },
            explanation: {
              fr: "À volume égal, l'eau a plus de masse que l'huile : elle va au fond, même s'il y en a très peu. La quantité ne décide pas de la place des couches.",
              es: 'A igual volumen, el agua tiene más masa que el aceite: se va al fondo, aunque haya muy poca. La cantidad no decide el lugar de las capas.',
            },
          },
        },
      ],
    },
    {
      id: 'saturation',
      title: {
        fr: 'Trouver la limite du sel dans l’eau',
        es: 'Encontrar el límite de la sal en el agua',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Le sel se dissout dans l'eau : on ne le voit plus, mais l'eau est salée. On obtient un mélange **homogène**, appelé **solution**. La masse ne disparaît pas : 100 g d'eau et 10 g de sel donnent 110 g d'eau salée.\n\nPeut-on ajouter du sel sans fin ? Non. À partir d'une certaine quantité, les grains restent au fond, même si on remue longtemps. La solution est alors **saturée**.",
            es: 'La sal se disuelve en el agua: ya no se ve, pero el agua está salada. Se obtiene una mezcla **homogénea**, llamada **solución** (*solution*). La masa no desaparece: 100 g de agua y 10 g de sal dan 110 g de agua salada.\n\n¿Se puede agregar sal sin fin? No. A partir de cierta cantidad, los granos se quedan en el fondo, aunque se revuelva mucho tiempo. Entonces la solución está **saturada** (*saturée*).',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: "Du sel dans 100 mL d'eau à 20 °C",
            es: 'Sal en 100 mL de agua a 20 °C',
          },
          headers: [
            { fr: 'Sel versé en tout', es: 'Sal agregada en total' },
            {
              fr: "Ce qu'on observe après avoir remué",
              es: 'Lo que se observa después de revolver',
            },
          ],
          rows: [
            ['10 g', { fr: 'Tout est dissous.', es: 'Todo está disuelto.' }],
            ['20 g', { fr: 'Tout est dissous.', es: 'Todo está disuelto.' }],
            [
              '30 g',
              {
                fr: 'Tout est dissous, mais il faut remuer longtemps.',
                es: 'Todo está disuelto, pero hay que revolver mucho.',
              },
            ],
            [
              '40 g',
              {
                fr: 'Environ 4 g de sel restent au fond : la solution est saturée.',
                es: 'Unos 4 g de sal quedan en el fondo: la solución está saturada.',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Une limite pour chaque solide',
            es: 'Un límite para cada sólido',
          },
          body: {
            fr: "Dans 100 mL d'eau à 20 °C, on dissout au maximum environ 36 g de sel. Pour le sucre, la limite est bien plus haute : environ 200 g.\n\nLa limite dépend aussi de la température. Dans l'eau chaude, on dissout beaucoup plus de sucre. Pour le sel, elle change très peu.",
            es: 'En 100 mL de agua a 20 °C se disuelven como máximo unos 36 g de sal. Para el azúcar, el límite es mucho más alto: unos 200 g.\n\nEl límite también depende de la temperatura. En agua caliente se disuelve mucha más azúcar. Para la sal, cambia muy poco.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Dissoudre ou fondre ?', es: '¿Disolver o fundir?' },
          body: {
            fr: "On entend dire que le sucre « fond » dans le café. En sciences, il se **dissout** : il se répartit dans le liquide.\n\n**Fondre**, c'est passer de l'état solide à l'état liquide en chauffant, comme un glaçon. Le sel ne fond qu'à environ 800 °C.",
            es: 'En francés se oye decir que el azúcar « fond » (se derrite) en el café. En ciencias, **se disuelve**: se reparte en el líquido.\n\n**Fundirse** es pasar del estado sólido al estado líquido al calentarse, como un cubo de hielo. La sal solo se funde a unos 800 °C.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-saturee',
            kind: 'truefalse',
            prompt: {
              fr: 'Dans une solution saturée de sel, le sel ajouté finit par se dissoudre si on remue assez longtemps.',
              es: 'En una solución saturada de sal, la sal que se agrega termina por disolverse si se revuelve el tiempo suficiente.',
            },
            answer: false,
            hint: {
              fr: 'Relis ce que veut dire « saturée ».',
              es: 'Vuelve a leer lo que significa «saturada».',
            },
            explanation: {
              fr: "Faux. Une solution saturée a atteint sa limite : le sel en plus reste au fond, quel que soit le temps passé à remuer. Il faudrait ajouter de l'eau.",
              es: 'Falso. Una solución saturada alcanzó su límite: la sal de más se queda en el fondo, sin importar cuánto se revuelva. Habría que agregar agua.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'La **masse** se mesure avec une balance, en g ou en kg. Le **volume** est la place occupée, en L, en mL ou en cm³ (1 mL = 1 cm³).',
      es: 'La **masa** se mide con una balanza, en g o en kg. El **volumen** es el espacio ocupado, en L, en mL o en cm³ (1 mL = 1 cm³).',
    },
    {
      fr: "Le volume d'un solide qui coule est la différence entre le niveau d'eau après et le niveau avant.",
      es: 'El volumen de un sólido que se hunde es la diferencia entre el nivel del agua después y el nivel antes.',
    },
    {
      fr: "Pour une même matière, la masse est **proportionnelle** au volume. 1 L d'eau a une masse de 1 kg.",
      es: 'Para una misma materia, la masa es **proporcional** al volumen. 1 L de agua tiene una masa de 1 kg.',
    },
    {
      fr: 'Deux liquides **non miscibles** se rangent en couches : celui qui a le moins de masse à volume égal est au-dessus. La **décantation** les sépare.',
      es: 'Dos líquidos **no miscibles** se ordenan en capas: el que tiene menos masa a igual volumen queda arriba. La **decantación** los separa.',
    },
    {
      fr: 'Une solution est **saturée** quand le liquide ne peut plus rien dissoudre : le solide en trop reste visible.',
      es: 'Una solución está **saturada** cuando el líquido ya no puede disolver nada más: el sólido que sobra queda visible.',
    },
  ],
  terms: [
    {
      term: { fr: 'masse', es: 'masse (masa)' },
      definition: {
        fr: "La quantité de matière d'un objet. On la lit sur une balance, en grammes ou en kilogrammes.",
        es: 'La cantidad de materia de un objeto. Se lee en una balanza, en gramos o en kilogramos.',
      },
    },
    {
      term: { fr: 'volume', es: 'volume (volumen)' },
      definition: {
        fr: "La place qu'un objet occupe, en litres, en millilitres ou en centimètres cubes.",
        es: 'El espacio que ocupa un objeto, en litros, en mililitros o en centímetros cúbicos.',
      },
    },
    {
      term: {
        fr: "déplacement d'eau",
        es: 'déplacement d’eau (desplazamiento de agua)',
      },
      definition: {
        fr: "Méthode pour mesurer un volume : on plonge l'objet et on lit de combien le niveau monte.",
        es: 'Método para medir un volumen: se sumerge el objeto y se lee cuánto sube el nivel.',
      },
    },
    {
      term: { fr: 'proportionnel', es: 'proportionnel (proporcional)' },
      definition: {
        fr: "Deux grandeurs sont proportionnelles quand l'une double, triple… en même temps que l'autre.",
        es: 'Dos magnitudes son proporcionales cuando una se duplica, se triplica… al mismo tiempo que la otra.',
      },
    },
    {
      term: { fr: 'non miscibles', es: 'non miscibles (no miscibles)' },
      definition: {
        fr: "Se dit de deux liquides qui ne restent pas mélangés, comme l'eau et l'huile.",
        es: 'Se dice de dos líquidos que no se quedan mezclados, como el agua y el aceite.',
      },
    },
    {
      term: { fr: 'décantation', es: 'décantation (decantación)' },
      definition: {
        fr: 'Laisser reposer un mélange hétérogène pour que ses parties se séparent en couches.',
        es: 'Dejar reposar una mezcla heterogénea para que sus partes se separen en capas.',
      },
    },
    {
      term: {
        fr: 'solution saturée',
        es: 'solution saturée (solución saturada)',
      },
      definition: {
        fr: 'Solution qui ne peut plus dissoudre de solide : ce qu’on ajoute reste au fond.',
        es: 'Solución que ya no puede disolver más sólido: lo que se agrega se queda en el fondo.',
      },
    },
  ],
  practice: [
    {
      id: 'masse-ou-volume',
      kind: 'classify',
      prompt: {
        fr: 'Chaque étiquette indique-t-elle une masse ou un volume ?',
        es: '¿Cada etiqueta indica una masa o un volumen?',
      },
      categories: [
        { id: 'masse', label: { fr: 'Masse', es: 'Masa' } },
        { id: 'volume', label: { fr: 'Volume', es: 'Volumen' } },
      ],
      items: [
        { id: 'i1', text: '350 g', category: 'masse' },
        { id: 'i2', text: '2 L', category: 'volume' },
        { id: 'i3', text: '75 cL', category: 'volume' },
        { id: 'i4', text: '1,2 kg', category: 'masse' },
        { id: 'i5', text: '40 cm³', category: 'volume' },
        { id: 'i6', text: '3 t', category: 'masse' },
      ],
      hint: {
        fr: "Regarde l'unité : gramme, kilogramme et tonne d'un côté, litre et centimètre cube de l'autre.",
        es: 'Mira la unidad: gramo, kilogramo y tonelada por un lado, litro y centímetro cúbico por el otro.',
      },
      explanation: {
        fr: 'Les grammes, les kilogrammes et les tonnes mesurent une masse. Les litres, les centilitres et les centimètres cubes mesurent un volume.',
        es: 'Los gramos, los kilogramos y las toneladas miden una masa. Los litros, los centilitros y los centímetros cúbicos miden un volumen.',
      },
    },
    {
      id: 'instruments',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque mesure à ce qui permet de la faire.',
        es: 'Une cada medida con lo que permite hacerla.',
      },
      pairs: [
        {
          id: 'farine',
          left: {
            fr: "La masse d'un sac de farine",
            es: 'La masa de una bolsa de harina',
          },
          right: { fr: 'une balance', es: 'una balanza' },
        },
        {
          id: 'jus',
          left: {
            fr: "Le volume d'un jus de fruits",
            es: 'El volumen de un jugo de frutas',
          },
          right: { fr: 'un verre doseur', es: 'una taza medidora' },
        },
        {
          id: 'cle',
          left: { fr: "Le volume d'une clé", es: 'El volumen de una llave' },
          right: {
            fr: "le déplacement d'eau",
            es: 'el desplazamiento de agua',
          },
        },
        {
          id: 'temperature',
          left: {
            fr: "La température de l'eau",
            es: 'La temperatura del agua',
          },
          right: { fr: 'un thermomètre', es: 'un termómetro' },
        },
      ],
      hint: {
        fr: 'Une clé a une forme compliquée : comment connaître la place qu’elle occupe ?',
        es: 'Una llave tiene una forma complicada: ¿cómo saber el espacio que ocupa?',
      },
      explanation: {
        fr: "La balance donne une masse. Le verre doseur donne le volume d'un liquide. Pour un solide de forme irrégulière, on mesure la montée de l'eau.",
        es: 'La balanza da una masa. La taza medidora da el volumen de un líquido. Para un sólido de forma irregular, se mide cuánto sube el agua.',
      },
    },
    {
      id: 'egalites',
      kind: 'cloze',
      prompt: {
        fr: 'Complète les égalités.',
        es: 'Completa las igualdades.',
      },
      text: '1 L = {1} mL     1 mL = {2}     1 kg = {3} g',
      gaps: [
        { id: '1', options: ['100', '1 000', '10'], answer: 1 },
        { id: '2', options: ['1 cm³', '1 dm³', '1 m³'], answer: 0 },
        { id: '3', options: ['100', '10 000', '1 000'], answer: 2 },
      ],
      hint: {
        fr: '« Milli » veut dire millième, « kilo » veut dire mille.',
        es: '«Mili» quiere decir milésima, «kilo» quiere decir mil.',
      },
      explanation: {
        fr: 'Il y a 1 000 millilitres dans un litre et 1 000 grammes dans un kilogramme. Un millilitre occupe la même place qu’un cube de 1 cm de côté : 1 cm³.',
        es: 'Hay 1 000 mililitros en un litro y 1 000 gramos en un kilogramo. Un mililitro ocupa el mismo espacio que un cubo de 1 cm de lado: 1 cm³.',
      },
    },
    {
      id: 'pierre',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: "Une éprouvette contient 200 mL d'eau. On y plonge une pierre : le niveau monte à 275 mL. Quel est le volume de la pierre ?",
        es: 'Una probeta contiene 200 mL de agua. Se sumerge una piedra: el nivel sube a 275 mL. ¿Cuál es el volumen de la piedra?',
      },
      answers: ['75'],
      suffix: 'cm³',
      hint: {
        fr: 'Soustrais le niveau de départ. Rappelle-toi que 1 mL = 1 cm³.',
        es: 'Resta el nivel inicial. Recuerda que 1 mL = 1 cm³.',
      },
      explanation: {
        fr: "275 − 200 = 75. L'eau a monté de 75 mL, donc la pierre a un volume de 75 cm³.",
        es: '275 − 200 = 75. El agua subió 75 mL, así que la piedra tiene un volumen de 75 cm³.',
      },
    },
    {
      id: 'deux-billes',
      kind: 'choice',
      prompt: {
        fr: "Deux billes de même taille, l'une en acier, l'autre en verre, sont plongées dans deux verres d'eau identiques. Dans quel verre le niveau monte-t-il le plus ?",
        es: 'Dos canicas del mismo tamaño, una de acero y otra de vidrio, se sumergen en dos vasos de agua idénticos. ¿En qué vaso sube más el nivel?',
      },
      options: [
        {
          id: 'pareil',
          text: {
            fr: 'Il monte autant dans les deux verres.',
            es: 'Sube lo mismo en los dos vasos.',
          },
        },
        {
          id: 'acier',
          text: {
            fr: "Dans le verre de la bille d'acier, plus lourde.",
            es: 'En el vaso de la canica de acero, que es más pesada.',
          },
        },
        {
          id: 'verre',
          text: {
            fr: 'Dans le verre de la bille de verre, plus légère.',
            es: 'En el vaso de la canica de vidrio, que es más liviana.',
          },
        },
      ],
      answer: 'pareil',
      hint: {
        fr: "Qu'est-ce qui pousse l'eau : la masse de l'objet ou la place qu'il prend ?",
        es: '¿Qué empuja el agua: la masa del objeto o el espacio que ocupa?',
      },
      explanation: {
        fr: "Les deux billes ont le même volume : elles déplacent la même quantité d'eau. La masse ne joue pas sur la montée du niveau.",
        es: 'Las dos canicas tienen el mismo volumen: desplazan la misma cantidad de agua. La masa no influye en cuánto sube el nivel.',
      },
    },
    {
      id: 'eau-250',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: "1 L d'eau a une masse de 1 kg. Quelle est la masse de 250 mL d'eau ?",
        es: '1 L de agua tiene una masa de 1 kg. ¿Cuál es la masa de 250 mL de agua?',
      },
      answers: ['250'],
      suffix: 'g',
      hint: {
        fr: "Quelle est la masse d'un seul millilitre d'eau ?",
        es: '¿Cuál es la masa de un solo mililitro de agua?',
      },
      explanation: {
        fr: "1 mL d'eau a une masse de 1 g. 250 mL ont donc une masse de 250 g, le quart d'un kilogramme.",
        es: '1 mL de agua tiene una masa de 1 g. Entonces 250 mL tienen una masa de 250 g, la cuarta parte de un kilogramo.',
      },
    },
    {
      id: 'huile-300',
      kind: 'choice',
      prompt: {
        fr: "100 mL d'huile ont une masse de 92 g. Quelle est la masse de 300 mL de cette huile ?",
        es: '100 mL de aceite tienen una masa de 92 g. ¿Cuál es la masa de 300 mL de ese aceite?',
      },
      options: [
        { id: 'a', text: '276 g' },
        { id: 'b', text: '292 g' },
        { id: 'c', text: '300 g' },
        { id: 'd', text: '184 g' },
      ],
      answer: 'a',
      hint: {
        fr: 'Le volume est multiplié par 3. Que devient la masse ?',
        es: 'El volumen se multiplica por 3. ¿Qué pasa con la masa?',
      },
      explanation: {
        fr: "La masse est proportionnelle au volume : 3 × 92 = 276 g. 300 g serait la masse de 300 mL d'eau, pas d'huile.",
        es: 'La masa es proporcional al volumen: 3 × 92 = 276 g. 300 g sería la masa de 300 mL de agua, no de aceite.',
      },
    },
    {
      id: 'trois-couches',
      kind: 'order',
      prompt: {
        fr: "On verse doucement trois liquides dans un grand verre. 100 mL de miel ont une masse de 140 g, 100 mL d'eau de 100 g, 100 mL d'huile de 92 g. Range les couches du fond vers la surface.",
        es: 'Se vierten con cuidado tres líquidos en un vaso grande. 100 mL de miel tienen una masa de 140 g, 100 mL de agua de 100 g, 100 mL de aceite de 92 g. Ordena las capas desde el fondo hasta la superficie.',
      },
      items: [
        { id: 'miel', text: { fr: 'miel', es: 'miel' } },
        { id: 'eau', text: { fr: 'eau', es: 'agua' } },
        { id: 'huile', text: { fr: 'huile', es: 'aceite' } },
      ],
      hint: {
        fr: 'Le liquide qui a le plus de masse à volume égal va au fond.',
        es: 'El líquido que tiene más masa a igual volumen se va al fondo.',
      },
      explanation: {
        fr: "À volume égal, le miel a la plus grande masse : il est au fond. L'huile a la plus petite : elle est en haut. L'eau se place entre les deux. Si on remuait, le miel finirait par se dissoudre dans l'eau.",
        es: 'A igual volumen, la miel tiene la mayor masa: queda en el fondo. El aceite tiene la menor: queda arriba. El agua se coloca entre los dos. Si se revolviera, la miel terminaría por disolverse en el agua.',
      },
    },
    {
      id: 'heterogenes',
      kind: 'multi',
      prompt: {
        fr: 'Quels mélanges sont hétérogènes après quelques minutes de repos ?',
        es: '¿Qué mezclas son heterogéneas después de unos minutos de reposo?',
      },
      options: [
        { id: 'a', text: { fr: 'eau et huile', es: 'agua y aceite' } },
        { id: 'b', text: { fr: 'eau et sable', es: 'agua y arena' } },
        {
          id: 'c',
          text: {
            fr: 'eau et une pincée de sel bien remuée',
            es: 'agua y una pizca de sal bien revuelta',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'eau et une cuillère de sucre bien remuée',
            es: 'agua y una cucharada de azúcar bien revuelta',
          },
        },
      ],
      answers: ['a', 'b'],
      hint: {
        fr: "Dans un mélange hétérogène, on voit plusieurs parties à l'œil nu.",
        es: 'En una mezcla heterogénea se ven varias partes a simple vista.',
      },
      explanation: {
        fr: "L'huile forme une couche et le sable tombe au fond : on voit deux parties. Le sel et le sucre dissous ne se voient plus : ces mélanges sont homogènes.",
        es: 'El aceite forma una capa y la arena cae al fondo: se ven dos partes. La sal y el azúcar disueltos ya no se ven: esas mezclas son homogéneas.',
      },
    },
    {
      id: 'sel-50',
      kind: 'truefalse',
      prompt: {
        fr: "Idriss verse 50 g de sel dans 100 mL d'eau et remue longtemps. Il reste du sel au fond. Sa solution est saturée.",
        es: 'Idriss echa 50 g de sal en 100 mL de agua y revuelve mucho tiempo. Queda sal en el fondo. Su solución está saturada.',
      },
      answer: true,
      hint: {
        fr: 'Combien de sel 100 mL d’eau peuvent-ils dissoudre au maximum ?',
        es: '¿Cuánta sal pueden disolver como máximo 100 mL de agua?',
      },
      explanation: {
        fr: "Vrai. 100 mL d'eau dissolvent environ 36 g de sel. Le reste, environ 14 g, ne peut plus se dissoudre : la solution est saturée.",
        es: 'Verdadero. 100 mL de agua disuelven unos 36 g de sal. El resto, unos 14 g, ya no puede disolverse: la solución está saturada.',
      },
    },
    {
      id: 'probleme-aquarium',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: "Thu veut poser un aquarium sur une étagère. L'aquarium vide a une masse de 8 kg et il contient 60 L d'eau. Quelle masse l'étagère devra-t-elle porter ?",
        es: 'Thu quiere poner un acuario sobre una repisa. El acuario vacío tiene una masa de 8 kg y contiene 60 L de agua. ¿Qué masa tendrá que soportar la repisa?',
      },
      answers: ['68'],
      suffix: 'kg',
      hint: {
        fr: "Cherche d'abord la masse de 60 L d'eau, puis ajoute celle de l'aquarium.",
        es: 'Busca primero la masa de 60 L de agua y luego suma la del acuario.',
      },
      explanation: {
        fr: "1 L d'eau a une masse de 1 kg, donc 60 L ont une masse de 60 kg. Avec l'aquarium : 60 + 8 = 68 kg.",
        es: '1 L de agua tiene una masa de 1 kg, así que 60 L tienen una masa de 60 kg. Con el acuario: 60 + 8 = 68 kg.',
      },
    },
    {
      id: 'probleme-bracelet',
      kind: 'choice',
      prompt: {
        fr: "Awa veut savoir si son bracelet est en argent massif. 1 cm³ d'argent a une masse de 10,5 g. Plongé dans l'eau, le bracelet fait monter le niveau de 4 mL. Sur la balance, il affiche 30 g. Que peut-elle conclure ?",
        es: 'Awa quiere saber si su pulsera es de plata maciza. 1 cm³ de plata tiene una masa de 10,5 g. Sumergida en agua, la pulsera hace subir el nivel 4 mL. En la balanza marca 30 g. ¿Qué puede concluir?',
      },
      options: [
        {
          id: 'non',
          text: {
            fr: "Il n'est pas en argent massif : 4 cm³ d'argent auraient une masse de 42 g.",
            es: 'No es de plata maciza: 4 cm³ de plata tendrían una masa de 42 g.',
          },
        },
        {
          id: 'oui',
          text: {
            fr: "Il est en argent massif : 30 g, c'est plus que 10,5 g.",
            es: 'Es de plata maciza: 30 g es más que 10,5 g.',
          },
        },
        {
          id: 'rien',
          text: {
            fr: 'Ces deux mesures ne permettent pas de répondre.',
            es: 'Esas dos medidas no permiten responder.',
          },
        },
      ],
      answer: 'non',
      hint: {
        fr: "Calcule la masse qu'aurait un bracelet en argent de même volume.",
        es: 'Calcula la masa que tendría una pulsera de plata del mismo volumen.',
      },
      explanation: {
        fr: "Le bracelet a un volume de 4 cm³. En argent massif, il aurait une masse de 4 × 10,5 = 42 g. Il n'en a que 30 : il est fait d'une autre matière, ou il est creux.",
        es: 'La pulsera tiene un volumen de 4 cm³. De plata maciza, tendría una masa de 4 × 10,5 = 42 g. Solo tiene 30: está hecha de otra materia, o es hueca.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-phrase-juste',
      kind: 'choice',
      prompt: {
        fr: 'Quelle phrase est juste ?',
        es: '¿Qué frase es correcta?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Deux objets de même volume peuvent avoir des masses différentes.',
            es: 'Dos objetos del mismo volumen pueden tener masas diferentes.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Deux objets de même volume ont toujours la même masse.',
            es: 'Dos objetos del mismo volumen tienen siempre la misma masa.',
          },
        },
        {
          id: 'c',
          text: {
            fr: "L'objet le plus gros est toujours le plus lourd.",
            es: 'El objeto más grande es siempre el más pesado.',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'La masse se mesure en millilitres.',
            es: 'La masa se mide en mililitros.',
          },
        },
      ],
      answer: 'a',
      explanation: {
        fr: "Un litre d'huile et un litre de miel ont le même volume mais pas la même masse. La masse dépend aussi de la matière.",
        es: 'Un litro de aceite y un litro de miel tienen el mismo volumen pero no la misma masa. La masa depende también de la materia.',
      },
    },
    {
      id: 'quiz-conversion',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Convertis 0,75 L en millilitres.',
        es: 'Convierte 0,75 L a mililitros.',
      },
      answers: ['750'],
      suffix: 'mL',
      explanation: {
        fr: '1 L = 1 000 mL, donc 0,75 L = 0,75 × 1 000 = 750 mL.',
        es: '1 L = 1 000 mL, así que 0,75 L = 0,75 × 1 000 = 750 mL.',
      },
    },
    {
      id: 'quiz-trois-billes',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: "Une éprouvette contient 80 mL d'eau. On y plonge 3 billes identiques : le niveau monte à 95 mL. Quel est le volume d'une seule bille ?",
        es: 'Una probeta contiene 80 mL de agua. Se sumergen 3 canicas idénticas: el nivel sube a 95 mL. ¿Cuál es el volumen de una sola canica?',
      },
      answers: ['5'],
      suffix: 'cm³',
      explanation: {
        fr: 'Les trois billes déplacent 95 − 80 = 15 mL. Une bille a donc un volume de 15 ÷ 3 = 5 mL, soit 5 cm³.',
        es: 'Las tres canicas desplazan 95 − 80 = 15 mL. Una canica tiene entonces un volumen de 15 ÷ 3 = 5 mL, es decir, 5 cm³.',
      },
    },
    {
      id: 'quiz-sirop',
      kind: 'choice',
      prompt: {
        fr: "50 mL d'un sirop ont une masse de 65 g. Quelle est la masse de 200 mL de ce sirop ?",
        es: '50 mL de un jarabe tienen una masa de 65 g. ¿Cuál es la masa de 200 mL de ese jarabe?',
      },
      options: [
        { id: 'a', text: '260 g' },
        { id: 'b', text: '215 g' },
        { id: 'c', text: '200 g' },
        { id: 'd', text: '130 g' },
      ],
      answer: 'a',
      explanation: {
        fr: "200 mL, c'est 4 fois 50 mL. La masse est proportionnelle au volume : 4 × 65 = 260 g.",
        es: '200 mL son 4 veces 50 mL. La masa es proporcional al volumen: 4 × 65 = 260 g.',
      },
    },
    {
      id: 'quiz-huile-eau',
      kind: 'cloze',
      prompt: {
        fr: 'Complète l’explication.',
        es: 'Completa la explicación.',
      },
      text: {
        fr: "L'huile se place {1} l'eau parce que, à volume égal, sa masse est plus {2}. Pour séparer les deux liquides, on laisse reposer : c'est la {3}.",
        es: 'El aceite se coloca {1} del agua porque, a igual volumen, su masa es {2}. Para separar los dos líquidos, se deja reposar: es la {3}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'en dessous de', es: 'debajo' },
            { fr: 'au-dessus de', es: 'encima' },
          ],
          answer: 1,
        },
        {
          id: '2',
          options: [
            { fr: 'petite', es: 'menor' },
            { fr: 'grande', es: 'mayor' },
          ],
          answer: 0,
        },
        {
          id: '3',
          options: [
            { fr: 'dissolution', es: 'disolución' },
            { fr: 'saturation', es: 'saturación' },
            { fr: 'décantation', es: 'decantación' },
          ],
          answer: 2,
        },
      ],
      explanation: {
        fr: "100 mL d'huile ont une masse de 92 g, contre 100 g pour l'eau : l'huile monte. Laisser les couches se former, c'est décanter.",
        es: '100 mL de aceite tienen una masa de 92 g, frente a 100 g para el agua: el aceite sube. Dejar que se formen las capas es decantar.',
      },
    },
    {
      id: 'quiz-saturee',
      kind: 'choice',
      prompt: {
        fr: 'Comment reconnaît-on une solution saturée de sel ?',
        es: '¿Cómo se reconoce una solución saturada de sal?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Du sel reste au fond, même après avoir remué longtemps.',
            es: 'Queda sal en el fondo, incluso después de revolver mucho tiempo.',
          },
        },
        {
          id: 'b',
          text: {
            fr: "L'eau a un goût salé.",
            es: 'El agua tiene sabor salado.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Le sel a fondu dans le verre.',
            es: 'La sal se fundió en el vaso.',
          },
        },
        {
          id: 'd',
          text: {
            fr: "Tout le sel a disparu dès qu'on a remué.",
            es: 'Toda la sal desapareció apenas se revolvió.',
          },
        },
      ],
      answer: 'a',
      explanation: {
        fr: "Une solution saturée ne peut plus rien dissoudre : le sel en trop reste visible. Une eau simplement salée n'est pas forcément saturée.",
        es: 'Una solución saturada ya no puede disolver nada más: la sal que sobra queda visible. Un agua simplemente salada no está necesariamente saturada.',
      },
    },
    {
      id: 'quiz-masse-solution',
      kind: 'choice',
      prompt: {
        fr: "On dissout 15 g de sucre dans 200 g d'eau. Quelle est la masse de la solution ?",
        es: 'Se disuelven 15 g de azúcar en 200 g de agua. ¿Cuál es la masa de la solución?',
      },
      options: [
        { id: 'a', text: '215 g' },
        { id: 'b', text: '200 g' },
        { id: 'c', text: '185 g' },
        { id: 'd', text: '15 g' },
      ],
      answer: 'a',
      explanation: {
        fr: 'Le sucre dissous ne se voit plus, mais sa masse est toujours là : 200 + 15 = 215 g.',
        es: 'El azúcar disuelto ya no se ve, pero su masa sigue ahí: 200 + 15 = 215 g.',
      },
    },
  ],
  flashcards: [
    {
      id: 'masse-volume',
      front: {
        fr: 'Quelle différence entre la masse et le volume ?',
        es: '¿Qué diferencia hay entre la masa y el volumen?',
      },
      back: {
        fr: 'La masse est la quantité de matière (balance, g, kg). Le volume est la place occupée (L, mL, cm³).',
        es: 'La masa es la cantidad de materia (balanza, g, kg). El volumen es el espacio ocupado (L, mL, cm³).',
      },
    },
    {
      id: 'ml-cm3',
      front: {
        fr: '1 mL, combien de cm³ ?',
        es: '1 mL, ¿cuántos cm³?',
      },
      back: {
        fr: '1 cm³. Et 1 L = 1 000 mL.',
        es: '1 cm³. Y 1 L = 1 000 mL.',
      },
    },
    {
      id: 'volume-caillou',
      front: {
        fr: "Comment mesurer le volume d'un caillou ?",
        es: '¿Cómo se mide el volumen de una piedra?',
      },
      back: {
        fr: "On le plonge dans l'eau : volume = niveau après − niveau avant.",
        es: 'Se sumerge en agua: volumen = nivel después − nivel antes.',
      },
    },
    {
      id: 'litre-eau',
      front: {
        fr: "Quelle est la masse de 1 L d'eau ?",
        es: '¿Cuál es la masa de 1 L de agua?',
      },
      back: {
        fr: "1 kg. 1 mL d'eau a une masse de 1 g.",
        es: '1 kg. 1 mL de agua tiene una masa de 1 g.',
      },
    },
    {
      id: 'huile-flotte',
      front: {
        fr: "Pourquoi l'huile flotte-t-elle sur l'eau ?",
        es: '¿Por qué el aceite flota sobre el agua?',
      },
      back: {
        fr: "À volume égal, l'huile a moins de masse que l'eau, et les deux liquides sont non miscibles.",
        es: 'A igual volumen, el aceite tiene menos masa que el agua, y los dos líquidos son no miscibles.',
      },
    },
    {
      id: 'decantation',
      front: {
        fr: "Qu'est-ce que la décantation ?",
        es: '¿Qué es la decantación?',
      },
      back: {
        fr: 'On laisse reposer un mélange hétérogène : ses parties se séparent en couches.',
        es: 'Se deja reposar una mezcla heterogénea: sus partes se separan en capas.',
      },
    },
    {
      id: 'solution-saturee',
      front: {
        fr: "Qu'est-ce qu'une solution saturée ?",
        es: '¿Qué es una solución saturada?',
      },
      back: {
        fr: "Une solution qui ne peut plus rien dissoudre : ce qu'on ajoute reste au fond.",
        es: 'Una solución que ya no puede disolver nada más: lo que se agrega se queda en el fondo.',
      },
    },
  ],
}
