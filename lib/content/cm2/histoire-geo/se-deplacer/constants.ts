import type { Lesson } from '@/lib/content/schema'

export const CM2_HISTOIRE_GEO_SE_DEPLACER: Lesson = {
  slug: 'se-deplacer',
  title: {
    fr: 'Comparer les façons de se déplacer, près de chez soi et dans le monde',
    es: 'Comparar las maneras de desplazarse, cerca de casa y en el mundo',
  },
  summary: {
    fr: 'Tu compares des trajets à pied, en bus, en train ou en avion. Tu vois comment les réseaux relient les lieux, qui peut les utiliser et ce que ces trajets coûtent à la planète.',
    es: 'Comparas trayectos a pie, en bus, en tren o en avión. Ves cómo las redes unen los lugares, quién puede usarlas y lo que esos trayectos le cuestan al planeta.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais nommer les modes de transport d’un trajet et dire de quoi est fait un réseau.',
      es: 'Sé nombrar los modos de transporte de un trayecto y decir de qué está hecha una red.',
    },
    {
      fr: 'Je sais choisir un mode de transport selon la distance, le temps et le coût.',
      es: 'Sé elegir un modo de transporte según la distancia, el tiempo y el costo.',
    },
    {
      fr: 'Je sais expliquer pourquoi tous les habitants n’ont pas le même accès aux transports.',
      es: 'Sé explicar por qué no todos los habitantes tienen el mismo acceso al transporte.',
    },
    {
      fr: 'Je sais citer des façons de se déplacer qui polluent moins.',
      es: 'Sé citar maneras de desplazarse que contaminan menos.',
    },
  ],
  programme: ['cycle3-2023'],
  sections: [
    {
      id: 'trajets-quotidiens',
      title: {
        fr: 'Les trajets de tous les jours',
        es: 'Los trayectos de todos los días',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Pense à ta semaine. Tu vas peut-être au marché à pied, à l'entraînement en bus et chez tes grands-parents en voiture. Chacun de ces trajets est un **déplacement** : on quitte un lieu pour en rejoindre un autre.\n\nLa marche, le vélo, le bus, le train, la voiture, le bateau et l'avion sont des **modes de transport**. On choisit l'un ou l'autre selon la distance, le temps, le prix et ce qui existe près de chez soi.",
            es: 'Piensa en tu semana. Quizá vas al mercado a pie, al entrenamiento en bus y a casa de tus abuelos en carro. Cada uno de esos trayectos es un **desplazamiento** (*déplacement*): se sale de un lugar para llegar a otro.\n\nCaminar, la bicicleta, el bus, el tren, el carro, el barco y el avión son **modos de transporte** (*modes de transport*). Se elige uno u otro según la distancia, el tiempo, el precio y lo que existe cerca de casa.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Quatre enfants, quatre trajets vers l’école (portraits inventés, lieux réels)',
            es: 'Cuatro niños, cuatro trayectos a la escuela (retratos inventados, lugares reales)',
          },
          headers: [
            { fr: 'Enfant et lieu', es: 'Niño y lugar' },
            { fr: 'Mode de transport', es: 'Modo de transporte' },
            { fr: 'Pourquoi ce choix', es: 'Por qué lo elige' },
          ],
          rows: [
            [
              {
                fr: 'Jeanne, centre de Lyon (France)',
                es: 'Jeanne, centro de Lyon (Francia)',
              },
              { fr: 'Tramway, puis marche', es: 'Tranvía y luego a pie' },
              {
                fr: 'Un tramway passe toutes les quelques minutes.',
                es: 'Pasa un tranvía cada pocos minutos.',
              },
            ],
            [
              {
                fr: 'Malo, village de Bretagne (France)',
                es: 'Malo, pueblo de Bretaña (Francia)',
              },
              { fr: 'Car scolaire', es: 'Bus escolar' },
              {
                fr: 'L’école est à 8 km et aucune autre ligne ne passe.',
                es: 'La escuela está a 8 km y no pasa ninguna otra línea.',
              },
            ],
            [
              {
                fr: 'Valeria, San José (Costa Rica)',
                es: 'Valeria, San José (Costa Rica)',
              },
              { fr: 'Bus', es: 'Bus' },
              {
                fr: 'Les lignes sont nombreuses, mais les embouteillages allongent le trajet.',
                es: 'Hay muchas líneas, pero los embotellamientos alargan el trayecto.',
              },
            ],
            [
              {
                fr: 'Ana, quartier en pente de Medellín (Colombie)',
                es: 'Ana, barrio en ladera de Medellín (Colombia)',
              },
              {
                fr: 'Télécabine, puis métro',
                es: 'Teleférico y luego metro',
              },
              {
                fr: 'Les cabines passent au-dessus des pentes, là où un bus peine à monter.',
                es: 'Las cabinas pasan por encima de las laderas, donde a un bus le cuesta subir.',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Quand le fleuve sert de route',
            es: 'Cuando el río sirve de carretera',
          },
          body: {
            fr: "En Amazonie, beaucoup de villages n'ont aucune route. Les habitants vont au marché, à l'école ou chez le médecin en bateau, sur les fleuves.",
            es: 'En la Amazonía, muchos pueblos no tienen ninguna carretera. Los habitantes van al mercado, a la escuela o al médico en barco, por los ríos.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-temps-distance',
            kind: 'choice',
            prompt: {
              fr: 'Aux heures de pointe, Valeria met 50 minutes en bus pour faire 6 km. Que montre son trajet ?',
              es: 'En las horas pico, Valeria tarda 50 minutos en bus para recorrer 6 km. ¿Qué muestra su trayecto?',
            },
            options: [
              {
                id: 'temps',
                text: {
                  fr: 'Le temps d’un trajet ne dépend pas seulement de la distance.',
                  es: 'El tiempo de un trayecto no depende solo de la distancia.',
                },
              },
              {
                id: 'lent',
                text: {
                  fr: 'Le bus est toujours le mode de transport le plus lent.',
                  es: 'El bus siempre es el modo de transporte más lento.',
                },
              },
              {
                id: 'loin',
                text: {
                  fr: 'Six kilomètres, c’est une très longue distance.',
                  es: 'Seis kilómetros son una distancia muy larga.',
                },
              },
            ],
            answer: 'temps',
            hint: {
              fr: 'Qu’est-ce qui ralentit le bus de Valeria ?',
              es: '¿Qué frena el bus de Valeria?',
            },
            explanation: {
              fr: 'Les embouteillages ralentissent le bus. Sur une route dégagée, le même bus ferait 6 km en un quart d’heure environ.',
              es: 'Los embotellamientos frenan el bus. Con la calle despejada, el mismo bus recorrería 6 km en un cuarto de hora más o menos.',
            },
          },
        },
      ],
    },
    {
      id: 'reseaux',
      title: {
        fr: 'Des réseaux pour relier les lieux',
        es: 'Redes para unir los lugares',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Un bus a besoin de routes et d'arrêts. Un train a besoin de voies ferrées et de gares. Un avion a besoin d'aéroports. Ces équipements construits pour circuler sont des **infrastructures**.\n\nReliées entre elles, les lignes forment un **réseau de transport**. Il ressemble à une toile d'araignée. Les fils sont les lignes. Les nœuds sont les gares, les ports et les aéroports, où l'on change de direction ou de mode de transport.",
            es: 'Un bus necesita calles y paradas. Un tren necesita vías y estaciones. Un avión necesita aeropuertos. Esas obras construidas para circular son **infraestructuras** (*infrastructures*).\n\nUnidas entre sí, las líneas forman una **red de transporte** (*réseau de transport*). Se parece a una telaraña. Los hilos son las líneas. Los nudos son las estaciones, los puertos y los aeropuertos, donde se cambia de dirección o de modo de transporte.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les lignes et les nœuds de quelques réseaux',
            es: 'Las líneas y los nudos de algunas redes',
          },
          headers: [
            { fr: 'Mode de transport', es: 'Modo de transporte' },
            { fr: 'Lignes', es: 'Líneas' },
            { fr: 'Nœuds', es: 'Nudos' },
          ],
          rows: [
            [
              { fr: 'Train', es: 'Tren' },
              { fr: 'Voies ferrées', es: 'Vías férreas' },
              { fr: 'Gares', es: 'Estaciones' },
            ],
            [
              { fr: 'Voiture, bus, camion', es: 'Carro, bus, camión' },
              { fr: 'Routes et autoroutes', es: 'Carreteras y autopistas' },
              {
                fr: 'Carrefours, gares routières',
                es: 'Cruces, terminales de buses',
              },
            ],
            [
              { fr: 'Avion', es: 'Avión' },
              { fr: 'Lignes aériennes', es: 'Rutas aéreas' },
              { fr: 'Aéroports', es: 'Aeropuertos' },
            ],
            [
              { fr: 'Bateau', es: 'Barco' },
              {
                fr: 'Fleuves, canaux, routes maritimes',
                es: 'Ríos, canales, rutas marítimas',
              },
              { fr: 'Ports', es: 'Puertos' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: "En France, la plupart des lignes de train à grande vitesse (le **TGV**) et des grandes autoroutes partent de Paris, comme les rayons d'une roue. Les géographes parlent d'un réseau **en étoile**.\n\nAller de Paris à Lyon, Marseille, Bordeaux ou Lille est rapide. Relier deux villes sans passer par Paris, par exemple Bordeaux et Lyon, prend souvent plus de temps.",
            es: 'En Francia, la mayoría de las líneas de tren de alta velocidad (el **TGV**) y de las grandes autopistas salen de París, como los rayos de una rueda. Los geógrafos hablan de una red **en estrella** (*en étoile*).\n\nIr de París a Lyon, Marsella, Burdeos o Lille es rápido. Unir dos ciudades sin pasar por París, por ejemplo Burdeos y Lyon, suele tomar más tiempo.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Repère les grandes villes de France',
            es: 'Ubica las grandes ciudades de Francia',
          },
          lab: { id: 'france-map', layer: 'villes', mode: 'explorer' },
          caption: {
            fr: 'Cherche Paris, puis Lyon, Marseille, Bordeaux et Lille. Imagine une ligne de train qui part de Paris vers chacune : tu dessines une étoile.',
            es: 'Busca París y luego Lyon, Marsella, Burdeos y Lille. Imagina una línea de tren que sale de París hacia cada una: dibujas una estrella.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: { fr: 'À 320 km/h', es: 'A 320 km/h' },
          body: {
            fr: 'Sur ses lignes spéciales, le TGV roule jusqu’à 320 km/h. Paris et Lyon sont séparées par environ 460 km de route. En TGV, le trajet dure à peu près 2 heures.',
            es: 'En sus líneas especiales, el TGV circula hasta a 320 km/h. Entre París y Lyon hay unos 460 km de carretera. En TGV, el trayecto dura más o menos 2 horas.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-noeud',
            kind: 'choice',
            prompt: {
              fr: 'Dans un réseau de transport, qu’est-ce qu’une gare ?',
              es: 'En una red de transporte, ¿qué es una estación de tren?',
            },
            options: [
              {
                id: 'noeud',
                text: {
                  fr: 'Un nœud : plusieurs lignes s’y rejoignent.',
                  es: 'Un nudo: allí se juntan varias líneas.',
                },
              },
              {
                id: 'ligne',
                text: {
                  fr: 'Une ligne : elle relie deux villes.',
                  es: 'Una línea: une dos ciudades.',
                },
              },
              {
                id: 'mode',
                text: {
                  fr: 'Un mode de transport.',
                  es: 'Un modo de transporte.',
                },
              },
            ],
            answer: 'noeud',
            hint: {
              fr: 'Pense à la toile d’araignée : où les fils se croisent-ils ?',
              es: 'Piensa en la telaraña: ¿dónde se cruzan los hilos?',
            },
            explanation: {
              fr: 'Dans une gare, on monte, on descend et on change de train. C’est un nœud du réseau. La ligne, c’est la voie ferrée ; le mode de transport, c’est le train.',
              es: 'En una estación se sube, se baja y se cambia de tren. Es un nudo de la red. La línea es la vía férrea; el modo de transporte es el tren.',
            },
          },
        },
      ],
    },
    {
      id: 'de-ville-en-ville',
      title: {
        fr: 'De ville en ville : la distance, le temps, le coût',
        es: 'De ciudad en ciudad: la distancia, el tiempo, el costo',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Pour un long trajet, trois questions aident à choisir. Quelle distance faut-il parcourir ? Combien de temps a-t-on ? Quel prix peut-on payer ? La réponse change avec le nombre de voyageurs et de bagages.',
            es: 'Para un trayecto largo, tres preguntas ayudan a elegir. ¿Qué distancia hay que recorrer? ¿Cuánto tiempo se tiene? ¿Qué precio se puede pagar? La respuesta cambia con el número de viajeros y de maletas.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Aller de Paris à Lyon : comparer trois solutions',
            es: 'Ir de París a Lyon: comparar tres soluciones',
          },
          steps: [
            {
              text: {
                fr: '**En voiture** : environ 460 km d’autoroute, soit à peu près 4 h 30. On paie le carburant et le **péage**, la somme demandée pour rouler sur l’autoroute. Ce prix se partage entre les passagers.',
                es: '**En carro**: unos 460 km de autopista, es decir, más o menos 4 h 30. Se paga el combustible y el **peaje** (*péage*), la suma que se cobra por circular en la autopista. Ese precio se reparte entre los pasajeros.',
              },
            },
            {
              text: {
                fr: '**En TGV** : environ 2 heures de gare à gare. Chaque voyageur paie son billet. Le prix change selon le jour du voyage et la date d’achat.',
                es: '**En TGV**: unas 2 horas de estación a estación. Cada viajero paga su boleto. El precio cambia según el día del viaje y la fecha de compra.',
              },
            },
            {
              text: {
                fr: '**En autocar** : environ 6 heures. Le billet est souvent le moins cher, et le trajet le plus long.',
                es: '**En autobús de larga distancia**: unas 6 horas. El boleto suele ser el más barato y el trayecto, el más largo.',
              },
            },
            {
              text: {
                fr: 'Une personne seule et pressée prendra souvent le train. Une famille de cinq avec des valises comparera le prix total avant de décider.',
                es: 'Una persona sola y con prisa tomará a menudo el tren. Una familia de cinco con maletas comparará el precio total antes de decidir.',
              },
              visual: {
                kind: 'bars',
                unit: 'h',
                data: [
                  { label: 'TGV', value: 2 },
                  { label: { fr: 'Voiture', es: 'Carro' }, value: 4.5 },
                  { label: { fr: 'Autocar', es: 'Autobús' }, value: 6 },
                ],
              },
            },
          ],
        },
        {
          kind: 'text',
          body: {
            fr: "En Europe, le train relie beaucoup de grandes villes. Entre Paris et Londres, il passe sous la mer par le **tunnel sous la Manche**, ouvert en 1994.\n\nD'un continent à l'autre, l'avion est le plus rapide. Entre San José, au Costa Rica, et Paris, il y a environ 9 000 km. Un vol sans escale dure à peu près 11 heures. En bateau, traverser l'océan Atlantique prend plusieurs jours.",
            es: 'En Europa, el tren une muchas grandes ciudades. Entre París y Londres pasa por debajo del mar, por el **túnel del canal de la Mancha**, abierto en 1994.\n\nDe un continente a otro, el avión es lo más rápido. Entre San José (Costa Rica) y París hay unos 9 000 km. Un vuelo sin escala dura más o menos 11 horas. En barco, cruzar el océano Atlántico toma varios días.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Suis un voyage sur la carte du monde',
            es: 'Sigue un viaje en el mapa del mundo',
          },
          lab: { id: 'world-map', mode: 'explorer' },
          caption: {
            fr: 'Repère l’Europe, l’Amérique et l’océan Atlantique. Suis du doigt le trajet d’un avion entre San José et Paris.',
            es: 'Ubica Europa, América y el océano Atlántico. Sigue con el dedo el trayecto de un avión entre San José y París.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-prix-partage',
            kind: 'choice',
            prompt: {
              fr: 'Pourquoi une famille de cinq peut-elle payer moins cher en voiture qu’en train ?',
              es: '¿Por qué una familia de cinco puede pagar menos en carro que en tren?',
            },
            options: [
              {
                id: 'partage',
                text: {
                  fr: 'Le carburant et le péage se paient une fois ; les billets de train se paient cinq fois.',
                  es: 'El combustible y el peaje se pagan una vez; los boletos de tren se pagan cinco veces.',
                },
              },
              {
                id: 'vitesse',
                text: {
                  fr: 'La voiture roule plus vite que le TGV.',
                  es: 'El carro va más rápido que el TGV.',
                },
              },
              {
                id: 'gratuit',
                text: {
                  fr: 'Rouler sur l’autoroute est gratuit.',
                  es: 'Circular por la autopista es gratis.',
                },
              },
            ],
            answer: 'partage',
            hint: {
              fr: 'Compte combien de fois on paie dans chaque cas.',
              es: 'Cuenta cuántas veces se paga en cada caso.',
            },
            explanation: {
              fr: 'En voiture, le coût du trajet est le même pour une personne ou pour cinq. En train, il faut un billet par voyageur.',
              es: 'En carro, el costo del trayecto es el mismo para una persona o para cinco. En tren, hace falta un boleto por viajero.',
            },
          },
        },
      ],
    },
    {
      id: 'acces-inegal',
      title: {
        fr: 'Tout le monde ne se déplace pas aussi facilement',
        es: 'No todos se desplazan con la misma facilidad',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Dans une grande ville, un métro passe toutes les quelques minutes. Dans un village, le bus passe parfois deux fois par jour, ou jamais. Sans voiture, aller chez le médecin ou au travail devient compliqué.\n\nL'accès aux transports est **inégal**. Il dépend du lieu où l'on habite, de l'argent, de l'âge et de la santé.",
            es: 'En una gran ciudad, pasa un metro cada pocos minutos. En un pueblo, el bus pasa a veces dos veces al día, o nunca. Sin carro, ir al médico o al trabajo se vuelve complicado.\n\nEl acceso al transporte es **desigual** (*inégal*). Depende del lugar donde se vive, del dinero, de la edad y de la salud.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Deux habitants, deux situations',
            es: 'Dos habitantes, dos situaciones',
          },
          headers: [
            { fr: 'Question', es: 'Pregunta' },
            { fr: 'Dans une grande ville', es: 'En una gran ciudad' },
            { fr: 'Dans un village isolé', es: 'En un pueblo aislado' },
          ],
          rows: [
            [
              { fr: 'Transports en commun', es: 'Transporte público' },
              {
                fr: 'Métro, tramway et bus fréquents',
                es: 'Metro, tranvía y buses frecuentes',
              },
              { fr: 'Peu de lignes, ou aucune', es: 'Pocas líneas o ninguna' },
            ],
            [
              { fr: 'Gare la plus proche', es: 'Estación más cercana' },
              { fr: 'À quelques minutes', es: 'A pocos minutos' },
              {
                fr: 'Parfois à plus d’une heure',
                es: 'A veces a más de una hora',
              },
            ],
            [
              { fr: 'Sans voiture', es: 'Sin carro' },
              {
                fr: 'On se déplace quand même.',
                es: 'Igual se puede ir a todas partes.',
              },
              {
                fr: 'On dépend d’un voisin ou de la famille.',
                es: 'Se depende de un vecino o de la familia.',
              },
            ],
          ],
        },
        {
          kind: 'list',
          items: [
            {
              fr: '**Le lieu** : un lieu difficile à atteindre est dit **enclavé**. En Guyane, un territoire français d’Amérique du Sud, aucune route ne mène à certaines communes. On y va en pirogue ou en avion.',
              es: '**El lugar**: de un lugar difícil de alcanzar se dice que está **aislado** (*enclavé*). En la Guayana Francesa, un territorio francés de América del Sur, ninguna carretera llega a ciertos municipios. Se va en canoa o en avión.',
            },
            {
              fr: '**L’argent** : un billet d’avion, une voiture ou un abonnement de train coûtent cher. Beaucoup de familles dans le monde ne peuvent pas les payer.',
              es: '**El dinero**: un boleto de avión, un carro o un abono de tren cuestan caro. Muchas familias en el mundo no pueden pagarlos.',
            },
            {
              fr: '**Le corps** : une personne en fauteuil roulant ne monte pas dans un bus sans rampe. Elle n’entre pas dans une station sans ascenseur.',
              es: '**El cuerpo**: una persona en silla de ruedas no sube a un bus sin rampa. No entra a una estación sin ascensor.',
            },
            {
              fr: '**La saison** : dans des régions tropicales, des pistes en terre deviennent impraticables pendant la saison des pluies.',
              es: '**La temporada**: en regiones tropicales, hay caminos de tierra que se vuelven intransitables durante la temporada de lluvias.',
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-enclave',
            kind: 'choice',
            prompt: {
              fr: 'Quel mot désigne un lieu difficile à atteindre, faute de routes ou de lignes de transport ?',
              es: '¿Qué palabra francesa designa un lugar difícil de alcanzar por falta de carreteras o de líneas de transporte?',
            },
            options: [
              { id: 'enclave', text: 'enclavé' },
              { id: 'connecte', text: 'connecté' },
              { id: 'urbain', text: 'urbain' },
              { id: 'pieton', text: 'piéton' },
            ],
            answer: 'enclave',
            hint: {
              fr: 'Ce mot vient d’un mot latin qui veut dire « clé » : pense à un lieu fermé à clé.',
              es: 'Esta palabra viene de una palabra latina que significa «llave»: piensa en un lugar cerrado con llave.',
            },
            explanation: {
              fr: 'Un lieu enclavé est mal relié aux autres. Ses habitants mettent plus de temps et dépensent plus pour se déplacer.',
              es: 'Un lugar *enclavé* (aislado) está mal comunicado con los demás. Sus habitantes tardan más y gastan más para desplazarse.',
            },
          },
        },
      ],
    },
    {
      id: 'polluer-moins',
      title: {
        fr: 'Se déplacer en polluant moins',
        es: 'Desplazarse contaminando menos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Les moteurs des voitures, des camions, des bateaux et des avions brûlent du carburant tiré du pétrole. Cette combustion rejette des gaz qui salissent l'air des villes. Elle rejette aussi du **dioxyde de carbone (CO2)**, un **gaz à effet de serre** : il retient la chaleur autour de la Terre et réchauffe le climat.\n\nEn France, les transports sont le secteur qui rejette le plus de gaz à effet de serre. Leur part est proche d'un tiers du total et varie un peu d'une année à l'autre.",
            es: 'Los motores de los carros, los camiones, los barcos y los aviones queman combustible sacado del petróleo. Esa combustión expulsa gases que ensucian el aire de las ciudades. También expulsa **dióxido de carbono (CO2)**, un **gas de efecto invernadero** (*gaz à effet de serre*): retiene el calor alrededor de la Tierra y calienta el clima.\n\nEn Francia, el transporte es el sector que expulsa más gases de efecto invernadero. Su parte se acerca a un tercio del total y varía un poco de un año a otro.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Le même trajet, pas la même pollution',
            es: 'El mismo trayecto, distinta contaminación',
          },
          body: {
            fr: 'En France, pour un même trajet, une personne seule dans une voiture ou dans un avion rejette beaucoup plus de CO2 qu’un voyageur en train. La marche et le vélo n’en rejettent pas.',
            es: 'En Francia, para un mismo trayecto, una persona sola en un carro o en un avión expulsa mucho más CO2 que un viajero en tren. Caminar y pedalear no expulsan nada.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: '**Les mobilités douces** : marcher ou pédaler. Les villes tracent des **pistes cyclables** et ferment des rues aux voitures.',
              es: '**La movilidad suave** (*mobilités douces*): caminar o pedalear. Las ciudades trazan **ciclovías** (*pistes cyclables*) y cierran calles a los carros.',
            },
            {
              fr: '**Les transports en commun** : un bus plein remplace des dizaines de voitures.',
              es: '**El transporte público** (*transports en commun*): un bus lleno reemplaza a decenas de carros.',
            },
            {
              fr: '**Le covoiturage** : plusieurs personnes partagent la même voiture pour un trajet.',
              es: '**El viaje compartido** (*covoiturage*): varias personas comparten el mismo carro para un trayecto.',
            },
            {
              fr: '**Les moteurs électriques** : ils ne rejettent pas de gaz là où ils roulent. Il faut pourtant produire l’électricité et fabriquer les batteries.',
              es: '**Los motores eléctricos**: no expulsan gases por donde circulan. Aun así, hay que producir la electricidad y fabricar las baterías.',
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Lis l’enquête d’une classe',
            es: 'Lee la encuesta de una clase',
          },
          lab: {
            id: 'bar-chart',
            title: {
              fr: 'Comment les 26 élèves d’une classe viennent à l’école (enquête inventée)',
              es: 'Cómo llegan a la escuela los 26 alumnos de una clase (encuesta inventada)',
            },
            unit: { fr: 'élèves', es: 'alumnos' },
            data: [
              { label: { fr: 'À pied', es: 'A pie' }, value: 9 },
              { label: { fr: 'À vélo', es: 'En bicicleta' }, value: 4 },
              { label: { fr: 'En bus', es: 'En bus' }, value: 6 },
              { label: { fr: 'En voiture', es: 'En carro' }, value: 7 },
            ],
          },
          caption: {
            fr: 'Combien d’élèves viennent sans moteur ? Que pourrait proposer la classe aux sept élèves qui viennent en voiture ?',
            es: '¿Cuántos alumnos llegan sin motor? ¿Qué podría proponer la clase a los siete alumnos que llegan en carro?',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-electrique',
            kind: 'truefalse',
            prompt: {
              fr: 'Une voiture électrique ne pollue pas du tout.',
              es: 'Un carro eléctrico no contamina en absoluto.',
            },
            answer: false,
            hint: {
              fr: 'D’où viennent l’électricité et la batterie ?',
              es: '¿De dónde vienen la electricidad y la batería?',
            },
            explanation: {
              fr: 'Faux. Elle ne rejette pas de gaz en roulant, mais il faut fabriquer la voiture et sa batterie, puis produire l’électricité. Elle prend aussi autant de place qu’une autre voiture.',
              es: 'Falso. No expulsa gases al circular, pero hay que fabricar el carro y su batería, y luego producir la electricidad. Además ocupa tanto espacio como cualquier otro carro.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Un **réseau de transport** est fait de lignes et de nœuds (gares, ports, aéroports) qui relient les lieux.',
      es: 'Una **red de transporte** está hecha de líneas y de nudos (estaciones, puertos, aeropuertos) que unen los lugares.',
    },
    {
      fr: 'On choisit un mode de transport selon la **distance**, le **temps**, le **coût** et ce qui existe près de chez soi.',
      es: 'Se elige un modo de transporte según la **distancia**, el **tiempo**, el **costo** y lo que existe cerca de casa.',
    },
    {
      fr: 'L’accès aux transports est **inégal** : il dépend du lieu, de l’argent, de l’âge et de la santé.',
      es: 'El acceso al transporte es **desigual**: depende del lugar, del dinero, de la edad y de la salud.',
    },
    {
      fr: 'Marcher, pédaler, prendre les transports en commun ou partager une voiture rejette moins de CO2 que rouler seul ou prendre l’avion.',
      es: 'Caminar, pedalear, usar el transporte público o compartir un carro expulsa menos CO2 que ir solo en carro o tomar el avión.',
    },
  ],
  terms: [
    {
      term: {
        fr: 'mode de transport',
        es: 'mode de transport (modo de transporte)',
      },
      definition: {
        fr: 'Une façon de se déplacer : la marche, le vélo, le bus, le train, l’avion.',
        es: 'Una manera de desplazarse: a pie, en bicicleta, en bus, en tren, en avión.',
      },
    },
    {
      term: {
        fr: 'infrastructure',
        es: 'infrastructure (infraestructura)',
      },
      definition: {
        fr: 'Un équipement construit pour circuler : une route, une gare, un port, un aéroport.',
        es: 'Una obra construida para circular: una carretera, una estación, un puerto, un aeropuerto.',
      },
    },
    {
      term: {
        fr: 'réseau de transport',
        es: 'réseau de transport (red de transporte)',
      },
      definition: {
        fr: 'L’ensemble des lignes et des nœuds qui relient des lieux entre eux.',
        es: 'El conjunto de líneas y nudos que unen unos lugares con otros.',
      },
    },
    {
      term: {
        fr: 'transport en commun',
        es: 'transport en commun (transporte público)',
      },
      definition: {
        fr: 'Un véhicule qui emporte ensemble beaucoup de voyageurs : bus, tramway, métro, train.',
        es: 'Un vehículo que lleva juntos a muchos viajeros: bus, tranvía, metro, tren.',
      },
    },
    {
      term: { fr: 'enclavé', es: 'enclavé (aislado)' },
      definition: {
        fr: 'Difficile à atteindre, faute de routes ou de lignes de transport.',
        es: 'Difícil de alcanzar por falta de carreteras o de líneas de transporte.',
      },
    },
    {
      term: {
        fr: 'mobilité douce',
        es: 'mobilité douce (movilidad suave)',
      },
      definition: {
        fr: 'Un déplacement sans moteur, comme la marche ou le vélo.',
        es: 'Un desplazamiento sin motor, como caminar o ir en bicicleta.',
      },
    },
    {
      term: { fr: 'covoiturage', es: 'covoiturage (viaje compartido)' },
      definition: {
        fr: 'Le partage d’une même voiture par plusieurs personnes qui font le même trajet.',
        es: 'El uso de un mismo carro por varias personas que hacen el mismo trayecto.',
      },
    },
    {
      term: { fr: 'péage', es: 'péage (peaje)' },
      definition: {
        fr: 'La somme à payer pour rouler sur certaines autoroutes.',
        es: 'La suma que se paga por circular en ciertas autopistas.',
      },
    },
  ],
  practice: [
    {
      id: 'reconnaitre-commun',
      kind: 'choice',
      prompt: {
        fr: 'Lequel de ces modes de transport est un transport en commun ?',
        es: '¿Cuál de estos modos de transporte es un transporte público?',
      },
      options: [
        { id: 'tram', text: { fr: 'Le tramway', es: 'El tranvía' } },
        { id: 'velo', text: { fr: 'Le vélo', es: 'La bicicleta' } },
        {
          id: 'voiture',
          text: { fr: 'La voiture familiale', es: 'El carro de la familia' },
        },
        { id: 'marche', text: { fr: 'La marche', es: 'Caminar' } },
      ],
      answer: 'tram',
      hint: {
        fr: 'Un transport en commun emporte ensemble des voyageurs qui ne se connaissent pas.',
        es: 'Un transporte público lleva juntos a viajeros que no se conocen.',
      },
      explanation: {
        fr: 'Le tramway roule sur des rails en ville et emporte des dizaines de voyageurs à la fois. Les trois autres sont des déplacements individuels.',
        es: 'El tranvía circula sobre rieles en la ciudad y lleva a decenas de viajeros a la vez. Los otros tres son desplazamientos individuales.',
      },
    },
    {
      id: 'classer-modes',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque mode de transport dans la bonne colonne.',
        es: 'Coloca cada modo de transporte en la columna correcta.',
      },
      categories: [
        {
          id: 'commun',
          label: { fr: 'Transport en commun', es: 'Transporte público' },
        },
        {
          id: 'individuel',
          label: { fr: 'Transport individuel', es: 'Transporte individual' },
        },
      ],
      items: [
        { id: 'bus', text: { fr: 'le bus', es: 'el bus' }, category: 'commun' },
        {
          id: 'metro',
          text: { fr: 'le métro', es: 'el metro' },
          category: 'commun',
        },
        {
          id: 'train',
          text: { fr: 'le train', es: 'el tren' },
          category: 'commun',
        },
        {
          id: 'velo',
          text: { fr: 'le vélo', es: 'la bicicleta' },
          category: 'individuel',
        },
        {
          id: 'voiture',
          text: { fr: 'la voiture familiale', es: 'el carro de la familia' },
          category: 'individuel',
        },
        {
          id: 'moto',
          text: { fr: 'la moto', es: 'la moto' },
          category: 'individuel',
        },
      ],
      hint: {
        fr: 'Demande-toi si le véhicule suit une ligne fixe ouverte à tous les voyageurs.',
        es: 'Pregúntate si el vehículo sigue una línea fija abierta a todos los viajeros.',
      },
      explanation: {
        fr: 'Le bus, le métro et le train suivent des lignes et des horaires, et chacun peut y monter avec un billet. Le vélo, la voiture familiale et la moto servent à une personne ou à une famille.',
        es: 'El bus, el metro y el tren siguen líneas y horarios, y cualquiera puede subir con un boleto. La bicicleta, el carro de la familia y la moto sirven a una persona o a una familia.',
      },
    },
    {
      id: 'infrastructures',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque mode de transport à l’infrastructure dont il a besoin.',
        es: 'Une cada modo de transporte con la infraestructura que necesita.',
      },
      pairs: [
        {
          id: 'train',
          left: { fr: 'le train', es: 'el tren' },
          right: { fr: 'la gare', es: 'la estación' },
        },
        {
          id: 'avion',
          left: { fr: 'l’avion', es: 'el avión' },
          right: { fr: 'l’aéroport', es: 'el aeropuerto' },
        },
        {
          id: 'bateau',
          left: { fr: 'le bateau', es: 'el barco' },
          right: { fr: 'le port', es: 'el puerto' },
        },
        {
          id: 'velo',
          left: { fr: 'le vélo', es: 'la bicicleta' },
          right: { fr: 'la piste cyclable', es: 'la ciclovía' },
        },
        {
          id: 'voiture',
          left: { fr: 'la voiture', es: 'el carro' },
          right: { fr: 'l’autoroute', es: 'la autopista' },
        },
      ],
      hint: {
        fr: 'Cherche l’endroit où chaque véhicule circule, part ou arrive.',
        es: 'Busca el lugar donde cada vehículo circula, sale o llega.',
      },
      explanation: {
        fr: 'Chaque mode de transport a ses infrastructures : la gare pour le train, l’aéroport pour l’avion, le port pour le bateau, la piste cyclable pour le vélo, l’autoroute pour la voiture.',
        es: 'Cada modo de transporte tiene sus infraestructuras: la estación para el tren, el aeropuerto para el avión, el puerto para el barco, la ciclovía para la bicicleta, la autopista para el carro.',
      },
    },
    {
      id: 'reseau-etoile',
      kind: 'truefalse',
      prompt: {
        fr: 'En France, les grandes lignes de TGV forment une étoile autour de Paris.',
        es: 'En Francia, las grandes líneas de TGV forman una estrella alrededor de París.',
      },
      answer: true,
      hint: {
        fr: 'Rappelle-toi les rayons de la roue.',
        es: 'Recuerda los rayos de la rueda.',
      },
      explanation: {
        fr: 'Vrai. Les lignes à grande vitesse partent de Paris vers Lyon et Marseille, Bordeaux, Lille, Strasbourg ou Rennes.',
        es: 'Verdadero. Las líneas de alta velocidad salen de París hacia Lyon y Marsella, Burdeos, Lille, Estrasburgo o Rennes.',
      },
    },
    {
      id: 'gain-de-temps',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Paris–Lyon : environ 4 h 30 en voiture et environ 2 h en TGV. Combien de minutes le TGV fait-il gagner ?',
        es: 'París–Lyon: unas 4 h 30 en carro y unas 2 h en TGV. ¿Cuántos minutos se ganan con el TGV?',
      },
      answers: ['150'],
      suffix: 'min',
      hint: {
        fr: 'Calcule d’abord la différence en heures et en minutes, puis convertis en minutes.',
        es: 'Calcula primero la diferencia en horas y minutos, y luego convierte a minutos.',
      },
      explanation: {
        fr: '4 h 30 − 2 h = 2 h 30. Une heure compte 60 minutes : 2 × 60 + 30 = 150 minutes.',
        es: '4 h 30 − 2 h = 2 h 30. Una hora tiene 60 minutos: 2 × 60 + 30 = 150 minutos.',
      },
    },
    {
      id: 'ordre-distances',
      kind: 'order',
      prompt: {
        fr: 'Range ces trajets du plus court au plus long.',
        es: 'Ordena estos trayectos del más corto al más largo.',
      },
      items: [
        {
          id: 'quartier',
          text: {
            fr: 'De la maison au marché du quartier',
            es: 'De la casa al mercado del barrio',
          },
        },
        {
          id: 'pays',
          text: { fr: 'De Paris à Lyon', es: 'De París a Lyon' },
        },
        {
          id: 'continent',
          text: { fr: 'De Paris à Madrid', es: 'De París a Madrid' },
        },
        {
          id: 'monde',
          text: {
            fr: 'De Paris à San José (Costa Rica)',
            es: 'De París a San José (Costa Rica)',
          },
        },
      ],
      hint: {
        fr: 'Pense à l’échelle de chaque trajet : le quartier, le pays, le continent, le monde.',
        es: 'Piensa en la escala de cada trayecto: el barrio, el país, el continente, el mundo.',
      },
      explanation: {
        fr: 'Le marché est à quelques centaines de mètres. Paris–Lyon : environ 460 km de route. Paris–Madrid : plus de 1 000 km. Paris–San José : environ 9 000 km.',
        es: 'El mercado está a unos cientos de metros. París–Lyon: unos 460 km de carretera. París–Madrid: más de 1 000 km. París–San José: unos 9 000 km.',
      },
    },
    {
      id: 'sans-gaz',
      kind: 'multi',
      prompt: {
        fr: 'Quels déplacements ne rejettent aucun gaz d’échappement ?',
        es: '¿Qué desplazamientos no expulsan ningún gas de escape?',
      },
      options: [
        { id: 'marche', text: { fr: 'La marche', es: 'Caminar' } },
        { id: 'velo', text: { fr: 'Le vélo', es: 'La bicicleta' } },
        {
          id: 'voiture',
          text: { fr: 'La voiture à essence', es: 'El carro de gasolina' },
        },
        { id: 'avion', text: { fr: 'L’avion', es: 'El avión' } },
        {
          id: 'scooter',
          text: { fr: 'Le scooter à essence', es: 'La moto de gasolina' },
        },
      ],
      answers: ['marche', 'velo'],
      hint: {
        fr: 'Cherche les déplacements qui n’ont pas de moteur.',
        es: 'Busca los desplazamientos que no tienen motor.',
      },
      explanation: {
        fr: 'Sans moteur, il n’y a pas de carburant brûlé : la marche et le vélo ne rejettent pas de gaz. La voiture, l’avion et le scooter brûlent de l’essence ou du kérosène.',
        es: 'Sin motor no se quema combustible: caminar y pedalear no expulsan gases. El carro, el avión y la moto queman gasolina o queroseno.',
      },
    },
    {
      id: 'choisir-mode',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis le mode de transport qui convient à chaque trajet.',
        es: 'Elige el modo de transporte que conviene a cada trayecto.',
      },
      text: {
        fr: 'Pour traverser un océan en quelques heures, on prend {1}. Pour un trajet de 500 mètres, le plus pratique est {2}. Pour relier deux grandes villes françaises en polluant peu, on choisit {3}.',
        es: 'Para cruzar un océano en unas horas, se toma {1}. Para un trayecto de 500 metros, lo más práctico es {2}. Para unir dos grandes ciudades francesas contaminando poco, se elige {3}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'le tramway', es: 'el tranvía' },
            { fr: 'l’avion', es: 'el avión' },
            { fr: 'le vélo', es: 'la bicicleta' },
          ],
          answer: 1,
        },
        {
          id: '2',
          options: [
            { fr: 'la voiture', es: 'el carro' },
            { fr: 'l’avion', es: 'el avión' },
            { fr: 'la marche', es: 'caminar' },
          ],
          answer: 2,
        },
        {
          id: '3',
          options: [
            { fr: 'le train', es: 'el tren' },
            { fr: 'l’avion', es: 'el avión' },
            {
              fr: 'la voiture, seul à bord',
              es: 'el carro, con una sola persona',
            },
          ],
          answer: 0,
        },
      ],
      hint: {
        fr: 'Regarde la distance de chaque trajet avant de choisir.',
        es: 'Mira la distancia de cada trayecto antes de elegir.',
      },
      explanation: {
        fr: 'L’avion traverse un océan en quelques heures. Pour 500 mètres, la marche prend moins de dix minutes. Entre deux grandes villes françaises, le train est rapide et rejette peu de CO2.',
        es: 'El avión cruza un océano en unas horas. Para 500 metros, caminar toma menos de diez minutos. Entre dos grandes ciudades francesas, el tren es rápido y expulsa poco CO2.',
      },
    },
    {
      id: 'village-sans-bus',
      kind: 'choice',
      prompt: {
        fr: 'Awa habite un village sans bus ni gare, à 12 km de la ville. Sa famille n’a pas de voiture. Quelle idée de la leçon sa situation montre-t-elle ?',
        es: 'Awa vive en un pueblo sin bus ni estación, a 12 km de la ciudad. Su familia no tiene carro. ¿Qué idea de la lección muestra su situación?',
      },
      options: [
        {
          id: 'inegal',
          text: {
            fr: 'L’accès aux transports est inégal selon le lieu où l’on habite.',
            es: 'El acceso al transporte es desigual según el lugar donde se vive.',
          },
        },
        {
          id: 'pollution',
          text: {
            fr: 'Les transports polluent l’air des villes.',
            es: 'El transporte contamina el aire de las ciudades.',
          },
        },
        {
          id: 'etoile',
          text: {
            fr: 'Le réseau français est en étoile autour de Paris.',
            es: 'La red francesa tiene forma de estrella alrededor de París.',
          },
        },
        {
          id: 'vitesse',
          text: {
            fr: 'Le train est plus rapide que la voiture.',
            es: 'El tren es más rápido que el carro.',
          },
        },
      ],
      answer: 'inegal',
      hint: {
        fr: 'Compare ce qu’Awa peut faire avec ce que peut faire un enfant d’une grande ville.',
        es: 'Compara lo que puede hacer Awa con lo que puede hacer un niño de una gran ciudad.',
      },
      explanation: {
        fr: 'Dans une grande ville, Awa prendrait un bus ou un métro. Dans son village, elle dépend d’un voisin ou doit marcher 12 km. Le lieu où l’on vit change l’accès aux transports.',
        es: 'En una gran ciudad, Awa tomaría un bus o un metro. En su pueblo, depende de un vecino o tiene que caminar 12 km. El lugar donde se vive cambia el acceso al transporte.',
      },
    },
    {
      id: 'prix-famille',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Une famille de 4 personnes va de Lyon à Marseille. Prix inventés pour l’exercice : en train, 30 € par personne ; en voiture, 45 € de carburant et 25 € de péage en tout. Combien coûte la solution la moins chère ?',
        es: 'Una familia de 4 personas va de Lyon a Marsella. Precios inventados para el ejercicio: en tren, 30 € por persona; en carro, 45 € de combustible y 25 € de peaje en total. ¿Cuánto cuesta la solución más barata?',
      },
      answers: ['70'],
      suffix: '€',
      hint: {
        fr: 'Calcule le prix total de chaque solution pour les 4 voyageurs, puis compare.',
        es: 'Calcula el precio total de cada solución para los 4 viajeros y luego compara.',
      },
      explanation: {
        fr: 'En train : 4 × 30 = 120 €. En voiture : 45 + 25 = 70 €. La voiture coûte moins cher ici parce que quatre personnes partagent le même trajet.',
        es: 'En tren: 4 × 30 = 120 €. En carro: 45 + 25 = 70 €. El carro cuesta menos aquí porque cuatro personas comparten el mismo trayecto.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-reseau',
      kind: 'choice',
      prompt: {
        fr: 'Qu’est-ce qu’un réseau de transport ?',
        es: '¿Qué es una red de transporte?',
      },
      options: [
        {
          id: 'lignes',
          text: {
            fr: 'Des lignes et des nœuds (gares, ports, aéroports) qui relient des lieux.',
            es: 'Líneas y nudos (estaciones, puertos, aeropuertos) que unen lugares.',
          },
        },
        {
          id: 'vehicule',
          text: {
            fr: 'Un véhicule qui emporte beaucoup de voyageurs.',
            es: 'Un vehículo que lleva a muchos viajeros.',
          },
        },
        {
          id: 'route',
          text: {
            fr: 'Une route très large réservée aux voitures.',
            es: 'Una carretera muy ancha reservada a los carros.',
          },
        },
        {
          id: 'prix',
          text: {
            fr: 'Le prix à payer pour un trajet.',
            es: 'El precio que se paga por un trayecto.',
          },
        },
      ],
      answer: 'lignes',
      explanation: {
        fr: 'Un réseau relie des lieux par des lignes qui se croisent dans des nœuds. Un véhicule qui emporte beaucoup de voyageurs est un transport en commun.',
        es: 'Una red une lugares mediante líneas que se cruzan en nudos. Un vehículo que lleva a muchos viajeros es un transporte público.',
      },
    },
    {
      id: 'quiz-vitesses',
      kind: 'order',
      prompt: {
        fr: 'Range ces façons de se déplacer de la plus lente à la plus rapide.',
        es: 'Ordena estas maneras de desplazarse de la más lenta a la más rápida.',
      },
      items: [
        { id: 'marche', text: { fr: 'La marche', es: 'Caminar' } },
        { id: 'velo', text: { fr: 'Le vélo', es: 'La bicicleta' } },
        {
          id: 'voiture',
          text: {
            fr: 'La voiture sur autoroute',
            es: 'El carro en autopista',
          },
        },
        { id: 'tgv', text: { fr: 'Le TGV', es: 'El TGV' } },
        {
          id: 'avion',
          text: { fr: 'L’avion de ligne', es: 'El avión de pasajeros' },
        },
      ],
      explanation: {
        fr: 'On marche à environ 5 km/h et on pédale à environ 15 km/h. Une voiture roule à 130 km/h au plus sur autoroute en France, le TGV jusqu’à 320 km/h, un avion de ligne à environ 900 km/h.',
        es: 'Se camina a unos 5 km/h y se pedalea a unos 15 km/h. Un carro circula a 130 km/h como máximo en autopista en Francia, el TGV hasta a 320 km/h y un avión de pasajeros a unos 900 km/h.',
      },
    },
    {
      id: 'quiz-paris-marseille',
      kind: 'choice',
      prompt: {
        fr: 'Paris et Marseille sont à environ 750 km l’une de l’autre. Quel mode de transport les relie en un peu plus de 3 heures, de centre-ville à centre-ville ?',
        es: 'París y Marsella están a unos 750 km una de otra. ¿Qué modo de transporte las une en un poco más de 3 horas, de centro a centro?',
      },
      options: [
        { id: 'tgv', text: { fr: 'Le TGV', es: 'El TGV' } },
        { id: 'voiture', text: { fr: 'La voiture', es: 'El carro' } },
        {
          id: 'autocar',
          text: { fr: 'L’autocar', es: 'El autobús de larga distancia' },
        },
        { id: 'velo', text: { fr: 'Le vélo', es: 'La bicicleta' } },
      ],
      answer: 'tgv',
      explanation: {
        fr: 'Le TGV roule à près de 300 km/h sur la ligne à grande vitesse, et moins vite près des villes : il met un peu plus de 3 heures. En voiture, il faut plus de 7 heures.',
        es: 'El TGV circula a cerca de 300 km/h en la línea de alta velocidad, y más despacio cerca de las ciudades: tarda un poco más de 3 horas. En carro hacen falta más de 7 horas.',
      },
    },
    {
      id: 'quiz-acces',
      kind: 'truefalse',
      prompt: {
        fr: 'Partout dans le monde, les habitants ont le même accès aux transports.',
        es: 'En todo el mundo, los habitantes tienen el mismo acceso al transporte.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. L’accès dépend du lieu (grande ville ou village isolé), de l’argent, de l’âge et de la santé.',
        es: 'Falso. El acceso depende del lugar (gran ciudad o pueblo aislado), del dinero, de la edad y de la salud.',
      },
    },
    {
      id: 'quiz-guyane',
      kind: 'choice',
      prompt: {
        fr: 'Aucune route ne mène à cette commune de Guyane : on y arrive en pirogue ou en avion. Que dit-on de cette commune ?',
        es: 'Ninguna carretera llega a este municipio de la Guayana Francesa: se llega en canoa o en avión. ¿Qué se dice en francés de este municipio?',
      },
      options: [
        {
          id: 'enclavee',
          text: { fr: 'Elle est enclavée.', es: 'Es «enclavée».' },
        },
        {
          id: 'etoile',
          text: { fr: 'Elle est en étoile.', es: 'Es «en étoile».' },
        },
        {
          id: 'pietonne',
          text: { fr: 'Elle est piétonne.', es: 'Es «piétonne».' },
        },
        {
          id: 'connectee',
          text: { fr: 'Elle est bien reliée.', es: 'Es «bien reliée».' },
        },
      ],
      answer: 'enclavee',
      explanation: {
        fr: 'Un lieu enclavé est difficile à atteindre. Ses habitants ont besoin de plus de temps et de plus d’argent pour se déplacer.',
        es: 'Un lugar *enclavé* (aislado) es difícil de alcanzar. Sus habitantes necesitan más tiempo y más dinero para desplazarse.',
      },
    },
    {
      id: 'quiz-co2',
      kind: 'classify',
      prompt: {
        fr: 'Pour un même trajet en France, ce choix rejette-t-il peu ou beaucoup de CO2 par voyageur ?',
        es: 'Para un mismo trayecto en Francia, ¿esta opción expulsa poco o mucho CO2 por viajero?',
      },
      categories: [
        {
          id: 'peu',
          label: { fr: 'Peu ou pas de CO2', es: 'Poco o nada de CO2' },
        },
        { id: 'beaucoup', label: { fr: 'Beaucoup de CO2', es: 'Mucho CO2' } },
      ],
      items: [
        {
          id: 'marche',
          text: { fr: 'la marche', es: 'caminar' },
          category: 'peu',
        },
        {
          id: 'velo',
          text: { fr: 'le vélo', es: 'la bicicleta' },
          category: 'peu',
        },
        {
          id: 'train',
          text: { fr: 'le train', es: 'el tren' },
          category: 'peu',
        },
        {
          id: 'voiture-seul',
          text: {
            fr: 'la voiture avec une seule personne',
            es: 'el carro con una sola persona',
          },
          category: 'beaucoup',
        },
        {
          id: 'avion',
          text: { fr: 'l’avion', es: 'el avión' },
          category: 'beaucoup',
        },
      ],
      explanation: {
        fr: 'La marche et le vélo n’ont pas de moteur. En France, le train roule surtout à l’électricité et emporte beaucoup de voyageurs. La voiture avec une seule personne et l’avion brûlent beaucoup de carburant par voyageur.',
        es: 'Caminar y pedalear no usan motor. En Francia, el tren funciona sobre todo con electricidad y lleva a muchos viajeros. El carro con una sola persona y el avión queman mucho combustible por viajero.',
      },
    },
    {
      id: 'quiz-ville',
      kind: 'multi',
      prompt: {
        fr: 'Quelles décisions d’une ville aident à réduire la pollution des transports ?',
        es: '¿Qué decisiones de una ciudad ayudan a reducir la contaminación del transporte?',
      },
      options: [
        {
          id: 'pistes',
          text: {
            fr: 'Tracer des pistes cyclables.',
            es: 'Trazar ciclovías.',
          },
        },
        {
          id: 'lignes',
          text: {
            fr: 'Ajouter des lignes de bus et de tramway.',
            es: 'Agregar líneas de bus y de tranvía.',
          },
        },
        {
          id: 'covoiturage',
          text: {
            fr: 'Réserver des places de stationnement au covoiturage.',
            es: 'Reservar lugares de estacionamiento para los carros compartidos.',
          },
        },
        {
          id: 'parkings',
          text: {
            fr: 'Agrandir les parkings du centre pour attirer plus de voitures.',
            es: 'Ampliar los estacionamientos del centro para atraer más carros.',
          },
        },
      ],
      answers: ['pistes', 'lignes', 'covoiturage'],
      explanation: {
        fr: 'Les pistes cyclables, les transports en commun et le covoiturage réduisent le nombre de voitures. De grands parkings au centre en attirent davantage.',
        es: 'Las ciclovías, el transporte público y los carros compartidos reducen el número de carros. Los grandes estacionamientos en el centro atraen más.',
      },
    },
    {
      id: 'quiz-car-scolaire',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Le car scolaire de Malo roule 25 minutes le matin et 25 minutes le soir. Malo le prend 4 jours par semaine. Combien de minutes passe-t-il dans le car chaque semaine ?',
        es: 'El bus escolar de Malo tarda 25 minutos en la mañana y 25 minutos en la tarde. Malo lo toma 4 días por semana. ¿Cuántos minutos pasa en el bus cada semana?',
      },
      answers: ['200'],
      suffix: 'min',
      explanation: {
        fr: 'Chaque jour : 25 + 25 = 50 minutes. En 4 jours : 4 × 50 = 200 minutes, soit 3 h 20.',
        es: 'Cada día: 25 + 25 = 50 minutos. En 4 días: 4 × 50 = 200 minutos, es decir, 3 h 20.',
      },
    },
  ],
  flashcards: [
    {
      id: 'reseau',
      front: {
        fr: 'De quoi est fait un réseau de transport ?',
        es: '¿De qué está hecha una red de transporte?',
      },
      back: {
        fr: 'De lignes et de nœuds (gares, ports, aéroports) qui relient les lieux.',
        es: 'De líneas y de nudos (estaciones, puertos, aeropuertos) que unen los lugares.',
      },
    },
    {
      id: 'infrastructures',
      front: {
        fr: 'Cite trois infrastructures de transport.',
        es: 'Cita tres infraestructuras de transporte.',
      },
      back: {
        fr: 'Par exemple : une gare, un aéroport, une autoroute, un port, une piste cyclable.',
        es: 'Por ejemplo: una estación, un aeropuerto, una autopista, un puerto, una ciclovía.',
      },
    },
    {
      id: 'choisir',
      front: {
        fr: 'Quelles questions se poser pour choisir un mode de transport ?',
        es: '¿Qué preguntas hay que hacerse para elegir un modo de transporte?',
      },
      back: {
        fr: 'Quelle distance ? Combien de temps ? À quel prix ? Qu’est-ce qui existe près de chez moi ?',
        es: '¿Qué distancia? ¿Cuánto tiempo? ¿A qué precio? ¿Qué existe cerca de mi casa?',
      },
    },
    {
      id: 'etoile',
      front: {
        fr: 'Quelle forme dessine le réseau des TGV en France ?',
        es: '¿Qué forma dibuja la red de los TGV en Francia?',
      },
      back: {
        fr: 'Une étoile autour de Paris.',
        es: 'Una estrella alrededor de París.',
      },
    },
    {
      id: 'enclave',
      front: {
        fr: 'Que veut dire « enclavé » ?',
        es: '¿Qué quiere decir «enclavé»?',
      },
      back: {
        fr: 'Difficile à atteindre, faute de routes ou de lignes de transport.',
        es: 'Difícil de alcanzar por falta de carreteras o de líneas de transporte.',
      },
    },
    {
      id: 'covoiturage',
      front: {
        fr: 'Qu’est-ce que le covoiturage ?',
        es: '¿Qué es el «covoiturage»?',
      },
      back: {
        fr: 'Plusieurs personnes partagent la même voiture pour un trajet.',
        es: 'Varias personas comparten el mismo carro para un trayecto.',
      },
    },
    {
      id: 'mobilites-douces',
      front: {
        fr: 'Cite deux mobilités douces.',
        es: 'Cita dos formas de movilidad suave.',
      },
      back: { fr: 'La marche et le vélo.', es: 'Caminar y la bicicleta.' },
    },
  ],
}
