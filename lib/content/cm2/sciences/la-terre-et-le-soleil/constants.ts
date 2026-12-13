import type { Lesson } from '@/lib/content/schema'

export const CM2_SCIENCES_LA_TERRE_ET_LE_SOLEIL: Lesson = {
  slug: 'la-terre-et-le-soleil',
  title: {
    fr: 'Expliquer le jour, la nuit et les saisons',
    es: 'Explicar el día, la noche y las estaciones',
  },
  summary: {
    fr: 'La Terre tourne sur elle-même et autour du Soleil. Tu vas la situer parmi les planètes, puis expliquer le jour et la nuit, l’année et les saisons, en France comme au Costa Rica.',
    es: 'La Tierra gira sobre sí misma y alrededor del Sol. Vas a situarla entre los planetas y luego explicar el día y la noche, el año y las estaciones, en Francia y en Costa Rica.',
  },
  minutes: 50,
  objectives: [
    {
      fr: 'Je sais situer la Terre dans le système solaire et nommer les huit planètes dans l’ordre.',
      es: 'Sé situar la Tierra en el sistema solar y nombrar los ocho planetas en orden.',
    },
    {
      fr: 'Je sais expliquer le jour et la nuit par la rotation de la Terre sur elle-même.',
      es: 'Sé explicar el día y la noche por la rotación de la Tierra sobre sí misma.',
    },
    {
      fr: 'Je sais dire qu’un tour de la Terre autour du Soleil dure une année, environ 365 jours.',
      es: 'Sé decir que una vuelta de la Tierra alrededor del Sol dura un año, unos 365 días.',
    },
    {
      fr: 'Je sais expliquer les saisons par l’inclinaison de l’axe de la Terre.',
      es: 'Sé explicar las estaciones por la inclinación del eje de la Tierra.',
    },
    {
      fr: 'Je sais comparer les saisons de la France et celles du Costa Rica.',
      es: 'Sé comparar las estaciones de Francia con las de Costa Rica.',
    },
  ],
  programme: ['cycle3-2023'],
  sections: [
    {
      id: 'systeme-solaire',
      title: {
        fr: 'Situer la Terre parmi les planètes',
        es: 'Situar la Tierra entre los planetas',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le Soleil est une **étoile** : une énorme boule de gaz très chaud qui produit sa propre lumière. Huit **planètes** tournent autour de lui. Elles ne produisent pas de lumière : elles renvoient celle du Soleil. Le Soleil et tout ce qui tourne autour de lui forment le **système solaire**. On y trouve aussi des planètes naines, comme Pluton, des astéroïdes et des comètes.\n\nLa Terre est la **troisième planète** en partant du Soleil, à environ 150 millions de kilomètres de lui. La lumière du Soleil met environ 8 minutes pour arriver jusqu’à nous.',
            es: 'El Sol es una **estrella** (*étoile*): una enorme bola de gas muy caliente que produce su propia luz. Ocho **planetas** (*planètes*) giran a su alrededor. No producen luz: reflejan la del Sol. El Sol y todo lo que gira a su alrededor forman el **sistema solar** (*système solaire*). También hay planetas enanos, como Plutón, asteroides y cometas.\n\nLa Tierra es el **tercer planeta** contando desde el Sol, a unos 150 millones de kilómetros de él. La luz del Sol tarda unos 8 minutos en llegar hasta nosotros.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les huit planètes, de la plus proche à la plus éloignée du Soleil',
            es: 'Los ocho planetas, del más cercano al más lejano del Sol',
          },
          headers: [
            { fr: 'Planète', es: 'Planeta' },
            { fr: 'Type', es: 'Tipo' },
            { fr: 'Un tour du Soleil', es: 'Una vuelta al Sol' },
          ],
          rows: [
            [
              { fr: 'Mercure', es: 'Mercurio' },
              { fr: 'rocheuse', es: 'rocoso' },
              { fr: '88 jours', es: '88 días' },
            ],
            [
              { fr: 'Vénus', es: 'Venus' },
              { fr: 'rocheuse', es: 'rocoso' },
              { fr: '225 jours', es: '225 días' },
            ],
            [
              { fr: 'Terre', es: 'Tierra' },
              { fr: 'rocheuse', es: 'rocoso' },
              { fr: '365 jours', es: '365 días' },
            ],
            [
              { fr: 'Mars', es: 'Marte' },
              { fr: 'rocheuse', es: 'rocoso' },
              { fr: '687 jours', es: '687 días' },
            ],
            [
              'Jupiter',
              { fr: 'géante', es: 'gigante' },
              { fr: 'environ 12 ans', es: 'unos 12 años' },
            ],
            [
              { fr: 'Saturne', es: 'Saturno' },
              { fr: 'géante', es: 'gigante' },
              { fr: 'environ 29 ans', es: 'unos 29 años' },
            ],
            [
              { fr: 'Uranus', es: 'Urano' },
              { fr: 'géante', es: 'gigante' },
              { fr: 'environ 84 ans', es: 'unos 84 años' },
            ],
            [
              { fr: 'Neptune', es: 'Neptuno' },
              { fr: 'géante', es: 'gigante' },
              { fr: 'environ 165 ans', es: 'unos 165 años' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: { fr: 'Retenir l’ordre', es: 'Recordar el orden' },
          body: {
            fr: 'Une phrase aide à retenir l’ordre : « Me Voici Toute Mouillée, J’ai Suivi Un Nuage ». Chaque mot commence par la même lettre qu’une planète : Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune.',
            es: 'Una frase ayuda a recordar el orden: «Mi Vieja Tía Marta Jamás Supo Usar Nada». Cada palabra empieza con la misma letra que un planeta: Mercurio, Venus, Tierra, Marte, Júpiter, Saturno, Urano, Neptuno.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Étoile, planète, satellite',
            es: 'Estrella, planeta, satélite',
          },
          body: {
            fr: 'Le Soleil est une étoile, et non une planète. La **Lune** n’est pas une planète non plus : elle tourne autour de la Terre. C’est le **satellite** naturel de la Terre.',
            es: 'El Sol es una estrella, no un planeta. La **Luna** tampoco es un planeta: gira alrededor de la Tierra. Es el **satélite** natural de la Tierra.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Parcours le système solaire',
            es: 'Recorre el sistema solar',
          },
          lab: { id: 'solar-system' },
          caption: {
            fr: 'Touche une planète pour lire sa fiche. Les défis te demandent de les ranger et de les comparer.',
            es: 'Toca un planeta para leer su ficha. Los retos te piden ordenarlos y compararlos.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-place-terre',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'En partant du Soleil, quelle est la place de la Terre parmi les planètes ?',
              es: 'Contando desde el Sol, ¿qué lugar ocupa la Tierra entre los planetas?',
            },
            answers: ['3'],
            hint: {
              fr: 'Relis le tableau et compte les planètes à partir de Mercure.',
              es: 'Vuelve a leer la tabla y cuenta los planetas a partir de Mercurio.',
            },
            explanation: {
              fr: 'Mercure, Vénus, puis la Terre : elle est la troisième planète. Mars vient juste après.',
              es: 'Mercurio, Venus y luego la Tierra: es el tercer planeta. Marte viene justo después.',
            },
          },
        },
      ],
    },
    {
      id: 'jour-et-nuit',
      title: {
        fr: 'Expliquer le jour et la nuit',
        es: 'Explicar el día y la noche',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Chaque matin, le Soleil apparaît à l’est. Il monte dans le ciel, puis se couche à l’ouest. Pendant des siècles, on a cru qu’il tournait autour de la Terre.\n\nEn réalité, la Terre tourne sur elle-même autour d’une ligne imaginaire qui passe par les deux pôles : son **axe**. Ce mouvement s’appelle la **rotation**. Un tour complet dure environ **24 heures**. La moitié de la Terre tournée vers le Soleil est éclairée : il y fait jour. L’autre moitié est dans l’ombre : il y fait nuit.',
            es: 'Cada mañana, el Sol aparece por el este. Sube en el cielo y luego se pone por el oeste. Durante siglos, la gente creyó que giraba alrededor de la Tierra.\n\nEn realidad, la Tierra gira sobre sí misma alrededor de una línea imaginaria que pasa por los dos polos: su **eje** (*axe*). Este movimiento se llama **rotación** (*rotation*). Una vuelta completa dura unas **24 horas**. La mitad de la Tierra que mira hacia el Sol está iluminada: allí es de día. La otra mitad está en la sombra: allí es de noche.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: { fr: 'Comme dans un bus', es: 'Como en un bus' },
          body: {
            fr: 'Dans un bus qui roule, les arbres du bord de la route semblent filer vers l’arrière. Pourtant, c’est le bus qui bouge. De la même façon, le Soleil semble traverser le ciel parce que nous tournons avec la Terre, d’ouest en est.',
            es: 'En un bus en marcha, los árboles de la orilla de la carretera parecen correr hacia atrás. Sin embargo, el que se mueve es el bus. Del mismo modo, el Sol parece cruzar el cielo porque nosotros giramos con la Tierra, de oeste a este.',
          },
        },
        {
          kind: 'lab',
          title: { fr: 'Fais tourner la Terre', es: 'Haz girar la Tierra' },
          lab: { id: 'earth-sun', view: 'jour-nuit' },
          caption: {
            fr: 'Observe quelle moitié de la Terre est éclairée, puis suis un pays pendant un tour complet.',
            es: 'Observa qué mitad de la Tierra está iluminada y luego sigue un país durante una vuelta completa.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: { fr: 'Le décalage horaire', es: 'La diferencia horaria' },
          body: {
            fr: 'Comme la Terre tourne d’ouest en est, le Soleil se lève en France plusieurs heures avant de se lever au Costa Rica. Quand il est 7 h du matin à San José, il est déjà 14 h à Paris pendant l’hiver de la France, et 15 h pendant son été. Cet écart s’appelle le **décalage horaire**.',
            es: 'Como la Tierra gira de oeste a este, el Sol sale en Francia varias horas antes que en Costa Rica. Cuando son las 7 de la mañana en San José, en París ya son las 14 h durante el invierno de Francia, y las 15 h durante su verano. Esa diferencia se llama **diferencia horaria** (*décalage horaire*).',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-jour-partout',
            kind: 'truefalse',
            prompt: {
              fr: 'Quand il fait jour en France, il fait jour sur toute la Terre.',
              es: 'Cuando es de día en Francia, es de día en toda la Tierra.',
            },
            answer: false,
            hint: {
              fr: 'Quelle part de la Terre est tournée vers le Soleil à un moment donné ?',
              es: '¿Qué parte de la Tierra mira hacia el Sol en un momento dado?',
            },
            explanation: {
              fr: 'Faux. Seule la moitié tournée vers le Soleil est dans le jour. Quand il est midi à Paris, il fait nuit en Nouvelle-Calédonie, de l’autre côté de la Terre.',
              es: 'Falso. Solo la mitad que mira hacia el Sol está de día. Cuando es mediodía en París, es de noche en Nueva Caledonia, del otro lado de la Tierra.',
            },
          },
        },
      ],
    },
    {
      id: 'experience-lampe-balle',
      title: {
        fr: 'Tester le jour et la nuit avec une lampe et une balle',
        es: 'Probar el día y la noche con una linterna y una pelota',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un **modèle** est une petite reproduction qui aide à comprendre ce qu’on ne peut pas voir en entier. La Terre est bien trop grande pour qu’on la voie tourner. Avec une lampe et une balle, tu peux fabriquer un modèle du jour et de la nuit.',
            es: 'Un **modelo** es una reproducción pequeña que ayuda a entender lo que no se puede ver completo. La Tierra es demasiado grande para verla girar. Con una linterna y una pelota puedes fabricar un modelo del día y la noche.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Expérience à la maison : la Terre dans une pièce sombre',
            es: 'Experimento en casa: la Tierra en un cuarto oscuro',
          },
          steps: [
            {
              text: {
                fr: '**La question.** Pourquoi fait-il jour, puis nuit, à l’endroit où tu vis ?',
                es: '**La pregunta.** ¿Por qué es de día y luego de noche en el lugar donde vives?',
              },
            },
            {
              text: {
                fr: '**Ta prédiction.** Écris ton idée avant de commencer. Par exemple : « la Terre tourne sur elle-même » ou « le Soleil passe de l’autre côté de la Terre ».',
                es: '**Tu predicción.** Escribe tu idea antes de empezar. Por ejemplo: «la Tierra gira sobre sí misma» o «el Sol pasa al otro lado de la Tierra».',
              },
            },
            {
              text: {
                fr: '**Le matériel.** Une lampe de poche, une balle ou une orange, un petit autocollant et une pièce que tu peux plonger dans le noir. Ne dirige jamais la lumière vers les yeux de quelqu’un.',
                es: '**El material.** Una linterna, una pelota o una naranja, una calcomanía pequeña y un cuarto que puedas dejar a oscuras. Nunca apuntes la luz a los ojos de alguien.',
              },
            },
            {
              text: {
                fr: '**Le montage.** Colle l’autocollant sur la balle : c’est l’endroit où tu vis. Pose la lampe allumée sur une pile de livres : c’est le Soleil. Tiens la balle à un mètre environ, à la hauteur de la lampe.',
                es: '**El montaje.** Pega la calcomanía en la pelota: es el lugar donde vives. Pon la linterna encendida sobre una pila de libros: es el Sol. Sostén la pelota a un metro más o menos, a la altura de la linterna.',
              },
            },
            {
              text: {
                fr: '**Le test.** Fais tourner la balle lentement sur elle-même, toujours dans le même sens, sans la déplacer.',
                es: '**La prueba.** Haz girar la pelota lentamente sobre sí misma, siempre en el mismo sentido, sin moverla de lugar.',
              },
            },
            {
              text: {
                fr: '**L’observation.** Une moitié de la balle est éclairée, l’autre est dans l’ombre. L’autocollant passe de la lumière à l’ombre, puis revient dans la lumière.',
                es: '**La observación.** Una mitad de la pelota está iluminada y la otra está en la sombra. La calcomanía pasa de la luz a la sombra y luego vuelve a la luz.',
              },
            },
            {
              text: {
                fr: '**La conclusion.** Quand l’endroit où tu vis est tourné vers le Soleil, il fait jour. Quand il est du côté de l’ombre, il fait nuit. Un tour de balle représente une journée de 24 heures. Compare avec ta prédiction.',
                es: '**La conclusión.** Cuando el lugar donde vives mira hacia el Sol, es de día. Cuando está del lado de la sombra, es de noche. Una vuelta de la pelota representa un día completo de 24 horas. Compara con tu predicción.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Ce que le modèle montre',
            es: 'Lo que muestra el modelo',
          },
          body: {
            fr: 'Ton modèle montre que la rotation de la Terre suffit à expliquer le jour et la nuit. Il ne prouve pas à lui seul que la Terre tourne. Ce sont les observations et les mesures des astronomes, pendant des siècles, qui l’ont établi.',
            es: 'Tu modelo muestra que la rotación de la Tierra basta para explicar el día y la noche. Por sí solo no demuestra que la Tierra gira. Lo establecieron las observaciones y las mediciones de los astrónomos durante siglos.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-modele',
            kind: 'match',
            prompt: {
              fr: 'Dans l’expérience, que représente chaque élément ?',
              es: 'En el experimento, ¿qué representa cada elemento?',
            },
            pairs: [
              {
                id: 'lampe',
                left: { fr: 'la lampe', es: 'la linterna' },
                right: { fr: 'le Soleil', es: 'el Sol' },
              },
              {
                id: 'balle',
                left: { fr: 'la balle', es: 'la pelota' },
                right: { fr: 'la Terre', es: 'la Tierra' },
              },
              {
                id: 'autocollant',
                left: { fr: 'l’autocollant', es: 'la calcomanía' },
                right: {
                  fr: 'l’endroit où tu vis',
                  es: 'el lugar donde vives',
                },
              },
              {
                id: 'tour',
                left: { fr: 'un tour de balle', es: 'una vuelta de la pelota' },
                right: {
                  fr: 'une journée de 24 heures',
                  es: 'un día de 24 horas',
                },
              },
            ],
            hint: {
              fr: 'Relis l’étape du montage et la conclusion.',
              es: 'Vuelve a leer el paso del montaje y la conclusión.',
            },
            explanation: {
              fr: 'La lampe éclaire comme le Soleil, la balle tourne comme la Terre, l’autocollant marque ton pays. Un tour complet de la balle, c’est un jour et une nuit : 24 heures.',
              es: 'La linterna alumbra como el Sol, la pelota gira como la Tierra y la calcomanía marca tu país. Una vuelta completa de la pelota es un día y una noche: 24 horas.',
            },
          },
        },
      ],
    },
    {
      id: 'annee-et-saisons',
      title: {
        fr: 'Relier l’année et les saisons au voyage de la Terre',
        es: 'Relacionar el año y las estaciones con el viaje de la Tierra',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'En plus de tourner sur elle-même, la Terre fait le tour du Soleil. Ce voyage s’appelle la **révolution**. Il dure environ **365 jours** : une année.\n\nPendant tout ce voyage, l’axe de la Terre est **penché** d’environ 23 degrés. Il garde toujours la même direction : il pointe vers la même étoile, l’étoile Polaire. En juin, la moitié nord de la Terre, où se trouvent la France et le Costa Rica, penche vers le Soleil. En décembre, la Terre est de l’autre côté du Soleil : c’est la moitié sud qui penche vers lui.',
            es: 'Además de girar sobre sí misma, la Tierra da la vuelta alrededor del Sol. Este viaje se llama **traslación** (*révolution*). Dura unos **365 días**: un año.\n\nDurante todo el viaje, el eje de la Tierra está **inclinado** unos 23 grados. Siempre conserva la misma dirección: apunta hacia la misma estrella, la estrella Polar. En junio, la mitad norte de la Tierra, donde están Francia y Costa Rica, se inclina hacia el Sol. En diciembre, la Tierra está del otro lado del Sol: es la mitad sur la que se inclina hacia él.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Suis la Terre autour du Soleil',
            es: 'Sigue la Tierra alrededor del Sol',
          },
          lab: { id: 'earth-sun', view: 'saisons' },
          caption: {
            fr: 'Compare la Terre en juin et en décembre. L’axe penche toujours du même côté : regarde quelle moitié de la Terre reçoit le plus de lumière.',
            es: 'Compara la Tierra en junio y en diciembre. El eje se inclina siempre hacia el mismo lado: mira qué mitad de la Tierra recibe más luz.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Pourquoi l’été est plus chaud : la lampe penchée',
            es: 'Por qué el verano es más caliente: la linterna inclinada',
          },
          steps: [
            {
              text: {
                fr: 'Dans une pièce sombre, éclaire une feuille de papier avec une lampe de poche tenue bien droite, à 20 cm au-dessus. Trace le contour de la tache de lumière.',
                es: 'En un cuarto oscuro, ilumina una hoja de papel con una linterna sostenida bien derecha, a 20 cm por encima. Dibuja el contorno de la mancha de luz.',
              },
            },
            {
              text: {
                fr: 'Penche la lampe sans changer sa distance. La tache s’allonge et devient plus pâle.',
                es: 'Inclina la linterna sin cambiar su distancia. La mancha se alarga y se vuelve más pálida.',
              },
            },
            {
              text: {
                fr: 'La lampe envoie la même lumière, mais étalée sur une plus grande surface. Chaque petit coin de la feuille en reçoit moins : il chauffe moins.',
                es: 'La linterna envía la misma luz, pero repartida en una superficie más grande. Cada pedacito de la hoja recibe menos: se calienta menos.',
              },
            },
            {
              text: {
                fr: 'En été, à midi, le Soleil est haut dans le ciel : ses rayons arrivent plus droits, comme avec la lampe droite. En hiver, il reste bas : ses rayons arrivent penchés, comme avec la lampe penchée.',
                es: 'En verano, a mediodía, el Sol está alto en el cielo: sus rayos llegan más derechos, como con la linterna derecha. En invierno se queda bajo: sus rayos llegan inclinados, como con la linterna inclinada.',
              },
            },
            {
              text: {
                fr: 'En été, les jours sont aussi plus longs : le sol chauffe pendant plus d’heures. Des rayons plus droits et des jours plus longs font la chaleur de l’été.',
                es: 'En verano, los días también son más largos: el suelo se calienta durante más horas. Rayos más derechos y días más largos producen el calor del verano.',
              },
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-axe',
            kind: 'choice',
            prompt: {
              fr: 'Pendant le voyage de la Terre autour du Soleil, que fait son axe ?',
              es: 'Durante el viaje de la Tierra alrededor del Sol, ¿qué hace su eje?',
            },
            options: [
              {
                id: 'meme',
                text: {
                  fr: 'Il reste penché dans la même direction.',
                  es: 'Sigue inclinado en la misma dirección.',
                },
              },
              {
                id: 'redresse',
                text: {
                  fr: 'Il se redresse en été et se penche en hiver.',
                  es: 'Se endereza en verano y se inclina en invierno.',
                },
              },
              {
                id: 'vers-soleil',
                text: {
                  fr: 'Il penche vers le Soleil toute l’année.',
                  es: 'Se inclina hacia el Sol todo el año.',
                },
              },
            ],
            answer: 'meme',
            hint: {
              fr: 'Relis la phrase sur l’étoile Polaire.',
              es: 'Vuelve a leer la frase sobre la estrella Polar.',
            },
            explanation: {
              fr: 'L’axe garde toujours la même direction, vers l’étoile Polaire. Comme la Terre change de côté autour du Soleil, c’est tantôt la moitié nord, tantôt la moitié sud qui penche vers lui.',
              es: 'El eje conserva siempre la misma dirección, hacia la estrella Polar. Como la Tierra cambia de lado alrededor del Sol, unas veces es la mitad norte y otras la mitad sur la que se inclina hacia él.',
            },
          },
        },
      ],
    },
    {
      id: 'distance-ou-inclinaison',
      title: {
        fr: 'Tester une hypothèse : la distance au Soleil',
        es: 'Probar una hipótesis: la distancia al Sol',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le trajet de la Terre autour du Soleil n’est pas un cercle parfait. Sa distance au Soleil change un peu pendant l’année. Une hypothèse vient alors à l’esprit : l’été arriverait quand la Terre est au plus près du Soleil. Une scientifique ne garde une hypothèse que si les faits la confirment.',
            es: 'El recorrido de la Tierra alrededor del Sol no es un círculo perfecto. Su distancia al Sol cambia un poco durante el año. Surge entonces una hipótesis: el verano llegaría cuando la Tierra está más cerca del Sol. Una científica solo conserva una hipótesis si los hechos la confirman.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'La démarche scientifique, étape par étape',
            es: 'El método científico, paso a paso',
          },
          steps: [
            {
              text: {
                fr: '**La question.** Pourquoi fait-il plus chaud en été qu’en hiver en France ?',
                es: '**La pregunta.** ¿Por qué hace más calor en verano que en invierno en Francia?',
              },
            },
            {
              text: {
                fr: '**L’hypothèse.** En été, la Terre est plus près du Soleil.',
                es: '**La hipótesis.** En verano, la Tierra está más cerca del Sol.',
              },
            },
            {
              text: {
                fr: '**La prédiction.** Si l’hypothèse est juste, la Terre est au plus près du Soleil en juillet, en plein été en France.',
                es: '**La predicción.** Si la hipótesis es correcta, la Tierra está lo más cerca del Sol en julio, en pleno verano de Francia.',
              },
            },
            {
              text: {
                fr: '**Le test.** On lit les mesures des astronomes. Début janvier, la Terre est à environ 147 millions de kilomètres du Soleil. Début juillet, elle est à environ 152 millions de kilomètres.',
                es: '**La prueba.** Se leen las mediciones de los astrónomos. A principios de enero, la Tierra está a unos 147 millones de kilómetros del Sol. A principios de julio, está a unos 152 millones de kilómetros.',
              },
            },
            {
              text: {
                fr: '**L’observation.** La Terre est au plus près du Soleil en janvier, en plein hiver en France. Au même moment, c’est l’été en Argentine, sur la même Terre, à la même distance du Soleil.',
                es: '**La observación.** La Tierra está lo más cerca del Sol en enero, en pleno invierno de Francia. En ese mismo momento es verano en Argentina, en la misma Tierra y a la misma distancia del Sol.',
              },
            },
            {
              text: {
                fr: '**La conclusion.** Les faits contredisent l’hypothèse : la distance n’explique pas les saisons. C’est l’inclinaison de l’axe qui les explique.',
                es: '**La conclusión.** Los hechos contradicen la hipótesis: la distancia no explica las estaciones. Lo que las explica es la inclinación del eje.',
              },
            },
          ],
        },
        {
          kind: 'table',
          caption: {
            fr: 'Distance et saisons à deux moments de l’année',
            es: 'Distancia y estaciones en dos momentos del año',
          },
          headers: [
            { fr: 'Moment', es: 'Momento' },
            { fr: 'Distance Terre–Soleil', es: 'Distancia Tierra–Sol' },
            { fr: 'En France', es: 'En Francia' },
            { fr: 'En Argentine', es: 'En Argentina' },
          ],
          rows: [
            [
              { fr: 'Début janvier', es: 'Principios de enero' },
              {
                fr: 'environ 147 millions de km',
                es: 'unos 147 millones de km',
              },
              { fr: 'hiver', es: 'invierno' },
              { fr: 'été', es: 'verano' },
            ],
            [
              { fr: 'Début juillet', es: 'Principios de julio' },
              {
                fr: 'environ 152 millions de km',
                es: 'unos 152 millones de km',
              },
              { fr: 'été', es: 'verano' },
              { fr: 'hiver', es: 'invierno' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Plus près ne veut pas dire été',
            es: 'Más cerca no quiere decir verano',
          },
          body: {
            fr: 'Entre janvier et juillet, la distance de la Terre au Soleil change d’environ 5 millions de kilomètres sur 150 : c’est très peu. Les saisons dépendent de la façon dont les rayons arrivent et de la durée du jour. Les deux viennent de l’inclinaison de l’axe.',
            es: 'Entre enero y julio, la distancia de la Tierra al Sol cambia unos 5 millones de kilómetros de 150: es muy poco. Las estaciones dependen de cómo llegan los rayos y de la duración del día. Las dos cosas vienen de la inclinación del eje.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-janvier',
            kind: 'truefalse',
            prompt: {
              fr: 'Début janvier, la Terre est plus proche du Soleil que début juillet.',
              es: 'A principios de enero, la Tierra está más cerca del Sol que a principios de julio.',
            },
            answer: true,
            hint: {
              fr: 'Compare les deux distances du tableau.',
              es: 'Compara las dos distancias de la tabla.',
            },
            explanation: {
              fr: 'Vrai. 147 millions de kilomètres en janvier, 152 millions en juillet : la Terre est plus proche en janvier, pendant l’hiver de la France.',
              es: 'Verdadero. 147 millones de kilómetros en enero, 152 millones en julio: la Tierra está más cerca en enero, durante el invierno de Francia.',
            },
          },
        },
      ],
    },
    {
      id: 'france-et-costa-rica',
      title: {
        fr: 'Comparer les saisons de la France et du Costa Rica',
        es: 'Comparar las estaciones de Francia y de Costa Rica',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'En France, la durée du jour change beaucoup. Autour du 21 juin, à Paris, le Soleil reste environ 16 heures dans le ciel. Autour du 21 décembre, il y reste un peu plus de 8 heures seulement.\n\nAu Costa Rica, à San José, le jour dure environ 12 h 40 en juin et environ 11 h 30 en décembre : à peine plus d’une heure d’écart. Le pays est proche de l’**équateur**, la ligne imaginaire qui fait le tour de la Terre à égale distance des deux pôles.',
            es: 'En Francia, la duración del día cambia mucho. Alrededor del 21 de junio, en París, el Sol se queda unas 16 horas en el cielo. Alrededor del 21 de diciembre, se queda solo un poco más de 8 horas.\n\nEn Costa Rica, en San José, el día dura unas 12 h 40 en junio y unas 11 h 30 en diciembre: apenas algo más de una hora de diferencia. El país está cerca del **ecuador** (*équateur*), la línea imaginaria que rodea la Tierra a igual distancia de los dos polos.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Durée du jour, en heures',
            es: 'Duración del día, en horas',
          },
          visual: {
            kind: 'bars',
            unit: { fr: 'heures', es: 'horas' },
            data: [
              { label: { fr: 'Paris, juin', es: 'París, junio' }, value: 16 },
              {
                label: { fr: 'Paris, décembre', es: 'París, diciembre' },
                value: 8,
              },
              {
                label: { fr: 'San José, juin', es: 'San José, junio' },
                value: 12.7,
              },
              {
                label: { fr: 'San José, décembre', es: 'San José, diciembre' },
                value: 11.5,
              },
            ],
          },
          caption: {
            fr: 'À Paris, la barre de juin est deux fois plus longue que celle de décembre. À San José, les deux barres ont presque la même taille. 11,5 heures font 11 h 30.',
            es: 'En París, la barra de junio es el doble de larga que la de diciembre. En San José, las dos barras tienen casi el mismo tamaño. 11,5 horas son 11 h 30.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'La ligne qui sépare le jour de la nuit coupe toujours l’équateur en deux moitiés égales. Un endroit situé sur l’équateur passe donc la moitié de chaque tour de la Terre au soleil : environ 12 heures de jour, toute l’année. Plus on s’éloigne de l’équateur, plus l’inclinaison de l’axe allonge les jours d’été et raccourcit les jours d’hiver.\n\nPrès de l’équateur, le Soleil de midi reste haut dans le ciel toute l’année. Il n’y a donc pas de saison froide comme l’hiver de la France.',
            es: 'La línea que separa el día de la noche siempre corta el ecuador en dos mitades iguales. Un lugar situado sobre el ecuador pasa entonces la mitad de cada vuelta de la Tierra al sol: unas 12 horas de día, todo el año. Cuanto más lejos del ecuador, más alarga la inclinación del eje los días de verano y más acorta los de invierno.\n\nCerca del ecuador, el Sol del mediodía se mantiene alto en el cielo todo el año. Por eso no hay una estación fría como el invierno de Francia.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Deux façons de vivre l’année (au Costa Rica : Vallée centrale et côte Pacifique)',
            es: 'Dos maneras de vivir el año (en Costa Rica: Valle Central y costa del Pacífico)',
          },
          headers: [
            { fr: 'Mois', es: 'Meses' },
            { fr: 'En France', es: 'En Francia' },
            { fr: 'Au Costa Rica', es: 'En Costa Rica' },
          ],
          rows: [
            [
              { fr: 'Décembre à février', es: 'Diciembre a febrero' },
              {
                fr: 'hiver : froid, jours courts',
                es: 'invierno: frío, días cortos',
              },
              {
                fr: 'saison sèche : soleil, vent, peu de pluie',
                es: 'estación seca: sol, viento, poca lluvia',
              },
            ],
            [
              { fr: 'Mars à mai', es: 'Marzo a mayo' },
              {
                fr: 'printemps : il fait de plus en plus doux',
                es: 'primavera: el clima es cada vez más templado',
              },
              {
                fr: 'fin de la saison sèche, puis arrivée des pluies en mai',
                es: 'fin de la estación seca y llegada de las lluvias en mayo',
              },
            ],
            [
              { fr: 'Juin à août', es: 'Junio a agosto' },
              {
                fr: 'été : chaud, jours longs',
                es: 'verano: calor, días largos',
              },
              {
                fr: 'saison des pluies, souvent avec une pause plus sèche de quelques semaines',
                es: 'estación lluviosa, a menudo con una pausa más seca de algunas semanas',
              },
            ],
            [
              { fr: 'Septembre à novembre', es: 'Septiembre a noviembre' },
              {
                fr: 'automne : il fait de plus en plus frais',
                es: 'otoño: el clima es cada vez más fresco',
              },
              {
                fr: 'saison des pluies, avec les mois les plus pluvieux',
                es: 'estación lluviosa, con los meses más lluviosos',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: '« Verano » et « invierno »',
            es: '«Verano» e «invierno»',
          },
          body: {
            fr: 'Au Costa Rica, on appelle souvent la saison sèche « verano » (été) et la saison des pluies « invierno » (hiver). Pourtant, la température change peu d’une saison à l’autre : ce qui change, c’est la pluie. Il fait plus frais en montagne qu’au bord de la mer, en toute saison.\n\nSur la côte caraïbe, il pleut une bonne partie de l’année et le calendrier des pluies est différent.',
            es: 'En Costa Rica, a la estación seca se le suele llamar «verano» y a la estación lluviosa, «invierno». Sin embargo, la temperatura cambia poco de una estación a otra: lo que cambia es la lluvia. En la montaña hace más fresco que a la orilla del mar, en cualquier época del año.\n\nEn la costa del Caribe llueve buena parte del año y el calendario de las lluvias es distinto.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-pres-equateur',
            kind: 'choice',
            prompt: {
              fr: 'Pourquoi la durée du jour change-t-elle peu au Costa Rica ?',
              es: '¿Por qué la duración del día cambia poco en Costa Rica?',
            },
            options: [
              {
                id: 'equateur',
                text: {
                  fr: 'Parce que le pays est proche de l’équateur',
                  es: 'Porque el país está cerca del ecuador',
                },
              },
              {
                id: 'mers',
                text: {
                  fr: 'Parce que le pays est entre deux mers',
                  es: 'Porque el país está entre dos mares',
                },
              },
              {
                id: 'volcans',
                text: {
                  fr: 'Parce que le pays a des volcans',
                  es: 'Porque el país tiene volcanes',
                },
              },
              {
                id: 'distance',
                text: {
                  fr: 'Parce que le pays est plus près du Soleil',
                  es: 'Porque el país está más cerca del Sol',
                },
              },
            ],
            answer: 'equateur',
            hint: {
              fr: 'Regarde où se trouve le pays sur la Terre, par rapport aux pôles.',
              es: 'Mira dónde está el país en la Tierra, con respecto a los polos.',
            },
            explanation: {
              fr: 'La ligne entre le jour et la nuit coupe toujours l’équateur en deux moitiés égales. Près de l’équateur, le jour dure donc presque 12 heures toute l’année.',
              es: 'La línea entre el día y la noche siempre corta el ecuador en dos mitades iguales. Cerca del ecuador, el día dura entonces casi 12 horas todo el año.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'La Terre est la **troisième** des huit planètes qui tournent autour du Soleil, une étoile.',
      es: 'La Tierra es el **tercero** de los ocho planetas que giran alrededor del Sol, una estrella.',
    },
    {
      fr: 'La Terre tourne sur elle-même en **24 heures** environ. La moitié tournée vers le Soleil a le jour, l’autre moitié a la nuit.',
      es: 'La Tierra gira sobre sí misma en unas **24 horas**. La mitad que mira hacia el Sol tiene el día y la otra mitad, la noche.',
    },
    {
      fr: 'La Terre fait le tour du Soleil en **365 jours** environ : c’est une année.',
      es: 'La Tierra da la vuelta al Sol en unos **365 días**: es un año.',
    },
    {
      fr: 'Les saisons viennent de l’**inclinaison de l’axe** de la Terre. En juin, la moitié nord penche vers le Soleil : rayons plus droits et jours plus longs.',
      es: 'Las estaciones vienen de la **inclinación del eje** de la Tierra. En junio, la mitad norte se inclina hacia el Sol: rayos más derechos y días más largos.',
    },
    {
      fr: 'Près de l’équateur, le jour dure presque 12 heures toute l’année. Au Costa Rica, on distingue une saison sèche et une saison des pluies.',
      es: 'Cerca del ecuador, el día dura casi 12 horas todo el año. En Costa Rica se distinguen una estación seca y una estación lluviosa.',
    },
  ],
  terms: [
    {
      term: { fr: 'étoile', es: 'étoile (estrella)' },
      definition: {
        fr: 'Une énorme boule de gaz très chaud qui produit sa propre lumière, comme le Soleil.',
        es: 'Una enorme bola de gas muy caliente que produce su propia luz, como el Sol.',
      },
    },
    {
      term: { fr: 'planète', es: 'planète (planeta)' },
      definition: {
        fr: 'Un gros astre qui tourne autour d’une étoile et renvoie sa lumière.',
        es: 'Un astro grande que gira alrededor de una estrella y refleja su luz.',
      },
    },
    {
      term: { fr: 'satellite', es: 'satellite (satélite)' },
      definition: {
        fr: 'Un astre qui tourne autour d’une planète. La Lune est le satellite de la Terre.',
        es: 'Un astro que gira alrededor de un planeta. La Luna es el satélite de la Tierra.',
      },
    },
    {
      term: { fr: 'système solaire', es: 'système solaire (sistema solar)' },
      definition: {
        fr: 'Le Soleil et tout ce qui tourne autour de lui : planètes, lunes, astéroïdes, comètes.',
        es: 'El Sol y todo lo que gira a su alrededor: planetas, lunas, asteroides, cometas.',
      },
    },
    {
      term: { fr: 'rotation', es: 'rotation (rotación)' },
      definition: {
        fr: 'Le tour de la Terre sur elle-même, en 24 heures environ.',
        es: 'La vuelta de la Tierra sobre sí misma, en unas 24 horas.',
      },
    },
    {
      term: { fr: 'révolution', es: 'révolution (traslación)' },
      definition: {
        fr: 'Le tour de la Terre autour du Soleil, en 365 jours environ.',
        es: 'La vuelta de la Tierra alrededor del Sol, en unos 365 días.',
      },
    },
    {
      term: { fr: 'axe', es: 'axe (eje)' },
      definition: {
        fr: 'La ligne imaginaire qui passe par les deux pôles et autour de laquelle la Terre tourne.',
        es: 'La línea imaginaria que pasa por los dos polos y alrededor de la cual gira la Tierra.',
      },
    },
    {
      term: { fr: 'équateur', es: 'équateur (ecuador)' },
      definition: {
        fr: 'La ligne imaginaire qui fait le tour de la Terre à égale distance des deux pôles.',
        es: 'La línea imaginaria que rodea la Tierra a igual distancia de los dos polos.',
      },
    },
  ],
  practice: [
    {
      id: 'p-ordre-planetes',
      kind: 'order',
      layout: 'liste',
      prompt: {
        fr: 'Range les planètes de la plus proche à la plus éloignée du Soleil.',
        es: 'Ordena los planetas del más cercano al más lejano del Sol.',
      },
      items: [
        { id: 'mercure', text: { fr: 'Mercure', es: 'Mercurio' } },
        { id: 'venus', text: { fr: 'Vénus', es: 'Venus' } },
        { id: 'terre', text: { fr: 'Terre', es: 'Tierra' } },
        { id: 'mars', text: { fr: 'Mars', es: 'Marte' } },
        { id: 'jupiter', text: 'Jupiter' },
        { id: 'saturne', text: { fr: 'Saturne', es: 'Saturno' } },
        { id: 'uranus', text: { fr: 'Uranus', es: 'Urano' } },
        { id: 'neptune', text: { fr: 'Neptune', es: 'Neptuno' } },
      ],
      hint: {
        fr: 'Pense à la phrase « Me Voici Toute Mouillée, J’ai Suivi Un Nuage ».',
        es: 'Piensa en la frase «Mi Vieja Tía Marta Jamás Supo Usar Nada».',
      },
      explanation: {
        fr: 'Mercure, Vénus, Terre, Mars, puis les géantes : Jupiter, Saturne, Uranus, Neptune. Les quatre premières sont rocheuses.',
        es: 'Mercurio, Venus, Tierra, Marte y luego los gigantes: Júpiter, Saturno, Urano, Neptuno. Los cuatro primeros son rocosos.',
      },
    },
    {
      id: 'p-astres',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque astre dans la bonne famille.',
        es: 'Clasifica cada astro en la familia correcta.',
      },
      categories: [
        { id: 'etoile', label: { fr: 'Étoile', es: 'Estrella' } },
        { id: 'planete', label: { fr: 'Planète', es: 'Planeta' } },
        { id: 'satellite', label: { fr: 'Satellite', es: 'Satélite' } },
      ],
      items: [
        {
          id: 'soleil',
          text: { fr: 'le Soleil', es: 'el Sol' },
          category: 'etoile',
        },
        {
          id: 'polaire',
          text: { fr: 'l’étoile Polaire', es: 'la estrella Polar' },
          category: 'etoile',
        },
        {
          id: 'terre',
          text: { fr: 'la Terre', es: 'la Tierra' },
          category: 'planete',
        },
        { id: 'mars', text: { fr: 'Mars', es: 'Marte' }, category: 'planete' },
        { id: 'jupiter', text: 'Jupiter', category: 'planete' },
        {
          id: 'lune',
          text: { fr: 'la Lune', es: 'la Luna' },
          category: 'satellite',
        },
      ],
      hint: {
        fr: 'Une étoile produit sa lumière. Une planète tourne autour d’une étoile. Un satellite tourne autour d’une planète.',
        es: 'Una estrella produce su luz. Un planeta gira alrededor de una estrella. Un satélite gira alrededor de un planeta.',
      },
      explanation: {
        fr: 'Le Soleil et l’étoile Polaire produisent leur lumière : ce sont des étoiles. La Terre, Mars et Jupiter tournent autour du Soleil : ce sont des planètes. La Lune tourne autour de la Terre : c’est un satellite.',
        es: 'El Sol y la estrella Polar producen su luz: son estrellas. La Tierra, Marte y Júpiter giran alrededor del Sol: son planetas. La Luna gira alrededor de la Tierra: es un satélite.',
      },
    },
    {
      id: 'p-rocheuses',
      kind: 'multi',
      prompt: {
        fr: 'Quelles planètes sont rocheuses ?',
        es: '¿Qué planetas son rocosos?',
      },
      options: [
        { id: 'mercure', text: { fr: 'Mercure', es: 'Mercurio' } },
        { id: 'venus', text: { fr: 'Vénus', es: 'Venus' } },
        { id: 'terre', text: { fr: 'Terre', es: 'Tierra' } },
        { id: 'mars', text: { fr: 'Mars', es: 'Marte' } },
        { id: 'jupiter', text: 'Jupiter' },
        { id: 'saturne', text: { fr: 'Saturne', es: 'Saturno' } },
      ],
      answers: ['mercure', 'venus', 'terre', 'mars'],
      hint: {
        fr: 'Relis la colonne « Type » du tableau des planètes.',
        es: 'Vuelve a leer la columna «Tipo» de la tabla de los planetas.',
      },
      explanation: {
        fr: 'Les quatre planètes les plus proches du Soleil sont rocheuses : elles ont un sol solide. Jupiter et Saturne sont des géantes sans sol solide.',
        es: 'Los cuatro planetas más cercanos al Sol son rocosos: tienen un suelo sólido. Júpiter y Saturno son gigantes sin suelo sólido.',
      },
    },
    {
      id: 'p-durees',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec la bonne durée.',
        es: 'Completa con la duración correcta.',
      },
      text: {
        fr: 'La Terre fait un tour sur elle-même en {1}. Elle fait le tour du Soleil en {2}.',
        es: 'La Tierra da una vuelta sobre sí misma en {1}. Da la vuelta al Sol en {2}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: '24 heures environ', es: 'unas 24 horas' },
            { fr: '365 jours environ', es: 'unos 365 días' },
            { fr: 'un mois environ', es: 'un mes más o menos' },
          ],
          answer: 0,
        },
        {
          id: '2',
          options: [
            { fr: '24 heures environ', es: 'unas 24 horas' },
            { fr: '365 jours environ', es: 'unos 365 días' },
            { fr: 'un mois environ', es: 'un mes más o menos' },
          ],
          answer: 1,
        },
      ],
      hint: {
        fr: 'Un tour sur elle-même donne un jour et une nuit. Un tour du Soleil donne une année.',
        es: 'Una vuelta sobre sí misma da un día y una noche. Una vuelta al Sol da un año.',
      },
      explanation: {
        fr: 'La rotation dure environ 24 heures : un jour et une nuit. La révolution dure environ 365 jours : une année.',
        es: 'La rotación dura unas 24 horas: un día y una noche. La traslación dura unos 365 días: un año.',
      },
    },
    {
      id: 'p-cause-nuit',
      kind: 'choice',
      prompt: {
        fr: 'Pourquoi fait-il nuit là où tu vis ?',
        es: '¿Por qué es de noche donde vives?',
      },
      options: [
        {
          id: 'rotation',
          text: {
            fr: 'La Terre a tourné : ton pays est du côté opposé au Soleil.',
            es: 'La Tierra giró: tu país está del lado opuesto al Sol.',
          },
        },
        {
          id: 'soleil-tourne',
          text: {
            fr: 'Le Soleil est passé derrière la Terre en tournant autour d’elle.',
            es: 'El Sol pasó detrás de la Tierra girando a su alrededor.',
          },
        },
        {
          id: 'eteint',
          text: {
            fr: 'Le Soleil s’éteint chaque soir.',
            es: 'El Sol se apaga cada noche.',
          },
        },
        {
          id: 'lune',
          text: {
            fr: 'La Lune cache le Soleil.',
            es: 'La Luna tapa el Sol.',
          },
        },
      ],
      answer: 'rotation',
      hint: {
        fr: 'Repense à l’autocollant sur la balle qui tourne.',
        es: 'Recuerda la calcomanía en la pelota que gira.',
      },
      explanation: {
        fr: 'La Terre tourne sur elle-même. Quand ton pays passe du côté opposé au Soleil, il est dans l’ombre de la Terre : il fait nuit. Le Soleil continue de briller pour l’autre moitié.',
        es: 'La Tierra gira sobre sí misma. Cuando tu país pasa al lado opuesto al Sol, queda en la sombra de la Tierra: es de noche. El Sol sigue brillando para la otra mitad.',
      },
    },
    {
      id: 'p-moitie',
      kind: 'truefalse',
      prompt: {
        fr: 'À chaque instant, la moitié de la Terre est éclairée par le Soleil.',
        es: 'En todo momento, la mitad de la Tierra está iluminada por el Sol.',
      },
      answer: true,
      hint: {
        fr: 'Regarde la balle éclairée par la lampe.',
        es: 'Mira la pelota iluminada por la linterna.',
      },
      explanation: {
        fr: 'Vrai. Le Soleil éclaire la moitié de la Terre tournée vers lui. Comme la Terre tourne, ce n’est jamais la même moitié longtemps.',
        es: 'Verdadero. El Sol ilumina la mitad de la Tierra que mira hacia él. Como la Tierra gira, nunca es la misma mitad por mucho tiempo.',
      },
    },
    {
      id: 'p-cause-saisons',
      kind: 'choice',
      prompt: {
        fr: 'Qu’est-ce qui explique les saisons en France ?',
        es: '¿Qué explica las estaciones en Francia?',
      },
      options: [
        {
          id: 'axe',
          text: {
            fr: 'L’axe de la Terre est penché : en juin, la moitié nord penche vers le Soleil.',
            es: 'El eje de la Tierra está inclinado: en junio, la mitad norte se inclina hacia el Sol.',
          },
        },
        {
          id: 'distance',
          text: {
            fr: 'En été, la Terre est plus près du Soleil.',
            es: 'En verano, la Tierra está más cerca del Sol.',
          },
        },
        {
          id: 'soleil-fort',
          text: {
            fr: 'En été, le Soleil brille plus fort.',
            es: 'En verano, el Sol brilla con más fuerza.',
          },
        },
        {
          id: 'vitesse',
          text: {
            fr: 'En été, la Terre tourne plus vite sur elle-même.',
            es: 'En verano, la Tierra gira más rápido sobre sí misma.',
          },
        },
      ],
      answer: 'axe',
      hint: {
        fr: 'Repense au test de l’hypothèse sur la distance.',
        es: 'Recuerda la prueba de la hipótesis sobre la distancia.',
      },
      explanation: {
        fr: 'La Terre est au plus près du Soleil en janvier, en plein hiver en France : la distance n’explique pas les saisons. C’est l’axe penché qui donne à la moitié nord des rayons plus droits et des jours plus longs en juin.',
        es: 'La Tierra está más cerca del Sol en enero, en pleno invierno de Francia: la distancia no explica las estaciones. El eje inclinado es lo que le da a la mitad norte rayos más derechos y días más largos en junio.',
      },
    },
    {
      id: 'p-hemispheres',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque mois et chaque pays à sa saison.',
        es: 'Une cada mes y cada país con su estación.',
      },
      pairs: [
        {
          id: 'france-decembre',
          left: { fr: 'France, décembre', es: 'Francia, diciembre' },
          right: { fr: 'hiver', es: 'invierno' },
        },
        {
          id: 'argentine-decembre',
          left: { fr: 'Argentine, décembre', es: 'Argentina, diciembre' },
          right: { fr: 'été', es: 'verano' },
        },
        {
          id: 'france-avril',
          left: { fr: 'France, avril', es: 'Francia, abril' },
          right: { fr: 'printemps', es: 'primavera' },
        },
        {
          id: 'argentine-avril',
          left: { fr: 'Argentine, avril', es: 'Argentina, abril' },
          right: { fr: 'automne', es: 'otoño' },
        },
      ],
      hint: {
        fr: 'L’Argentine est dans la moitié sud de la Terre. Quand la moitié nord penche vers le Soleil, la moitié sud penche de l’autre côté.',
        es: 'Argentina está en la mitad sur de la Tierra. Cuando la mitad norte se inclina hacia el Sol, la mitad sur se inclina hacia el otro lado.',
      },
      explanation: {
        fr: 'Les saisons sont inversées entre les deux moitiés de la Terre. Décembre : hiver en France, été en Argentine. Avril : printemps en France, automne en Argentine.',
        es: 'Las estaciones están invertidas entre las dos mitades de la Tierra. Diciembre: invierno en Francia, verano en Argentina. Abril: primavera en Francia, otoño en Argentina.',
      },
    },
    {
      id: 'p-ecart-paris',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'D’après le graphique, combien d’heures de jour de plus y a-t-il à Paris en juin qu’en décembre ?',
        es: 'Según el gráfico, ¿cuántas horas más de día hay en París en junio que en diciembre?',
      },
      visual: {
        kind: 'bars',
        unit: { fr: 'heures', es: 'horas' },
        data: [
          { label: { fr: 'Paris, juin', es: 'París, junio' }, value: 16 },
          {
            label: { fr: 'Paris, décembre', es: 'París, diciembre' },
            value: 8,
          },
          {
            label: { fr: 'San José, juin', es: 'San José, junio' },
            value: 12.7,
          },
          {
            label: { fr: 'San José, décembre', es: 'San José, diciembre' },
            value: 11.5,
          },
        ],
      },
      answers: ['8'],
      suffix: { fr: 'heures', es: 'horas' },
      hint: {
        fr: 'Lis la barre de juin et celle de décembre pour Paris, puis fais une soustraction.',
        es: 'Lee la barra de junio y la de diciembre para París y luego haz una resta.',
      },
      explanation: {
        fr: '16 − 8 = 8. À Paris, le jour de juin dure environ 8 heures de plus que celui de décembre. À San José, l’écart est d’à peine plus d’une heure.',
        es: '16 − 8 = 8. En París, el día de junio dura unas 8 horas más que el de diciembre. En San José, la diferencia es de apenas algo más de una hora.',
      },
    },
    {
      id: 'p-france-costa-rica',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque phrase : parle-t-elle de la France ou du Costa Rica ?',
        es: 'Clasifica cada frase: ¿habla de Francia o de Costa Rica?',
      },
      categories: [
        { id: 'france', label: { fr: 'France', es: 'Francia' } },
        { id: 'costa-rica', label: 'Costa Rica' },
      ],
      items: [
        {
          id: 'quatre',
          text: {
            fr: 'Il y a quatre saisons : printemps, été, automne, hiver.',
            es: 'Hay cuatro estaciones: primavera, verano, otoño, invierno.',
          },
          category: 'france',
        },
        {
          id: 'seche',
          text: {
            fr: 'On distingue une saison sèche et une saison des pluies.',
            es: 'Se distinguen una estación seca y una estación lluviosa.',
          },
          category: 'costa-rica',
        },
        {
          id: 'seize',
          text: {
            fr: 'Fin juin, le jour dure environ 16 heures.',
            es: 'A finales de junio, el día dura unas 16 horas.',
          },
          category: 'france',
        },
        {
          id: 'douze',
          text: {
            fr: 'Le jour dure presque 12 heures toute l’année.',
            es: 'El día dura casi 12 horas todo el año.',
          },
          category: 'costa-rica',
        },
        {
          id: 'froid',
          text: {
            fr: 'Il fait froid en décembre et en janvier.',
            es: 'Hace frío en diciembre y en enero.',
          },
          category: 'france',
        },
        {
          id: 'temperature',
          text: {
            fr: 'La température change peu d’une saison à l’autre.',
            es: 'La temperatura cambia poco de una estación a otra.',
          },
          category: 'costa-rica',
        },
      ],
      hint: {
        fr: 'Lequel des deux pays est proche de l’équateur ?',
        es: '¿Cuál de los dos países está cerca del ecuador?',
      },
      explanation: {
        fr: 'Loin de l’équateur, la France a des jours très longs en été, très courts en hiver, et quatre saisons de températures différentes. Près de l’équateur, le Costa Rica a des jours presque égaux et des saisons marquées par la pluie.',
        es: 'Lejos del ecuador, Francia tiene días muy largos en verano, muy cortos en invierno, y cuatro estaciones con temperaturas distintas. Cerca del ecuador, Costa Rica tiene días casi iguales y estaciones marcadas por la lluvia.',
      },
    },
    {
      id: 'p-heure-paris',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Ana se réveille à 8 h du matin à San José. C’est l’hiver en France, et Paris a 7 heures d’avance sur San José. Quelle heure est-il à Paris ?',
        es: 'Ana se despierta a las 8 de la mañana en San José. Es invierno en Francia, y París lleva 7 horas de adelanto sobre San José. ¿Qué hora es en París?',
      },
      answers: ['15'],
      suffix: 'h',
      hint: {
        fr: 'Ajoute l’avance de Paris à l’heure de San José.',
        es: 'Suma el adelanto de París a la hora de San José.',
      },
      explanation: {
        fr: '8 + 7 = 15. Il est 15 h à Paris. Comme la Terre tourne d’ouest en est, le Soleil s’y est levé bien avant.',
        es: '8 + 7 = 15. Son las 15 h en París. Como la Tierra gira de oeste a este, allí el Sol salió mucho antes.',
      },
    },
    {
      id: 'p-annee-mars',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Mars fait le tour du Soleil en 687 jours. La Terre le fait en 365 jours. Combien de jours de plus dure une année sur Mars ?',
        es: 'Marte da la vuelta al Sol en 687 días. La Tierra lo hace en 365 días. ¿Cuántos días más dura un año en Marte?',
      },
      answers: ['322'],
      suffix: { fr: 'jours', es: 'días' },
      hint: {
        fr: 'Cherche l’écart entre les deux durées : c’est une soustraction.',
        es: 'Busca la diferencia entre las dos duraciones: es una resta.',
      },
      explanation: {
        fr: '687 − 365 = 322. Mars est plus loin du Soleil que la Terre : son tour est plus long.',
        es: '687 − 365 = 322. Marte está más lejos del Sol que la Tierra: su vuelta es más larga.',
      },
    },
  ],
  quiz: [
    {
      id: 'q-plus-proche',
      kind: 'choice',
      prompt: {
        fr: 'Quelle planète est la plus proche du Soleil ?',
        es: '¿Qué planeta está más cerca del Sol?',
      },
      options: [
        { id: 'mercure', text: { fr: 'Mercure', es: 'Mercurio' } },
        { id: 'venus', text: { fr: 'Vénus', es: 'Venus' } },
        { id: 'terre', text: { fr: 'la Terre', es: 'la Tierra' } },
        { id: 'lune', text: { fr: 'la Lune', es: 'la Luna' } },
      ],
      answer: 'mercure',
      explanation: {
        fr: 'Mercure est la première planète en partant du Soleil. Vénus vient en deuxième, la Terre en troisième. La Lune n’est pas une planète : c’est le satellite de la Terre.',
        es: 'Mercurio es el primer planeta contando desde el Sol. Venus es el segundo y la Tierra, el tercero. La Luna no es un planeta: es el satélite de la Tierra.',
      },
    },
    {
      id: 'q-soleil-etoile',
      kind: 'truefalse',
      prompt: {
        fr: 'Le Soleil est une planète.',
        es: 'El Sol es un planeta.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. Le Soleil produit sa propre lumière : c’est une étoile. Les planètes tournent autour de lui et renvoient sa lumière.',
        es: 'Falso. El Sol produce su propia luz: es una estrella. Los planetas giran a su alrededor y reflejan su luz.',
      },
    },
    {
      id: 'q-lever-coucher',
      kind: 'choice',
      prompt: {
        fr: 'Le Soleil semble se lever à l’est et se coucher à l’ouest. Pourquoi ?',
        es: 'El Sol parece salir por el este y ponerse por el oeste. ¿Por qué?',
      },
      options: [
        {
          id: 'rotation',
          text: {
            fr: 'Parce que la Terre tourne sur elle-même, d’ouest en est',
            es: 'Porque la Tierra gira sobre sí misma, de oeste a este',
          },
        },
        {
          id: 'soleil-tourne',
          text: {
            fr: 'Parce que le Soleil tourne autour de la Terre en un jour',
            es: 'Porque el Sol gira alrededor de la Tierra en un día',
          },
        },
        {
          id: 'revolution',
          text: {
            fr: 'Parce que la Terre fait le tour du Soleil en un jour',
            es: 'Porque la Tierra da la vuelta al Sol en un día',
          },
        },
      ],
      answer: 'rotation',
      explanation: {
        fr: 'C’est la rotation de la Terre qui fait défiler le Soleil dans notre ciel, comme les arbres semblent défiler quand le bus roule. Le tour du Soleil, lui, prend une année.',
        es: 'La rotación de la Tierra es lo que hace pasar el Sol por nuestro cielo, como los árboles parecen pasar cuando el bus avanza. La vuelta al Sol, en cambio, tarda un año.',
      },
    },
    {
      id: 'q-annee',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Combien de jours environ dure un tour de la Terre autour du Soleil ?',
        es: '¿Cuántos días dura más o menos una vuelta de la Tierra alrededor del Sol?',
      },
      answers: ['365', '365,25'],
      suffix: { fr: 'jours', es: 'días' },
      explanation: {
        fr: 'Un tour du Soleil dure environ 365 jours et un quart : c’est une année. Ce quart de jour explique le 29 février, ajouté presque tous les quatre ans.',
        es: 'Una vuelta al Sol dura unos 365 días y un cuarto: es un año. Ese cuarto de día explica el 29 de febrero, que se añade casi cada cuatro años.',
      },
    },
    {
      id: 'q-juin-nord',
      kind: 'choice',
      prompt: {
        fr: 'En juin, quelle moitié de la Terre penche vers le Soleil ?',
        es: 'En junio, ¿qué mitad de la Tierra se inclina hacia el Sol?',
      },
      options: [
        {
          id: 'nord',
          text: {
            fr: 'La moitié nord, avec la France et le Costa Rica',
            es: 'La mitad norte, con Francia y Costa Rica',
          },
        },
        {
          id: 'sud',
          text: {
            fr: 'La moitié sud, avec l’Argentine',
            es: 'La mitad sur, con Argentina',
          },
        },
        {
          id: 'aucune',
          text: {
            fr: 'Aucune : l’axe est droit en juin',
            es: 'Ninguna: el eje está derecho en junio',
          },
        },
      ],
      answer: 'nord',
      explanation: {
        fr: 'En juin, la moitié nord penche vers le Soleil : c’est l’été en France. Six mois plus tard, la Terre est de l’autre côté du Soleil et c’est la moitié sud qui penche vers lui.',
        es: 'En junio, la mitad norte se inclina hacia el Sol: es verano en Francia. Seis meses después, la Tierra está del otro lado del Sol y es la mitad sur la que se inclina hacia él.',
      },
    },
    {
      id: 'q-distance',
      kind: 'truefalse',
      prompt: {
        fr: 'En France, c’est l’été parce que la Terre est alors plus près du Soleil.',
        es: 'En Francia es verano porque la Tierra está entonces más cerca del Sol.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. La Terre est au plus près du Soleil début janvier, en plein hiver en France. Les saisons viennent de l’inclinaison de l’axe.',
        es: 'Falso. La Tierra está más cerca del Sol a principios de enero, en pleno invierno de Francia. Las estaciones vienen de la inclinación del eje.',
      },
    },
    {
      id: 'q-quito',
      kind: 'choice',
      prompt: {
        fr: 'Quito, la capitale de l’Équateur, est presque sur la ligne de l’équateur. Combien de temps dure le jour à Quito le 21 décembre ?',
        es: 'Quito, la capital de Ecuador, está casi sobre la línea del ecuador. ¿Cuánto dura el día en Quito el 21 de diciembre?',
      },
      options: [
        { id: 'douze', text: { fr: 'Environ 12 heures', es: 'Unas 12 horas' } },
        { id: 'huit', text: { fr: 'Environ 8 heures', es: 'Unas 8 horas' } },
        { id: 'seize', text: { fr: 'Environ 16 heures', es: 'Unas 16 horas' } },
        { id: 'vingt-quatre', text: { fr: '24 heures', es: '24 horas' } },
      ],
      answer: 'douze',
      explanation: {
        fr: 'Sur l’équateur, le jour dure environ 12 heures toute l’année, en juin comme en décembre. 8 heures, c’est le jour de décembre à Paris, loin de l’équateur.',
        es: 'Sobre el ecuador, el día dura unas 12 horas todo el año, en junio y en diciembre. 8 horas es el día de diciembre en París, lejos del ecuador.',
      },
    },
    {
      id: 'q-pluie-temperature',
      kind: 'cloze',
      prompt: {
        fr: 'Complète la comparaison.',
        es: 'Completa la comparación.',
      },
      text: {
        fr: 'Au Costa Rica, ce qui change le plus d’une saison à l’autre, c’est {1}. En France, c’est surtout {2} et la durée du jour.',
        es: 'En Costa Rica, lo que más cambia de una estación a otra es {1}. En Francia, es sobre todo {2} y la duración del día.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'la pluie', es: 'la lluvia' },
            { fr: 'la température', es: 'la temperatura' },
            { fr: 'la durée du jour', es: 'la duración del día' },
          ],
          answer: 0,
        },
        {
          id: '2',
          options: [
            { fr: 'la température', es: 'la temperatura' },
            { fr: 'la pluie', es: 'la lluvia' },
            { fr: 'la distance au Soleil', es: 'la distancia al Sol' },
          ],
          answer: 0,
        },
      ],
      explanation: {
        fr: 'Près de l’équateur, le Costa Rica a des jours presque égaux et une température stable : ses saisons sont sèche ou pluvieuse. Loin de l’équateur, la France a des étés chauds aux jours longs et des hivers froids aux jours courts.',
        es: 'Cerca del ecuador, Costa Rica tiene días casi iguales y una temperatura estable: sus estaciones son seca o lluviosa. Lejos del ecuador, Francia tiene veranos calurosos de días largos e inviernos fríos de días cortos.',
      },
    },
  ],
  flashcards: [
    {
      id: 'ordre-planetes',
      front: {
        fr: 'Cite les huit planètes dans l’ordre, en partant du Soleil.',
        es: 'Nombra los ocho planetas en orden, contando desde el Sol.',
      },
      back: {
        fr: 'Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune.',
        es: 'Mercurio, Venus, Tierra, Marte, Júpiter, Saturno, Urano, Neptuno.',
      },
    },
    {
      id: 'rotation',
      front: {
        fr: 'Combien de temps met la Terre pour tourner sur elle-même ?',
        es: '¿Cuánto tarda la Tierra en girar sobre sí misma?',
      },
      back: {
        fr: 'Environ 24 heures : un jour et une nuit.',
        es: 'Unas 24 horas: un día y una noche.',
      },
    },
    {
      id: 'revolution',
      front: {
        fr: 'Combien de temps met la Terre pour faire le tour du Soleil ?',
        es: '¿Cuánto tarda la Tierra en dar la vuelta al Sol?',
      },
      back: {
        fr: 'Environ 365 jours : une année.',
        es: 'Unos 365 días: un año.',
      },
    },
    {
      id: 'jour-nuit',
      front: {
        fr: 'Pourquoi y a-t-il le jour et la nuit ?',
        es: '¿Por qué hay día y noche?',
      },
      back: {
        fr: 'La Terre tourne sur elle-même : la moitié tournée vers le Soleil a le jour.',
        es: 'La Tierra gira sobre sí misma: la mitad que mira hacia el Sol tiene el día.',
      },
    },
    {
      id: 'saisons',
      front: {
        fr: 'Qu’est-ce qui cause les saisons ?',
        es: '¿Qué causa las estaciones?',
      },
      back: {
        fr: 'L’inclinaison de l’axe de la Terre.',
        es: 'La inclinación del eje de la Tierra.',
      },
    },
    {
      id: 'equateur',
      front: {
        fr: 'Combien de temps dure le jour sur l’équateur ?',
        es: '¿Cuánto dura el día sobre el ecuador?',
      },
      back: {
        fr: 'Environ 12 heures, toute l’année.',
        es: 'Unas 12 horas, todo el año.',
      },
    },
    {
      id: 'costa-rica',
      front: {
        fr: 'Quelles sont les deux saisons de la Vallée centrale du Costa Rica ?',
        es: '¿Cuáles son las dos estaciones del Valle Central de Costa Rica?',
      },
      back: {
        fr: 'La saison sèche, de décembre à avril environ, et la saison des pluies, de mai à novembre environ.',
        es: 'La estación seca, de diciembre a abril más o menos, y la estación lluviosa, de mayo a noviembre más o menos.',
      },
    },
  ],
}
