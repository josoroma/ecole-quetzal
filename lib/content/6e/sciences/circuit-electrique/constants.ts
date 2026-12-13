import type { Lesson } from '@/lib/content/schema'

export const SIXIEME_SCIENCES_CIRCUIT_ELECTRIQUE: Lesson = {
  slug: 'circuit-electrique',
  title: {
    fr: 'Construire et schématiser un circuit électrique',
    es: 'Construir un circuito eléctrico y dibujar su esquema',
  },
  summary: {
    fr: "Avec une pile, une lampe et deux fils, tu vas fermer une boucle, la dessiner comme les électriciens et suivre l'énergie de la pile à la lumière.",
    es: 'Con una pila, una lámpara y dos cables, vas a cerrar un circuito, dibujarlo como los electricistas y seguir la energía desde la pila hasta la luz.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais expliquer pourquoi un circuit doit former une boucle fermée.',
      es: 'Sé explicar por qué un circuito debe formar un lazo cerrado.',
    },
    {
      fr: "Je sais dessiner le schéma d'un circuit simple avec les symboles normalisés.",
      es: 'Sé dibujar el esquema de un circuito simple con los símbolos normalizados.',
    },
    {
      fr: "Je sais tester si un matériau est conducteur ou isolant en ne changeant qu'une chose à la fois.",
      es: 'Sé probar si un material es conductor o aislante cambiando una sola cosa a la vez.',
    },
    {
      fr: "Je sais dire quelle conversion d'énergie réalise une pile, une lampe ou un moteur, et à quoi sert un capteur.",
      es: 'Sé decir qué conversión de energía realiza una pila, una lámpara o un motor, y para qué sirve un sensor.',
    },
    {
      fr: 'Je sais appliquer les règles de sécurité électrique.',
      es: 'Sé aplicar las reglas de seguridad eléctrica.',
    },
  ],
  programme: ['sciences-cycle3-2026'],
  sections: [
    {
      id: 'boucle-fermee',
      title: { fr: 'Fermer la boucle', es: 'Cerrar el circuito' },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Dans une lampe de poche, tu appuies sur le bouton et l'ampoule s'allume. Rien de visible ne bouge. Le bouton a pourtant changé quelque chose : il a fermé un chemin.\n\nUn **circuit électrique** est une boucle. Elle part d'une borne de la pile, passe par les fils et la lampe, puis revient à l'autre borne. Quand la boucle est **fermée**, le courant circule et la lampe brille. Quand elle est **ouverte** à un seul endroit, le courant ne circule plus nulle part.",
            es: 'En una linterna, presionas el botón y la bombilla se enciende. No se mueve nada visible. Sin embargo, el botón cambió algo: cerró un camino.\n\nUn **circuito eléctrico** (*circuit électrique*) es un lazo. Sale de un borne de la pila, pasa por los cables y la lámpara, y regresa al otro borne. Cuando el lazo está **cerrado**, la corriente circula y la lámpara brilla. Cuando está **abierto** en un solo punto, la corriente deja de circular en todas partes.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: "La **pile** est le **générateur** : elle fournit l'énergie. Ses deux bornes sont marquées + et −.",
              es: 'La **pila** es el **generador** (*générateur*): proporciona la energía. Sus dos bornes están marcados con + y −.',
            },
            {
              fr: 'La **lampe** reçoit cette énergie et éclaire.',
              es: 'La **lámpara** recibe esa energía y alumbra.',
            },
            {
              fr: 'Les **fils** relient les composants entre eux.',
              es: 'Los **cables** unen los componentes entre sí.',
            },
            {
              fr: "L'**interrupteur** ouvre ou ferme la boucle.",
              es: 'El **interruptor** abre o cierra el lazo.',
            },
          ],
        },
        {
          kind: 'lab',
          title: { fr: 'Allume la lampe', es: 'Enciende la lámpara' },
          lab: { id: 'circuit', mode: 'simple' },
          caption: {
            fr: "Ferme la boucle pour que la lampe brille, puis ouvre l'interrupteur et regarde ce qui change.",
            es: 'Cierra el lazo para que la lámpara brille, luego abre el interruptor y mira qué cambia.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Deux idées fausses', es: 'Dos ideas equivocadas' },
          body: {
            fr: "**Un seul fil ne suffit pas.** La pile a deux bornes et la lampe aussi. Il faut un chemin pour aller de la pile à la lampe et un autre pour revenir.\n\n**La lampe n'use pas le courant.** Le courant est le même avant et après la lampe. Avec le temps, c'est l'énergie en réserve dans la pile qui s'épuise.",
            es: '**Un solo cable no basta.** La pila tiene dos bornes y la lámpara también. Hace falta un camino para ir de la pila a la lámpara y otro para regresar.\n\n**La lámpara no gasta la corriente.** La corriente es la misma antes y después de la lámpara. Con el tiempo, lo que se agota es la energía guardada en la pila.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-interrupteur',
            kind: 'choice',
            prompt: {
              fr: "Dans une boucle, l'interrupteur est placé après la lampe et il est ouvert. La lampe brille-t-elle ?",
              es: 'En un circuito, el interruptor está colocado después de la lámpara y está abierto. ¿Brilla la lámpara?',
            },
            options: [
              {
                id: 'non',
                text: {
                  fr: 'Non : la boucle est ouverte, le courant ne circule nulle part.',
                  es: 'No: el lazo está abierto, la corriente no circula en ninguna parte.',
                },
              },
              {
                id: 'oui',
                text: {
                  fr: "Oui : le courant atteint la lampe avant d'arriver à l'interrupteur.",
                  es: 'Sí: la corriente llega a la lámpara antes de llegar al interruptor.',
                },
              },
              {
                id: 'faible',
                text: {
                  fr: 'Oui, mais faiblement.',
                  es: 'Sí, pero débilmente.',
                },
              },
            ],
            answer: 'non',
            hint: {
              fr: 'Suis toute la boucle avec ton doigt : peux-tu revenir à la pile ?',
              es: 'Sigue todo el lazo con el dedo: ¿puedes regresar a la pila?',
            },
            explanation: {
              fr: "Le courant ne part pas de la pile pour s'arrêter à l'interrupteur. Il circule dans toute la boucle à la fois, ou pas du tout. Un interrupteur ouvert éteint la lampe, où qu'il soit placé.",
              es: 'La corriente no sale de la pila para detenerse en el interruptor. Circula por todo el lazo a la vez, o no circula. Un interruptor abierto apaga la lámpara, esté donde esté.',
            },
          },
        },
      ],
    },
    {
      id: 'schema-normalise',
      title: {
        fr: 'Dessiner le circuit comme les électriciens',
        es: 'Dibujar el circuito como los electricistas',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dessiner une pile et une ampoule avec tous leurs détails prend du temps, et chacun le fait à sa façon. Les électriciens utilisent donc des dessins simplifiés, fixés par une norme internationale : les **symboles normalisés**. Un **schéma** se lit ainsi de la même manière à Dakar, à Hanoï ou à San José, comme dans la plupart des pays.',
            es: 'Dibujar una pila y una bombilla con todos sus detalles toma tiempo, y cada quien lo hace a su manera. Por eso los electricistas usan dibujos simplificados, fijados por una norma internacional: los **símbolos normalizados** (*symboles normalisés*). Así, un **esquema** (*schéma*) se lee de la misma manera en Dakar, en Hanói o en San José, como en la mayoría de los países.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les symboles à connaître',
            es: 'Los símbolos que hay que conocer',
          },
          headers: [
            { fr: 'Composant', es: 'Componente' },
            { fr: 'Symbole', es: 'Símbolo' },
            { fr: 'Rôle', es: 'Función' },
          ],
          rows: [
            [
              { fr: 'Pile', es: 'Pila' },
              {
                fr: 'deux traits parallèles : le long est la borne +, le court la borne −',
                es: 'dos trazos paralelos: el largo es el borne +, el corto el borne −',
              },
              { fr: "fournit l'énergie", es: 'proporciona la energía' },
            ],
            [
              { fr: 'Lampe', es: 'Lámpara' },
              { fr: 'un cercle avec une croix', es: 'un círculo con una cruz' },
              { fr: 'éclaire', es: 'alumbra' },
            ],
            [
              { fr: 'Interrupteur ouvert', es: 'Interruptor abierto' },
              {
                fr: 'un trait levé entre deux points',
                es: 'un trazo levantado entre dos puntos',
              },
              { fr: 'coupe la boucle', es: 'corta el lazo' },
            ],
            [
              { fr: 'Interrupteur fermé', es: 'Interruptor cerrado' },
              {
                fr: 'un trait posé entre deux points',
                es: 'un trazo apoyado entre dos puntos',
              },
              { fr: 'ferme la boucle', es: 'cierra el lazo' },
            ],
            [
              { fr: 'Moteur', es: 'Motor' },
              {
                fr: 'un cercle avec la lettre M',
                es: 'un círculo con la letra M',
              },
              { fr: 'fait tourner', es: 'hace girar' },
            ],
            [
              { fr: 'Fil', es: 'Cable' },
              { fr: 'un trait droit', es: 'un trazo recto' },
              { fr: 'relie les composants', es: 'une los componentes' },
            ],
          ],
        },
        {
          kind: 'steps',
          title: {
            fr: "Tracer le schéma d'une lampe de poche",
            es: 'Trazar el esquema de una linterna',
          },
          steps: [
            {
              text: {
                fr: 'Trace un rectangle au crayon et à la règle. Ses côtés sont les fils : dans un schéma, les fils sont des traits droits qui tournent à angle droit.',
                es: 'Traza un rectángulo con lápiz y regla. Sus lados son los cables: en un esquema, los cables son trazos rectos que doblan en ángulo recto.',
              },
              visual: { kind: 'polygon', shape: 'rectangle' },
            },
            {
              text: {
                fr: 'Sur un côté, remplace un morceau de trait par le symbole de la pile. Écris + près du grand trait et − près du petit.',
                es: 'En un lado, reemplaza un pedazo del trazo por el símbolo de la pila. Escribe + cerca del trazo largo y − cerca del corto.',
              },
            },
            {
              text: {
                fr: "Sur le côté opposé, place le symbole de la lampe. Sur un autre côté, place celui de l'interrupteur.",
                es: 'En el lado opuesto, coloca el símbolo de la lámpara. En otro lado, coloca el del interruptor.',
              },
            },
            {
              text: {
                fr: 'Vérifie avec ton doigt. Interrupteur fermé, tu dois pouvoir partir de la borne + et revenir à la borne − sans lever le doigt.',
                es: 'Comprueba con el dedo. Con el interruptor cerrado, debes poder salir del borne + y regresar al borne − sin levantar el dedo.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: "Ce qu'un schéma ne montre pas",
            es: 'Lo que un esquema no muestra',
          },
          body: {
            fr: "Un schéma ne montre ni la taille, ni la couleur, ni la forme réelle des objets. Il dit quels composants sont présents et dans quel ordre ils sont reliés. C'est un modèle simplifié du circuit.",
            es: 'Un esquema no muestra el tamaño, ni el color, ni la forma real de los objetos. Dice qué componentes hay y en qué orden están conectados. Es un modelo simplificado del circuito.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-symbole',
            kind: 'choice',
            prompt: {
              fr: 'Quel symbole représente une lampe ?',
              es: '¿Qué símbolo representa una lámpara?',
            },
            options: [
              {
                id: 'croix',
                text: {
                  fr: 'Un cercle avec une croix',
                  es: 'Un círculo con una cruz',
                },
              },
              {
                id: 'm',
                text: {
                  fr: 'Un cercle avec la lettre M',
                  es: 'Un círculo con la letra M',
                },
              },
              {
                id: 'traits',
                text: {
                  fr: 'Deux traits parallèles de longueurs différentes',
                  es: 'Dos trazos paralelos de longitudes diferentes',
                },
              },
              {
                id: 'leve',
                text: {
                  fr: 'Un trait levé entre deux points',
                  es: 'Un trazo levantado entre dos puntos',
                },
              },
            ],
            answer: 'croix',
            hint: {
              fr: 'Deux des symboles sont des cercles. Lequel porte une lettre, et pour quel mot ?',
              es: 'Dos de los símbolos son círculos. ¿Cuál lleva una letra, y de qué palabra?',
            },
            explanation: {
              fr: "La lampe est un cercle avec une croix. Le cercle avec un M est le moteur, les deux traits parallèles sont la pile, le trait levé est l'interrupteur ouvert.",
              es: 'La lámpara es un círculo con una cruz. El círculo con una M es el motor, los dos trazos paralelos son la pila, el trazo levantado es el interruptor abierto.',
            },
          },
        },
      ],
    },
    {
      id: 'conducteurs-isolants',
      title: {
        fr: 'Tester ce qui laisse passer le courant',
        es: 'Probar qué deja pasar la corriente',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Un fil électrique est en cuivre à l'intérieur et en plastique à l'extérieur. Le cuivre laisse passer le courant : c'est un **conducteur**. Le plastique l'arrête : c'est un **isolant**, qui protège tes doigts.\n\nPour classer d'autres matériaux, fabrique un testeur et mène ta propre expérience.",
            es: 'Un cable eléctrico es de cobre por dentro y de plástico por fuera. El cobre deja pasar la corriente: es un **conductor** (*conducteur*). El plástico la detiene: es un **aislante** (*isolant*), que protege tus dedos.\n\nPara clasificar otros materiales, fabrica un probador y haz tu propio experimento.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'À faire à la maison : le testeur de matériaux',
            es: 'Para hacer en casa: el probador de materiales',
          },
          steps: [
            {
              text: {
                fr: "**Matériel** : une pile plate de 4,5 V et une petite ampoule à filament de 3,5 V (ou deux piles rondes de 1,5 V tenues bout à bout et une ampoule de 2,5 V), du papier d'aluminium, du ruban adhésif. Objets à tester : cuillère en métal, pièce de monnaie, règle en plastique, crayon en bois, mine de crayon, élastique, ficelle.",
                es: '**Material**: una pila plana de 4,5 V y una bombilla pequeña de filamento de 3,5 V (o dos pilas redondas de 1,5 V unidas punta con punta y una bombilla de 2,5 V), papel de aluminio, cinta adhesiva. Objetos para probar: cuchara de metal, moneda, regla de plástico, lápiz de madera, mina de lápiz, liga de hule, cordel.',
              },
            },
            {
              text: {
                fr: "**Sécurité** : utilise seulement des piles, jamais une prise de courant. Ne relie pas les deux bornes de la pile directement avec l'aluminium : la pile chaufferait et se viderait.",
                es: '**Seguridad**: usa solamente pilas, nunca un tomacorriente. No unas los dos bornes de la pila directamente con el aluminio: la pila se calentaría y se descargaría.',
              },
            },
            {
              text: {
                fr: "Plie trois bandes d'aluminium pour en faire des fils plats. Fixe la bande 1 entre une borne de la pile et le côté à vis de l'ampoule. Fixe la bande 2 sur le plot situé sous l'ampoule, et la bande 3 sur l'autre borne de la pile. Les bandes 2 et 3 ont chacune un bout libre.",
                es: 'Dobla tres tiras de aluminio para hacer cables planos. Fija la tira 1 entre un borne de la pila y la rosca de la bombilla. Fija la tira 2 en el punto de contacto que está debajo de la bombilla, y la tira 3 en el otro borne de la pila. Las tiras 2 y 3 tienen cada una un extremo libre.',
              },
            },
            {
              text: {
                fr: "Fais toucher les deux bouts libres : l'ampoule s'allume, la boucle est fermée. Sépare-les : elle s'éteint. Ton testeur est prêt.",
                es: 'Haz que se toquen los dos extremos libres: la bombilla se enciende, el lazo está cerrado. Sepáralos: se apaga. Tu probador está listo.',
              },
            },
            {
              text: {
                fr: "Avant chaque test, écris ta prévision. Pose ensuite les deux bouts libres sur l'objet, à deux endroits différents, et regarde l'ampoule.",
                es: 'Antes de cada prueba, escribe tu predicción. Luego apoya los dos extremos libres sobre el objeto, en dos lugares diferentes, y mira la bombilla.',
              },
            },
            {
              text: {
                fr: "Ne change qu'une chose à la fois : l'objet testé. Garde la même pile, la même ampoule et les mêmes bandes. Sinon, tu ne sauras pas ce qui a changé le résultat.",
                es: 'Cambia una sola cosa a la vez: el objeto probado. Conserva la misma pila, la misma bombilla y las mismas tiras. Si no, no sabrás qué cambió el resultado.',
              },
            },
            {
              text: {
                fr: 'Recopie ce tableau dans ton cahier et ajoute une ligne par objet.',
                es: 'Copia esta tabla en tu cuaderno y agrega una fila por objeto.',
              },
              visual: {
                kind: 'table',
                headers: [
                  { fr: 'Objet', es: 'Objeto' },
                  { fr: 'Matière', es: 'Material' },
                  { fr: 'Ma prévision', es: 'Mi predicción' },
                  { fr: "L'ampoule s'allume ?", es: '¿Se enciende?' },
                  { fr: 'Conducteur ou isolant', es: 'Conductor o aislante' },
                ],
                rows: [
                  [
                    { fr: 'cuillère', es: 'cuchara' },
                    { fr: 'métal', es: 'metal' },
                    '…',
                    '…',
                    '…',
                  ],
                  [
                    { fr: 'règle', es: 'regla' },
                    { fr: 'plastique', es: 'plástico' },
                    '…',
                    '…',
                    '…',
                  ],
                  [
                    { fr: 'mine de crayon', es: 'mina de lápiz' },
                    { fr: 'graphite', es: 'grafito' },
                    '…',
                    '…',
                    '…',
                  ],
                  ['…', '…', '…', '…', '…'],
                ],
              },
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: "Teste d'autres matériaux à l'écran",
            es: 'Prueba otros materiales en la pantalla',
          },
          lab: { id: 'circuit', mode: 'conducteurs' },
          caption: {
            fr: 'Place chaque objet dans la boucle. La lampe te dit si le courant passe.',
            es: 'Coloca cada objeto en el lazo. La lámpara te dice si pasa la corriente.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Ce que montre la mine de crayon',
            es: 'Lo que muestra la mina de lápiz',
          },
          body: {
            fr: "Tous les métaux sont conducteurs. La mine de crayon, en graphite, n'est pas un métal, et pourtant l'ampoule brille faiblement. Certains conducteurs ne sont donc pas des métaux.",
            es: 'Todos los metales son conductores. La mina de lápiz, de grafito, no es un metal, y sin embargo la bombilla brilla débilmente. Entonces algunos conductores no son metales.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: "Et l'eau ?", es: '¿Y el agua?' },
          body: {
            fr: "L'eau du robinet et le corps humain conduisent un peu le courant. Avec une pile, ce courant est trop faible pour être dangereux. Avec le courant d'une prise, il peut tuer. Voilà pourquoi on éloigne de l'eau tout appareil branché.",
            es: 'El agua del grifo y el cuerpo humano conducen un poco la corriente. Con una pila, esa corriente es demasiado débil para ser peligrosa. Con la corriente de un tomacorriente, puede matar. Por eso se aleja del agua todo aparato enchufado.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-variable',
            kind: 'choice',
            prompt: {
              fr: "Lina teste une clé avec une pile neuve : l'ampoule s'allume. Elle teste ensuite une gomme avec une vieille pile : l'ampoule reste éteinte. Peut-elle conclure que la gomme est un isolant ?",
              es: 'Lina prueba una llave con una pila nueva: la bombilla se enciende. Después prueba una goma de borrar con una pila vieja: la bombilla queda apagada. ¿Puede concluir que la goma es un aislante?',
            },
            options: [
              {
                id: 'pas-encore',
                text: {
                  fr: "Pas encore : elle a changé deux choses, l'objet et la pile.",
                  es: 'Todavía no: cambió dos cosas, el objeto y la pila.',
                },
              },
              {
                id: 'oui',
                text: {
                  fr: "Oui, puisque l'ampoule est restée éteinte.",
                  es: 'Sí, porque la bombilla quedó apagada.',
                },
              },
              {
                id: 'non',
                text: {
                  fr: 'Non, la gomme est forcément conductrice.',
                  es: 'No, la goma es conductora con seguridad.',
                },
              },
            ],
            answer: 'pas-encore',
            hint: {
              fr: "Qu'est-ce qui a changé entre le premier test et le second ?",
              es: '¿Qué cambió entre la primera prueba y la segunda?',
            },
            explanation: {
              fr: "L'ampoule peut être restée éteinte à cause de la gomme ou à cause de la vieille pile. Lina doit refaire le test avec la même pile pour pouvoir conclure.",
              es: 'La bombilla pudo quedar apagada por la goma o por la pila vieja. Lina debe repetir la prueba con la misma pila para poder concluir.',
            },
          },
        },
      ],
    },
    {
      id: 'convertir-energie',
      title: {
        fr: "Suivre l'énergie de la pile à la lumière",
        es: 'Seguir la energía desde la pila hasta la luz',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Une pile neuve garde de l'énergie en réserve, sous forme chimique. Quand la boucle est fermée, la pile la transforme en énergie électrique. La lampe reçoit cette énergie électrique et la transforme à son tour en lumière et en chaleur.\n\nUn objet qui reçoit de l'énergie sous une forme et la fournit sous une autre est un **convertisseur d'énergie**.",
            es: 'Una pila nueva guarda energía de reserva, en forma química. Cuando el lazo está cerrado, la pila la transforma en energía eléctrica. La lámpara recibe esa energía eléctrica y la transforma a su vez en luz y en calor.\n\nUn objeto que recibe energía en una forma y la entrega en otra es un **convertidor de energía** (*convertisseur d’énergie*).',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Quelques convertisseurs',
            es: 'Algunos convertidores',
          },
          headers: [
            { fr: 'Convertisseur', es: 'Convertidor' },
            { fr: 'Énergie reçue', es: 'Energía recibida' },
            { fr: 'Énergie fournie', es: 'Energía entregada' },
          ],
          rows: [
            [
              { fr: 'Pile', es: 'Pila' },
              { fr: 'chimique', es: 'química' },
              { fr: 'électrique', es: 'eléctrica' },
            ],
            [
              { fr: 'Lampe', es: 'Lámpara' },
              { fr: 'électrique', es: 'eléctrica' },
              { fr: 'lumière et chaleur', es: 'luz y calor' },
            ],
            [
              { fr: 'Moteur', es: 'Motor' },
              { fr: 'électrique', es: 'eléctrica' },
              {
                fr: 'mouvement, et un peu de chaleur',
                es: 'movimiento, y un poco de calor',
              },
            ],
            [
              { fr: 'Haut-parleur', es: 'Altavoz' },
              { fr: 'électrique', es: 'eléctrica' },
              { fr: 'son', es: 'sonido' },
            ],
            [
              { fr: 'Panneau solaire', es: 'Panel solar' },
              { fr: 'lumière', es: 'luz' },
              { fr: 'électrique', es: 'eléctrica' },
            ],
            [
              { fr: 'Dynamo de vélo', es: 'Dínamo de bicicleta' },
              { fr: 'mouvement', es: 'movimiento' },
              { fr: 'électrique', es: 'eléctrica' },
            ],
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: "Assemble une chaîne d'énergie",
            es: 'Arma una cadena de energía',
          },
          lab: { id: 'energy-chain' },
          caption: {
            fr: "Pour chaque convertisseur, cherche l'énergie qui entre et celle qui sort.",
            es: 'Para cada convertidor, busca la energía que entra y la que sale.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: "L'énergie change de forme",
            es: 'La energía cambia de forma',
          },
          body: {
            fr: "L'énergie ne disparaît pas dans la lampe : elle change de forme. Une lampe qui chauffe beaucoup éclaire peu, car une grande part de l'énergie électrique part en chaleur. Une lampe à DEL reste tiède : une part bien plus grande de l'énergie devient de la lumière.",
            es: 'La energía no desaparece en la lámpara: cambia de forma. Una lámpara que se calienta mucho alumbra poco, porque gran parte de la energía eléctrica se va en calor. Una lámpara LED se mantiene tibia: una parte mucho mayor de la energía se vuelve luz.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: "D'autres composants servent à détecter. Un **capteur** réagit à une grandeur, comme la lumière, la température ou une pression, et il modifie le circuit.\n\nDans un réfrigérateur, un bouton-poussoir sent la porte s'ouvrir et ferme la boucle de la lampe. Sur beaucoup de lampadaires, un capteur de lumière allume la lampe quand la nuit tombe.",
            es: 'Otros componentes sirven para detectar. Un **sensor** (*capteur*) reacciona a una magnitud, como la luz, la temperatura o una presión, y modifica el circuito.\n\nEn un refrigerador, un pulsador siente que la puerta se abre y cierra el lazo de la lámpara. En muchos postes de alumbrado público, un sensor de luz enciende la lámpara cuando cae la noche.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-ventilateur',
            kind: 'choice',
            prompt: {
              fr: 'Quelle conversion réalise le moteur d’un ventilateur ?',
              es: '¿Qué conversión realiza el motor de un ventilador?',
            },
            options: [
              {
                id: 'a',
                text: {
                  fr: 'énergie électrique → mouvement',
                  es: 'energía eléctrica → movimiento',
                },
              },
              {
                id: 'b',
                text: {
                  fr: 'mouvement → énergie électrique',
                  es: 'movimiento → energía eléctrica',
                },
              },
              {
                id: 'c',
                text: {
                  fr: 'énergie chimique → énergie électrique',
                  es: 'energía química → energía eléctrica',
                },
              },
              {
                id: 'd',
                text: {
                  fr: 'énergie électrique → lumière',
                  es: 'energía eléctrica → luz',
                },
              },
            ],
            answer: 'a',
            hint: {
              fr: 'Que reçoit le ventilateur par son fil ? Que fait-il ensuite ?',
              es: '¿Qué recibe el ventilador por su cable? ¿Qué hace después?',
            },
            explanation: {
              fr: "Le moteur reçoit de l'énergie électrique et fait tourner les pales : il fournit du mouvement. La conversion inverse est celle d'une dynamo.",
              es: 'El motor recibe energía eléctrica y hace girar las aspas: entrega movimiento. La conversión inversa es la de un dínamo.',
            },
          },
        },
      ],
    },
    {
      id: 'securite',
      title: {
        fr: 'Distinguer la pile de la prise',
        es: 'Distinguir la pila del tomacorriente',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Une pile plate porte l'indication 4,5 V. Une prise de courant fournit 230 V en France et dans beaucoup de pays, environ 120 V dans d'autres, comme le Costa Rica ou le Canada.\n\nCe nombre se lit en **volts** (V). Plus il est grand, plus le générateur peut faire passer un courant fort, y compris à travers ton corps. Le nombre de volts d'une prise est environ 25 à 50 fois plus grand que celui d'une pile plate.",
            es: 'Una pila plana lleva la indicación 4,5 V. Un tomacorriente entrega 230 V en Francia y en muchos países, unos 120 V en otros, como Costa Rica o Canadá.\n\nEse número se lee en **voltios** (V). Cuanto más grande es, más fuerte es la corriente que el generador puede hacer pasar, incluso a través de tu cuerpo. El número de voltios de un tomacorriente es unas 25 a 50 veces mayor que el de una pila plana.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'Je fais mes expériences avec des piles, jamais avec une prise.',
              es: 'Hago mis experimentos con pilas, nunca con un tomacorriente.',
            },
            {
              fr: "Je ne touche pas un appareil branché avec les mains mouillées, et je n'en utilise pas près d'une baignoire ou d'un évier plein.",
              es: 'No toco un aparato enchufado con las manos mojadas, y no uso ninguno cerca de una bañera o de un fregadero lleno.',
            },
            {
              fr: "Je n'enfonce rien dans une prise et je ne touche pas un fil dénudé ou abîmé.",
              es: 'No meto nada en un tomacorriente y no toco un cable pelado o dañado.',
            },
            {
              fr: 'Je débranche en tenant la fiche, sans tirer sur le fil.',
              es: 'Desenchufo sujetando el enchufe, sin jalar del cable.',
            },
            {
              fr: "Je ne m'approche pas d'un fil électrique tombé à terre et je préviens un adulte.",
              es: 'No me acerco a un cable eléctrico caído en el suelo y aviso a un adulto.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Le court-circuit', es: 'El cortocircuito' },
          body: {
            fr: "Dans un **court-circuit**, le courant passe directement d'une borne à l'autre du générateur, sans traverser de lampe ni de moteur. Rien ne le freine : il devient très fort, les fils chauffent et peuvent provoquer un incendie.\n\nÀ la maison, le disjoncteur ou les fusibles coupent le courant quand cela arrive.",
            es: 'En un **cortocircuito** (*court-circuit*), la corriente pasa directamente de un borne al otro del generador, sin atravesar ninguna lámpara ni motor. Nada la frena: se vuelve muy fuerte, los cables se calientan y pueden provocar un incendio.\n\nEn casa, el disyuntor (*breaker*) o los fusibles cortan la corriente cuando eso sucede.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Pile et prises : le nombre de volts',
            es: 'Pila y tomacorrientes: el número de voltios',
          },
          visual: {
            kind: 'bars',
            unit: 'V',
            data: [
              {
                label: { fr: 'pile plate', es: 'pila plana' },
                value: 4.5,
              },
              {
                label: { fr: 'prise (Costa Rica)', es: 'toma (Costa Rica)' },
                value: 120,
              },
              {
                label: { fr: 'prise (France)', es: 'toma (Francia)' },
                value: 230,
              },
            ],
          },
          caption: {
            fr: 'La barre de la pile se voit à peine à côté de celles des prises.',
            es: 'La barra de la pila casi no se ve al lado de las de los tomacorrientes.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-court-circuit',
            kind: 'truefalse',
            prompt: {
              fr: "Avec une pile de 4,5 V, je peux relier les deux bornes par une bande d'aluminium pour voir ce qui se passe.",
              es: 'Con una pila de 4,5 V, puedo unir los dos bornes con una tira de aluminio para ver qué pasa.',
            },
            answer: false,
            hint: {
              fr: 'Le courant traverse-t-il une lampe ou un moteur dans ce montage ?',
              es: '¿La corriente atraviesa alguna lámpara o motor en ese montaje?',
            },
            explanation: {
              fr: "Faux. C'est un court-circuit : la bande et la pile chauffent, et la pile se vide très vite. Il faut toujours une lampe ou un moteur dans la boucle.",
              es: 'Falso. Es un cortocircuito: la tira y la pila se calientan, y la pila se descarga muy rápido. Siempre hace falta una lámpara o un motor en el lazo.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Le courant ne circule que dans une **boucle fermée** qui relie les deux bornes du générateur.',
      es: 'La corriente solo circula en un **lazo cerrado** que une los dos bornes del generador.',
    },
    {
      fr: 'Un **schéma** représente le circuit avec des symboles normalisés et des fils tracés à la règle.',
      es: 'Un **esquema** representa el circuito con símbolos normalizados y cables trazados con regla.',
    },
    {
      fr: "Un **conducteur** (métaux, graphite) laisse passer le courant. Un **isolant** (plastique, bois sec, verre) l'arrête.",
      es: 'Un **conductor** (metales, grafito) deja pasar la corriente. Un **aislante** (plástico, madera seca, vidrio) la detiene.',
    },
    {
      fr: "Un **convertisseur** reçoit de l'énergie sous une forme et la fournit sous une autre : la lampe transforme l'énergie électrique en lumière et en chaleur.",
      es: 'Un **convertidor** recibe energía en una forma y la entrega en otra: la lámpara transforma la energía eléctrica en luz y en calor.',
    },
    {
      fr: 'Les expériences se font avec des piles. On ne touche jamais au courant d’une prise et on évite le court-circuit.',
      es: 'Los experimentos se hacen con pilas. Nunca se toca la corriente de un tomacorriente y se evita el cortocircuito.',
    },
  ],
  terms: [
    {
      term: {
        fr: 'circuit électrique',
        es: 'circuit électrique (circuito eléctrico)',
      },
      definition: {
        fr: 'Une boucle de composants reliés par des fils, dans laquelle le courant peut circuler.',
        es: 'Un lazo de componentes unidos por cables, en el que la corriente puede circular.',
      },
    },
    {
      term: { fr: 'générateur', es: 'générateur (generador)' },
      definition: {
        fr: "Le composant qui fournit l'énergie au circuit : une pile, par exemple.",
        es: 'El componente que proporciona la energía al circuito: una pila, por ejemplo.',
      },
    },
    {
      term: { fr: 'schéma', es: 'schéma (esquema)' },
      definition: {
        fr: "Dessin simplifié d'un circuit, fait avec des symboles normalisés : les mêmes dans la plupart des pays.",
        es: 'Dibujo simplificado de un circuito, hecho con símbolos normalizados: los mismos en la mayoría de los países.',
      },
    },
    {
      term: { fr: 'conducteur', es: 'conducteur (conductor)' },
      definition: {
        fr: 'Matériau qui laisse passer le courant, comme le cuivre.',
        es: 'Material que deja pasar la corriente, como el cobre.',
      },
    },
    {
      term: { fr: 'isolant', es: 'isolant (aislante)' },
      definition: {
        fr: 'Matériau qui ne laisse pas passer le courant, comme le plastique.',
        es: 'Material que no deja pasar la corriente, como el plástico.',
      },
    },
    {
      term: {
        fr: "convertisseur d'énergie",
        es: 'convertisseur d’énergie (convertidor de energía)',
      },
      definition: {
        fr: "Objet qui reçoit de l'énergie sous une forme et la fournit sous une autre.",
        es: 'Objeto que recibe energía en una forma y la entrega en otra.',
      },
    },
    {
      term: { fr: 'capteur', es: 'capteur (sensor)' },
      definition: {
        fr: 'Composant qui détecte une grandeur (lumière, température, pression) et modifie le circuit.',
        es: 'Componente que detecta una magnitud (luz, temperatura, presión) y modifica el circuito.',
      },
    },
    {
      term: { fr: 'court-circuit', es: 'court-circuit (cortocircuito)' },
      definition: {
        fr: 'Les deux bornes du générateur reliées directement : le courant devient très fort et tout chauffe.',
        es: 'Los dos bornes del generador unidos directamente: la corriente se vuelve muy fuerte y todo se calienta.',
      },
    },
  ],
  practice: [
    {
      id: 'quel-montage',
      kind: 'choice',
      prompt: {
        fr: 'Dans quel montage la lampe brille-t-elle ?',
        es: '¿En qué montaje brilla la lámpara?',
      },
      options: [
        {
          id: 'aller-retour',
          text: {
            fr: 'Un fil va de la borne + à la lampe, un autre va de la lampe à la borne −.',
            es: 'Un cable va del borne + a la lámpara, otro va de la lámpara al borne −.',
          },
        },
        {
          id: 'aller',
          text: {
            fr: 'Un fil va de la borne + à la lampe ; rien ne revient à la pile.',
            es: 'Un cable va del borne + a la lámpara; nada regresa a la pila.',
          },
        },
        {
          id: 'meme-borne',
          text: {
            fr: 'Deux fils partent de la borne + et arrivent tous les deux à la lampe.',
            es: 'Dos cables salen del borne + y llegan los dos a la lámpara.',
          },
        },
      ],
      answer: 'aller-retour',
      hint: {
        fr: 'Cherche le montage où le chemin revient à la pile par l’autre borne.',
        es: 'Busca el montaje en el que el camino regresa a la pila por el otro borne.',
      },
      explanation: {
        fr: 'Le courant a besoin d’une boucle fermée qui passe par les deux bornes de la pile. Deux fils partant de la même borne ne forment pas une boucle.',
        es: 'La corriente necesita un lazo cerrado que pase por los dos bornes de la pila. Dos cables que salen del mismo borne no forman un lazo.',
      },
    },
    {
      id: 'symboles',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque composant à son symbole.',
        es: 'Une cada componente con su símbolo.',
      },
      pairs: [
        {
          id: 'pile',
          left: { fr: 'pile', es: 'pila' },
          right: {
            fr: 'deux traits parallèles, un long et un court',
            es: 'dos trazos paralelos, uno largo y uno corto',
          },
        },
        {
          id: 'lampe',
          left: { fr: 'lampe', es: 'lámpara' },
          right: {
            fr: 'un cercle avec une croix',
            es: 'un círculo con una cruz',
          },
        },
        {
          id: 'moteur',
          left: { fr: 'moteur', es: 'motor' },
          right: {
            fr: 'un cercle avec la lettre M',
            es: 'un círculo con la letra M',
          },
        },
        {
          id: 'interrupteur',
          left: { fr: 'interrupteur ouvert', es: 'interruptor abierto' },
          right: {
            fr: 'un trait levé entre deux points',
            es: 'un trazo levantado entre dos puntos',
          },
        },
      ],
      hint: {
        fr: 'La lettre M est la première du mot « moteur ».',
        es: 'La letra M es la primera de la palabra «motor».',
      },
      explanation: {
        fr: 'Ces symboles sont les mêmes dans la plupart des pays. Sur la pile, le trait long est la borne +. Un interrupteur ouvert montre un trait levé : la boucle est coupée.',
        es: 'Estos símbolos son los mismos en la mayoría de los países. En la pila, el trazo largo es el borne +. Un interruptor abierto muestra un trazo levantado: el lazo está cortado.',
      },
    },
    {
      id: 'conducteur-ou-isolant',
      kind: 'classify',
      prompt: {
        fr: 'Conducteur ou isolant ?',
        es: '¿Conductor o aislante?',
      },
      categories: [
        { id: 'conducteur', label: { fr: 'Conducteur', es: 'Conductor' } },
        { id: 'isolant', label: { fr: 'Isolant', es: 'Aislante' } },
      ],
      items: [
        {
          id: 'cle',
          text: { fr: 'clé en acier', es: 'llave de acero' },
          category: 'conducteur',
        },
        {
          id: 'cuivre',
          text: { fr: 'fil de cuivre', es: 'alambre de cobre' },
          category: 'conducteur',
        },
        {
          id: 'alu',
          text: { fr: "papier d'aluminium", es: 'papel de aluminio' },
          category: 'conducteur',
        },
        {
          id: 'mine',
          text: { fr: 'mine de crayon', es: 'mina de lápiz' },
          category: 'conducteur',
        },
        {
          id: 'regle',
          text: { fr: 'règle en plastique', es: 'regla de plástico' },
          category: 'isolant',
        },
        {
          id: 'elastique',
          text: { fr: 'élastique', es: 'liga de hule' },
          category: 'isolant',
        },
        {
          id: 'verre',
          text: { fr: 'verre à boire', es: 'vaso de vidrio' },
          category: 'isolant',
        },
        {
          id: 'bois',
          text: { fr: 'cuillère en bois sec', es: 'cuchara de madera seca' },
          category: 'isolant',
        },
      ],
      hint: {
        fr: 'Les métaux conduisent tous le courant. Un objet qui n’est pas en métal conduit aussi : lequel ?',
        es: 'Todos los metales conducen la corriente. Un objeto que no es de metal también conduce: ¿cuál?',
      },
      explanation: {
        fr: "L'acier, le cuivre et l'aluminium sont des métaux : ils conduisent. Le graphite de la mine conduit aussi. Le plastique, le caoutchouc, le verre et le bois sec sont des isolants.",
        es: 'El acero, el cobre y el aluminio son metales: conducen. El grafito de la mina también conduce. El plástico, el hule, el vidrio y la madera seca son aislantes.',
      },
    },
    {
      id: 'courant-use',
      kind: 'truefalse',
      prompt: {
        fr: 'Après la lampe, le courant est plus faible qu’avant, car la lampe en a utilisé une partie.',
        es: 'Después de la lámpara, la corriente es más débil que antes, porque la lámpara usó una parte.',
      },
      answer: false,
      hint: {
        fr: 'Demande-toi ce qui s’épuise vraiment quand une lampe de poche reste allumée.',
        es: 'Pregúntate qué se agota de verdad cuando una linterna queda encendida.',
      },
      explanation: {
        fr: "Faux. Le courant est le même dans toute la boucle. La lampe convertit de l'énergie, et c'est la réserve d'énergie de la pile qui diminue.",
        es: 'Falso. La corriente es la misma en todo el lazo. La lámpara convierte energía, y lo que disminuye es la reserva de energía de la pila.',
      },
    },
    {
      id: 'chaine-lampe',
      kind: 'cloze',
      prompt: {
        fr: "Complète la chaîne d'énergie d'une lampe de poche.",
        es: 'Completa la cadena de energía de una linterna.',
      },
      text: {
        fr: "La pile transforme de l'énergie {1} en énergie {2}. La lampe transforme l'énergie électrique en {3} et en chaleur.",
        es: 'La pila transforma energía {1} en energía {2}. La lámpara transforma la energía eléctrica en {3} y en calor.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'lumineuse', es: 'luminosa' },
            { fr: 'chimique', es: 'química' },
            { fr: 'de mouvement', es: 'de movimiento' },
          ],
          answer: 1,
        },
        {
          id: '2',
          options: [
            { fr: 'électrique', es: 'eléctrica' },
            { fr: 'sonore', es: 'sonora' },
          ],
          answer: 0,
        },
        {
          id: '3',
          options: [
            { fr: 'mouvement', es: 'movimiento' },
            { fr: 'son', es: 'sonido' },
            { fr: 'lumière', es: 'luz' },
          ],
          answer: 2,
        },
      ],
      hint: {
        fr: 'Pars de ce que la pile contient en réserve et finis par ce que tu vois.',
        es: 'Empieza por lo que la pila tiene guardado y termina por lo que ves.',
      },
      explanation: {
        fr: "La pile contient de l'énergie chimique et fournit de l'énergie électrique. La lampe la convertit en lumière, avec de la chaleur en plus.",
        es: 'La pila contiene energía química y entrega energía eléctrica. La lámpara la convierte en luz, con calor además.',
      },
    },
    {
      id: 'convertisseurs',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque objet à la conversion qu’il réalise.',
        es: 'Une cada objeto con la conversión que realiza.',
      },
      pairs: [
        {
          id: 'moteur',
          left: { fr: 'moteur', es: 'motor' },
          right: {
            fr: 'énergie électrique → mouvement',
            es: 'energía eléctrica → movimiento',
          },
        },
        {
          id: 'panneau',
          left: { fr: 'panneau solaire', es: 'panel solar' },
          right: {
            fr: 'lumière → énergie électrique',
            es: 'luz → energía eléctrica',
          },
        },
        {
          id: 'pile',
          left: { fr: 'pile', es: 'pila' },
          right: {
            fr: 'énergie chimique → énergie électrique',
            es: 'energía química → energía eléctrica',
          },
        },
        {
          id: 'haut-parleur',
          left: { fr: 'haut-parleur', es: 'altavoz' },
          right: {
            fr: 'énergie électrique → son',
            es: 'energía eléctrica → sonido',
          },
        },
        {
          id: 'dynamo',
          left: { fr: 'dynamo de vélo', es: 'dínamo de bicicleta' },
          right: {
            fr: 'mouvement → énergie électrique',
            es: 'movimiento → energía eléctrica',
          },
        },
      ],
      hint: {
        fr: 'Pour chaque objet, demande-toi ce qu’il reçoit, puis ce qu’il donne.',
        es: 'Para cada objeto, pregúntate qué recibe y luego qué entrega.',
      },
      explanation: {
        fr: 'Le moteur et la dynamo font des conversions inverses. Le panneau solaire reçoit de la lumière, la pile puise dans sa réserve chimique, le haut-parleur produit du son.',
        es: 'El motor y el dínamo hacen conversiones inversas. El panel solar recibe luz, la pila usa su reserva química, el altavoz produce sonido.',
      },
    },
    {
      id: 'lampe-solaire',
      kind: 'order',
      prompt: {
        fr: "Une lampe solaire de jardin se recharge le jour et éclaire la nuit. Range les étapes du trajet de l'énergie.",
        es: 'Una lámpara solar de jardín se recarga de día y alumbra de noche. Ordena las etapas del recorrido de la energía.',
      },
      layout: 'liste',
      items: [
        {
          id: 'soleil',
          text: {
            fr: 'Le panneau reçoit la lumière du Soleil.',
            es: 'El panel recibe la luz del Sol.',
          },
        },
        {
          id: 'electrique',
          text: {
            fr: 'Il la transforme en énergie électrique.',
            es: 'La transforma en energía eléctrica.',
          },
        },
        {
          id: 'batterie',
          text: {
            fr: 'La batterie la garde en réserve sous forme chimique.',
            es: 'La batería la guarda de reserva en forma química.',
          },
        },
        {
          id: 'lampe',
          text: {
            fr: 'La nuit, la lampe la transforme en lumière.',
            es: 'De noche, la lámpara la transforma en luz.',
          },
        },
      ],
      hint: {
        fr: 'Commence par la source, le Soleil, et finis par ce qui éclaire le jardin.',
        es: 'Empieza por la fuente, el Sol, y termina por lo que alumbra el jardín.',
      },
      explanation: {
        fr: "L'énergie change quatre fois de forme : lumière, électrique, chimique dans la batterie, puis de nouveau électrique et lumière la nuit.",
        es: 'La energía cambia cuatro veces de forma: luz, eléctrica, química en la batería, y luego otra vez eléctrica y luz por la noche.',
      },
    },
    {
      id: 'test-equitable',
      kind: 'choice',
      prompt: {
        fr: 'Tu veux comparer une cuillère en métal et une cuillère en bois avec ton testeur. Que dois-tu garder identique entre les deux tests ?',
        es: 'Quieres comparar una cuchara de metal y una cuchara de madera con tu probador. ¿Qué debes mantener igual entre las dos pruebas?',
      },
      options: [
        {
          id: 'tout',
          text: {
            fr: "La pile, l'ampoule et les bandes d'aluminium.",
            es: 'La pila, la bombilla y las tiras de aluminio.',
          },
        },
        {
          id: 'couleur',
          text: {
            fr: 'Seulement la taille des cuillères.',
            es: 'Solamente el tamaño de las cucharas.',
          },
        },
        {
          id: 'rien',
          text: {
            fr: 'Rien : seul le résultat compte.',
            es: 'Nada: solo cuenta el resultado.',
          },
        },
      ],
      answer: 'tout',
      hint: {
        fr: 'Une seule chose doit changer entre les deux tests. Laquelle ?',
        es: 'Una sola cosa debe cambiar entre las dos pruebas. ¿Cuál?',
      },
      explanation: {
        fr: "Seul l'objet testé change. Si la pile ou l'ampoule changeaient aussi, tu ne saurais pas d'où vient la différence.",
        es: 'Solo cambia el objeto probado. Si la pila o la bombilla también cambiaran, no sabrías de dónde viene la diferencia.',
      },
    },
    {
      id: 'gestes-dangereux',
      kind: 'multi',
      prompt: {
        fr: 'Quels gestes sont dangereux ?',
        es: '¿Qué acciones son peligrosas?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Utiliser un sèche-cheveux les pieds dans l’eau.',
            es: 'Usar una secadora de pelo con los pies en el agua.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Tester des matériaux avec une pile de 4,5 V.',
            es: 'Probar materiales con una pila de 4,5 V.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Enfoncer un trombone dans une prise.',
            es: 'Meter un clip en un tomacorriente.',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Toucher le fil dénudé d’une rallonge branchée.',
            es: 'Tocar el cable pelado de una extensión enchufada.',
          },
        },
        {
          id: 'e',
          text: {
            fr: 'Changer les piles d’une télécommande.',
            es: 'Cambiar las pilas de un control remoto.',
          },
        },
      ],
      answers: ['a', 'c', 'd'],
      hint: {
        fr: 'Repère les situations où le courant d’une prise peut atteindre le corps.',
        es: 'Busca las situaciones en que la corriente de un tomacorriente puede llegar al cuerpo.',
      },
      explanation: {
        fr: "Dans les trois cas dangereux, le courant d'une prise peut traverser le corps : par l'eau, par le trombone en métal, par le fil dénudé. Les piles ne présentent pas ce danger.",
        es: 'En los tres casos peligrosos, la corriente de un tomacorriente puede atravesar el cuerpo: por el agua, por el clip de metal, por el cable pelado. Las pilas no presentan ese peligro.',
      },
    },
    {
      id: 'couloir',
      kind: 'choice',
      prompt: {
        fr: 'Dans un couloir, la lumière s’allume toute seule quand quelqu’un passe. Quel composant le permet ?',
        es: 'En un pasillo, la luz se enciende sola cuando alguien pasa. ¿Qué componente lo permite?',
      },
      options: [
        {
          id: 'capteur',
          text: {
            fr: 'Un capteur qui détecte la présence d’une personne.',
            es: 'Un sensor que detecta la presencia de una persona.',
          },
        },
        {
          id: 'moteur',
          text: {
            fr: 'Un moteur caché dans le plafond.',
            es: 'Un motor escondido en el techo.',
          },
        },
        {
          id: 'isolant',
          text: {
            fr: 'Un isolant placé dans la boucle.',
            es: 'Un aislante colocado en el lazo.',
          },
        },
        {
          id: 'pile',
          text: { fr: 'Une pile plus neuve.', es: 'Una pila más nueva.' },
        },
      ],
      answer: 'capteur',
      hint: {
        fr: 'Quel composant réagit à ce qui se passe autour de lui ?',
        es: '¿Qué componente reacciona a lo que pasa a su alrededor?',
      },
      explanation: {
        fr: 'Un capteur de présence détecte la personne et ferme la boucle de la lampe, comme le ferait un interrupteur.',
        es: 'Un sensor de presencia detecta a la persona y cierra el lazo de la lámpara, como lo haría un interruptor.',
      },
    },
    {
      id: 'probleme-guirlande',
      kind: 'choice',
      prompt: {
        fr: 'La guirlande de Mateo a 20 petites lampes placées dans une seule boucle. Une lampe grille et toute la guirlande s’éteint. Pourquoi ?',
        es: 'La guirnalda de Mateo tiene 20 lamparitas colocadas en un solo lazo. Una se quema y toda la guirnalda se apaga. ¿Por qué?',
      },
      options: [
        {
          id: 'ouverte',
          text: {
            fr: 'La lampe grillée ouvre la boucle : le courant ne circule plus nulle part.',
            es: 'La lamparita quemada abre el lazo: la corriente deja de circular en todas partes.',
          },
        },
        {
          id: 'trop',
          text: {
            fr: 'Les 19 autres lampes ont reçu trop de courant.',
            es: 'Las otras 19 lamparitas recibieron demasiada corriente.',
          },
        },
        {
          id: 'apres',
          text: {
            fr: 'Seules les lampes placées après elle devraient s’éteindre : la guirlande est en panne.',
            es: 'Solo deberían apagarse las lamparitas que están después de ella: la guirnalda está dañada.',
          },
        },
      ],
      answer: 'ouverte',
      hint: {
        fr: 'Le filament grillé est coupé. Que devient la boucle ?',
        es: 'El filamento quemado está cortado. ¿Qué pasa con el lazo?',
      },
      explanation: {
        fr: 'Un filament grillé est un fil coupé. Dans une boucle unique, une seule coupure arrête le courant partout, avant comme après la lampe.',
        es: 'Un filamento quemado es un alambre cortado. En un lazo único, un solo corte detiene la corriente en todas partes, antes y después de la lamparita.',
      },
    },
    {
      id: 'probleme-deux-lampes',
      kind: 'choice',
      prompt: {
        fr: 'Samira compare deux lampes qui reçoivent la même énergie électrique. La première devient brûlante, la seconde reste tiède. Laquelle éclaire le mieux ?',
        es: 'Samira compara dos lámparas que reciben la misma energía eléctrica. La primera se pone muy caliente, la segunda se mantiene tibia. ¿Cuál alumbra mejor?',
      },
      options: [
        {
          id: 'tiede',
          text: {
            fr: 'La seconde : moins d’énergie part en chaleur, il en reste plus pour la lumière.',
            es: 'La segunda: se va menos energía en calor y queda más para la luz.',
          },
        },
        {
          id: 'chaude',
          text: {
            fr: 'La première : plus une lampe chauffe, plus elle éclaire.',
            es: 'La primera: cuanto más se calienta una lámpara, más alumbra.',
          },
        },
        {
          id: 'egal',
          text: {
            fr: 'Les deux éclairent forcément autant.',
            es: 'Las dos alumbran igual, sin duda.',
          },
        },
      ],
      answer: 'tiede',
      hint: {
        fr: 'L’énergie reçue se partage entre lumière et chaleur.',
        es: 'La energía recibida se reparte entre luz y calor.',
      },
      explanation: {
        fr: "L'énergie électrique reçue devient de la lumière et de la chaleur. Si la part de chaleur est petite, la part de lumière est grande : la lampe tiède éclaire mieux.",
        es: 'La energía eléctrica recibida se vuelve luz y calor. Si la parte de calor es pequeña, la parte de luz es grande: la lámpara tibia alumbra mejor.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-boucle',
      kind: 'choice',
      prompt: {
        fr: 'Que faut-il pour que le courant circule dans un circuit ?',
        es: '¿Qué hace falta para que la corriente circule en un circuito?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Une boucle fermée qui relie les deux bornes du générateur.',
            es: 'Un lazo cerrado que une los dos bornes del generador.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Un fil qui va de la pile à la lampe.',
            es: 'Un cable que va de la pila a la lámpara.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Un interrupteur ouvert.',
            es: 'Un interruptor abierto.',
          },
        },
        {
          id: 'd',
          text: { fr: 'Des fils très courts.', es: 'Cables muy cortos.' },
        },
      ],
      answer: 'a',
      explanation: {
        fr: "Le courant circule seulement si le chemin part d'une borne du générateur et revient à l'autre sans coupure.",
        es: 'La corriente circula solo si el camino sale de un borne del generador y regresa al otro sin cortes.',
      },
    },
    {
      id: 'quiz-trait-long',
      kind: 'choice',
      prompt: {
        fr: 'Sur le symbole de la pile, que représente le trait le plus long ?',
        es: 'En el símbolo de la pila, ¿qué representa el trazo más largo?',
      },
      options: [
        { id: 'a', text: { fr: 'La borne +', es: 'El borne +' } },
        { id: 'b', text: { fr: 'La borne −', es: 'El borne −' } },
        { id: 'c', text: { fr: 'Un fil', es: 'Un cable' } },
        {
          id: 'd',
          text: { fr: "L'interrupteur", es: 'El interruptor' },
        },
      ],
      answer: 'a',
      explanation: {
        fr: 'Le symbole de la pile a deux traits parallèles : le long est la borne +, le court la borne −.',
        es: 'El símbolo de la pila tiene dos trazos paralelos: el largo es el borne +, el corto el borne −.',
      },
    },
    {
      id: 'quiz-conducteurs',
      kind: 'multi',
      prompt: {
        fr: 'Quels objets laissent passer le courant ?',
        es: '¿Qué objetos dejan pasar la corriente?',
      },
      options: [
        {
          id: 'a',
          text: { fr: 'une pièce de monnaie', es: 'una moneda' },
        },
        { id: 'b', text: { fr: 'une gomme', es: 'una goma de borrar' } },
        {
          id: 'c',
          text: { fr: 'une mine de crayon', es: 'una mina de lápiz' },
        },
        {
          id: 'd',
          text: { fr: 'un peigne en plastique', es: 'un peine de plástico' },
        },
        {
          id: 'e',
          text: { fr: 'une fourchette en acier', es: 'un tenedor de acero' },
        },
      ],
      answers: ['a', 'c', 'e'],
      explanation: {
        fr: 'La pièce et la fourchette sont en métal, la mine est en graphite : ce sont des conducteurs. La gomme et le plastique du peigne sont des isolants.',
        es: 'La moneda y el tenedor son de metal, la mina es de grafito: son conductores. La goma y el plástico del peine son aislantes.',
      },
    },
    {
      id: 'quiz-meme-pile',
      kind: 'truefalse',
      prompt: {
        fr: 'Pour comparer deux matériaux avec un testeur, on peut changer de pile entre les deux tests.',
        es: 'Para comparar dos materiales con un probador, se puede cambiar de pila entre las dos pruebas.',
      },
      answer: false,
      explanation: {
        fr: "Faux. On ne change qu'une chose à la fois : le matériau. Avec une autre pile, on ne saurait pas ce qui explique un résultat différent.",
        es: 'Falso. Se cambia una sola cosa a la vez: el material. Con otra pila, no se sabría qué explica un resultado diferente.',
      },
    },
    {
      id: 'quiz-conversions',
      kind: 'cloze',
      prompt: {
        fr: 'Complète les conversions.',
        es: 'Completa las conversiones.',
      },
      text: {
        fr: "Un moteur transforme l'énergie {1} en {2}. Un panneau solaire transforme {3} en énergie électrique.",
        es: 'Un motor transforma la energía {1} en {2}. Un panel solar transforma {3} en energía eléctrica.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'chimique', es: 'química' },
            { fr: 'électrique', es: 'eléctrica' },
          ],
          answer: 1,
        },
        {
          id: '2',
          options: [
            { fr: 'mouvement', es: 'movimiento' },
            { fr: 'lumière', es: 'luz' },
            { fr: 'son', es: 'sonido' },
          ],
          answer: 0,
        },
        {
          id: '3',
          options: [
            { fr: 'le son', es: 'el sonido' },
            { fr: 'la lumière', es: 'la luz' },
          ],
          answer: 1,
        },
      ],
      explanation: {
        fr: "Le moteur reçoit de l'énergie électrique et fournit du mouvement. Le panneau solaire reçoit de la lumière et fournit de l'énergie électrique.",
        es: 'El motor recibe energía eléctrica y entrega movimiento. El panel solar recibe luz y entrega energía eléctrica.',
      },
    },
    {
      id: 'quiz-capteur',
      kind: 'choice',
      prompt: {
        fr: 'À quoi sert un capteur dans un circuit ?',
        es: '¿Para qué sirve un sensor en un circuito?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'À détecter une grandeur, comme la lumière, et à modifier le circuit.',
            es: 'A detectar una magnitud, como la luz, y a modificar el circuito.',
          },
        },
        {
          id: 'b',
          text: {
            fr: "À fournir l'énergie du circuit.",
            es: 'A proporcionar la energía del circuito.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'À protéger les doigts du courant.',
            es: 'A proteger los dedos de la corriente.',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'À garder le courant en réserve.',
            es: 'A guardar la corriente de reserva.',
          },
        },
      ],
      answer: 'a',
      explanation: {
        fr: "Un capteur réagit à la lumière, à la température ou à une pression. Fournir l'énergie est le rôle du générateur, protéger les doigts celui de l'isolant.",
        es: 'Un sensor reacciona a la luz, a la temperatura o a una presión. Proporcionar la energía es la función del generador, proteger los dedos la del aislante.',
      },
    },
    {
      id: 'quiz-court-circuit',
      kind: 'choice',
      prompt: {
        fr: "Qu'est-ce qu'un court-circuit ?",
        es: '¿Qué es un cortocircuito?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Les deux bornes du générateur reliées directement, sans lampe ni moteur.',
            es: 'Los dos bornes del generador unidos directamente, sin lámpara ni motor.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Un circuit dont les fils sont très courts.',
            es: 'Un circuito con cables muy cortos.',
          },
        },
        {
          id: 'c',
          text: {
            fr: "Un circuit dont l'interrupteur est ouvert.",
            es: 'Un circuito con el interruptor abierto.',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Un circuit dont la pile est vide.',
            es: 'Un circuito con la pila descargada.',
          },
        },
      ],
      answer: 'a',
      explanation: {
        fr: 'Le mot « court » ne parle pas de la longueur des fils. Le courant prend un chemin direct entre les bornes : il devient très fort et tout chauffe.',
        es: 'La palabra «corto» no habla de la longitud de los cables. La corriente toma un camino directo entre los bornes: se vuelve muy fuerte y todo se calienta.',
      },
    },
    {
      id: 'quiz-prise',
      kind: 'truefalse',
      prompt: {
        fr: 'On peut refaire l’expérience du testeur sur une prise de courant si un adulte regarde.',
        es: 'Se puede repetir el experimento del probador en un tomacorriente si un adulto mira.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. Une prise fournit 120 V ou 230 V : un courant mortel peut traverser le corps, adulte présent ou non. Les expériences se font avec des piles.',
        es: 'Falso. Un tomacorriente entrega 120 V o 230 V: una corriente mortal puede atravesar el cuerpo, haya o no un adulto presente. Los experimentos se hacen con pilas.',
      },
    },
  ],
  flashcards: [
    {
      id: 'condition',
      front: {
        fr: 'À quelle condition la lampe brille-t-elle ?',
        es: '¿Con qué condición brilla la lámpara?',
      },
      back: {
        fr: 'La boucle doit être fermée, de la borne + à la borne − de la pile.',
        es: 'El lazo debe estar cerrado, del borne + al borne − de la pila.',
      },
    },
    {
      id: 'symbole-lampe',
      front: {
        fr: 'Quel est le symbole de la lampe ? Et celui du moteur ?',
        es: '¿Cuál es el símbolo de la lámpara? ¿Y el del motor?',
      },
      back: {
        fr: 'Lampe : un cercle avec une croix. Moteur : un cercle avec un M.',
        es: 'Lámpara: un círculo con una cruz. Motor: un círculo con una M.',
      },
    },
    {
      id: 'cuivre-plastique',
      front: {
        fr: 'Cuivre, plastique, graphite : conducteur ou isolant ?',
        es: 'Cobre, plástico, grafito: ¿conductor o aislante?',
      },
      back: {
        fr: 'Cuivre et graphite : conducteurs. Plastique : isolant.',
        es: 'Cobre y grafito: conductores. Plástico: aislante.',
      },
    },
    {
      id: 'convertisseur',
      front: {
        fr: "Qu'est-ce qu'un convertisseur d'énergie ?",
        es: '¿Qué es un convertidor de energía?',
      },
      back: {
        fr: "Un objet qui reçoit de l'énergie sous une forme et la fournit sous une autre.",
        es: 'Un objeto que recibe energía en una forma y la entrega en otra.',
      },
    },
    {
      id: 'conversion-pile',
      front: {
        fr: 'Quelle conversion réalise une pile ?',
        es: '¿Qué conversión realiza una pila?',
      },
      back: {
        fr: 'Énergie chimique → énergie électrique.',
        es: 'Energía química → energía eléctrica.',
      },
    },
    {
      id: 'court-circuit',
      front: {
        fr: "Qu'est-ce qu'un court-circuit ?",
        es: '¿Qué es un cortocircuito?',
      },
      back: {
        fr: 'Les deux bornes reliées directement : le courant est très fort, les fils chauffent.',
        es: 'Los dos bornes unidos directamente: la corriente es muy fuerte, los cables se calientan.',
      },
    },
    {
      id: 'jamais-prise',
      front: {
        fr: 'Pourquoi ne fait-on jamais d’expérience sur une prise ?',
        es: '¿Por qué nunca se hacen experimentos en un tomacorriente?',
      },
      back: {
        fr: 'Une prise fournit 120 V ou 230 V : le courant peut tuer. Une pile plate ne fournit que 4,5 V.',
        es: 'Un tomacorriente entrega 120 V o 230 V: la corriente puede matar. Una pila plana solo entrega 4,5 V.',
      },
    },
  ],
}
