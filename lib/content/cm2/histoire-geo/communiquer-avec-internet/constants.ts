import type { Lesson } from '@/lib/content/schema'

export const CM2_HISTOIRE_GEO_COMMUNIQUER_AVEC_INTERNET: Lesson = {
  slug: 'communiquer-avec-internet',
  title: {
    fr: 'Suivre un message d’un bout à l’autre du monde grâce à Internet',
    es: 'Seguir un mensaje de un extremo a otro del mundo gracias a Internet',
  },
  summary: {
    fr: 'Tu suis le chemin d’une photo entre deux continents. Tu vois de quoi Internet est fait, qui peut s’en servir et comment t’en servir sans te mettre en danger.',
    es: 'Sigues el camino de una foto entre dos continentes. Ves de qué está hecho Internet, quién puede usarlo y cómo usarlo sin ponerte en peligro.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais décrire le chemin d’un message et nommer les installations d’Internet.',
      es: 'Sé describir el camino de un mensaje y nombrar las instalaciones de Internet.',
    },
    {
      fr: 'Je sais dire ce qu’Internet change pour un habitant connecté.',
      es: 'Sé decir qué cambia Internet para un habitante conectado.',
    },
    {
      fr: 'Je sais expliquer pourquoi les habitants sont inégalement connectés, dans le monde et dans un même pays.',
      es: 'Sé explicar por qué los habitantes están conectados de manera desigual, en el mundo y dentro de un mismo país.',
    },
    {
      fr: 'Je sais protéger mes données personnelles et vérifier une information.',
      es: 'Sé proteger mis datos personales y verificar una información.',
    },
  ],
  programme: ['cycle3-2023', 'emc-2024'],
  sections: [
    {
      id: 'voyage-d-une-photo',
      title: {
        fr: 'Le voyage d’une photo en quelques secondes',
        es: 'El viaje de una foto en unos segundos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Sofía vit à San José, au Costa Rica. Elle photographie un toucan dans le jardin et envoie l'image à sa grand-mère, à Lyon. Quelques secondes plus tard, la photo s'affiche à environ 9 000 km de là.\n\nLa photo a voyagé par **Internet** : un réseau mondial qui relie entre eux des millions de réseaux d'ordinateurs et de téléphones.",
            es: 'Sofía vive en San José (Costa Rica). Le toma una foto a un tucán en el jardín y le envía la imagen a su abuela, en Lyon. Unos segundos después, la foto aparece a unos 9 000 km de allí.\n\nLa foto viajó por **Internet**: una red mundial que une entre sí millones de redes de computadoras y de celulares.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Le chemin de la photo de Sofía',
            es: 'El camino de la foto de Sofía',
          },
          steps: [
            {
              text: {
                fr: 'Le téléphone découpe la photo en petits morceaux appelés **paquets**. Chaque paquet porte l’adresse d’arrivée.',
                es: 'El celular corta la foto en pedacitos llamados **paquetes** (*paquets*). Cada paquete lleva la dirección de llegada.',
              },
            },
            {
              text: {
                fr: 'Les paquets partent par ondes radio vers le boîtier wifi de la maison ou vers une **antenne-relais** du quartier.',
                es: 'Los paquetes salen por ondas de radio hacia el router wifi de la casa o hacia una **antena** (*antenne-relais*) del barrio.',
              },
            },
            {
              text: {
                fr: 'Ils continuent dans des câbles de **fibre optique** : des fils de verre très fins où l’information voyage sous forme de lumière.',
                es: 'Siguen por cables de **fibra óptica** (*fibre optique*): hilos de vidrio muy finos donde la información viaja en forma de luz.',
              },
            },
            {
              text: {
                fr: 'Des **câbles sous-marins**, posés au fond de l’océan Atlantique, les emmènent vers l’Europe.',
                es: 'Unos **cables submarinos** (*câbles sous-marins*), tendidos en el fondo del océano Atlántico, los llevan hacia Europa.',
              },
            },
            {
              text: {
                fr: 'En France, d’autres câbles puis une antenne les conduisent au téléphone de la grand-mère. Il rassemble les paquets : la photo réapparaît.',
                es: 'En Francia, otros cables y luego una antena los conducen al celular de la abuela. Este reúne los paquetes: la foto vuelve a aparecer.',
              },
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-lumiere',
            kind: 'choice',
            prompt: {
              fr: 'Sous quelle forme l’information voyage-t-elle dans une fibre optique ?',
              es: '¿En qué forma viaja la información dentro de una fibra óptica?',
            },
            options: [
              {
                id: 'lumiere',
                text: { fr: 'Sous forme de lumière', es: 'En forma de luz' },
              },
              {
                id: 'courant',
                text: {
                  fr: 'Sous forme de courant électrique',
                  es: 'En forma de corriente eléctrica',
                },
              },
              {
                id: 'son',
                text: { fr: 'Sous forme de son', es: 'En forma de sonido' },
              },
            ],
            answer: 'lumiere',
            hint: {
              fr: 'La fibre est un fil de verre, et le verre laisse passer…',
              es: 'La fibra es un hilo de vidrio, y el vidrio deja pasar…',
            },
            explanation: {
              fr: 'Une fibre optique est un fil de verre : des éclairs de lumière très rapides y transportent l’information. Le courant électrique circule dans les fils de cuivre, plus anciens.',
              es: 'Una fibra óptica es un hilo de vidrio: destellos de luz muy rápidos transportan allí la información. La corriente eléctrica circula por los cables de cobre, más antiguos.',
            },
          },
        },
      ],
    },
    {
      id: 'reseau-materiel',
      title: {
        fr: 'Un réseau fait de câbles, d’antennes et de bâtiments',
        es: 'Una red hecha de cables, antenas y edificios',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Internet ne flotte pas dans l’air. Il repose sur des installations que l’on peut toucher : des câbles, des antennes, des bâtiments. Ce sont ses **infrastructures**.',
            es: 'Internet no flota en el aire. Se apoya en instalaciones que se pueden tocar: cables, antenas, edificios. Son sus **infraestructuras** (*infrastructures*).',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les installations d’Internet',
            es: 'Las instalaciones de Internet',
          },
          headers: [
            { fr: 'Installation', es: 'Instalación' },
            { fr: 'Où ?', es: '¿Dónde?' },
            { fr: 'À quoi sert-elle ?', es: '¿Para qué sirve?' },
          ],
          rows: [
            [
              { fr: 'Câble sous-marin', es: 'Cable submarino' },
              { fr: 'Au fond des océans', es: 'En el fondo de los océanos' },
              {
                fr: 'Il relie les continents.',
                es: 'Une los continentes.',
              },
            ],
            [
              { fr: 'Fibre optique terrestre', es: 'Fibra óptica terrestre' },
              {
                fr: 'Sous les rues, le long des routes',
                es: 'Bajo las calles, a lo largo de las carreteras',
              },
              {
                fr: 'Elle relie les villes, les quartiers, les maisons.',
                es: 'Une las ciudades, los barrios, las casas.',
              },
            ],
            [
              { fr: 'Antenne-relais', es: 'Antena' },
              {
                fr: 'Sur des pylônes et des toits',
                es: 'En torres y techos',
              },
              {
                fr: 'Elle relie les téléphones portables au réseau.',
                es: 'Une los celulares con la red.',
              },
            ],
            [
              { fr: 'Centre de données', es: 'Centro de datos' },
              {
                fr: 'Dans de grands bâtiments',
                es: 'En grandes edificios',
              },
              {
                fr: 'Il garde et envoie les sites, les vidéos, les messages.',
                es: 'Guarda y envía los sitios, los videos, los mensajes.',
              },
            ],
            [
              { fr: 'Satellite', es: 'Satélite' },
              { fr: 'Dans l’espace', es: 'En el espacio' },
              {
                fr: 'Il connecte les lieux sans câble : bateaux, avions, villages isolés.',
                es: 'Conecta los lugares sin cable: barcos, aviones, pueblos aislados.',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: "Un **centre de données** est un bâtiment rempli de milliers d'ordinateurs appelés **serveurs**. Quand tu regardes une vidéo, c'est un serveur qui te l'envoie. Ces machines chauffent. Il faut beaucoup d'électricité pour les faire tourner et pour les refroidir.\n\nPlusieurs centaines de câbles sous-marins traversent les océans. Mis bout à bout, ils mesurent plus d'un million de kilomètres. De nouveaux câbles sont posés chaque année.",
            es: 'Un **centro de datos** (*centre de données*) es un edificio lleno de miles de computadoras llamadas **servidores** (*serveurs*). Cuando ves un video, te lo envía un servidor. Esas máquinas se calientan. Hace falta mucha electricidad para hacerlas funcionar y para enfriarlas.\n\nVarios cientos de cables submarinos cruzan los océanos. Puestos uno tras otro, miden más de un millón de kilómetros. Cada año se tienden cables nuevos.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Le « nuage » est sur terre',
            es: 'La « nube » está en tierra',
          },
          body: {
            fr: 'Une photo rangée « dans le nuage » est enregistrée sur des serveurs, dans un centre de données. Presque tous les échanges entre continents passent par les câbles sous-marins. Les satellites n’en transportent qu’une petite part.',
            es: 'Una foto guardada « en la nube » está grabada en servidores, en un centro de datos. Casi todos los intercambios entre continentes pasan por los cables submarinos. Los satélites solo transportan una pequeña parte.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Repère les océans que traversent les câbles',
            es: 'Ubica los océanos que cruzan los cables',
          },
          lab: { id: 'world-map', mode: 'explorer' },
          caption: {
            fr: 'Cherche l’océan Atlantique et l’océan Pacifique. Des câbles posés sur leur fond relient l’Amérique, l’Europe, l’Afrique et l’Asie.',
            es: 'Busca el océano Atlántico y el océano Pacífico. Unos cables tendidos en su fondo unen América, Europa, África y Asia.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-satellite',
            kind: 'truefalse',
            prompt: {
              fr: 'La plupart des messages entre l’Amérique et l’Europe voyagent par satellite.',
              es: 'La mayoría de los mensajes entre América y Europa viajan por satélite.',
            },
            answer: false,
            hint: {
              fr: 'Relis l’encadré sur le « nuage ».',
              es: 'Vuelve a leer el recuadro sobre la « nube ».',
            },
            explanation: {
              fr: 'Faux. Ils passent presque tous par des câbles sous-marins. Les satellites servent surtout aux lieux qu’aucun câble n’atteint.',
              es: 'Falso. Casi todos pasan por cables submarinos. Los satélites sirven sobre todo para los lugares adonde no llega ningún cable.',
            },
          },
        },
      ],
    },
    {
      id: 'habitant-connecte',
      title: {
        fr: 'Ce qu’un habitant connecté peut faire',
        es: 'Lo que puede hacer un habitante conectado',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Avec une connexion, une habitante d'un village du Costa Rica, du Sénégal ou de France peut parler en vidéo avec sa famille. Elle peut suivre un cours, lire les nouvelles d'un autre pays ou vendre ce qu'elle fabrique. La distance compte beaucoup moins qu'avant.\n\nUn message traverse un océan en moins d'une seconde. On parle d'**instantanéité** : l'échange se fait presque sans attendre.",
            es: 'Con una conexión, una habitante de un pueblo de Costa Rica, de Senegal o de Francia puede hablar por video con su familia. Puede seguir un curso, leer las noticias de otro país o vender lo que fabrica. La distancia cuenta mucho menos que antes.\n\nUn mensaje cruza un océano en menos de un segundo. Se habla de **instantaneidad** (*instantanéité*): el intercambio ocurre casi sin esperar.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Ce qui a changé',
            es: 'Lo que cambió',
          },
          visual: {
            kind: 'table',
            headers: [
              { fr: 'Pour…', es: 'Para…' },
              { fr: 'Sans Internet', es: 'Sin Internet' },
              { fr: 'Avec Internet', es: 'Con Internet' },
            ],
            rows: [
              [
                {
                  fr: 'écrire à un proche à l’étranger',
                  es: 'escribirle a un familiar en el extranjero',
                },
                {
                  fr: 'une lettre met plusieurs jours',
                  es: 'una carta tarda varios días',
                },
                {
                  fr: 'un message arrive en quelques secondes',
                  es: 'un mensaje llega en unos segundos',
                },
              ],
              [
                {
                  fr: 'chercher une information',
                  es: 'buscar una información',
                },
                {
                  fr: 'on va à la bibliothèque',
                  es: 'se va a la biblioteca',
                },
                {
                  fr: 'on cherche depuis un téléphone',
                  es: 'se busca desde un celular',
                },
              ],
              [
                {
                  fr: 'voir un proche qui vit loin',
                  es: 'ver a un familiar que vive lejos',
                },
                { fr: 'on attend un voyage', es: 'se espera un viaje' },
                {
                  fr: 'on l’appelle en vidéo',
                  es: 'se le hace una videollamada',
                },
              ],
            ],
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Le décalage horaire reste',
            es: 'La diferencia horaria sigue ahí',
          },
          body: {
            fr: 'Internet ne change pas l’heure qu’il est chez l’autre. Quand il est 10 h à San José, il est 17 h à Paris en hiver et 18 h en été. Avant d’appeler, calcule l’heure de la personne.',
            es: 'Internet no cambia la hora que es donde está la otra persona. Cuando son las 10 h en San José, son las 17 h en París en invierno y las 18 h en verano. Antes de llamar, calcula la hora de la persona.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-decalage-hiver',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Il est 8 h du matin à San José. En hiver, Paris a 7 heures d’avance. Quelle heure est-il à Paris ?',
              es: 'Son las 8 h de la mañana en San José. En invierno, París va 7 horas adelante. ¿Qué hora es en París?',
            },
            answers: ['15'],
            suffix: 'h',
            hint: {
              fr: '« D’avance » veut dire qu’il est plus tard à Paris : ajoute.',
              es: '« Adelante » quiere decir que en París es más tarde: suma.',
            },
            explanation: {
              fr: '8 + 7 = 15. Il est 15 h à Paris : la grand-mère de Sofía a déjà déjeuné quand Sofía se lève.',
              es: '8 + 7 = 15. Son las 15 h en París: la abuela de Sofía ya almorzó cuando Sofía se levanta.',
            },
          },
        },
      ],
    },
    {
      id: 'inegalement-connectes',
      title: {
        fr: 'Des habitants inégalement connectés',
        es: 'Habitantes conectados de manera desigual',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Environ trois habitants de la Terre sur quatre utilisent Internet. Un sur quatre n'est donc pas connecté. Ces nombres changent chaque année : la part des personnes connectées augmente.\n\nL'écart est grand entre les régions du monde. Il existe aussi à l'intérieur d'un même pays.",
            es: 'Más o menos tres de cada cuatro habitantes de la Tierra usan Internet. Uno de cada cuatro, entonces, no está conectado. Esos números cambian cada año: la parte de las personas conectadas aumenta.\n\nLa diferencia es grande entre las regiones del mundo. También existe dentro de un mismo país.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Compare les régions du monde',
            es: 'Compara las regiones del mundo',
          },
          lab: {
            id: 'bar-chart',
            title: {
              fr: 'Sur 10 habitants, combien utilisent Internet ? (ordres de grandeur, milieu des années 2020)',
              es: 'De cada 10 habitantes, ¿cuántos usan Internet? (órdenes de magnitud, mediados de la década de 2020)',
            },
            unit: { fr: 'sur 10', es: 'de cada 10' },
            data: [
              { label: { fr: 'Europe', es: 'Europa' }, value: 9 },
              { label: { fr: 'Amériques', es: 'Américas' }, value: 9 },
              {
                label: { fr: 'Asie et Pacifique', es: 'Asia y Pacífico' },
                value: 8,
              },
              { label: { fr: 'Afrique', es: 'África' }, value: 4 },
              { label: { fr: 'Monde', es: 'Mundo' }, value: 7 },
            ],
          },
          caption: {
            fr: 'Nombres arrondis, d’après les estimations que publie chaque année l’Union internationale des télécommunications, une agence de l’ONU.',
            es: 'Números redondeados, según las estimaciones que publica cada año la Unión Internacional de Telecomunicaciones, una agencia de la ONU.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: '**Ville ou campagne** : les câbles et les antennes arrivent d’abord là où vivent beaucoup d’habitants. En France, une **zone blanche** est un lieu où le téléphone ne capte aucun réseau.',
              es: '**Ciudad o campo**: los cables y las antenas llegan primero adonde viven muchos habitantes. En Francia, una *zone blanche* (**zona sin cobertura**) es un lugar donde el celular no capta ninguna red.',
            },
            {
              fr: '**Le prix** : un téléphone, un ordinateur et un abonnement coûtent trop cher pour beaucoup de familles.',
              es: '**El precio**: un celular, una computadora y un plan de Internet cuestan demasiado para muchas familias.',
            },
            {
              fr: '**L’électricité** : sans courant, on ne recharge pas un appareil et une antenne ne marche pas.',
              es: '**La electricidad**: sin corriente no se recarga un aparato y una antena no funciona.',
            },
            {
              fr: '**L’apprentissage** : une personne qui n’a jamais appris à utiliser un ordinateur a du mal à faire une démarche en ligne.',
              es: '**El aprendizaje**: a una persona que nunca aprendió a usar una computadora le cuesta hacer un trámite en línea.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'La fracture numérique',
            es: 'La brecha digital',
          },
          body: {
            fr: 'On appelle **fracture numérique** l’écart entre les personnes qui ont accès à Internet et savent s’en servir, et celles qui ne le peuvent pas.',
            es: 'Se llama **brecha digital** (*fracture numérique*) a la diferencia entre las personas que tienen acceso a Internet y saben usarlo, y las que no pueden.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-zone-blanche',
            kind: 'choice',
            prompt: {
              fr: 'Dans un village de montagne français, le téléphone ne capte aucun réseau. Comment appelle-t-on ce genre de lieu ?',
              es: 'En un pueblo de montaña francés, el celular no capta ninguna red. ¿Cómo se llama en francés ese tipo de lugar?',
            },
            options: [
              { id: 'zone', text: 'une zone blanche' },
              { id: 'centre', text: 'un centre de données' },
              { id: 'nuage', text: 'un nuage' },
              { id: 'fibre', text: 'une fibre optique' },
            ],
            answer: 'zone',
            hint: {
              fr: 'Sur une carte des réseaux, ces lieux restent sans couleur.',
              es: 'En un mapa de las redes, esos lugares quedan sin color.',
            },
            explanation: {
              fr: 'Une zone blanche n’est couverte par aucune antenne. Ses habitants doivent se déplacer pour téléphoner ou se connecter.',
              es: 'Una *zone blanche* no está cubierta por ninguna antena. Sus habitantes tienen que desplazarse para llamar o conectarse.',
            },
          },
        },
      ],
    },
    {
      id: 'utiliser-avec-prudence',
      title: {
        fr: 'Protéger ses données et vérifier ce qu’on lit',
        es: 'Proteger tus datos y verificar lo que lees',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Ce que tu envoies sur Internet passe par des machines qui appartiennent à d'autres. Une photo publiée peut être copiée en une seconde et rester visible pendant des années.\n\nTes **données personnelles** sont les informations qui permettent de savoir qui tu es : ton nom, ton adresse, ta date de naissance, ta photo, l'endroit où tu te trouves.",
            es: 'Lo que envías por Internet pasa por máquinas que pertenecen a otros. Una foto publicada puede copiarse en un segundo y seguir visible durante años.\n\nTus **datos personales** (*données personnelles*) son las informaciones que permiten saber quién eres: tu nombre, tu dirección, tu fecha de nacimiento, tu foto, el lugar donde estás.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Un mot de passe fragile, un mot de passe solide',
            es: 'Una contraseña débil, una contraseña fuerte',
          },
          visual: {
            kind: 'table',
            headers: [
              { fr: 'Mot de passe', es: 'Contraseña' },
              { fr: 'Solide ?', es: '¿Fuerte?' },
              { fr: 'Pourquoi', es: 'Por qué' },
            ],
            rows: [
              [
                '123456',
                { fr: 'Non', es: 'No' },
                {
                  fr: 'C’est l’un des plus utilisés au monde : on le devine tout de suite.',
                  es: 'Es una de las más usadas del mundo: se adivina enseguida.',
                },
              ],
              [
                'lucas2015',
                { fr: 'Non', es: 'No' },
                {
                  fr: 'Un prénom et une année de naissance se trouvent vite.',
                  es: 'Un nombre y un año de nacimiento se encuentran rápido.',
                },
              ],
              [
                'Tortue-volcan-42-lune',
                { fr: 'Oui', es: 'Sí' },
                {
                  fr: 'Il est long et mélange des mots sans rapport, des chiffres et des signes.',
                  es: 'Es larga y mezcla palabras sin relación, cifras y signos.',
                },
              ],
            ],
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'Choisis un mot de passe différent pour chaque service. Toi et tes parents êtes les seuls à le connaître.',
              es: 'Elige una contraseña diferente para cada servicio. Solo tú y tus padres la conocen.',
            },
            {
              fr: 'Avant de publier la photo de quelqu’un, demande-lui son accord : chacun a un **droit à l’image**.',
              es: 'Antes de publicar la foto de alguien, pídele permiso: cada persona tiene **derecho a su propia imagen** (*droit à l’image*).',
            },
            {
              fr: 'Ne donne jamais ton adresse, ton numéro ou ta position à une personne que tu ne connais pas.',
              es: 'Nunca le des tu dirección, tu número o tu ubicación a una persona que no conoces.',
            },
            {
              fr: 'Si un message te met mal à l’aise, ne réponds pas et montre-le à un adulte de confiance.',
              es: 'Si un mensaje te hace sentir mal, no respondas y muéstraselo a un adulto de confianza.',
            },
          ],
        },
        {
          kind: 'steps',
          title: {
            fr: 'Vérifier une information en trois questions',
            es: 'Verificar una información con tres preguntas',
          },
          steps: [
            {
              text: {
                fr: '**Qui parle ?** Un journal connu, un organisme public ou une spécialiste signent ce qu’ils publient. Un compte anonyme ne s’engage à rien.',
                es: '**¿Quién habla?** Un periódico conocido, un organismo público o una especialista firman lo que publican. Una cuenta anónima no se compromete a nada.',
              },
            },
            {
              text: {
                fr: '**De quand date l’information ?** Une vieille photo peut être présentée comme une nouvelle d’aujourd’hui.',
                es: '**¿De cuándo es la información?** Una foto vieja puede presentarse como una noticia de hoy.',
              },
            },
            {
              text: {
                fr: '**D’autres sources sérieuses disent-elles la même chose ?** Si une seule page en parle, attends avant de la croire ou de la partager.',
                es: '**¿Otras fuentes serias dicen lo mismo?** Si solo una página habla de eso, espera antes de creerla o de compartirla.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'En France, une règle pour les moins de 15 ans',
            es: 'En Francia, una regla para los menores de 15 años',
          },
          body: {
            fr: 'En France, avant 15 ans, un enfant ne peut pas accepter seul qu’un service en ligne utilise ses données personnelles. L’accord de ses parents est nécessaire. Où que tu vives, demande à un adulte avant de t’inscrire quelque part.',
            es: 'En Francia, antes de los 15 años, un niño no puede aceptar solo que un servicio en línea use sus datos personales. Hace falta el acuerdo de sus padres. Vivas donde vivas, pregúntale a un adulto antes de inscribirte en algún sitio.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-donnees',
            kind: 'multi',
            prompt: {
              fr: 'Lesquelles de ces informations sont des données personnelles ?',
              es: '¿Cuáles de estas informaciones son datos personales?',
            },
            options: [
              {
                id: 'adresse',
                text: { fr: 'Ton adresse', es: 'Tu dirección' },
              },
              {
                id: 'naissance',
                text: {
                  fr: 'Ta date de naissance',
                  es: 'Tu fecha de nacimiento',
                },
              },
              {
                id: 'capitale',
                text: {
                  fr: 'La capitale du Costa Rica',
                  es: 'La capital de Costa Rica',
                },
              },
              { id: 'photo', text: { fr: 'Ta photo', es: 'Tu foto' } },
              {
                id: 'score',
                text: {
                  fr: 'Le score d’un match de football',
                  es: 'El marcador de un partido de fútbol',
                },
              },
            ],
            answers: ['adresse', 'naissance', 'photo'],
            hint: {
              fr: 'Cherche les informations qui permettent de te reconnaître ou de te retrouver.',
              es: 'Busca las informaciones que permiten reconocerte o encontrarte.',
            },
            explanation: {
              fr: 'Ton adresse, ta date de naissance et ta photo disent qui tu es et où te trouver. La capitale d’un pays et le score d’un match sont connus de tous.',
              es: 'Tu dirección, tu fecha de nacimiento y tu foto dicen quién eres y dónde encontrarte. La capital de un país y el marcador de un partido los conoce todo el mundo.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: '**Internet** est un réseau mondial. Il repose sur des câbles, dont les **câbles sous-marins**, des antennes, des **centres de données** et des satellites.',
      es: '**Internet** es una red mundial. Se apoya en cables, entre ellos los **cables submarinos**, antenas, **centros de datos** y satélites.',
    },
    {
      fr: 'Un message traverse le monde en quelques secondes. La distance compte moins, mais le décalage horaire reste.',
      es: 'Un mensaje cruza el mundo en unos segundos. La distancia cuenta menos, pero la diferencia horaria sigue ahí.',
    },
    {
      fr: 'Environ trois habitants de la Terre sur quatre sont connectés. L’accès dépend du lieu, du prix, de l’électricité et de ce qu’on a appris.',
      es: 'Más o menos tres de cada cuatro habitantes de la Tierra están conectados. El acceso depende del lugar, del precio, de la electricidad y de lo que se ha aprendido.',
    },
    {
      fr: 'Je garde pour moi mes **données personnelles** et je choisis des mots de passe longs, différents pour chaque service.',
      es: 'Guardo para mí mis **datos personales** y elijo contraseñas largas, diferentes para cada servicio.',
    },
    {
      fr: 'Avant de croire ou de partager une information, je demande : qui parle, de quand date-t-elle, est-elle confirmée ailleurs ?',
      es: 'Antes de creer o de compartir una información, pregunto: ¿quién habla?, ¿de cuándo es?, ¿está confirmada en otra parte?',
    },
  ],
  terms: [
    {
      term: 'Internet',
      definition: {
        fr: 'Le réseau mondial qui relie des millions de réseaux d’ordinateurs et de téléphones.',
        es: 'La red mundial que une millones de redes de computadoras y de celulares.',
      },
    },
    {
      term: { fr: 'fibre optique', es: 'fibre optique (fibra óptica)' },
      definition: {
        fr: 'Un fil de verre très fin où l’information voyage sous forme de lumière.',
        es: 'Un hilo de vidrio muy fino donde la información viaja en forma de luz.',
      },
    },
    {
      term: {
        fr: 'câble sous-marin',
        es: 'câble sous-marin (cable submarino)',
      },
      definition: {
        fr: 'Un câble posé au fond de l’océan pour relier deux continents.',
        es: 'Un cable tendido en el fondo del océano para unir dos continentes.',
      },
    },
    {
      term: {
        fr: 'centre de données',
        es: 'centre de données (centro de datos)',
      },
      definition: {
        fr: 'Un bâtiment rempli de serveurs qui gardent et envoient les sites, les vidéos, les messages.',
        es: 'Un edificio lleno de servidores que guardan y envían los sitios, los videos, los mensajes.',
      },
    },
    {
      term: { fr: 'serveur', es: 'serveur (servidor)' },
      definition: {
        fr: 'Un ordinateur toujours allumé qui répond aux demandes des autres appareils.',
        es: 'Una computadora siempre encendida que responde a los pedidos de los otros aparatos.',
      },
    },
    {
      term: { fr: 'zone blanche', es: 'zone blanche (zona sin cobertura)' },
      definition: {
        fr: 'Un lieu où le téléphone ne capte aucun réseau.',
        es: 'Un lugar donde el celular no capta ninguna red.',
      },
    },
    {
      term: {
        fr: 'fracture numérique',
        es: 'fracture numérique (brecha digital)',
      },
      definition: {
        fr: 'L’écart entre les personnes qui peuvent utiliser Internet et celles qui ne le peuvent pas.',
        es: 'La diferencia entre las personas que pueden usar Internet y las que no pueden.',
      },
    },
    {
      term: {
        fr: 'donnée personnelle',
        es: 'donnée personnelle (dato personal)',
      },
      definition: {
        fr: 'Une information qui permet de savoir qui tu es : nom, adresse, photo, date de naissance.',
        es: 'Una información que permite saber quién eres: nombre, dirección, foto, fecha de nacimiento.',
      },
    },
  ],
  practice: [
    {
      id: 'definir-internet',
      kind: 'choice',
      prompt: {
        fr: 'Qu’est-ce qu’Internet ?',
        es: '¿Qué es Internet?',
      },
      options: [
        {
          id: 'reseau',
          text: {
            fr: 'Un réseau mondial qui relie des réseaux d’ordinateurs et de téléphones.',
            es: 'Una red mundial que une redes de computadoras y de celulares.',
          },
        },
        {
          id: 'satellite',
          text: {
            fr: 'Un très gros satellite qui tourne autour de la Terre.',
            es: 'Un satélite muy grande que gira alrededor de la Tierra.',
          },
        },
        {
          id: 'ordinateur',
          text: {
            fr: 'Un ordinateur géant installé dans un seul pays.',
            es: 'Una computadora gigante instalada en un solo país.',
          },
        },
        {
          id: 'application',
          text: {
            fr: 'Une application pour envoyer des messages.',
            es: 'Una aplicación para enviar mensajes.',
          },
        },
      ],
      answer: 'reseau',
      hint: {
        fr: 'Pense au chemin de la photo de Sofía : combien d’installations a-t-elle traversées ?',
        es: 'Piensa en el camino de la foto de Sofía: ¿cuántas instalaciones atravesó?',
      },
      explanation: {
        fr: 'Internet relie entre eux des millions de réseaux, partout dans le monde. Une application de messages utilise Internet, mais elle n’est qu’un des services qui y circulent.',
        es: 'Internet une entre sí millones de redes en todo el mundo. Una aplicación de mensajes usa Internet, pero solo es uno de los servicios que circulan por él.',
      },
    },
    {
      id: 'roles-installations',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque installation à son rôle.',
        es: 'Une cada instalación con su función.',
      },
      pairs: [
        {
          id: 'cable',
          left: { fr: 'le câble sous-marin', es: 'el cable submarino' },
          right: {
            fr: 'relie deux continents',
            es: 'une dos continentes',
          },
        },
        {
          id: 'centre',
          left: { fr: 'le centre de données', es: 'el centro de datos' },
          right: {
            fr: 'garde les sites et les vidéos',
            es: 'guarda los sitios y los videos',
          },
        },
        {
          id: 'antenne',
          left: { fr: 'l’antenne-relais', es: 'la antena' },
          right: {
            fr: 'relie les téléphones portables au réseau',
            es: 'une los celulares con la red',
          },
        },
        {
          id: 'satellite',
          left: { fr: 'le satellite', es: 'el satélite' },
          right: {
            fr: 'connecte un bateau en pleine mer',
            es: 'conecta un barco en alta mar',
          },
        },
      ],
      hint: {
        fr: 'Demande-toi où se trouve chaque installation : au fond de l’eau, sur un toit, dans l’espace, dans un bâtiment.',
        es: 'Pregúntate dónde está cada instalación: en el fondo del agua, en un techo, en el espacio, en un edificio.',
      },
      explanation: {
        fr: 'Le câble sous-marin traverse l’océan. Le centre de données abrite les serveurs. L’antenne-relais parle aux téléphones par ondes radio. Le satellite atteint les lieux sans câble.',
        es: 'El cable submarino cruza el océano. El centro de datos alberga los servidores. La antena se comunica con los celulares por ondas de radio. El satélite llega a los lugares sin cable.',
      },
    },
    {
      id: 'photo-copiee',
      kind: 'truefalse',
      prompt: {
        fr: 'Une photo publiée en ligne peut être copiée et rester visible, même si tu la supprimes ensuite.',
        es: 'Una foto publicada en línea puede copiarse y seguir visible aunque después la borres.',
      },
      answer: true,
      hint: {
        fr: 'Que peut faire une autre personne dès qu’elle voit la photo ?',
        es: '¿Qué puede hacer otra persona apenas ve la foto?',
      },
      explanation: {
        fr: 'Vrai. Dès qu’une photo est visible, quelqu’un peut l’enregistrer ou la transférer. Tu ne supprimes que ton exemplaire.',
        es: 'Verdadero. En cuanto una foto es visible, alguien puede guardarla o reenviarla. Tú solo borras tu copia.',
      },
    },
    {
      id: 'chemin-photo',
      kind: 'order',
      prompt: {
        fr: 'Remets dans l’ordre le chemin de la photo de Sofía, de San José à Lyon.',
        es: 'Ordena el camino de la foto de Sofía, de San José a Lyon.',
      },
      items: [
        {
          id: 'telephone',
          text: {
            fr: 'Le téléphone de Sofía découpe la photo en paquets.',
            es: 'El celular de Sofía corta la foto en paquetes.',
          },
        },
        {
          id: 'wifi',
          text: {
            fr: 'Les paquets rejoignent le boîtier wifi ou l’antenne du quartier.',
            es: 'Los paquetes llegan al router wifi o a la antena del barrio.',
          },
        },
        {
          id: 'ocean',
          text: {
            fr: 'Ils traversent l’océan dans un câble sous-marin.',
            es: 'Cruzan el océano por un cable submarino.',
          },
        },
        {
          id: 'france',
          text: {
            fr: 'Ils circulent dans les fibres optiques de France.',
            es: 'Circulan por las fibras ópticas de Francia.',
          },
        },
        {
          id: 'arrivee',
          text: {
            fr: 'Le téléphone de la grand-mère rassemble les paquets.',
            es: 'El celular de la abuela reúne los paquetes.',
          },
        },
      ],
      hint: {
        fr: 'Pars du jardin de Sofía et avance vers l’est, jusqu’à Lyon.',
        es: 'Sal del jardín de Sofía y avanza hacia el este, hasta Lyon.',
      },
      explanation: {
        fr: 'La photo est découpée, quitte la maison par ondes radio, traverse l’océan par câble, circule en France, puis elle est reconstituée à l’arrivée.',
        es: 'La foto se corta en paquetes, sale de la casa por ondas de radio, cruza el océano por cable, circula por Francia y luego se reconstruye al llegar.',
      },
    },
    {
      id: 'a-garder-pour-soi',
      kind: 'classify',
      prompt: {
        fr: 'Que peux-tu écrire dans un forum ouvert à tous ?',
        es: '¿Qué puedes escribir en un foro abierto a todos?',
      },
      categories: [
        {
          id: 'garder',
          label: { fr: 'À garder pour toi', es: 'Para guardarte' },
        },
        {
          id: 'partager',
          label: { fr: 'Sans risque', es: 'Sin riesgo' },
        },
      ],
      items: [
        {
          id: 'adresse',
          text: { fr: 'ton adresse', es: 'tu dirección' },
          category: 'garder',
        },
        {
          id: 'mot-de-passe',
          text: { fr: 'ton mot de passe', es: 'tu contraseña' },
          category: 'garder',
        },
        {
          id: 'position',
          text: {
            fr: 'l’endroit où tu es en ce moment',
            es: 'el lugar donde estás en este momento',
          },
          category: 'garder',
        },
        {
          id: 'livre',
          text: {
            fr: 'le titre d’un livre que tu as aimé',
            es: 'el título de un libro que te gustó',
          },
          category: 'partager',
        },
        {
          id: 'capitale',
          text: {
            fr: 'la capitale de la France',
            es: 'la capital de Francia',
          },
          category: 'partager',
        },
        {
          id: 'score',
          text: {
            fr: 'le score d’un match de football',
            es: 'el marcador de un partido de fútbol',
          },
          category: 'partager',
        },
      ],
      hint: {
        fr: 'Demande-toi si un inconnu pourrait s’en servir pour te retrouver ou entrer dans ton compte.',
        es: 'Pregúntate si un desconocido podría usarlo para encontrarte o entrar a tu cuenta.',
      },
      explanation: {
        fr: 'Ton adresse et ta position permettent de te retrouver ; ton mot de passe ouvre ton compte. Un titre de livre, une capitale ou un score ne disent rien de toi.',
        es: 'Tu dirección y tu ubicación permiten encontrarte; tu contraseña abre tu cuenta. El título de un libro, una capital o un marcador no dicen nada de ti.',
      },
    },
    {
      id: 'bons-reflexes-mot-de-passe',
      kind: 'multi',
      prompt: {
        fr: 'Quelles phrases décrivent un bon usage des mots de passe ?',
        es: '¿Qué frases describen un buen uso de las contraseñas?',
      },
      options: [
        {
          id: 'long',
          text: {
            fr: 'Il est long et mélange plusieurs mots sans rapport.',
            es: 'Es larga y mezcla varias palabras sin relación.',
          },
        },
        {
          id: 'different',
          text: {
            fr: 'J’en choisis un différent pour chaque service.',
            es: 'Elijo una diferente para cada servicio.',
          },
        },
        {
          id: 'prenom',
          text: {
            fr: 'J’utilise mon prénom et mon année de naissance.',
            es: 'Uso mi nombre y mi año de nacimiento.',
          },
        },
        {
          id: 'partout',
          text: {
            fr: 'Je garde le même partout pour ne pas l’oublier.',
            es: 'Uso la misma en todas partes para no olvidarla.',
          },
        },
        {
          id: 'parents',
          text: {
            fr: 'Seuls mes parents et moi le connaissons.',
            es: 'Solo mis padres y yo la conocemos.',
          },
        },
      ],
      answers: ['long', 'different', 'parents'],
      hint: {
        fr: 'Relis le tableau des trois mots de passe : lequel était solide, et pourquoi ?',
        es: 'Vuelve a leer la tabla de las tres contraseñas: ¿cuál era fuerte y por qué?',
      },
      explanation: {
        fr: 'Un mot de passe long, différent pour chaque service et connu de toi et de tes parents protège tes comptes. Un prénom et une date se devinent. Le même mot de passe partout ouvre tous tes comptes d’un coup.',
        es: 'Una contraseña larga, diferente para cada servicio y conocida solo por ti y tus padres protege tus cuentas. Un nombre y una fecha se adivinan. La misma contraseña en todas partes abre todas tus cuentas de una vez.',
      },
    },
    {
      id: 'decalage-ete',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Il est midi à San José. En été, Paris a 8 heures d’avance. Quelle heure est-il à Paris ?',
        es: 'Es mediodía en San José. En verano, París va 8 horas adelante. ¿Qué hora es en París?',
      },
      answers: ['20'],
      suffix: 'h',
      hint: {
        fr: 'Midi, c’est 12 h. Paris est en avance : ajoute les heures.',
        es: 'El mediodía son las 12 h. París va adelante: suma las horas.',
      },
      explanation: {
        fr: '12 + 8 = 20. Il est 20 h à Paris : c’est l’heure du dîner pendant que San José déjeune.',
        es: '12 + 8 = 20. Son las 20 h en París: es la hora de la cena mientras San José almuerza.',
      },
    },
    {
      id: 'inegalites-texte',
      kind: 'cloze',
      prompt: {
        fr: 'Complète le texte sur les inégalités d’accès.',
        es: 'Completa el texto sobre las desigualdades de acceso.',
      },
      text: {
        fr: 'Dans le monde, environ {1} utilisent Internet. Les câbles et les antennes arrivent d’abord {2}. L’écart entre ceux qui sont connectés et les autres s’appelle {3}.',
        es: 'En el mundo, más o menos {1} usan Internet. Los cables y las antenas llegan primero {2}. La diferencia entre quienes están conectados y los demás se llama {3}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            {
              fr: 'un habitant sur dix',
              es: 'uno de cada diez habitantes',
            },
            {
              fr: 'trois habitants sur quatre',
              es: 'tres de cada cuatro habitantes',
            },
            { fr: 'tous les habitants', es: 'todos los habitantes' },
          ],
          answer: 1,
        },
        {
          id: '2',
          options: [
            { fr: 'dans les grandes villes', es: 'a las grandes ciudades' },
            {
              fr: 'dans les villages isolés',
              es: 'a los pueblos aislados',
            },
          ],
          answer: 0,
        },
        {
          id: '3',
          options: [
            { fr: 'le décalage horaire', es: 'la diferencia horaria' },
            { fr: 'une zone blanche', es: 'una zona sin cobertura' },
            { fr: 'la fracture numérique', es: 'la brecha digital' },
          ],
          answer: 2,
        },
      ],
      hint: {
        fr: 'Relis le graphique des régions du monde et l’encadré qui le suit.',
        es: 'Vuelve a leer el gráfico de las regiones del mundo y el recuadro que le sigue.',
      },
      explanation: {
        fr: 'Environ trois habitants sur quatre sont connectés. Les installations arrivent d’abord là où vivent beaucoup de personnes. L’écart qui en résulte est la fracture numérique.',
        es: 'Más o menos tres de cada cuatro habitantes están conectados. Las instalaciones llegan primero adonde viven muchas personas. La diferencia que resulta es la brecha digital.',
      },
    },
    {
      id: 'lequel-est-solide',
      kind: 'choice',
      prompt: {
        fr: 'Lequel de ces mots de passe est le plus solide ?',
        es: '¿Cuál de estas contraseñas es la más fuerte?',
      },
      options: [
        { id: 'long', text: 'Mangue-nuage-73-tambour' },
        { id: 'prenom', text: 'sofia2016' },
        { id: 'clavier', text: 'azerty' },
        { id: 'court', text: 'soleil' },
      ],
      answer: 'long',
      hint: {
        fr: 'Compare les longueurs, puis cherche ce qu’un inconnu pourrait deviner.',
        es: 'Compara los largos y luego busca lo que un desconocido podría adivinar.',
      },
      explanation: {
        fr: '« Mangue-nuage-73-tambour » est long et mélange des mots sans rapport, des chiffres et des signes. « sofia2016 » se devine, « azerty » suit les touches du clavier français et « soleil » est un mot courant.',
        es: '« Mangue-nuage-73-tambour » es larga y mezcla palabras sin relación, cifras y signos. « sofia2016 » se adivina, « azerty » sigue las teclas del teclado francés y « soleil » (sol) es una palabra común.',
      },
    },
    {
      id: 'inconnu-en-ligne',
      kind: 'choice',
      prompt: {
        fr: 'Dans un jeu en ligne, un joueur que tu ne connais pas te demande ton adresse « pour t’envoyer un cadeau ». Que fais-tu ?',
        es: 'En un juego en línea, un jugador que no conoces te pide tu dirección « para enviarte un regalo ». ¿Qué haces?',
      },
      options: [
        {
          id: 'adulte',
          text: {
            fr: 'Je ne réponds pas et je montre le message à un adulte de confiance.',
            es: 'No respondo y le muestro el mensaje a un adulto de confianza.',
          },
        },
        {
          id: 'adresse',
          text: {
            fr: 'Je donne mon adresse : un cadeau, cela ne se refuse pas.',
            es: 'Doy mi dirección: un regalo no se rechaza.',
          },
        },
        {
          id: 'ville',
          text: {
            fr: 'Je donne seulement le nom de ma rue.',
            es: 'Doy solo el nombre de mi calle.',
          },
        },
        {
          id: 'photo',
          text: {
            fr: 'Je lui demande d’abord sa photo pour vérifier qui il est.',
            es: 'Primero le pido su foto para verificar quién es.',
          },
        },
      ],
      answer: 'adulte',
      hint: {
        fr: 'Ton adresse est une donnée personnelle. À qui peux-tu la donner ?',
        es: 'Tu dirección es un dato personal. ¿A quién se la puedes dar?',
      },
      explanation: {
        fr: 'Une adresse permet de te retrouver : elle ne se donne pas à un inconnu, même en partie. Une photo ne prouve rien, car elle peut être celle de quelqu’un d’autre. Un adulte t’aidera à bloquer ce joueur.',
        es: 'Una dirección permite encontrarte: no se le da a un desconocido, ni siquiera una parte. Una foto no prueba nada, porque puede ser de otra persona. Un adulto te ayudará a bloquear a ese jugador.',
      },
    },
    {
      id: 'village-sans-reseau',
      kind: 'choice',
      prompt: {
        fr: 'Dans un pays, la capitale a la fibre optique dans presque toutes les rues. À 80 km, un village de montagne n’a ni câble ni antenne. Que montre cette situation ?',
        es: 'En un país, la capital tiene fibra óptica en casi todas las calles. A 80 km, un pueblo de montaña no tiene ni cable ni antena. ¿Qué muestra esta situación?',
      },
      options: [
        {
          id: 'interieur',
          text: {
            fr: 'Les inégalités d’accès existent aussi à l’intérieur d’un même pays.',
            es: 'Las desigualdades de acceso también existen dentro de un mismo país.',
          },
        },
        {
          id: 'satellites',
          text: {
            fr: 'Internet passe surtout par les satellites.',
            es: 'Internet pasa sobre todo por los satélites.',
          },
        },
        {
          id: 'besoin',
          text: {
            fr: 'Les habitants des villages n’ont pas besoin d’Internet.',
            es: 'Los habitantes de los pueblos no necesitan Internet.',
          },
        },
        {
          id: 'courts',
          text: {
            fr: 'Les câbles sous-marins sont trop courts.',
            es: 'Los cables submarinos son demasiado cortos.',
          },
        },
      ],
      answer: 'interieur',
      hint: {
        fr: 'Les deux lieux sont dans le même pays. Qu’est-ce qui les distingue ?',
        es: 'Los dos lugares están en el mismo país. ¿Qué los distingue?',
      },
      explanation: {
        fr: 'La capitale et le village sont dans le même pays, mais les installations ne sont arrivées que dans la capitale. Les habitants du village ont pourtant les mêmes besoins : apprendre, se soigner, travailler.',
        es: 'La capital y el pueblo están en el mismo país, pero las instalaciones solo llegaron a la capital. Los habitantes del pueblo tienen, sin embargo, las mismas necesidades: aprender, cuidar su salud, trabajar.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-centre-de-donnees',
      kind: 'choice',
      prompt: {
        fr: 'Où sont enregistrées les vidéos que tu regardes en ligne ?',
        es: '¿Dónde están grabados los videos que ves en línea?',
      },
      options: [
        {
          id: 'centre',
          text: {
            fr: 'Sur des serveurs, dans des centres de données.',
            es: 'En servidores, dentro de centros de datos.',
          },
        },
        {
          id: 'ciel',
          text: {
            fr: 'Dans les nuages du ciel.',
            es: 'En las nubes del cielo.',
          },
        },
        {
          id: 'satellite',
          text: {
            fr: 'Dans des satellites.',
            es: 'En satélites.',
          },
        },
        {
          id: 'cable',
          text: {
            fr: 'À l’intérieur des câbles sous-marins.',
            es: 'Dentro de los cables submarinos.',
          },
        },
      ],
      answer: 'centre',
      explanation: {
        fr: 'Les vidéos sont gardées sur des serveurs, dans de grands bâtiments appelés centres de données. Les câbles les transportent, ils ne les gardent pas.',
        es: 'Los videos se guardan en servidores, en grandes edificios llamados centros de datos. Los cables los transportan, no los guardan.',
      },
    },
    {
      id: 'quiz-materiel',
      kind: 'truefalse',
      prompt: {
        fr: 'Internet fonctionne sans aucune installation matérielle.',
        es: 'Internet funciona sin ninguna instalación material.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. Internet a besoin de câbles, d’antennes, de centres de données et de satellites, ainsi que d’électricité pour les faire marcher.',
        es: 'Falso. Internet necesita cables, antenas, centros de datos y satélites, además de electricidad para hacerlos funcionar.',
      },
    },
    {
      id: 'quiz-regions',
      kind: 'choice',
      prompt: {
        fr: 'Dans quelle région du monde la part des habitants connectés à Internet est-elle la plus faible ?',
        es: '¿En qué región del mundo es más baja la parte de los habitantes conectados a Internet?',
      },
      options: [
        { id: 'afrique', text: { fr: 'En Afrique', es: 'En África' } },
        { id: 'europe', text: { fr: 'En Europe', es: 'En Europa' } },
        {
          id: 'ameriques',
          text: { fr: 'Dans les Amériques', es: 'En las Américas' },
        },
        {
          id: 'asie',
          text: {
            fr: 'En Asie et dans le Pacifique',
            es: 'En Asia y el Pacífico',
          },
        },
      ],
      answer: 'afrique',
      explanation: {
        fr: 'En Afrique, moins d’un habitant sur deux utilise Internet. En Europe et dans les Amériques, c’est environ neuf sur dix. Ces parts augmentent chaque année.',
        es: 'En África, menos de uno de cada dos habitantes usa Internet. En Europa y en las Américas, son más o menos nueve de cada diez. Esas partes aumentan cada año.',
      },
    },
    {
      id: 'quiz-causes',
      kind: 'multi',
      prompt: {
        fr: 'Qu’est-ce qui peut empêcher un habitant d’utiliser Internet ?',
        es: '¿Qué puede impedir que un habitante use Internet?',
      },
      options: [
        {
          id: 'reseau',
          text: {
            fr: 'Aucun câble ni aucune antenne n’arrive jusqu’à son village.',
            es: 'Ningún cable ni ninguna antena llega hasta su pueblo.',
          },
        },
        {
          id: 'prix',
          text: {
            fr: 'L’abonnement est trop cher pour sa famille.',
            es: 'El plan de Internet es demasiado caro para su familia.',
          },
        },
        {
          id: 'appris',
          text: {
            fr: 'Il n’a jamais appris à se servir d’un ordinateur.',
            es: 'Nunca aprendió a usar una computadora.',
          },
        },
        {
          id: 'ocean',
          text: {
            fr: 'Il habite loin de l’océan.',
            es: 'Vive lejos del océano.',
          },
        },
      ],
      answers: ['reseau', 'prix', 'appris'],
      explanation: {
        fr: 'L’absence d’installations, le prix et le manque d’apprentissage expliquent la fracture numérique. La distance à l’océan ne compte pas : les fibres terrestres prolongent les câbles sous-marins.',
        es: 'La falta de instalaciones, el precio y la falta de aprendizaje explican la brecha digital. La distancia al océano no cuenta: las fibras terrestres prolongan los cables submarinos.',
      },
    },
    {
      id: 'quiz-appel',
      kind: 'choice',
      prompt: {
        fr: 'En hiver, Lina veut appeler sa cousine en vidéo à 20 h, heure du Costa Rica. Paris a 7 heures d’avance. Quelle heure sera-t-il chez sa cousine, à Paris ?',
        es: 'En invierno, Lina quiere hacerle una videollamada a su prima a las 20 h, hora de Costa Rica. París va 7 horas adelante. ¿Qué hora será donde su prima, en París?',
      },
      options: [
        {
          id: 'trois',
          text: {
            fr: '3 h du matin, le lendemain',
            es: 'Las 3 h de la madrugada del día siguiente',
          },
        },
        { id: 'treize', text: { fr: '13 h', es: 'Las 13 h' } },
        { id: 'vingt', text: { fr: '20 h', es: 'Las 20 h' } },
        { id: 'vingt-trois', text: { fr: '23 h', es: 'Las 23 h' } },
      ],
      answer: 'trois',
      explanation: {
        fr: '20 + 7 = 27. Une journée compte 24 heures : 27 − 24 = 3. Il sera 3 h du matin à Paris. Lina doit appeler plus tôt dans sa journée.',
        es: '20 + 7 = 27. Un día tiene 24 horas: 27 − 24 = 3. Serán las 3 h de la madrugada en París. Lina tiene que llamar más temprano en su día.',
      },
    },
    {
      id: 'quiz-prudence',
      kind: 'classify',
      prompt: {
        fr: 'Ce geste est-il prudent ou imprudent ?',
        es: '¿Esta acción es prudente o imprudente?',
      },
      categories: [
        { id: 'prudent', label: { fr: 'Prudent', es: 'Prudente' } },
        { id: 'imprudent', label: { fr: 'Imprudent', es: 'Imprudente' } },
      ],
      items: [
        {
          id: 'accord',
          text: {
            fr: 'Demander l’accord d’un ami avant de publier sa photo.',
            es: 'Pedirle permiso a un amigo antes de publicar su foto.',
          },
          category: 'prudent',
        },
        {
          id: 'adulte',
          text: {
            fr: 'Demander à un adulte avant de s’inscrire sur un site.',
            es: 'Preguntarle a un adulto antes de inscribirse en un sitio.',
          },
          category: 'prudent',
        },
        {
          id: 'long',
          text: {
            fr: 'Choisir un mot de passe long et différent pour chaque service.',
            es: 'Elegir una contraseña larga y diferente para cada servicio.',
          },
          category: 'prudent',
        },
        {
          id: 'adresse',
          text: {
            fr: 'Donner son adresse à un joueur inconnu.',
            es: 'Darle la dirección a un jugador desconocido.',
          },
          category: 'imprudent',
        },
        {
          id: 'partage',
          text: {
            fr: 'Prêter son mot de passe à un camarade.',
            es: 'Prestarle la contraseña a un compañero.',
          },
          category: 'imprudent',
        },
        {
          id: 'lien',
          text: {
            fr: 'Cliquer sur un lien qui annonce « Tu as gagné un téléphone ».',
            es: 'Hacer clic en un enlace que anuncia « Ganaste un celular ».',
          },
          category: 'imprudent',
        },
      ],
      explanation: {
        fr: 'Demander un accord, demander à un adulte et protéger ses mots de passe évitent les ennuis. Donner son adresse, prêter son mot de passe ou cliquer sur une fausse promesse ouvre la porte à un inconnu.',
        es: 'Pedir permiso, preguntarle a un adulto y proteger las contraseñas evitan problemas. Dar la dirección, prestar la contraseña o hacer clic en una promesa falsa le abre la puerta a un desconocido.',
      },
    },
    {
      id: 'quiz-vocabulaire',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec le bon mot.',
        es: 'Completa con la palabra correcta.',
      },
      text: {
        fr: '{1} relie deux continents au fond de l’océan. {2} est un bâtiment rempli de serveurs. {3} est un lieu où le téléphone ne capte aucun réseau.',
        es: '{1} une dos continentes en el fondo del océano. {2} es un edificio lleno de servidores. {3} es un lugar donde el celular no capta ninguna red.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'Un satellite', es: 'Un satélite' },
            { fr: 'Un câble sous-marin', es: 'Un cable submarino' },
            { fr: 'Une antenne-relais', es: 'Una antena' },
          ],
          answer: 1,
        },
        {
          id: '2',
          options: [
            { fr: 'Un centre de données', es: 'Un centro de datos' },
            { fr: 'Un paquet', es: 'Un paquete' },
            { fr: 'Un mot de passe', es: 'Una contraseña' },
          ],
          answer: 0,
        },
        {
          id: '3',
          options: [
            { fr: 'Une fibre optique', es: 'Una fibra óptica' },
            { fr: 'Une donnée personnelle', es: 'Un dato personal' },
            { fr: 'Une zone blanche', es: 'Una zona sin cobertura' },
          ],
          answer: 2,
        },
      ],
      explanation: {
        fr: 'Le câble sous-marin traverse l’océan, le centre de données abrite les serveurs, et la zone blanche est un lieu sans réseau.',
        es: 'El cable submarino cruza el océano, el centro de datos alberga los servidores y la zona sin cobertura (*zone blanche*) es un lugar sin red.',
      },
    },
    {
      id: 'quiz-verifier',
      kind: 'choice',
      prompt: {
        fr: 'Tu lis sur un compte anonyme : « Demain, Internet sera coupé dans le monde entier. » Quel est le meilleur réflexe ?',
        es: 'Lees en una cuenta anónima: « Mañana se cortará Internet en todo el mundo ». ¿Cuál es la mejor reacción?',
      },
      options: [
        {
          id: 'verifier',
          text: {
            fr: 'Chercher qui l’a écrit et si des médias sérieux en parlent.',
            es: 'Buscar quién lo escribió y si medios serios hablan de eso.',
          },
        },
        {
          id: 'partager',
          text: {
            fr: 'Le transférer vite à tous mes contacts pour les prévenir.',
            es: 'Reenviarlo rápido a todos mis contactos para avisarles.',
          },
        },
        {
          id: 'croire',
          text: {
            fr: 'Le croire : il a déjà été partagé des milliers de fois.',
            es: 'Creerlo: ya fue compartido miles de veces.',
          },
        },
        {
          id: 'repondre',
          text: {
            fr: 'Répondre au compte en donnant mon numéro pour en savoir plus.',
            es: 'Responderle a la cuenta dando mi número para saber más.',
          },
        },
      ],
      answer: 'verifier',
      explanation: {
        fr: 'Un compte anonyme, pas de date, aucune autre source : les trois questions restent sans réponse. Le nombre de partages ne prouve rien. On vérifie avant de croire ou de transférer.',
        es: 'Una cuenta anónima, sin fecha y sin ninguna otra fuente: las tres preguntas quedan sin respuesta. La cantidad de veces que se compartió no prueba nada. Se verifica antes de creer o de reenviar.',
      },
    },
  ],
  flashcards: [
    {
      id: 'internet',
      front: { fr: 'Qu’est-ce qu’Internet ?', es: '¿Qué es Internet?' },
      back: {
        fr: 'Un réseau mondial qui relie des millions de réseaux d’ordinateurs et de téléphones.',
        es: 'Una red mundial que une millones de redes de computadoras y de celulares.',
      },
    },
    {
      id: 'cables',
      front: {
        fr: 'Par où passent presque tous les échanges entre continents ?',
        es: '¿Por dónde pasan casi todos los intercambios entre continentes?',
      },
      back: {
        fr: 'Par des câbles sous-marins posés au fond des océans.',
        es: 'Por cables submarinos tendidos en el fondo de los océanos.',
      },
    },
    {
      id: 'centre-de-donnees',
      front: {
        fr: 'Qu’est-ce qu’un centre de données ?',
        es: '¿Qué es un centro de datos?',
      },
      back: {
        fr: 'Un bâtiment rempli de serveurs qui gardent et envoient les sites, les vidéos, les messages.',
        es: 'Un edificio lleno de servidores que guardan y envían los sitios, los videos, los mensajes.',
      },
    },
    {
      id: 'inegalites',
      front: {
        fr: 'Cite deux raisons pour lesquelles des habitants n’ont pas accès à Internet.',
        es: 'Cita dos razones por las que hay habitantes sin acceso a Internet.',
      },
      back: {
        fr: 'Aucun câble ni antenne là où ils vivent ; un prix trop élevé. Aussi : pas d’électricité, pas d’apprentissage.',
        es: 'Ningún cable ni antena donde viven; un precio demasiado alto. También: sin electricidad, sin aprendizaje.',
      },
    },
    {
      id: 'donnee-personnelle',
      front: {
        fr: 'Qu’est-ce qu’une donnée personnelle ?',
        es: '¿Qué es un dato personal?',
      },
      back: {
        fr: 'Une information qui permet de savoir qui tu es : nom, adresse, photo, date de naissance.',
        es: 'Una información que permite saber quién eres: nombre, dirección, foto, fecha de nacimiento.',
      },
    },
    {
      id: 'mot-de-passe',
      front: {
        fr: 'Comment est un mot de passe solide ?',
        es: '¿Cómo es una contraseña fuerte?',
      },
      back: {
        fr: 'Long, différent pour chaque service, sans prénom ni date de naissance.',
        es: 'Larga, diferente para cada servicio, sin nombre ni fecha de nacimiento.',
      },
    },
    {
      id: 'trois-questions',
      front: {
        fr: 'Quelles trois questions poser pour vérifier une information ?',
        es: '¿Qué tres preguntas hay que hacer para verificar una información?',
      },
      back: {
        fr: 'Qui parle ? De quand date-t-elle ? D’autres sources sérieuses disent-elles la même chose ?',
        es: '¿Quién habla? ¿De cuándo es? ¿Otras fuentes serias dicen lo mismo?',
      },
    },
  ],
}
