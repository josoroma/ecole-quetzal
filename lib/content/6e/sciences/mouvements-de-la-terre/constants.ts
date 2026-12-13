import type { Lesson } from '@/lib/content/schema'

export const SIXIEME_SCIENCES_MOUVEMENTS_DE_LA_TERRE: Lesson = {
  slug: 'mouvements-de-la-terre',
  title: {
    fr: 'Expliquer le trajet du Soleil, les ombres et les saisons',
    es: 'Explicar el recorrido del Sol, las sombras y las estaciones',
  },
  summary: {
    fr: 'Le Soleil semble traverser le ciel, et l’ombre d’un bâton tourne avec lui. Tu vas expliquer ces mouvements, l’année et les saisons, puis comparer deux modèles du ciel.',
    es: 'El Sol parece cruzar el cielo y la sombra de un palo gira con él. Vas a explicar estos movimientos, el año y las estaciones, y luego comparar dos modelos del cielo.',
  },
  minutes: 50,
  objectives: [
    {
      fr: 'Je sais décrire le trajet du Soleil dans le ciel et l’expliquer par la rotation de la Terre.',
      es: 'Sé describir el recorrido del Sol en el cielo y explicarlo por la rotación de la Tierra.',
    },
    {
      fr: 'Je sais prévoir la direction et la longueur de l’ombre d’un bâton au cours d’une journée.',
      es: 'Sé prever la dirección y el largo de la sombra de un palo a lo largo de un día.',
    },
    {
      fr: 'Je sais relier l’année et les saisons à la révolution de la Terre et à son axe penché.',
      es: 'Sé relacionar el año y las estaciones con la traslación de la Tierra y su eje inclinado.',
    },
    {
      fr: 'Je sais comparer le modèle géocentrique et le modèle héliocentrique, et dire pourquoi les savants ont choisi le second.',
      es: 'Sé comparar el modelo geocéntrico y el heliocéntrico, y decir por qué los sabios eligieron el segundo.',
    },
  ],
  programme: ['sciences-cycle3-2026'],
  sections: [
    {
      id: 'trajet-du-soleil',
      title: {
        fr: 'Décrire le trajet du Soleil dans le ciel',
        es: 'Describir el recorrido del Sol en el cielo',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le matin, le Soleil apparaît du côté de l’est. Il monte dans le ciel jusqu’au milieu de la journée, puis redescend. Le soir, il disparaît du côté de l’ouest. Le moment où il est au plus haut s’appelle le **midi solaire**.\n\nDeux explications sont possibles. Soit le Soleil tourne autour de la Terre en un jour. Soit la Terre tourne sur elle-même et nous emporte avec elle. Depuis le sol, on verrait exactement la même chose.',
            es: 'Por la mañana, el Sol aparece por el lado del este. Sube en el cielo hasta la mitad del día y luego vuelve a bajar. Por la tarde, desaparece por el lado del oeste. El momento en que está más alto se llama **mediodía solar** (*midi solaire*).\n\nHay dos explicaciones posibles. O el Sol gira alrededor de la Tierra en un día. O la Tierra gira sobre sí misma y nos lleva con ella. Desde el suelo, veríamos exactamente lo mismo.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Bouger par rapport à quoi ?',
            es: '¿Moverse con respecto a qué?',
          },
          body: {
            fr: 'Dans un bus, ta voisine de siège reste à côté de toi : par rapport au bus, elle est immobile. Pour un passant sur le trottoir, elle avance à la vitesse du bus. Pour décrire un mouvement, il faut dire **par rapport à quoi** on l’observe.\n\nDepuis la Terre, on voit le Soleil bouger. Depuis l’espace, on verrait la Terre tourner.',
            es: 'En un bus, la niña del asiento de al lado se queda junto a ti: con respecto al bus, está quieta. Para alguien que camina por la acera, avanza a la velocidad del bus. Para describir un movimiento, hay que decir **con respecto a qué** se observa.\n\nDesde la Tierra, vemos moverse el Sol. Desde el espacio, veríamos girar la Tierra.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Les astronomes ont établi que c’est la Terre qui tourne. Elle fait un tour sur elle-même en 24 heures environ. Elle tourne autour de son **axe**, une ligne imaginaire qui passe par les deux pôles. Ce mouvement s’appelle la **rotation**.\n\nLa Terre tourne de l’ouest vers l’est. Nous tournons avec elle, donc le Soleil semble se déplacer dans l’autre sens, de l’est vers l’ouest.',
            es: 'Los astrónomos establecieron que es la Tierra la que gira. Da una vuelta sobre sí misma en unas 24 horas. Gira alrededor de su **eje** (*axe*), una línea imaginaria que pasa por los dos polos. Este movimiento se llama **rotación** (*rotation*).\n\nLa Tierra gira de oeste a este. Nosotros giramos con ella, así que el Sol parece moverse en el otro sentido, de este a oeste.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Suis une journée au Costa Rica',
            es: 'Sigue un día en Costa Rica',
          },
          lab: { id: 'earth-sun', view: 'jour-nuit' },
          caption: {
            fr: 'Tourne la Terre et suis le marqueur du Costa Rica. Les défis te demandent le lever du Soleil, le midi et le coucher.',
            es: 'Gira la Tierra y sigue el marcador de Costa Rica. Los retos te piden la salida del Sol, el mediodía y la puesta.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-sens',
            kind: 'choice',
            prompt: {
              fr: 'Pourquoi le Soleil semble-t-il traverser le ciel de l’est vers l’ouest ?',
              es: '¿Por qué el Sol parece cruzar el cielo de este a oeste?',
            },
            options: [
              {
                id: 'rotation',
                text: {
                  fr: 'La Terre tourne sur elle-même, de l’ouest vers l’est.',
                  es: 'La Tierra gira sobre sí misma, de oeste a este.',
                },
              },
              {
                id: 'tour-soleil',
                text: {
                  fr: 'La Terre fait le tour du Soleil en une journée.',
                  es: 'La Tierra da la vuelta al Sol en un día.',
                },
              },
              {
                id: 'soleil-tourne',
                text: {
                  fr: 'Le Soleil fait le tour de la Terre chaque jour.',
                  es: 'El Sol da la vuelta a la Tierra cada día.',
                },
              },
            ],
            answer: 'rotation',
            hint: {
              fr: 'Relis l’encadré sur la voisine du bus : qui bouge vraiment ?',
              es: 'Vuelve a leer el recuadro de la niña del bus: ¿quién se mueve de verdad?',
            },
            explanation: {
              fr: 'La Terre tourne sur elle-même en 24 heures environ. Nous tournons avec elle, donc le Soleil semble passer dans l’autre sens. Le tour du Soleil, lui, dure une année.',
              es: 'La Tierra gira sobre sí misma en unas 24 horas. Nosotros giramos con ella, así que el Sol parece pasar en el otro sentido. La vuelta al Sol, en cambio, dura un año.',
            },
          },
        },
      ],
    },
    {
      id: 'ombre-du-baton',
      title: {
        fr: 'Suivre l’ombre d’un bâton pendant une journée',
        es: 'Seguir la sombra de un palo durante un día',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Plante un bâton bien droit dans un sol au soleil. Son ombre part toujours du côté opposé au Soleil. Un bâton droit qui sert à suivre le Soleil s’appelle un **gnomon**. C’est l’ancêtre du cadran solaire.\n\nQuand le Soleil est bas, près de l’horizon, l’ombre est longue. Quand il est haut, elle est courte. Au midi solaire, le Soleil est au plus haut : l’ombre est **la plus courte de la journée**. En France métropolitaine, elle pointe alors vers le nord.',
            es: 'Clava un palo bien derecho en un suelo soleado. Su sombra sale siempre hacia el lado opuesto al Sol. Un palo derecho que sirve para seguir el Sol se llama **gnomon**. Es el antepasado del reloj de sol.\n\nCuando el Sol está bajo, cerca del horizonte, la sombra es larga. Cuando está alto, es corta. Al mediodía solar, el Sol está en lo más alto: la sombra es **la más corta del día**. En Francia metropolitana (la parte de Francia que está en Europa), apunta entonces hacia el norte.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'L’ombre d’un bâton au fil d’une journée',
            es: 'La sombra de un palo a lo largo de un día',
          },
          headers: [
            { fr: 'Moment', es: 'Momento' },
            { fr: 'Où est le Soleil ?', es: '¿Dónde está el Sol?' },
            { fr: 'L’ombre', es: 'La sombra' },
          ],
          rows: [
            [
              { fr: 'Matin', es: 'Mañana' },
              { fr: 'bas, du côté de l’est', es: 'bajo, del lado del este' },
              { fr: 'longue, vers l’ouest', es: 'larga, hacia el oeste' },
            ],
            [
              { fr: 'Midi solaire', es: 'Mediodía solar' },
              { fr: 'au plus haut', es: 'en lo más alto' },
              { fr: 'la plus courte', es: 'la más corta' },
            ],
            [
              { fr: 'Fin d’après-midi', es: 'Final de la tarde' },
              { fr: 'bas, du côté de l’ouest', es: 'bajo, del lado del oeste' },
              { fr: 'longue, vers l’est', es: 'larga, hacia el este' },
            ],
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-matin',
            kind: 'choice',
            prompt: {
              fr: 'Il est 9 h du matin et le ciel est dégagé. Vers où pointe l’ombre d’un poteau ?',
              es: 'Son las 9 de la mañana y el cielo está despejado. ¿Hacia dónde apunta la sombra de un poste?',
            },
            options: [
              {
                id: 'ouest',
                text: {
                  fr: 'Plutôt vers l’ouest',
                  es: 'Más bien hacia el oeste',
                },
              },
              {
                id: 'est',
                text: { fr: 'Plutôt vers l’est', es: 'Más bien hacia el este' },
              },
              {
                id: 'aucune',
                text: {
                  fr: 'Il n’y a pas d’ombre le matin.',
                  es: 'No hay sombra por la mañana.',
                },
              },
            ],
            answer: 'ouest',
            hint: {
              fr: 'Où est le Soleil le matin ? L’ombre part du côté opposé.',
              es: '¿Dónde está el Sol por la mañana? La sombra sale hacia el lado opuesto.',
            },
            explanation: {
              fr: 'Le matin, le Soleil est du côté de l’est. L’ombre part toujours à l’opposé du Soleil : vers l’ouest.',
              es: 'Por la mañana, el Sol está del lado del este. La sombra sale siempre en sentido opuesto al Sol: hacia el oeste.',
            },
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Observation à la maison : l’ombre d’un crayon',
            es: 'Observación en casa: la sombra de un lápiz',
          },
          steps: [
            {
              text: {
                fr: '**La question.** Comment l’ombre d’un objet droit change-t-elle entre le matin et la fin de l’après-midi ?',
                es: '**La pregunta.** ¿Cómo cambia la sombra de un objeto derecho entre la mañana y el final de la tarde?',
              },
            },
            {
              text: {
                fr: '**Ta prédiction.** Écris ce que tu attends. L’ombre va-t-elle changer de longueur ? de direction ?',
                es: '**Tu predicción.** Escribe lo que esperas. ¿La sombra va a cambiar de largo? ¿De dirección?',
              },
            },
            {
              text: {
                fr: '**Le matériel.** Un crayon, une boule de pâte à modeler, un grand carton, du ruban adhésif, une règle et un stylo. Il faut une journée de soleil et un endroit dehors qui reste au soleil, comme une cour ou une terrasse.',
                es: '**El material.** Un lápiz, una bola de plastilina, un cartón grande, cinta adhesiva, una regla y un bolígrafo. Hace falta un día de sol y un lugar afuera que quede al sol, como un patio o una terraza.',
              },
            },
            {
              text: {
                fr: '**La sécurité.** Ne regarde jamais le Soleil en face, même avec des lunettes de soleil : il peut abîmer tes yeux. Tu observes seulement l’ombre, sur le carton.',
                es: '**La seguridad.** Nunca mires el Sol de frente, ni siquiera con lentes de sol: puede dañar tus ojos. Solo observas la sombra, sobre el cartón.',
              },
            },
            {
              text: {
                fr: '**Le montage.** Fixe le carton au sol avec le ruban adhésif pour qu’il ne bouge plus. Plante le crayon bien droit dans la pâte à modeler, au milieu du carton.',
                es: '**El montaje.** Fija el cartón al suelo con la cinta adhesiva para que no se mueva. Clava el lápiz bien derecho en la plastilina, en el centro del cartón.',
              },
            },
            {
              text: {
                fr: '**Les mesures.** Toutes les heures, de 9 h à 16 h, marque d’un point le bout de l’ombre. Écris l’heure à côté, puis mesure l’ombre avec la règle.',
                es: '**Las medidas.** Cada hora, de las 9 h a las 16 h, marca con un punto la punta de la sombra. Escribe la hora al lado y mide la sombra con la regla.',
              },
            },
            {
              text: {
                fr: '**L’observation.** L’ombre tourne autour du crayon : vers l’ouest le matin, vers l’est l’après-midi. Elle raccourcit jusqu’au milieu de la journée, puis rallonge.',
                es: '**La observación.** La sombra gira alrededor del lápiz: hacia el oeste en la mañana, hacia el este en la tarde. Se acorta hasta la mitad del día y luego se alarga.',
              },
            },
            {
              text: {
                fr: '**La conclusion.** Le point le plus proche du crayon marque à peu près l’ombre de midi solaire. Compare avec ta prédiction. Refais l’observation dans quelques mois : l’ombre de midi n’aura plus la même longueur.',
                es: '**La conclusión.** El punto más cercano al lápiz marca más o menos la sombra del mediodía solar. Compara con tu predicción. Repite la observación dentro de unos meses: la sombra del mediodía ya no tendrá el mismo largo.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Le piège de la montre', es: 'La trampa del reloj' },
          body: {
            fr: 'L’ombre la plus courte n’arrive pas toujours à 12 h à la montre. En France métropolitaine comme au Costa Rica, les montres donnent la même heure dans tout le pays, alors que le Soleil passe plus tôt à l’est qu’à l’ouest.\n\nAu Costa Rica, le midi solaire arrive un peu avant midi, vers 11 h 30. À Paris, il arrive vers 12 h 30 ou 13 h en hiver. En été, la France avance les montres d’une heure : il arrive alors entre 13 h 30 et 14 h.',
            es: 'La sombra más corta no siempre llega a las 12 h en el reloj. En Francia metropolitana y en Costa Rica, los relojes marcan la misma hora en todo el país, pero el Sol pasa antes por el este que por el oeste.\n\nEn Costa Rica, el mediodía solar llega un poco antes de las 12, hacia las 11:30. En París llega hacia las 12:30 o las 13 h en invierno. En verano, Francia adelanta los relojes una hora: llega entonces entre las 13:30 y las 14 h.',
          },
        },
      ],
    },
    {
      id: 'annee',
      title: {
        fr: 'Compter une année : le tour du Soleil',
        es: 'Contar un año: la vuelta al Sol',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'En même temps qu’elle tourne sur elle-même, la Terre se déplace autour du Soleil. Son trajet est presque un cercle. Ce mouvement s’appelle la **révolution**. Un tour complet dure environ **365 jours et 6 heures** : c’est une année.\n\nLe calendrier compte 365 jours. Il prend donc environ 6 heures de retard chaque année. Au bout de 4 ans, ces 4 quarts de jour font une journée entière. On l’ajoute au calendrier : c’est le **29 février**. Une année de 366 jours est une année **bissextile**, comme 2024 ou 2028.',
            es: 'Al mismo tiempo que gira sobre sí misma, la Tierra se desplaza alrededor del Sol. Su recorrido es casi un círculo. Este movimiento se llama **traslación** (*révolution*). Una vuelta completa dura unos **365 días y 6 horas**: es un año.\n\nEl calendario cuenta 365 días. Así que se atrasa unas 6 horas cada año. Al cabo de 4 años, esos 4 cuartos de día forman un día entero. Se agrega al calendario: es el **29 de febrero**. Un año de 366 días es un año **bisiesto** (*bissextile*), como 2024 o 2028.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: { fr: 'Un voyage très rapide', es: 'Un viaje muy rápido' },
          body: {
            fr: 'En un an, la Terre parcourt près de 940 millions de kilomètres autour du Soleil. Elle avance donc d’environ 30 kilomètres par seconde. Nous ne sentons rien, car tout voyage avec nous : l’air, les maisons, les océans. C’est comme dans un bus qui roule sans secousse.',
            es: 'En un año, la Tierra recorre casi 940 millones de kilómetros alrededor del Sol. Avanza entonces a unos 30 kilómetros por segundo. No sentimos nada, porque todo viaja con nosotros: el aire, las casas, los océanos. Es como en un bus que avanza sin sacudidas.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Compare l’année des planètes',
            es: 'Compara el año de los planetas',
          },
          lab: { id: 'solar-system' },
          caption: {
            fr: 'Touche une planète pour lire la durée de son année. Plus une planète est loin du Soleil, plus son tour est long.',
            es: 'Toca un planeta para leer cuánto dura su año. Cuanto más lejos del Sol está un planeta, más larga es su vuelta.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-durees',
            kind: 'match',
            prompt: {
              fr: 'Relie chaque mouvement à sa durée.',
              es: 'Une cada movimiento con su duración.',
            },
            pairs: [
              {
                id: 'rotation',
                left: {
                  fr: 'un tour de la Terre sur elle-même',
                  es: 'una vuelta de la Tierra sobre sí misma',
                },
                right: { fr: '24 heures environ', es: 'unas 24 horas' },
              },
              {
                id: 'revolution',
                left: {
                  fr: 'un tour de la Terre autour du Soleil',
                  es: 'una vuelta de la Tierra alrededor del Sol',
                },
                right: {
                  fr: '365 jours et 6 heures environ',
                  es: 'unos 365 días y 6 horas',
                },
              },
              {
                id: 'mercure',
                left: {
                  fr: 'un tour de Mercure autour du Soleil',
                  es: 'una vuelta de Mercurio alrededor del Sol',
                },
                right: { fr: '88 jours', es: '88 días' },
              },
              {
                id: 'bissextile',
                left: { fr: 'une année bissextile', es: 'un año bisiesto' },
                right: { fr: '366 jours', es: '366 días' },
              },
            ],
            hint: {
              fr: 'Une année, c’est le temps d’un tour du Soleil. Mercure est la planète la plus proche du Soleil.',
              es: 'Un año es el tiempo de una vuelta al Sol. Mercurio es el planeta más cercano al Sol.',
            },
            explanation: {
              fr: 'La rotation dure un jour, la révolution dure un an. Mercure, plus proche du Soleil, fait son tour en 88 jours. Une année bissextile a un jour de plus : 366.',
              es: 'La rotación dura un día y la traslación dura un año. Mercurio, más cerca del Sol, da su vuelta en 88 días. Un año bisiesto tiene un día más: 366.',
            },
          },
        },
      ],
    },
    {
      id: 'saisons-et-ombres',
      title: {
        fr: 'Relier les saisons à la hauteur du Soleil',
        es: 'Relacionar las estaciones con la altura del Sol',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Pendant toute sa révolution, l’axe de la Terre reste penché d’environ 23 degrés, toujours dans la même direction. En juin, la moitié nord de la Terre, l’**hémisphère nord**, penche vers le Soleil. À midi, le Soleil y monte haut et les jours sont longs : c’est l’été en France. En décembre, l’hémisphère nord penche de l’autre côté. Le Soleil de midi reste bas et les jours sont courts : c’est l’hiver en France.\n\nL’ombre de midi permet de mesurer ces changements. Plus le Soleil est haut, plus l’ombre est courte.',
            es: 'Durante toda su traslación, el eje de la Tierra se mantiene inclinado unos 23 grados, siempre en la misma dirección. En junio, la mitad norte de la Tierra, el **hemisferio norte**, se inclina hacia el Sol. Al mediodía, el Sol sube alto y los días son largos: es verano en Francia. En diciembre, el hemisferio norte se inclina hacia el otro lado. El Sol del mediodía se queda bajo y los días son cortos: es invierno en Francia.\n\nLa sombra del mediodía permite medir estos cambios. Cuanto más alto está el Sol, más corta es la sombra.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Le piège de la distance',
            es: 'La trampa de la distancia',
          },
          body: {
            fr: 'Les saisons ne viennent pas de la distance au Soleil. La Terre est au plus près du Soleil début janvier, en plein hiver pour la France. Les saisons viennent de la hauteur du Soleil à midi et de la durée du jour.',
            es: 'Las estaciones no vienen de la distancia al Sol. La Tierra está más cerca del Sol a principios de enero, en pleno invierno de Francia. Las estaciones vienen de la altura del Sol al mediodía y de la duración del día.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'À Paris, l’ombre de midi d’un bâton de 1 m',
            es: 'En París, la sombra de mediodía de un palo de 1 m',
          },
          visual: {
            kind: 'bars',
            unit: 'cm',
            data: [
              { label: { fr: 'mars', es: 'marzo' }, value: 115 },
              { label: { fr: 'juin', es: 'junio' }, value: 50 },
              { label: { fr: 'septembre', es: 'septiembre' }, value: 115 },
              { label: { fr: 'décembre', es: 'diciembre' }, value: 315 },
            ],
          },
          caption: {
            fr: 'Au midi solaire, au début de chaque saison : vers le 20 mars, le 21 juin, le 22 septembre et le 21 décembre. Valeurs arrondies, calculées pour un bâton droit sur un sol plat. En décembre, l’ombre est plus de six fois plus longue qu’en juin.',
            es: 'Al mediodía solar, al inicio de cada estación: hacia el 20 de marzo, el 21 de junio, el 22 de septiembre y el 21 de diciembre. Valores redondeados, calculados para un palo derecho en un suelo plano. En diciembre, la sombra es más de seis veces más larga que en junio.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'L’ombre de midi d’un bâton de 1 m, en France et au Costa Rica',
            es: 'La sombra de mediodía de un palo de 1 m, en Francia y en Costa Rica',
          },
          headers: [
            { fr: 'Ville', es: 'Ciudad' },
            { fr: 'Vers le 21 juin', es: 'Hacia el 21 de junio' },
            { fr: 'Vers le 21 décembre', es: 'Hacia el 21 de diciembre' },
          ],
          rows: [
            [
              { fr: 'Paris', es: 'París' },
              {
                fr: 'environ 50 cm, vers le nord',
                es: 'unos 50 cm, hacia el norte',
              },
              {
                fr: 'environ 3 m, vers le nord',
                es: 'unos 3 m, hacia el norte',
              },
            ],
            [
              'San José (Costa Rica)',
              {
                fr: 'environ 25 cm, vers le sud',
                es: 'unos 25 cm, hacia el sur',
              },
              {
                fr: 'environ 65 cm, vers le nord',
                es: 'unos 65 cm, hacia el norte',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Une ombre qui disparaît',
            es: 'Una sombra que desaparece',
          },
          body: {
            fr: 'Le Costa Rica est entre l’équateur et le tropique du Cancer. Deux fois par an, le Soleil de midi y passe juste au-dessus des têtes : un bâton droit n’a presque plus d’ombre. Cela arrive en avril, puis à la fin d’août ou au début de septembre, selon l’endroit. Entre ces deux dates, l’ombre de midi pointe vers le sud.\n\nLa France métropolitaine est au nord du tropique. Le Soleil n’y passe jamais juste au-dessus des têtes : l’ombre de midi pointe toujours vers le nord.',
            es: 'Costa Rica está entre el ecuador y el trópico de Cáncer. Dos veces al año, el Sol del mediodía pasa justo encima de las cabezas: un palo derecho casi no tiene sombra. Sucede en abril y luego a finales de agosto o a principios de septiembre, según el lugar. Entre esas dos fechas, la sombra del mediodía apunta hacia el sur.\n\nFrancia metropolitana está al norte del trópico. Allí el Sol nunca pasa justo encima de las cabezas: la sombra del mediodía apunta siempre hacia el norte.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Compare juin et décembre',
            es: 'Compara junio y diciembre',
          },
          lab: { id: 'earth-sun', view: 'saisons' },
          caption: {
            fr: 'Touche un mois sur l’orbite. Regarde de quel côté penche l’axe, puis lis la durée du jour au Costa Rica et à Paris.',
            es: 'Toca un mes en la órbita. Mira hacia qué lado se inclina el eje y luego lee la duración del día en Costa Rica y en París.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-decembre',
            kind: 'choice',
            prompt: {
              fr: 'À Paris, à quel moment de l’année l’ombre de midi d’un bâton est-elle la plus longue ?',
              es: 'En París, ¿en qué momento del año es más larga la sombra de mediodía de un palo?',
            },
            options: [
              {
                id: 'decembre',
                text: { fr: 'En décembre', es: 'En diciembre' },
              },
              { id: 'juin', text: { fr: 'En juin', es: 'En junio' } },
              { id: 'mars', text: { fr: 'En mars', es: 'En marzo' } },
              {
                id: 'jamais',
                text: {
                  fr: 'Elle a la même longueur toute l’année.',
                  es: 'Tiene el mismo largo todo el año.',
                },
              },
            ],
            answer: 'decembre',
            hint: {
              fr: 'Quand le Soleil de midi est-il le plus bas à Paris ?',
              es: '¿Cuándo está más bajo el Sol del mediodía en París?',
            },
            explanation: {
              fr: 'En décembre, l’hémisphère nord penche loin du Soleil. À Paris, le Soleil de midi reste bas : l’ombre est la plus longue de l’année, environ 3 m pour un bâton de 1 m.',
              es: 'En diciembre, el hemisferio norte se inclina en sentido contrario al Sol. En París, el Sol del mediodía se queda bajo: la sombra es la más larga del año, unos 3 m para un palo de 1 m.',
            },
          },
        },
      ],
    },
    {
      id: 'deux-modeles',
      title: {
        fr: 'Comparer deux modèles du système solaire',
        es: 'Comparar dos modelos del sistema solar',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un **modèle** est une représentation simplifiée qui explique ce que l’on observe. Pour expliquer le ciel, les savants ont défendu deux modèles pendant des siècles. « Géo » veut dire Terre en grec, et « hélio » veut dire Soleil.\n\nDans le **modèle géocentrique**, la Terre est immobile au centre. Le Soleil, la Lune et les planètes tournent autour d’elle. C’est ce que nos yeux semblent montrer. Dans le **modèle héliocentrique**, le Soleil est au centre. La Terre et les autres planètes tournent autour de lui, et la Terre tourne aussi sur elle-même. La Lune, elle, tourne autour de la Terre.',
            es: 'Un **modelo** (*modèle*) es una representación simplificada que explica lo que se observa. Para explicar el cielo, los sabios defendieron dos modelos durante siglos. « Geo » quiere decir Tierra en griego y « helio » quiere decir Sol.\n\nEn el **modelo geocéntrico**, la Tierra está quieta en el centro. El Sol, la Luna y los planetas giran a su alrededor. Es lo que nuestros ojos parecen mostrar. En el **modelo heliocéntrico**, el Sol está en el centro. La Tierra y los demás planetas giran a su alrededor, y la Tierra también gira sobre sí misma. La Luna, en cambio, gira alrededor de la Tierra.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Vers l’an 150, l’astronome Ptolémée, à Alexandrie, décrit le modèle géocentrique en détail. Les savants le suivent pendant plus de mille ans. L’astronome polonais Nicolas Copernic publie en 1543 un livre qui place le Soleil au centre. En 1610, l’Italien Galilée observe Jupiter avec une lunette. Il voit quatre petites lunes qui tournent autour de cette planète : tout ne tourne donc pas autour de la Terre.\n\nUn modèle est gardé tant qu’il explique les observations. Les observations de Galilée, puis d’autres mesures, ont fait adopter le modèle héliocentrique. Plus tard, en 1851, à Paris, Léon Foucault suspend un grand pendule. Son mouvement montre que la Terre tourne sur elle-même.',
            es: 'Hacia el año 150, el astrónomo Ptolomeo, en Alejandría, describe en detalle el modelo geocéntrico. Los sabios lo siguen durante más de mil años. El astrónomo polaco Nicolás Copérnico publica en 1543 un libro que pone el Sol en el centro. En 1610, el italiano Galileo observa Júpiter con un telescopio. Ve cuatro pequeñas lunas que giran alrededor de ese planeta: entonces no todo gira alrededor de la Tierra.\n\nUn modelo se conserva mientras explica las observaciones. Las observaciones de Galileo, y luego otras medidas, hicieron adoptar el modelo heliocéntrico. Más tarde, en 1851, en París, Léon Foucault cuelga un gran péndulo. Su movimiento muestra que la Tierra gira sobre sí misma.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Deux modèles, quatre dates',
            es: 'Dos modelos, cuatro fechas',
          },
          visual: {
            kind: 'timeline',
            start: 100,
            end: 1900,
            events: [
              {
                year: 150,
                label: {
                  fr: 'Ptolémée : la Terre au centre',
                  es: 'Ptolomeo: la Tierra en el centro',
                },
              },
              {
                year: 1543,
                label: {
                  fr: 'Copernic : le Soleil au centre',
                  es: 'Copérnico: el Sol en el centro',
                },
              },
              {
                year: 1610,
                label: {
                  fr: 'Galilée : des lunes autour de Jupiter',
                  es: 'Galileo: lunas alrededor de Júpiter',
                },
              },
              {
                year: 1851,
                label: {
                  fr: 'Foucault : la Terre tourne',
                  es: 'Foucault: la Tierra gira',
                },
              },
            ],
          },
          caption: {
            fr: 'La date de Ptolémée est approximative : vers l’an 150.',
            es: 'La fecha de Ptolomeo es aproximada: hacia el año 150.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Ce que chaque modèle explique',
            es: 'Lo que explica cada modelo',
          },
          headers: [
            { fr: 'Observation', es: 'Observación' },
            { fr: 'Modèle géocentrique', es: 'Modelo geocéntrico' },
            { fr: 'Modèle héliocentrique', es: 'Modelo heliocéntrico' },
          ],
          rows: [
            [
              {
                fr: 'Le Soleil se lève et se couche chaque jour.',
                es: 'El Sol sale y se pone cada día.',
              },
              {
                fr: 'oui : le Soleil tourne autour de la Terre',
                es: 'sí: el Sol gira alrededor de la Tierra',
              },
              {
                fr: 'oui : la Terre tourne sur elle-même',
                es: 'sí: la Tierra gira sobre sí misma',
              },
            ],
            [
              {
                fr: 'Des lunes tournent autour de Jupiter.',
                es: 'Hay lunas que giran alrededor de Júpiter.',
              },
              {
                fr: 'non : tout devrait tourner autour de la Terre',
                es: 'no: todo debería girar alrededor de la Tierra',
              },
              {
                fr: 'oui : chaque planète peut avoir ses lunes',
                es: 'sí: cada planeta puede tener sus lunas',
              },
            ],
            [
              {
                fr: 'Le pendule de Foucault semble changer lentement de direction.',
                es: 'El péndulo de Foucault parece cambiar lentamente de dirección.',
              },
              {
                fr: 'non : la Terre ne bouge pas',
                es: 'no: la Tierra no se mueve',
              },
              {
                fr: 'oui : la Terre tourne sous le pendule',
                es: 'sí: la Tierra gira debajo del péndulo',
              },
            ],
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-geocentrique',
            kind: 'truefalse',
            prompt: {
              fr: 'Le modèle géocentrique explique que le Soleil se lève et se couche chaque jour.',
              es: 'El modelo geocéntrico explica que el Sol salga y se ponga cada día.',
            },
            answer: true,
            hint: {
              fr: 'Relis la première ligne du tableau.',
              es: 'Vuelve a leer la primera fila de la tabla.',
            },
            explanation: {
              fr: 'Vrai. Dans ce modèle, le Soleil fait le tour de la Terre en un jour : il se lève et se couche aussi. C’est pour cela qu’on y a cru si longtemps. D’autres observations, comme les lunes de Jupiter, ont permis de choisir entre les deux modèles.',
              es: 'Verdadero. En este modelo, el Sol da la vuelta a la Tierra en un día: también sale y se pone. Por eso se creyó en él durante tanto tiempo. Otras observaciones, como las lunas de Júpiter, permitieron elegir entre los dos modelos.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'La Terre tourne sur elle-même en 24 heures environ, de l’ouest vers l’est : c’est sa **rotation**. Elle explique le jour, la nuit et le trajet du Soleil dans le ciel.',
      es: 'La Tierra gira sobre sí misma en unas 24 horas, de oeste a este: es su **rotación**. Explica el día, la noche y el recorrido del Sol en el cielo.',
    },
    {
      fr: 'L’ombre d’un bâton part à l’opposé du Soleil. Elle est la plus courte au **midi solaire**, quand le Soleil est au plus haut.',
      es: 'La sombra de un palo sale en sentido opuesto al Sol. Es la más corta al **mediodía solar**, cuando el Sol está en lo más alto.',
    },
    {
      fr: 'La Terre fait le tour du Soleil en 365 jours et 6 heures environ : c’est sa **révolution**. Les années **bissextiles** rattrapent ces 6 heures avec un 29 février.',
      es: 'La Tierra da la vuelta al Sol en unos 365 días y 6 horas: es su **traslación**. Los años **bisiestos** recuperan esas 6 horas con un 29 de febrero.',
    },
    {
      fr: 'L’axe de la Terre reste penché. En été, le Soleil de midi est plus haut, les jours sont plus longs et l’ombre de midi est plus courte.',
      es: 'El eje de la Tierra se mantiene inclinado. En verano, el Sol del mediodía está más alto, los días son más largos y la sombra del mediodía es más corta.',
    },
    {
      fr: 'Le **modèle héliocentrique** place le Soleil au centre. Il a remplacé le modèle géocentrique parce qu’il explique mieux les observations.',
      es: 'El **modelo heliocéntrico** pone el Sol en el centro. Reemplazó al modelo geocéntrico porque explica mejor las observaciones.',
    },
  ],
  terms: [
    {
      term: { fr: 'rotation', es: 'rotation (rotación)' },
      definition: {
        fr: 'Le tour que la Terre fait sur elle-même, en 24 heures environ.',
        es: 'La vuelta que la Tierra da sobre sí misma, en unas 24 horas.',
      },
    },
    {
      term: { fr: 'révolution', es: 'révolution (traslación)' },
      definition: {
        fr: 'Le tour que la Terre fait autour du Soleil, en une année.',
        es: 'La vuelta que la Tierra da alrededor del Sol, en un año.',
      },
    },
    {
      term: { fr: 'axe', es: 'axe (eje)' },
      definition: {
        fr: 'La ligne imaginaire qui passe par les deux pôles. La Terre tourne autour de lui.',
        es: 'La línea imaginaria que pasa por los dos polos. La Tierra gira alrededor de ella.',
      },
    },
    {
      term: { fr: 'midi solaire', es: 'midi solaire (mediodía solar)' },
      definition: {
        fr: 'Le moment de la journée où le Soleil est au plus haut dans le ciel.',
        es: 'El momento del día en que el Sol está en lo más alto del cielo.',
      },
    },
    {
      term: 'gnomon',
      definition: {
        fr: 'Un bâton planté droit dont l’ombre sert à suivre le Soleil.',
        es: 'Un palo clavado derecho cuya sombra sirve para seguir el Sol.',
      },
    },
    {
      term: { fr: 'année bissextile', es: 'année bissextile (año bisiesto)' },
      definition: {
        fr: 'Une année de 366 jours, avec un 29 février. Elle revient en général tous les 4 ans.',
        es: 'Un año de 366 días, con un 29 de febrero. Vuelve en general cada 4 años.',
      },
    },
    {
      term: {
        fr: 'modèle géocentrique',
        es: 'modèle géocentrique (modelo geocéntrico)',
      },
      definition: {
        fr: 'Un modèle qui place la Terre immobile au centre. Tout tourne autour d’elle.',
        es: 'Un modelo que pone la Tierra quieta en el centro. Todo gira a su alrededor.',
      },
    },
    {
      term: {
        fr: 'modèle héliocentrique',
        es: 'modèle héliocentrique (modelo heliocéntrico)',
      },
      definition: {
        fr: 'Un modèle qui place le Soleil au centre. La Terre et les planètes tournent autour de lui.',
        es: 'Un modelo que pone el Sol en el centro. La Tierra y los planetas giran a su alrededor.',
      },
    },
  ],
  practice: [
    {
      id: 'vocabulaire',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque mot à ce qu’il désigne.',
        es: 'Une cada palabra con lo que designa.',
      },
      pairs: [
        {
          id: 'rotation',
          left: { fr: 'rotation', es: 'rotación' },
          right: {
            fr: 'le tour de la Terre sur elle-même',
            es: 'la vuelta de la Tierra sobre sí misma',
          },
        },
        {
          id: 'revolution',
          left: { fr: 'révolution', es: 'traslación' },
          right: {
            fr: 'le tour de la Terre autour du Soleil',
            es: 'la vuelta de la Tierra alrededor del Sol',
          },
        },
        {
          id: 'axe',
          left: { fr: 'axe', es: 'eje' },
          right: {
            fr: 'la ligne imaginaire qui passe par les pôles',
            es: 'la línea imaginaria que pasa por los polos',
          },
        },
        {
          id: 'gnomon',
          left: 'gnomon',
          right: {
            fr: 'un bâton droit dont on suit l’ombre',
            es: 'un palo derecho cuya sombra se sigue',
          },
        },
      ],
      hint: {
        fr: 'Pense à une toupie qui tourne sur place, et à un coureur qui fait le tour d’un stade.',
        es: 'Piensa en un trompo que gira en su lugar y en un corredor que da la vuelta a una pista.',
      },
      explanation: {
        fr: 'La rotation se fait sur place, comme une toupie : elle dure un jour. La révolution fait le tour du Soleil, comme un coureur autour d’un stade : elle dure un an. L’axe est la ligne autour de laquelle la Terre tourne.',
        es: 'La rotación se hace en el lugar, como un trompo: dura un día. La traslación da la vuelta al Sol, como un corredor alrededor de una pista: dura un año. El eje es la línea alrededor de la cual gira la Tierra.',
      },
    },
    {
      id: 'ordre-journee',
      kind: 'order',
      layout: 'liste',
      prompt: {
        fr: 'Range ces étapes du trajet du Soleil dans l’ordre d’une journée.',
        es: 'Ordena estas etapas del recorrido del Sol según el orden de un día.',
      },
      items: [
        {
          id: 'lever',
          text: {
            fr: 'Le Soleil se lève du côté de l’est.',
            es: 'El Sol sale por el lado del este.',
          },
        },
        {
          id: 'monte',
          text: { fr: 'Il monte dans le ciel.', es: 'Sube en el cielo.' },
        },
        {
          id: 'midi',
          text: {
            fr: 'Il est au plus haut : c’est le midi solaire.',
            es: 'Está en lo más alto: es el mediodía solar.',
          },
        },
        {
          id: 'descend',
          text: {
            fr: 'Il descend vers l’ouest.',
            es: 'Baja hacia el oeste.',
          },
        },
        {
          id: 'coucher',
          text: {
            fr: 'Il se couche du côté de l’ouest.',
            es: 'Se pone por el lado del oeste.',
          },
        },
      ],
      hint: {
        fr: 'Commence par le matin. Le midi solaire est au milieu.',
        es: 'Empieza por la mañana. El mediodía solar está en el medio.',
      },
      explanation: {
        fr: 'Le Soleil se lève à l’est, monte jusqu’au midi solaire, puis descend et se couche à l’ouest. Ce trajet vient de la rotation de la Terre.',
        es: 'El Sol sale por el este, sube hasta el mediodía solar y luego baja y se pone por el oeste. Este recorrido viene de la rotación de la Tierra.',
      },
    },
    {
      id: 'direction-ombre',
      kind: 'classify',
      prompt: {
        fr: 'Par beau temps, vers où pointe l’ombre d’un poteau à ces moments ? Range chaque moment.',
        es: 'Con buen tiempo, ¿hacia dónde apunta la sombra de un poste en estos momentos? Coloca cada momento.',
      },
      categories: [
        {
          id: 'ouest',
          label: { fr: 'Plutôt vers l’ouest', es: 'Más bien hacia el oeste' },
        },
        {
          id: 'est',
          label: { fr: 'Plutôt vers l’est', es: 'Más bien hacia el este' },
        },
      ],
      items: [
        {
          id: 'lever',
          text: { fr: 'au lever du Soleil', es: 'a la salida del Sol' },
          category: 'ouest',
        },
        {
          id: 'matinee',
          text: {
            fr: 'au milieu de la matinée',
            es: 'a media mañana',
          },
          category: 'ouest',
        },
        {
          id: 'avant-midi',
          text: {
            fr: 'deux heures avant le midi solaire',
            es: 'dos horas antes del mediodía solar',
          },
          category: 'ouest',
        },
        {
          id: 'apres-midi',
          text: {
            fr: 'deux heures après le midi solaire',
            es: 'dos horas después del mediodía solar',
          },
          category: 'est',
        },
        {
          id: 'milieu-apres-midi',
          text: {
            fr: 'au milieu de l’après-midi',
            es: 'a media tarde',
          },
          category: 'est',
        },
        {
          id: 'coucher',
          text: {
            fr: 'juste avant le coucher du Soleil',
            es: 'justo antes de la puesta del Sol',
          },
          category: 'est',
        },
      ],
      hint: {
        fr: 'Cherche d’abord où est le Soleil. L’ombre part du côté opposé.',
        es: 'Busca primero dónde está el Sol. La sombra sale hacia el lado opuesto.',
      },
      explanation: {
        fr: 'Avant le midi solaire, le Soleil est du côté de l’est : l’ombre pointe vers l’ouest. Après, il passe du côté de l’ouest : l’ombre pointe vers l’est.',
        es: 'Antes del mediodía solar, el Sol está del lado del este: la sombra apunta hacia el oeste. Después, pasa al lado del oeste: la sombra apunta hacia el este.',
      },
    },
    {
      id: 'ombre-plus-courte',
      kind: 'choice',
      prompt: {
        fr: 'Pendant une journée, quand l’ombre d’un bâton est-elle la plus courte ?',
        es: 'Durante un día, ¿cuándo es más corta la sombra de un palo?',
      },
      options: [
        {
          id: 'midi-solaire',
          text: {
            fr: 'Au midi solaire, quand le Soleil est au plus haut',
            es: 'Al mediodía solar, cuando el Sol está en lo más alto',
          },
        },
        {
          id: 'douze',
          text: {
            fr: 'Toujours à 12 h pile à la montre',
            es: 'Siempre a las 12 en punto en el reloj',
          },
        },
        {
          id: 'lever',
          text: { fr: 'Au lever du Soleil', es: 'A la salida del Sol' },
        },
        {
          id: 'coucher',
          text: { fr: 'Au coucher du Soleil', es: 'A la puesta del Sol' },
        },
      ],
      answer: 'midi-solaire',
      hint: {
        fr: 'Compare la hauteur du Soleil au lever et au milieu de la journée.',
        es: 'Compara la altura del Sol a la salida y a la mitad del día.',
      },
      explanation: {
        fr: 'L’ombre est la plus courte quand le Soleil est au plus haut : au midi solaire. Ce moment ne tombe pas toujours à 12 h à la montre. Au lever et au coucher, le Soleil est bas et l’ombre est très longue.',
        es: 'La sombra es la más corta cuando el Sol está en lo más alto: al mediodía solar. Ese momento no siempre cae a las 12 h en el reloj. A la salida y a la puesta, el Sol está bajo y la sombra es muy larga.',
      },
    },
    {
      id: 'saisons-cloze',
      kind: 'cloze',
      prompt: {
        fr: 'Complète la phrase sur l’été à Paris.',
        es: 'Completa la frase sobre el verano en París.',
      },
      text: {
        fr: 'En juin, l’hémisphère nord penche {1} Soleil. À Paris, le Soleil de midi est {2} dans le ciel et l’ombre de midi est {3}.',
        es: 'En junio, el hemisferio norte se inclina {1} Sol. En París, el Sol del mediodía está {2} en el cielo y la sombra del mediodía es {3}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'à l’opposé du', es: 'en sentido contrario al' },
            { fr: 'vers le', es: 'hacia el' },
          ],
          answer: 1,
        },
        {
          id: '2',
          options: [
            { fr: 'haut', es: 'alto' },
            { fr: 'bas', es: 'bajo' },
          ],
          answer: 0,
        },
        {
          id: '3',
          options: [
            { fr: 'longue', es: 'larga' },
            { fr: 'courte', es: 'corta' },
          ],
          answer: 1,
        },
      ],
      hint: {
        fr: 'En juin, c’est l’été en France.',
        es: 'En junio es verano en Francia.',
      },
      explanation: {
        fr: 'En juin, l’hémisphère nord penche vers le Soleil. À midi, le Soleil monte haut, donc l’ombre est courte : environ 50 cm pour un bâton de 1 m à Paris.',
        es: 'En junio, el hemisferio norte se inclina hacia el Sol. Al mediodía, el Sol sube alto, así que la sombra es corta: unos 50 cm para un palo de 1 m en París.',
      },
    },
    {
      id: 'annee-2028',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Combien de jours l’année 2028 comptera-t-elle ?',
        es: '¿Cuántos días tendrá el año 2028?',
      },
      answers: ['366'],
      suffix: { fr: 'jours', es: 'días' },
      hint: {
        fr: 'L’année 2024 avait un 29 février. Compte 4 ans de plus.',
        es: 'El año 2024 tuvo un 29 de febrero. Cuenta 4 años más.',
      },
      explanation: {
        fr: 'Les années bissextiles reviennent tous les 4 ans : 2024, puis 2028. L’année 2028 aura donc un 29 février et 366 jours.',
        es: 'Los años bisiestos vuelven cada 4 años: 2024 y luego 2028. El año 2028 tendrá entonces un 29 de febrero y 366 días.',
      },
    },
    {
      id: 'ombre-nord',
      kind: 'truefalse',
      prompt: {
        fr: 'En France métropolitaine, au midi solaire, l’ombre d’un bâton droit pointe toujours vers le nord.',
        es: 'En Francia metropolitana, al mediodía solar, la sombra de un palo derecho apunta siempre hacia el norte.',
      },
      answer: true,
      hint: {
        fr: 'Où est le Soleil de midi pour un pays situé au nord du tropique du Cancer ?',
        es: '¿Dónde está el Sol del mediodía para un país situado al norte del trópico de Cáncer?',
      },
      explanation: {
        fr: 'Vrai. La France métropolitaine est au nord du tropique du Cancer. À midi, le Soleil y est toujours au sud, donc l’ombre part vers le nord.',
        es: 'Verdadero. Francia metropolitana está al norte del trópico de Cáncer. Al mediodía, el Sol siempre está al sur, así que la sombra sale hacia el norte.',
      },
    },
    {
      id: 'classer-modeles',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque phrase dans le modèle qui lui correspond.',
        es: 'Coloca cada frase en el modelo que le corresponde.',
      },
      categories: [
        {
          id: 'geo',
          label: { fr: 'Modèle géocentrique', es: 'Modelo geocéntrico' },
        },
        {
          id: 'helio',
          label: { fr: 'Modèle héliocentrique', es: 'Modelo heliocéntrico' },
        },
      ],
      items: [
        {
          id: 'terre-immobile',
          text: {
            fr: 'La Terre est immobile au centre.',
            es: 'La Tierra está quieta en el centro.',
          },
          category: 'geo',
        },
        {
          id: 'soleil-tourne',
          text: {
            fr: 'Le Soleil tourne autour de la Terre en un jour.',
            es: 'El Sol gira alrededor de la Tierra en un día.',
          },
          category: 'geo',
        },
        {
          id: 'ptolemee',
          text: {
            fr: 'Ptolémée le décrit vers l’an 150.',
            es: 'Ptolomeo lo describe hacia el año 150.',
          },
          category: 'geo',
        },
        {
          id: 'terre-tourne',
          text: {
            fr: 'La Terre tourne sur elle-même en 24 heures.',
            es: 'La Tierra gira sobre sí misma en 24 horas.',
          },
          category: 'helio',
        },
        {
          id: 'planetes',
          text: {
            fr: 'Les planètes tournent autour du Soleil.',
            es: 'Los planetas giran alrededor del Sol.',
          },
          category: 'helio',
        },
        {
          id: 'copernic',
          text: {
            fr: 'Copernic le propose en 1543.',
            es: 'Copérnico lo propone en 1543.',
          },
          category: 'helio',
        },
      ],
      hint: {
        fr: '« Géo » veut dire Terre, « hélio » veut dire Soleil : qui est au centre ?',
        es: '« Geo » quiere decir Tierra y « helio » quiere decir Sol: ¿quién está en el centro?',
      },
      explanation: {
        fr: 'Dans le modèle géocentrique de Ptolémée, tout tourne autour de la Terre immobile. Dans le modèle héliocentrique de Copernic, les planètes tournent autour du Soleil et la Terre tourne aussi sur elle-même.',
        es: 'En el modelo geocéntrico de Ptolomeo, todo gira alrededor de la Tierra quieta. En el modelo heliocéntrico de Copérnico, los planetas giran alrededor del Sol y la Tierra también gira sobre sí misma.',
      },
    },
    {
      id: 'lunes-jupiter',
      kind: 'choice',
      prompt: {
        fr: 'En 1610, Galilée voit des lunes tourner autour de Jupiter. Pourquoi cela gêne-t-il le modèle géocentrique ?',
        es: 'En 1610, Galileo ve lunas que giran alrededor de Júpiter. ¿Por qué eso es un problema para el modelo geocéntrico?',
      },
      options: [
        {
          id: 'centre',
          text: {
            fr: 'Ces lunes tournent autour de Jupiter, pas autour de la Terre.',
            es: 'Esas lunas giran alrededor de Júpiter, no alrededor de la Tierra.',
          },
        },
        {
          id: 'ronde',
          text: {
            fr: 'Elles prouvent que la Terre est ronde.',
            es: 'Prueban que la Tierra es redonda.',
          },
        },
        {
          id: 'lumiere',
          text: {
            fr: 'Elles éclairent la Terre pendant la nuit.',
            es: 'Iluminan la Tierra durante la noche.',
          },
        },
        {
          id: 'taille',
          text: {
            fr: 'Elles montrent que Jupiter est plus gros que le Soleil.',
            es: 'Muestran que Júpiter es más grande que el Sol.',
          },
        },
      ],
      answer: 'centre',
      hint: {
        fr: 'Dans le modèle géocentrique, autour de quoi tout doit-il tourner ?',
        es: 'En el modelo geocéntrico, ¿alrededor de qué debe girar todo?',
      },
      explanation: {
        fr: 'Le modèle géocentrique dit que tout tourne autour de la Terre. Les lunes de Jupiter tournent autour d’une autre planète : le modèle ne peut pas l’expliquer. La forme ronde de la Terre, elle, était connue depuis l’Antiquité.',
        es: 'El modelo geocéntrico dice que todo gira alrededor de la Tierra. Las lunas de Júpiter giran alrededor de otro planeta: el modelo no puede explicarlo. La forma redonda de la Tierra, en cambio, se conocía desde la Antigüedad.',
      },
    },
    {
      id: 'probleme-amara',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Amara vit à Paris. Au midi solaire, l’ombre de son bâton de 1 m mesure 50 cm en juin et 315 cm en décembre. De combien de centimètres l’ombre s’est-elle allongée ?',
        es: 'Amara vive en París. Al mediodía solar, la sombra de su palo de 1 m mide 50 cm en junio y 315 cm en diciembre. ¿Cuántos centímetros se alargó la sombra?',
      },
      answers: ['265'],
      suffix: 'cm',
      hint: {
        fr: 'Cherche l’écart entre les deux longueurs : c’est une soustraction.',
        es: 'Busca la diferencia entre las dos longitudes: es una resta.',
      },
      explanation: {
        fr: '315 − 50 = 265. L’ombre s’est allongée de 265 cm, car le Soleil de midi est bien plus bas en décembre qu’en juin.',
        es: '315 − 50 = 265. La sombra se alargó 265 cm, porque el Sol del mediodía está mucho más bajo en diciembre que en junio.',
      },
    },
    {
      id: 'probleme-diego',
      kind: 'choice',
      prompt: {
        fr: 'Diego vit au Costa Rica. Le 15 juin, au midi solaire, il trace l’ombre de son crayon. Vers où pointe-t-elle ?',
        es: 'Diego vive en Costa Rica. El 15 de junio, al mediodía solar, traza la sombra de su lápiz. ¿Hacia dónde apunta?',
      },
      options: [
        { id: 'sud', text: { fr: 'Vers le sud', es: 'Hacia el sur' } },
        {
          id: 'nord',
          text: {
            fr: 'Vers le nord, comme en France',
            es: 'Hacia el norte, como en Francia',
          },
        },
        { id: 'est', text: { fr: 'Vers l’est', es: 'Hacia el este' } },
        { id: 'ouest', text: { fr: 'Vers l’ouest', es: 'Hacia el oeste' } },
      ],
      answer: 'sud',
      hint: {
        fr: 'Relis l’encadré sur l’ombre qui disparaît au Costa Rica.',
        es: 'Vuelve a leer el recuadro sobre la sombra que desaparece en Costa Rica.',
      },
      explanation: {
        fr: 'En juin, au Costa Rica, le Soleil de midi passe un peu au nord du point situé au-dessus des têtes. L’ombre part à l’opposé : vers le sud.',
        es: 'En junio, en Costa Rica, el Sol del mediodía pasa un poco al norte del punto que está encima de las cabezas. La sombra sale en sentido opuesto: hacia el sur.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-sens-rotation',
      kind: 'choice',
      prompt: {
        fr: 'Dans quel sens la Terre tourne-t-elle sur elle-même ?',
        es: '¿En qué sentido gira la Tierra sobre sí misma?',
      },
      options: [
        {
          id: 'ouest-est',
          text: { fr: 'De l’ouest vers l’est', es: 'De oeste a este' },
        },
        {
          id: 'est-ouest',
          text: {
            fr: 'De l’est vers l’ouest, comme le Soleil dans le ciel',
            es: 'De este a oeste, como el Sol en el cielo',
          },
        },
        {
          id: 'nord-sud',
          text: { fr: 'Du nord vers le sud', es: 'De norte a sur' },
        },
      ],
      answer: 'ouest-est',
      explanation: {
        fr: 'La Terre tourne de l’ouest vers l’est. Le Soleil semble donc aller dans l’autre sens, de l’est vers l’ouest.',
        es: 'La Tierra gira de oeste a este. Por eso el Sol parece ir en el otro sentido, de este a oeste.',
      },
    },
    {
      id: 'quiz-soir',
      kind: 'choice',
      prompt: {
        fr: 'En fin d’après-midi, l’ombre d’un arbre est longue et pointe vers l’est. Où est le Soleil ?',
        es: 'Al final de la tarde, la sombra de un árbol es larga y apunta hacia el este. ¿Dónde está el Sol?',
      },
      options: [
        {
          id: 'bas-ouest',
          text: {
            fr: 'Bas dans le ciel, du côté de l’ouest',
            es: 'Bajo en el cielo, del lado del oeste',
          },
        },
        {
          id: 'bas-est',
          text: {
            fr: 'Bas dans le ciel, du côté de l’est',
            es: 'Bajo en el cielo, del lado del este',
          },
        },
        {
          id: 'haut',
          text: { fr: 'Tout en haut du ciel', es: 'En lo más alto del cielo' },
        },
      ],
      answer: 'bas-ouest',
      explanation: {
        fr: 'L’ombre part à l’opposé du Soleil. Elle pointe vers l’est, donc le Soleil est à l’ouest. Elle est longue, donc le Soleil est bas.',
        es: 'La sombra sale en sentido opuesto al Sol. Apunta hacia el este, así que el Sol está al oeste. Es larga, así que el Sol está bajo.',
      },
    },
    {
      id: 'quiz-ombre-longue',
      kind: 'truefalse',
      prompt: {
        fr: 'L’ombre d’un bâton est la plus longue quand le Soleil est au plus haut dans le ciel.',
        es: 'La sombra de un palo es más larga cuando el Sol está en lo más alto del cielo.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. Quand le Soleil est au plus haut, au midi solaire, l’ombre est la plus courte. Elle est longue quand le Soleil est bas.',
        es: 'Falso. Cuando el Sol está en lo más alto, al mediodía solar, la sombra es la más corta. Es larga cuando el Sol está bajo.',
      },
    },
    {
      id: 'quiz-retard',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Chaque année, le calendrier de 365 jours prend environ 6 heures de retard sur le tour de la Terre. Combien d’heures de retard cela fait-il en 4 ans ?',
        es: 'Cada año, el calendario de 365 días se atrasa unas 6 horas respecto a la vuelta de la Tierra. ¿Cuántas horas de atraso son en 4 años?',
      },
      answers: ['24'],
      suffix: { fr: 'heures', es: 'horas' },
      explanation: {
        fr: '4 × 6 = 24 heures : une journée entière. On ajoute donc un 29 février tous les 4 ans.',
        es: '4 × 6 = 24 horas: un día entero. Por eso se agrega un 29 de febrero cada 4 años.',
      },
    },
    {
      id: 'quiz-ete',
      kind: 'multi',
      prompt: {
        fr: 'Pourquoi fait-il plus chaud à Paris en été qu’en hiver ? Coche toutes les bonnes réponses.',
        es: '¿Por qué hace más calor en París en verano que en invierno? Marca todas las respuestas correctas.',
      },
      options: [
        {
          id: 'haut',
          text: {
            fr: 'Le Soleil de midi monte plus haut dans le ciel.',
            es: 'El Sol del mediodía sube más alto en el cielo.',
          },
        },
        {
          id: 'long',
          text: {
            fr: 'Les jours sont plus longs.',
            es: 'Los días son más largos.',
          },
        },
        {
          id: 'proche',
          text: {
            fr: 'La Terre est plus près du Soleil.',
            es: 'La Tierra está más cerca del Sol.',
          },
        },
        {
          id: 'vite',
          text: {
            fr: 'La Terre tourne plus vite sur elle-même.',
            es: 'La Tierra gira más rápido sobre sí misma.',
          },
        },
      ],
      answers: ['haut', 'long'],
      explanation: {
        fr: 'En été, le Soleil de midi est plus haut et les jours sont plus longs : le sol chauffe davantage. La Terre est même au plus près du Soleil en janvier, en plein hiver pour Paris. Sa rotation dure toujours 24 heures environ.',
        es: 'En verano, el Sol del mediodía está más alto y los días son más largos: el suelo se calienta más. La Tierra incluso está más cerca del Sol en enero, en pleno invierno de París. Su rotación siempre dura unas 24 horas.',
      },
    },
    {
      id: 'quiz-chronologie',
      kind: 'order',
      layout: 'liste',
      prompt: {
        fr: 'Range ces événements du plus ancien au plus récent.',
        es: 'Ordena estos acontecimientos del más antiguo al más reciente.',
      },
      items: [
        {
          id: 'ptolemee',
          text: {
            fr: 'Ptolémée décrit la Terre au centre.',
            es: 'Ptolomeo describe la Tierra en el centro.',
          },
        },
        {
          id: 'copernic',
          text: {
            fr: 'Copernic place le Soleil au centre.',
            es: 'Copérnico pone el Sol en el centro.',
          },
        },
        {
          id: 'galilee',
          text: {
            fr: 'Galilée voit des lunes autour de Jupiter.',
            es: 'Galileo ve lunas alrededor de Júpiter.',
          },
        },
        {
          id: 'foucault',
          text: {
            fr: 'Foucault montre avec un pendule que la Terre tourne.',
            es: 'Foucault muestra con un péndulo que la Tierra gira.',
          },
        },
      ],
      explanation: {
        fr: 'Ptolémée vers l’an 150, Copernic en 1543, Galilée en 1610, Foucault en 1851.',
        es: 'Ptolomeo hacia el año 150, Copérnico en 1543, Galileo en 1610 y Foucault en 1851.',
      },
    },
    {
      id: 'quiz-abandon',
      kind: 'choice',
      prompt: {
        fr: 'Pourquoi les savants ont-ils abandonné le modèle géocentrique ?',
        es: '¿Por qué los sabios abandonaron el modelo geocéntrico?',
      },
      options: [
        {
          id: 'observations',
          text: {
            fr: 'De nouvelles observations le contredisaient.',
            es: 'Nuevas observaciones lo contradecían.',
          },
        },
        {
          id: 'jour-nuit',
          text: {
            fr: 'Il n’expliquait pas le jour et la nuit.',
            es: 'No explicaba el día y la noche.',
          },
        },
        {
          id: 'fusee',
          text: {
            fr: 'Une fusée a montré la Terre en train de tourner.',
            es: 'Un cohete mostró la Tierra girando.',
          },
        },
      ],
      answer: 'observations',
      explanation: {
        fr: 'Le modèle géocentrique expliquait bien le jour et la nuit. Les savants l’ont abandonné parce que des observations le contredisaient, comme les lunes de Jupiter en 1610. Les fusées sont arrivées plus de trois siècles plus tard.',
        es: 'El modelo geocéntrico explicaba bien el día y la noche. Los sabios lo abandonaron porque algunas observaciones lo contradecían, como las lunas de Júpiter en 1610. Los cohetes llegaron más de tres siglos después.',
      },
    },
    {
      id: 'quiz-costa-rica',
      kind: 'truefalse',
      prompt: {
        fr: 'Au Costa Rica, il arrive qu’un bâton droit n’ait presque pas d’ombre au midi solaire.',
        es: 'En Costa Rica, puede pasar que un palo derecho casi no tenga sombra al mediodía solar.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai. Le Costa Rica est entre l’équateur et le tropique du Cancer. En avril, puis à la fin d’août ou au début de septembre, le Soleil de midi y passe juste au-dessus des têtes.',
        es: 'Verdadero. Costa Rica está entre el ecuador y el trópico de Cáncer. En abril, y luego a finales de agosto o a principios de septiembre, el Sol del mediodía pasa justo encima de las cabezas.',
      },
    },
  ],
  flashcards: [
    {
      id: 'rotation',
      front: {
        fr: 'Combien de temps dure un tour de la Terre sur elle-même ?',
        es: '¿Cuánto dura una vuelta de la Tierra sobre sí misma?',
      },
      back: {
        fr: 'Environ 24 heures. C’est la rotation.',
        es: 'Unas 24 horas. Es la rotación.',
      },
    },
    {
      id: 'revolution',
      front: {
        fr: 'Combien de temps dure un tour de la Terre autour du Soleil ?',
        es: '¿Cuánto dura una vuelta de la Tierra alrededor del Sol?',
      },
      back: {
        fr: 'Environ 365 jours et 6 heures : une année.',
        es: 'Unos 365 días y 6 horas: un año.',
      },
    },
    {
      id: 'ombre-courte',
      front: {
        fr: 'Quand l’ombre d’un bâton est-elle la plus courte ?',
        es: '¿Cuándo es más corta la sombra de un palo?',
      },
      back: {
        fr: 'Au midi solaire, quand le Soleil est au plus haut.',
        es: 'Al mediodía solar, cuando el Sol está en lo más alto.',
      },
    },
    {
      id: 'ombre-matin',
      front: {
        fr: 'Le matin, vers où pointe l’ombre d’un bâton ?',
        es: 'Por la mañana, ¿hacia dónde apunta la sombra de un palo?',
      },
      back: {
        fr: 'Vers l’ouest, à l’opposé du Soleil.',
        es: 'Hacia el oeste, en sentido opuesto al Sol.',
      },
    },
    {
      id: 'saisons',
      front: {
        fr: 'Qu’est-ce qui explique les saisons ?',
        es: '¿Qué explica las estaciones?',
      },
      back: {
        fr: 'L’axe penché de la Terre : le Soleil de midi est plus ou moins haut, et les jours plus ou moins longs.',
        es: 'El eje inclinado de la Tierra: el Sol del mediodía está más o menos alto, y los días son más o menos largos.',
      },
    },
    {
      id: 'heliocentrique',
      front: {
        fr: 'Que place le modèle héliocentrique au centre ?',
        es: '¿Qué pone en el centro el modelo heliocéntrico?',
      },
      back: { fr: 'Le Soleil.', es: 'El Sol.' },
    },
    {
      id: 'bissextile',
      front: {
        fr: 'Pourquoi ajoute-t-on un 29 février tous les 4 ans ?',
        es: '¿Por qué se agrega un 29 de febrero cada 4 años?',
      },
      back: {
        fr: 'Pour rattraper les 6 heures de retard prises chaque année : 4 × 6 h = 24 h.',
        es: 'Para recuperar las 6 horas de atraso de cada año: 4 × 6 h = 24 h.',
      },
    },
  ],
}
