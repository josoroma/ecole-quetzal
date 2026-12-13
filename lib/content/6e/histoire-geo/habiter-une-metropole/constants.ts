import type { Lesson } from '@/lib/content/schema'

export const SIXIEME_HISTOIRE_GEO_HABITER_UNE_METROPOLE: Lesson = {
  slug: 'habiter-une-metropole',
  title: {
    fr: 'Habiter une métropole : comparer Paris et Mexico',
    es: 'Vivir en una metrópoli: comparar París y Ciudad de México',
  },
  summary: {
    fr: 'Plus d’un humain sur deux vit en ville, et beaucoup dans de très grandes villes. Tu vas comparer Paris et Mexico : ce qu’on y fait, où l’on y habite, comment on s’y déplace.',
    es: 'Más de la mitad de la humanidad vive en ciudades, y mucha gente en ciudades enormes. Vas a comparar París y Ciudad de México: qué se hace allí, dónde vive la gente y cómo se desplaza.',
  },
  minutes: 50,
  objectives: [
    {
      fr: 'Je sais dire ce qu’est une métropole et citer ses fonctions.',
      es: 'Sé decir qué es una metrópoli y nombrar sus funciones.',
    },
    {
      fr: 'Je sais situer Paris et Mexico et comparer leur nombre d’habitants.',
      es: 'Sé ubicar París y Ciudad de México y comparar su número de habitantes.',
    },
    {
      fr: 'Je sais distinguer le centre, la banlieue et la périphérie d’une métropole.',
      es: 'Sé distinguir el centro, los suburbios y la periferia de una metrópoli.',
    },
    {
      fr: 'Je sais décrire les déplacements de chaque jour des habitants et leurs difficultés.',
      es: 'Sé describir los desplazamientos diarios de los habitantes y sus dificultades.',
    },
    {
      fr: 'Je sais dire en quoi une métropole d’un pays émergent diffère de celle d’un pays développé.',
      es: 'Sé decir en qué se diferencia una metrópoli de un país emergente de la de un país desarrollado.',
    },
  ],
  programme: ['histoire-geo-2026'],
  sections: [
    {
      id: 'vivre-en-ville',
      title: {
        fr: 'Pourquoi tant de gens vivent en ville',
        es: 'Por qué tanta gente vive en la ciudad',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Pense à la plus grande ville que tu connais. On y trouve des hôpitaux, des écoles, des magasins, des bus et beaucoup d’emplois. Des familles s’y installent pour trouver du travail ou pour étudier.\n\nAujourd’hui, plus d’un humain sur deux vit en ville. Certaines villes comptent des millions d’habitants. Les plus grandes, celles qui pèsent le plus dans leur pays et dans le monde, s’appellent des **métropoles**.',
            es: 'Piensa en la ciudad más grande que conoces. Allí hay hospitales, escuelas, tiendas, autobuses y mucho empleo. Las familias se mudan a ella para encontrar trabajo o para estudiar.\n\nHoy, más de la mitad de los seres humanos vive en ciudades. Algunas ciudades tienen millones de habitantes. Las más grandes, las que más pesan en su país y en el mundo, se llaman **metrópolis** (*métropoles*).',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Ce qui fait une métropole',
            es: 'Lo que hace a una metrópoli',
          },
          body: {
            fr: 'Une **métropole** est une très grande ville. Elle rassemble des millions d’habitants et d’emplois. On y prend des décisions pour tout le pays, parfois pour le monde. Routes, trains, avions et câbles Internet la relient au reste de la planète.',
            es: 'Una **metrópoli** es una ciudad muy grande. Reúne millones de habitantes y de empleos. Allí se toman decisiones para todo el país y a veces para el mundo. Carreteras, trenes, aviones y cables de Internet la unen con el resto del planeta.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Paris et Mexico sur la carte du monde',
            es: 'París y Ciudad de México en el mapa del mundo',
          },
          lab: { id: 'world-map', mode: 'explorer' },
          caption: {
            fr: 'Paris est en Europe, Mexico en Amérique. Touche ces deux continents, puis cherche l’océan qui les sépare.',
            es: 'París está en Europa y Ciudad de México en América. Toca esos dos continentes y luego busca el océano que los separa.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-metropole',
            kind: 'choice',
            prompt: {
              fr: 'Qu’est-ce qui fait d’une grande ville une métropole ?',
              es: '¿Qué hace que una gran ciudad sea una metrópoli?',
            },
            options: [
              {
                id: 'capitale',
                text: {
                  fr: 'Elle est forcément la capitale de son pays.',
                  es: 'Es por fuerza la capital de su país.',
                },
              },
              {
                id: 'pouvoirs',
                text: {
                  fr: 'Elle rassemble beaucoup d’habitants, d’emplois et de pouvoirs, et elle est reliée au monde.',
                  es: 'Reúne muchos habitantes, empleos y poderes, y está conectada con el mundo.',
                },
              },
              {
                id: 'monuments',
                text: {
                  fr: 'Elle a de vieux monuments.',
                  es: 'Tiene monumentos antiguos.',
                },
              },
            ],
            answer: 'pouvoirs',
            hint: {
              fr: 'Relis l’encadré : une métropole réunit plusieurs choses à la fois.',
              es: 'Vuelve a leer el recuadro: una metrópoli reúne varias cosas a la vez.',
            },
            explanation: {
              fr: 'Une métropole se reconnaît à sa taille, à ses pouvoirs et à ses liens avec le monde. Beaucoup sont des capitales, mais pas toutes : New York, São Paulo et Shanghai n’en sont pas. De vieux monuments, on en trouve aussi dans de petites villes.',
              es: 'Una metrópoli se reconoce por su tamaño, sus poderes y sus conexiones con el mundo. Muchas son capitales, pero no todas: Nueva York, São Paulo y Shanghái no lo son. También hay monumentos antiguos en ciudades pequeñas.',
            },
          },
        },
      ],
    },
    {
      id: 'deux-metropoles',
      title: {
        fr: 'Paris et Mexico, sur deux continents',
        es: 'París y Ciudad de México, en dos continentes',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: '**Paris** est la capitale de la France, un **pays développé**. Dans un tel pays, la plupart des habitants ont un bon niveau de vie, se soignent bien et vont longtemps à l’école. Paris s’étend des deux côtés de la Seine.\n\n**Mexico** est la capitale du Mexique, un **pays émergent**. Son économie grandit vite, mais l’écart entre riches et pauvres reste grand. Mexico s’étend dans une haute vallée entourée de volcans, à environ 2 240 mètres d’altitude. Une grande partie de la ville est bâtie sur un ancien lac asséché. Là se trouvait Tenochtitlan, la capitale des Aztèques.',
            es: '**París** es la capital de Francia, un **país desarrollado**. En un país así, la mayoría de la gente vive bien, recibe buena atención médica y estudia muchos años. París se extiende a ambos lados del río Sena.\n\n**Ciudad de México** es la capital de México, un **país emergente**. Su economía crece rápido, pero la distancia entre ricos y pobres sigue siendo grande. La ciudad se extiende en un valle alto rodeado de volcanes, a unos 2 240 metros de altitud. Gran parte está construida sobre un antiguo lago desecado. Allí estaba Tenochtitlan, la capital de los aztecas.\n\nEn francés, la ciudad se llama *Mexico* y el país, *le Mexique*.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: { fr: 'Ville et agglomération', es: 'Ciudad y aglomeración' },
          body: {
            fr: 'Une ville a des limites tracées sur la carte : c’est la **ville-centre**. Autour, d’autres communes se sont construites, collées à elle, sans campagne entre elles. La ville-centre et ces communes forment une **agglomération**.',
            es: 'Una ciudad tiene límites trazados en el mapa: es la **ciudad central**. Alrededor se construyeron otros municipios, pegados a ella, sin campo entre ellos. La ciudad central y esos municipios forman una **aglomeración** (*agglomération*).',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Combien d’habitants ?',
            es: '¿Cuántos habitantes?',
          },
          lab: {
            id: 'bar-chart',
            title: {
              fr: 'Habitants de Paris et de Mexico (nombres arrondis : recensement de 2020 pour Mexico, de 2023 pour Paris)',
              es: 'Habitantes de París y de Ciudad de México (cifras redondeadas: censo de 2020 para México y de 2023 para París)',
            },
            unit: { fr: 'millions d’habitants', es: 'millones de habitantes' },
            data: [
              {
                label: { fr: 'Ville de Paris', es: 'París (ciudad)' },
                value: 2,
              },
              {
                label: {
                  fr: 'Agglomération de Paris',
                  es: 'Aglomeración de París',
                },
                value: 11,
              },
              {
                label: { fr: 'Ville de Mexico', es: 'Ciudad de México' },
                value: 9,
              },
              {
                label: {
                  fr: 'Agglomération de Mexico',
                  es: 'Aglomeración de México',
                },
                value: 22,
              },
            ],
          },
          caption: {
            fr: 'Dans les deux cas, la plupart des habitants vivent hors de la ville-centre. L’agglomération de Mexico compte à peu près le double d’habitants de celle de Paris.',
            es: 'En los dos casos, la mayoría de los habitantes vive fuera de la ciudad central. La aglomeración de México tiene más o menos el doble de habitantes que la de París.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Paris et Mexico en bref',
            es: 'París y Ciudad de México en breve',
          },
          headers: [
            { fr: 'Question', es: 'Pregunta' },
            { fr: 'Paris', es: 'París' },
            { fr: 'Mexico', es: 'Ciudad de México' },
          ],
          rows: [
            [
              { fr: 'Quel pays ?', es: '¿Qué país?' },
              {
                fr: 'la France, pays développé',
                es: 'Francia, país desarrollado',
              },
              {
                fr: 'le Mexique, pays émergent',
                es: 'México, país emergente',
              },
            ],
            [
              { fr: 'Quel continent ?', es: '¿Qué continente?' },
              { fr: 'l’Europe', es: 'Europa' },
              { fr: 'l’Amérique', es: 'América' },
            ],
            [
              { fr: 'Le site', es: 'El sitio' },
              {
                fr: 'une plaine traversée par la Seine',
                es: 'una llanura atravesada por el río Sena',
              },
              {
                fr: 'une haute vallée entourée de volcans, sur un ancien lac',
                es: 'un valle alto rodeado de volcanes, sobre un antiguo lago',
              },
            ],
            [
              {
                fr: 'Habitants de l’agglomération',
                es: 'Habitantes de la aglomeración',
              },
              { fr: 'environ 11 millions', es: 'unos 11 millones' },
              { fr: 'environ 22 millions', es: 'unos 22 millones' },
            ],
            [
              { fr: 'Quartier d’affaires', es: 'Distrito de negocios' },
              { fr: 'La Défense, à l’ouest', es: 'La Défense, al oeste' },
              { fr: 'Santa Fe, à l’ouest', es: 'Santa Fe, al oeste' },
            ],
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-agglomeration',
            kind: 'truefalse',
            prompt: {
              fr: 'La plupart des habitants de l’agglomération de Paris vivent dans la ville de Paris.',
              es: 'La mayoría de los habitantes de la aglomeración de París vive en la ciudad de París.',
            },
            answer: false,
            hint: {
              fr: 'Compare la barre de la ville et celle de l’agglomération.',
              es: 'Compara la barra de la ciudad con la de la aglomeración.',
            },
            explanation: {
              fr: 'Faux. Environ 2 millions de personnes vivent dans la ville de Paris, sur environ 11 millions dans l’agglomération. Les 9 autres millions vivent dans les communes autour.',
              es: 'Falso. Unos 2 millones de personas viven en la ciudad de París, de unos 11 millones en la aglomeración. Los otros 9 millones viven en los municipios de alrededor.',
            },
          },
        },
      ],
    },
    {
      id: 'fonctions',
      title: {
        fr: 'Ce qu’une métropole fait pour tout un pays',
        es: 'Lo que una metrópoli hace por todo un país',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une métropole loge des millions de gens. Elle joue aussi des rôles utiles à tout le pays, et parfois au monde entier. Ces rôles s’appellent ses **fonctions**.',
            es: 'Una metrópoli aloja a millones de personas. También cumple papeles útiles para todo el país y a veces para el mundo entero. Esos papeles se llaman sus **funciones**.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Quatre fonctions, deux métropoles',
            es: 'Cuatro funciones, dos metrópolis',
          },
          headers: [
            { fr: 'Fonction', es: 'Función' },
            { fr: 'À Paris', es: 'En París' },
            { fr: 'À Mexico', es: 'En Ciudad de México' },
          ],
          rows: [
            [
              {
                fr: 'Commander : gouverner, diriger des entreprises',
                es: 'Dirigir: gobernar, dirigir empresas',
              },
              {
                fr: 'le palais de l’Élysée, où travaille le président ; les tours de bureaux de La Défense',
                es: 'el Palacio del Elíseo, donde trabaja el presidente; las torres de oficinas de La Défense',
              },
              {
                fr: 'le Palais national, siège de la présidence ; les tours de Santa Fe',
                es: 'el Palacio Nacional, sede de la presidencia; las torres de Santa Fe',
              },
            ],
            [
              { fr: 'Produire et vendre', es: 'Producir y vender' },
              {
                fr: 'bureaux, ateliers, grands magasins, le marché de gros de Rungis',
                es: 'oficinas, talleres, grandes almacenes, el mercado mayorista de Rungis',
              },
              {
                fr: 'bureaux, usines, la Central de Abasto, un des plus grands marchés du monde',
                es: 'oficinas, fábricas, la Central de Abasto, uno de los mercados más grandes del mundo',
              },
            ],
            [
              {
                fr: 'Former, soigner, se cultiver',
                es: 'Formar, curar, cultivarse',
              },
              {
                fr: 'des universités, de grands hôpitaux, le musée du Louvre',
                es: 'universidades, grandes hospitales, el Museo del Louvre',
              },
              {
                fr: 'l’UNAM, la plus grande université du pays, le musée national d’Anthropologie',
                es: 'la UNAM, la universidad más grande del país, el Museo Nacional de Antropología',
              },
            ],
            [
              { fr: 'Relier', es: 'Conectar' },
              {
                fr: 'des aéroports, dont Roissy-Charles-de-Gaulle et Orly, et des gares de trains à grande vitesse',
                es: 'aeropuertos, entre ellos Roissy-Charles-de-Gaulle y Orly, y estaciones de trenes de alta velocidad',
              },
              {
                fr: 'des aéroports et de grandes gares routières, car au Mexique on voyage surtout en car',
                es: 'aeropuertos y grandes terminales de autobuses, porque en México se viaja sobre todo en autobús',
              },
            ],
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Paris et les autres grandes villes de France',
            es: 'París y las otras grandes ciudades de Francia',
          },
          lab: { id: 'france-map', layer: 'villes', mode: 'explorer' },
          caption: {
            fr: 'Touche Paris, puis Lyon, Marseille et Lille. Des trains à grande vitesse partent de Paris vers chacune de ces villes.',
            es: 'Toca París y luego Lyon, Marsella y Lille. Desde París salen trenes de alta velocidad hacia cada una de esas ciudades.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-fonctions',
            kind: 'classify',
            prompt: {
              fr: 'Range chaque lieu selon la fonction qu’il montre.',
              es: 'Clasifica cada lugar según la función que muestra.',
            },
            categories: [
              { id: 'commander', label: { fr: 'Commander', es: 'Dirigir' } },
              {
                id: 'former',
                label: {
                  fr: 'Former, soigner, se cultiver',
                  es: 'Formar, curar, cultivarse',
                },
              },
              { id: 'relier', label: { fr: 'Relier', es: 'Conectar' } },
            ],
            items: [
              {
                id: 'ministere',
                text: { fr: 'un ministère', es: 'un ministerio' },
                category: 'commander',
              },
              {
                id: 'universite',
                text: { fr: 'une université', es: 'una universidad' },
                category: 'former',
              },
              {
                id: 'aeroport',
                text: { fr: 'un aéroport', es: 'un aeropuerto' },
                category: 'relier',
              },
              {
                id: 'banque',
                text: {
                  fr: 'le siège d’une grande banque',
                  es: 'la sede de un gran banco',
                },
                category: 'commander',
              },
              {
                id: 'hopital',
                text: { fr: 'un grand hôpital', es: 'un gran hospital' },
                category: 'former',
              },
              {
                id: 'gare',
                text: {
                  fr: 'une gare de trains à grande vitesse',
                  es: 'una estación de trenes de alta velocidad',
                },
                category: 'relier',
              },
            ],
            hint: {
              fr: 'À quoi sert chaque lieu : décider, apprendre et soigner, ou voyager ?',
              es: '¿Para qué sirve cada lugar: decidir, aprender y curar, o viajar?',
            },
            explanation: {
              fr: 'Au ministère et au siège de la banque, on prend des décisions. À l’université et à l’hôpital, on apprend et on soigne. L’aéroport et la gare relient la métropole au pays et au monde.',
              es: 'En el ministerio y en la sede del banco se toman decisiones. En la universidad y en el hospital se aprende y se cura. El aeropuerto y la estación conectan la metrópoli con el país y con el mundo.',
            },
          },
        },
      ],
    },
    {
      id: 'centre-et-peripherie',
      title: {
        fr: 'Du centre à la périphérie',
        es: 'Del centro a la periferia',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une métropole s’organise un peu comme des cercles. Au **centre**, on trouve les vieux quartiers, les monuments, les bureaux et les magasins. Le logement y coûte cher.\n\nAutour s’étend la **banlieue** : les communes collées à la ville-centre, où vivent la plupart des habitants. Plus loin, à la **périphérie**, la ville avance sur les champs et les collines. De nouveaux quartiers s’y construisent chaque année.',
            es: 'Una metrópoli se organiza un poco como círculos. En el **centro** están los barrios antiguos, los monumentos, las oficinas y las tiendas. Allí la vivienda es cara.\n\nAlrededor se extienden los **suburbios** (en francés, *la banlieue*): los municipios pegados a la ciudad central, donde vive la mayoría de los habitantes. Más lejos, en la **periferia**, la ciudad avanza sobre los campos y los cerros. Allí se construyen barrios nuevos cada año.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Traverser Mexico, du centre vers le bord',
            es: 'Atravesar Ciudad de México, del centro hacia el borde',
          },
          steps: [
            {
              text: {
                fr: 'Au centre, le **Zócalo** : une immense place avec le Palais national et la cathédrale. Autour, des rues pleines de boutiques, de bureaux et de touristes.',
                es: 'En el centro, el **Zócalo**: una plaza enorme con el Palacio Nacional y la catedral. Alrededor, calles llenas de tiendas, oficinas y turistas.',
              },
            },
            {
              text: {
                fr: 'À l’ouest, des quartiers aisés, puis le quartier d’affaires de **Santa Fe** et ses tours de bureaux.',
                es: 'Al oeste, barrios acomodados y luego el distrito de negocios de **Santa Fe**, con sus torres de oficinas.',
              },
            },
            {
              text: {
                fr: 'À l’est et au nord, d’immenses quartiers populaires, très peuplés. Beaucoup d’habitants y font chaque jour un long trajet pour aller travailler.',
                es: 'Al este y al norte, enormes barrios populares, muy poblados. Mucha gente hace allí cada día un largo trayecto para ir a trabajar.',
              },
            },
            {
              text: {
                fr: 'Au bord, sur les pentes des collines, des familles ont construit leur maison elles-mêmes, pièce après pièce. L’eau courante, les routes et les bus y arrivent souvent après les habitants.',
                es: 'En el borde, en las laderas de los cerros, muchas familias construyeron su casa ellas mismas, cuarto por cuarto. El agua potable, las calles y los autobuses suelen llegar después que los habitantes.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'exemple',
          title: { fr: 'Et à Paris ?', es: '¿Y en París?' },
          body: {
            fr: 'Le centre de Paris est petit et très dense. Le quartier d’affaires de La Défense est juste à l’ouest. En banlieue, on trouve des communes aisées et d’autres plus modestes. Les écarts existent, mais ils sont moins forts qu’à Mexico.',
            es: 'El centro de París es pequeño y muy denso. El distrito de negocios de La Défense está justo al oeste. En los suburbios hay municipios acomodados y otros más modestos. Las diferencias existen, pero son menores que en Ciudad de México.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: '« Banlieue » ne veut pas dire « pauvre »',
            es: '«Suburbio» no quiere decir «pobre»',
          },
          body: {
            fr: 'Le mot **banlieue** désigne seulement les communes autour de la ville-centre. Certaines sont riches, d’autres pauvres. C’est vrai à Paris comme à Mexico.',
            es: 'La palabra **suburbios** (*banlieue*) solo designa los municipios que rodean la ciudad central. Algunos son ricos y otros pobres. Pasa en París y también en Ciudad de México.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-zones',
            kind: 'cloze',
            prompt: {
              fr: 'Complète avec le bon mot.',
              es: 'Completa con la palabra correcta.',
            },
            text: {
              fr: 'Les monuments et les bureaux sont surtout dans {1}. La plupart des habitants vivent dans {2}. Les nouveaux quartiers poussent dans {3}.',
              es: 'Los monumentos y las oficinas están sobre todo en {1}. La mayoría de los habitantes vive en {2}. Los barrios nuevos crecen en {3}.',
            },
            gaps: [
              {
                id: '1',
                options: [
                  { fr: 'le centre', es: 'el centro' },
                  { fr: 'la banlieue', es: 'los suburbios' },
                  { fr: 'la périphérie', es: 'la periferia' },
                ],
                answer: 0,
              },
              {
                id: '2',
                options: [
                  { fr: 'le centre', es: 'el centro' },
                  { fr: 'la banlieue', es: 'los suburbios' },
                  { fr: 'la périphérie', es: 'la periferia' },
                ],
                answer: 1,
              },
              {
                id: '3',
                options: [
                  { fr: 'le centre', es: 'el centro' },
                  { fr: 'la banlieue', es: 'los suburbios' },
                  { fr: 'la périphérie', es: 'la periferia' },
                ],
                answer: 2,
              },
            ],
            hint: {
              fr: 'Va du centre vers le bord de la métropole.',
              es: 'Ve del centro hacia el borde de la metrópoli.',
            },
            explanation: {
              fr: 'Le centre rassemble monuments et bureaux. La banlieue, autour, rassemble la plupart des habitants. La périphérie, au bord, avance sur les champs.',
              es: 'El centro reúne monumentos y oficinas. Los suburbios, alrededor, reúnen a la mayoría de los habitantes. La periferia, en el borde, avanza sobre los campos.',
            },
          },
        },
      ],
    },
    {
      id: 'se-deplacer',
      title: {
        fr: 'Se déplacer chaque jour dans une métropole',
        es: 'Desplazarse cada día en una metrópoli',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Chaque matin, des millions de personnes quittent leur quartier pour aller travailler ou étudier. Le soir, elles rentrent chez elles. Ces allers-retours de tous les jours s’appellent des **mobilités quotidiennes**.\n\nÀ Paris, beaucoup de gens prennent le métro ou le RER, des trains qui traversent l’agglomération. Mexico a aussi un grand métro. Mais beaucoup d’habitants de la périphérie prennent d’abord des minibus, les *peseros*. Leur trajet peut durer plusieurs heures par jour.',
            es: 'Cada mañana, millones de personas salen de su barrio para ir a trabajar o a estudiar. En la noche vuelven a casa. Esas idas y vueltas de todos los días se llaman **desplazamientos diarios** (*mobilités quotidiennes*).\n\nEn París, mucha gente toma el metro o el RER, unos trenes que atraviesan la aglomeración. Ciudad de México también tiene un gran metro. Pero muchos habitantes de la periferia toman primero microbuses, los *peseros*. Su trayecto puede durar varias horas al día.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Le trajet du matin de Sofía, qui habite au bord de Mexico (exemple inventé)',
            es: 'El trayecto matutino de Sofía, que vive en el borde de Ciudad de México (ejemplo inventado)',
          },
          steps: [
            {
              text: {
                fr: 'Sofía part de chez elle à 5 h 30. Elle marche jusqu’à l’arrêt du minibus.',
                es: 'Sofía sale de su casa a las 5:30. Camina hasta la parada del microbús.',
              },
              visual: { kind: 'clock', hour: 5, minute: 30 },
            },
            {
              text: {
                fr: 'Le minibus la dépose au pied du téléphérique, le *Cablebús*, qui descend la colline jusqu’au métro.',
                es: 'El microbús la deja al pie del teleférico, el *Cablebús*, que baja el cerro hasta el metro.',
              },
            },
            {
              text: {
                fr: 'Elle change une fois de ligne de métro, au milieu de la foule.',
                es: 'Cambia una vez de línea de metro, en medio de la multitud.',
              },
            },
            {
              text: {
                fr: 'Elle arrive au centre à 7 h 15 : son trajet a duré 1 h 45. Le soir, elle refera le même chemin dans l’autre sens.',
                es: 'Llega al centro a las 7:15: su trayecto duró 1 h 45 min. En la noche hará el mismo camino al revés.',
              },
              visual: { kind: 'clock', hour: 7, minute: 15 },
            },
          ],
        },
        {
          kind: 'table',
          caption: {
            fr: 'Des difficultés, et des réponses',
            es: 'Dificultades y respuestas',
          },
          headers: [
            { fr: 'Difficulté', es: 'Dificultad' },
            { fr: 'À Paris', es: 'En París' },
            { fr: 'À Mexico', es: 'En Ciudad de México' },
          ],
          rows: [
            [
              {
                fr: 'Embouteillages et air pollué',
                es: 'Tráfico y aire contaminado',
              },
              {
                fr: 'des pistes cyclables, des lignes de bus et de tramway',
                es: 'ciclovías, líneas de autobús y de tranvía',
              },
              {
                fr: 'le programme Hoy no circula : beaucoup de voitures n’ont pas le droit de rouler un jour par semaine',
                es: 'el programa Hoy no circula: muchos carros no pueden circular un día por semana',
              },
            ],
            [
              {
                fr: 'Longs trajets depuis la banlieue',
                es: 'Trayectos largos desde los suburbios',
              },
              {
                fr: 'de nouvelles lignes de métro autour de Paris, le Grand Paris Express',
                es: 'nuevas líneas de metro alrededor de París, el Grand Paris Express',
              },
              {
                fr: 'des téléphériques (le Cablebús) et des bus rapides sur des voies réservées (le Metrobús)',
                es: 'teleféricos (el Cablebús) y autobuses rápidos en carriles exclusivos (el Metrobús)',
              },
            ],
            [
              {
                fr: 'Logement cher au centre',
                es: 'Vivienda cara en el centro',
              },
              {
                fr: 'beaucoup de familles habitent en banlieue, loin de leur travail',
                es: 'muchas familias viven en los suburbios, lejos de su trabajo',
              },
              {
                fr: 'beaucoup de familles construisent elles-mêmes leur maison à la périphérie',
                es: 'muchas familias construyen ellas mismas su casa en la periferia',
              },
            ],
            [
              { fr: 'Trouver assez d’eau', es: 'Conseguir suficiente agua' },
              {
                fr: 'l’eau vient de rivières et de nappes sous la terre',
                es: 'el agua viene de ríos y del subsuelo',
              },
              {
                fr: 'on pompe tant d’eau sous la ville que le sol s’enfonce ; une partie de l’eau vient de loin, par-dessus les montagnes',
                es: 'se bombea tanta agua bajo la ciudad que el suelo se hunde; parte del agua viene de lejos, por encima de las montañas',
              },
            ],
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-solutions',
            kind: 'multi',
            prompt: {
              fr: 'Qu’est-ce qui aide les habitants de la périphérie à rejoindre le centre plus vite ?',
              es: '¿Qué ayuda a los habitantes de la periferia a llegar más rápido al centro?',
            },
            options: [
              {
                id: 'telepherique',
                text: {
                  fr: 'un téléphérique relié au métro',
                  es: 'un teleférico conectado con el metro',
                },
              },
              {
                id: 'parking',
                text: {
                  fr: 'plus de places de parking au centre',
                  es: 'más lugares de estacionamiento en el centro',
                },
              },
              {
                id: 'bus',
                text: {
                  fr: 'des bus sur des voies réservées',
                  es: 'autobuses en carriles exclusivos',
                },
              },
              {
                id: 'train',
                text: {
                  fr: 'un train qui traverse l’agglomération',
                  es: 'un tren que atraviesa la aglomeración',
                },
              },
            ],
            answers: ['telepherique', 'bus', 'train'],
            hint: {
              fr: 'Cherche les transports qui ne restent pas coincés dans les embouteillages.',
              es: 'Busca los transportes que no se quedan atrapados en el tráfico.',
            },
            explanation: {
              fr: 'Le téléphérique passe au-dessus des rues, le bus sur voie réservée évite les voitures, le train a ses propres rails. Plus de parkings attirent plus de voitures, donc plus d’embouteillages.',
              es: 'El teleférico pasa por encima de las calles. El autobús en carril exclusivo evita los carros. El tren tiene sus propios rieles. Más estacionamientos atraen más carros y, por tanto, más tráfico.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Une **métropole** est une très grande ville qui rassemble habitants, emplois et pouvoirs, et qui est reliée au monde.',
      es: 'Una **metrópoli** es una ciudad muy grande que reúne habitantes, empleos y poderes, y que está conectada con el mundo.',
    },
    {
      fr: 'Ses **fonctions** : commander, produire et vendre, former et soigner, relier.',
      es: 'Sus **funciones**: dirigir, producir y vender, formar y curar, conectar.',
    },
    {
      fr: 'Elle s’organise du **centre** (monuments, bureaux) vers la **banlieue** et la **périphérie**, où vivent la plupart des habitants.',
      es: 'Se organiza desde el **centro** (monumentos, oficinas) hacia los **suburbios** y la **periferia**, donde vive la mayoría de los habitantes.',
    },
    {
      fr: 'Chaque jour, des millions d’habitants vont et viennent entre leur maison et leur travail : ce sont les **mobilités quotidiennes**.',
      es: 'Cada día, millones de habitantes van y vienen entre su casa y su trabajo: son los **desplazamientos diarios**.',
    },
    {
      fr: 'Paris, dans un pays développé, et Mexico, dans un pays émergent, ont les mêmes fonctions. À Mexico, les écarts entre quartiers riches et pauvres sont plus grands.',
      es: 'París, en un país desarrollado, y Ciudad de México, en un país emergente, tienen las mismas funciones. En Ciudad de México, las diferencias entre barrios ricos y pobres son mayores.',
    },
  ],
  terms: [
    {
      term: { fr: 'métropole', es: 'métropole (metrópoli)' },
      definition: {
        fr: 'Très grande ville qui rassemble habitants, emplois et pouvoirs, reliée au reste du monde.',
        es: 'Ciudad muy grande que reúne habitantes, empleos y poderes, conectada con el resto del mundo.',
      },
    },
    {
      term: { fr: 'agglomération', es: 'agglomération (aglomeración)' },
      definition: {
        fr: 'La ville-centre et les communes construites tout autour, collées à elle.',
        es: 'La ciudad central y los municipios construidos alrededor, pegados a ella.',
      },
    },
    {
      term: { fr: 'banlieue', es: 'banlieue (suburbios)' },
      definition: {
        fr: 'Les communes autour de la ville-centre, dans l’agglomération.',
        es: 'Los municipios que rodean la ciudad central, dentro de la aglomeración.',
      },
    },
    {
      term: { fr: 'périphérie', es: 'périphérie (periferia)' },
      definition: {
        fr: 'Le bord de la métropole, là où la ville avance sur la campagne.',
        es: 'El borde de la metrópoli, donde la ciudad avanza sobre el campo.',
      },
    },
    {
      term: { fr: 'fonction', es: 'fonction (función)' },
      definition: {
        fr: 'Un rôle que joue la métropole pour le pays : commander, produire, former, relier.',
        es: 'Un papel que cumple la metrópoli para el país: dirigir, producir, formar, conectar.',
      },
    },
    {
      term: {
        fr: 'mobilités quotidiennes',
        es: 'mobilités quotidiennes (desplazamientos diarios)',
      },
      definition: {
        fr: 'Les allers-retours de chaque jour entre la maison et le travail ou l’école.',
        es: 'Las idas y vueltas de cada día entre la casa y el trabajo o la escuela.',
      },
    },
    {
      term: { fr: 'pays développé', es: 'pays développé (país desarrollado)' },
      definition: {
        fr: 'Pays où la plupart des habitants ont un bon niveau de vie, se soignent bien et étudient longtemps.',
        es: 'País donde la mayoría de los habitantes tiene un buen nivel de vida, recibe buena atención médica y estudia muchos años.',
      },
    },
    {
      term: { fr: 'pays émergent', es: 'pays émergent (país emergente)' },
      definition: {
        fr: 'Pays dont l’économie grandit vite, mais où l’écart entre riches et pauvres reste grand.',
        es: 'País cuya economía crece rápido, pero donde la distancia entre ricos y pobres sigue siendo grande.',
      },
    },
  ],
  practice: [
    {
      id: 'reperes',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque nom à ce qu’il désigne.',
        es: 'Une cada nombre con lo que designa.',
      },
      pairs: [
        {
          id: 'zocalo',
          left: { fr: 'le Zócalo', es: 'el Zócalo' },
          right: {
            fr: 'la grande place du centre de Mexico',
            es: 'la gran plaza del centro de Ciudad de México',
          },
        },
        {
          id: 'defense',
          left: 'La Défense',
          right: {
            fr: 'le quartier d’affaires de Paris',
            es: 'el distrito de negocios de París',
          },
        },
        {
          id: 'seine',
          left: { fr: 'la Seine', es: 'el Sena' },
          right: {
            fr: 'le fleuve qui traverse Paris',
            es: 'el río que atraviesa París',
          },
        },
        {
          id: 'tenochtitlan',
          left: 'Tenochtitlan',
          right: {
            fr: 'l’ancienne capitale des Aztèques',
            es: 'la antigua capital de los aztecas',
          },
        },
        {
          id: 'cablebus',
          left: { fr: 'le Cablebús', es: 'el Cablebús' },
          right: {
            fr: 'des téléphériques de Mexico',
            es: 'teleféricos de Ciudad de México',
          },
        },
      ],
      hint: {
        fr: 'Pour chaque nom, demande-toi d’abord : Paris ou Mexico ?',
        es: 'Para cada nombre, pregúntate primero: ¿París o Ciudad de México?',
      },
      explanation: {
        fr: 'Le Zócalo et le Cablebús sont à Mexico, bâtie là où se trouvait Tenochtitlan. La Seine traverse Paris, et La Défense est son quartier d’affaires.',
        es: 'El Zócalo y el Cablebús están en Ciudad de México, construida donde estaba Tenochtitlan. El Sena atraviesa París, y La Défense es su distrito de negocios.',
      },
    },
    {
      id: 'banlieue-pauvre',
      kind: 'truefalse',
      prompt: {
        fr: 'Le mot « banlieue » veut dire « quartier pauvre ».',
        es: 'La palabra «suburbios» (*banlieue*) quiere decir «barrio pobre».',
      },
      answer: false,
      hint: {
        fr: 'La définition du mot parle-t-elle d’argent, ou d’une place sur la carte ?',
        es: '¿La definición de la palabra habla de dinero o de un lugar en el mapa?',
      },
      explanation: {
        fr: 'Faux. La banlieue, ce sont les communes autour de la ville-centre. On y trouve des quartiers riches et des quartiers pauvres.',
        es: 'Falso. Los suburbios son los municipios que rodean la ciudad central. Allí hay barrios ricos y barrios pobres.',
      },
    },
    {
      id: 'fonction-commander',
      kind: 'choice',
      prompt: {
        fr: 'Un ministère, le siège d’une grande entreprise, le palais du président : quelle fonction de la métropole montrent-ils ?',
        es: 'Un ministerio, la sede de una gran empresa, el palacio del presidente: ¿qué función de la metrópoli muestran?',
      },
      options: [
        {
          id: 'produire',
          text: { fr: 'Produire et vendre', es: 'Producir y vender' },
        },
        { id: 'commander', text: { fr: 'Commander', es: 'Dirigir' } },
        {
          id: 'former',
          text: {
            fr: 'Former, soigner, se cultiver',
            es: 'Formar, curar, cultivarse',
          },
        },
        { id: 'relier', text: { fr: 'Relier', es: 'Conectar' } },
      ],
      answer: 'commander',
      hint: {
        fr: 'Que fait-on surtout dans ces trois lieux : fabriquer, apprendre, voyager ou décider ?',
        es: '¿Qué se hace sobre todo en esos tres lugares: fabricar, aprender, viajar o decidir?',
      },
      explanation: {
        fr: 'Dans ces trois lieux, on prend des décisions pour un pays ou pour une grande entreprise : c’est la fonction de commandement. Les usines de l’entreprise peuvent être ailleurs.',
        es: 'En esos tres lugares se toman decisiones para un país o para una gran empresa: es la función de dirección. Las fábricas de la empresa pueden estar en otra parte.',
      },
    },
    {
      id: 'relier-monde',
      kind: 'multi',
      prompt: {
        fr: 'Qu’est-ce qui relie une métropole au reste du monde ?',
        es: '¿Qué conecta una metrópoli con el resto del mundo?',
      },
      options: [
        {
          id: 'aeroport',
          text: {
            fr: 'un aéroport international',
            es: 'un aeropuerto internacional',
          },
        },
        {
          id: 'jardin',
          text: { fr: 'un jardin public', es: 'un parque público' },
        },
        {
          id: 'internet',
          text: { fr: 'les câbles Internet', es: 'los cables de Internet' },
        },
        {
          id: 'ecole',
          text: { fr: 'une école de quartier', es: 'una escuela de barrio' },
        },
        {
          id: 'gare',
          text: {
            fr: 'une gare de trains à grande vitesse',
            es: 'una estación de trenes de alta velocidad',
          },
        },
      ],
      answers: ['aeroport', 'internet', 'gare'],
      hint: {
        fr: 'Cherche ce qui transporte des gens, des marchandises ou des informations très loin.',
        es: 'Busca lo que lleva personas, mercancías o información muy lejos.',
      },
      explanation: {
        fr: 'Avions, trains rapides et câbles Internet relient la métropole à d’autres pays. Un jardin ou une école de quartier servent surtout aux habitants proches.',
        es: 'Los aviones, los trenes rápidos y los cables de Internet conectan la metrópoli con otros países. Un parque o una escuela de barrio sirven sobre todo a los vecinos.',
      },
    },
    {
      id: 'paris-ou-mexico',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque phrase : est-elle vraie pour Paris, pour Mexico ou pour les deux ?',
        es: 'Clasifica cada frase: ¿es verdad para París, para Ciudad de México o para las dos?',
      },
      categories: [
        { id: 'paris', label: { fr: 'Paris', es: 'París' } },
        { id: 'mexico', label: { fr: 'Mexico', es: 'Ciudad de México' } },
        { id: 'deux', label: { fr: 'Les deux', es: 'Las dos' } },
      ],
      items: [
        {
          id: 'seine',
          text: {
            fr: 'La Seine la traverse.',
            es: 'La atraviesa el río Sena.',
          },
          category: 'paris',
        },
        {
          id: 'altitude',
          text: {
            fr: 'Elle est à environ 2 240 m d’altitude.',
            es: 'Está a unos 2 240 m de altitud.',
          },
          category: 'mexico',
        },
        {
          id: 'capitale',
          text: {
            fr: 'C’est la capitale de son pays.',
            es: 'Es la capital de su país.',
          },
          category: 'deux',
        },
        {
          id: 'onze',
          text: {
            fr: 'Son agglomération compte environ 11 millions d’habitants.',
            es: 'Su aglomeración tiene unos 11 millones de habitantes.',
          },
          category: 'paris',
        },
        {
          id: 'vingt-deux',
          text: {
            fr: 'Son agglomération compte environ 22 millions d’habitants.',
            es: 'Su aglomeración tiene unos 22 millones de habitantes.',
          },
          category: 'mexico',
        },
        {
          id: 'metro',
          text: {
            fr: 'Elle a un grand réseau de métro.',
            es: 'Tiene una gran red de metro.',
          },
          category: 'deux',
        },
        {
          id: 'affaires',
          text: {
            fr: 'Elle a un quartier d’affaires à l’ouest.',
            es: 'Tiene un distrito de negocios al oeste.',
          },
          category: 'deux',
        },
        {
          id: 'hoy',
          text: {
            fr: 'Le programme Hoy no circula y limite les voitures.',
            es: 'El programa Hoy no circula limita allí los carros.',
          },
          category: 'mexico',
        },
      ],
      hint: {
        fr: 'Reprends le tableau « Paris et Mexico en bref ». Certaines phrases valent pour les deux villes.',
        es: 'Vuelve a mirar la tabla «París y Ciudad de México en breve». Algunas frases valen para las dos ciudades.',
      },
      explanation: {
        fr: 'Paris : la Seine, environ 11 millions d’habitants. Mexico : 2 240 m d’altitude, environ 22 millions d’habitants, Hoy no circula. Les deux sont des capitales, avec un métro et un quartier d’affaires à l’ouest.',
        es: 'París: el Sena, unos 11 millones de habitantes. Ciudad de México: 2 240 m de altitud, unos 22 millones de habitantes, Hoy no circula. Las dos son capitales, con metro y un distrito de negocios al oeste.',
      },
    },
    {
      id: 'du-centre-au-bord',
      kind: 'order',
      prompt: {
        fr: 'Range ces lieux d’une métropole, du centre vers le bord.',
        es: 'Ordena estos lugares de una metrópoli, del centro hacia el borde.',
      },
      items: [
        {
          id: 'monuments',
          text: {
            fr: 'la grande place et les monuments',
            es: 'la gran plaza y los monumentos',
          },
        },
        {
          id: 'banlieue',
          text: {
            fr: 'les communes de banlieue, très peuplées',
            es: 'los municipios de los suburbios, muy poblados',
          },
        },
        {
          id: 'collines',
          text: {
            fr: 'les nouveaux quartiers sur les collines',
            es: 'los barrios nuevos en los cerros',
          },
        },
        {
          id: 'champs',
          text: {
            fr: 'les champs, encore à la campagne',
            es: 'los campos, todavía en el campo',
          },
        },
      ],
      hint: {
        fr: 'Pense aux cercles : le plus ancien au milieu, le plus récent au bord.',
        es: 'Piensa en los círculos: lo más antiguo en el medio, lo más reciente en el borde.',
      },
      explanation: {
        fr: 'Le centre ancien est au milieu. Autour s’étend la banlieue. Au bord, la périphérie avance sur les collines, puis sur les champs.',
        es: 'El centro antiguo está en el medio. Alrededor se extienden los suburbios. En el borde, la periferia avanza sobre los cerros y luego sobre los campos.',
      },
    },
    {
      id: 'mobilites',
      kind: 'cloze',
      prompt: {
        fr: 'Complète le texte.',
        es: 'Completa el texto.',
      },
      text: {
        fr: 'Malik habite une commune collée à Paris, dans {1}. Chaque matin, il va travailler près des monuments et des bureaux, dans {2}. Ces allers-retours de tous les jours sont des {3}.',
        es: 'Malik vive en un municipio pegado a París, en {1}. Cada mañana va a trabajar cerca de los monumentos y las oficinas, en {2}. Esas idas y vueltas de todos los días son {3}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'le centre', es: 'el centro' },
            { fr: 'la banlieue', es: 'los suburbios' },
            { fr: 'la campagne', es: 'el campo' },
          ],
          answer: 1,
        },
        {
          id: '2',
          options: [
            { fr: 'la périphérie', es: 'la periferia' },
            { fr: 'le centre', es: 'el centro' },
            { fr: 'la banlieue', es: 'los suburbios' },
          ],
          answer: 1,
        },
        {
          id: '3',
          options: [
            { fr: 'fonctions', es: 'funciones' },
            { fr: 'mobilités quotidiennes', es: 'desplazamientos diarios' },
            {
              fr: 'migrations internationales',
              es: 'migraciones internacionales',
            },
          ],
          answer: 1,
        },
      ],
      hint: {
        fr: 'Une commune collée à la ville-centre, comment l’appelle-t-on ?',
        es: 'Un municipio pegado a la ciudad central, ¿cómo se llama?',
      },
      explanation: {
        fr: 'Malik habite en banlieue et travaille dans le centre. Ses allers-retours de chaque jour sont des mobilités quotidiennes.',
        es: 'Malik vive en los suburbios y trabaja en el centro. Sus idas y vueltas de cada día son desplazamientos diarios.',
      },
    },
    {
      id: 'pays-emergent',
      kind: 'choice',
      prompt: {
        fr: 'Pourquoi dit-on que le Mexique est un pays émergent ?',
        es: '¿Por qué se dice que México es un país emergente?',
      },
      options: [
        {
          id: 'petit',
          text: {
            fr: 'Il compte moins d’habitants que la France.',
            es: 'Tiene menos habitantes que Francia.',
          },
        },
        {
          id: 'amerique',
          text: {
            fr: 'Il se trouve en Amérique.',
            es: 'Está en América.',
          },
        },
        {
          id: 'economie',
          text: {
            fr: 'Son économie grandit vite, mais l’écart entre riches et pauvres reste grand.',
            es: 'Su economía crece rápido, pero la distancia entre ricos y pobres sigue siendo grande.',
          },
        },
        {
          id: 'villes',
          text: {
            fr: 'Il n’a pas de grandes villes.',
            es: 'No tiene grandes ciudades.',
          },
        },
      ],
      answer: 'economie',
      hint: {
        fr: 'Un pays émergent se reconnaît à son économie. Cherche la réponse qui en parle.',
        es: 'Un país emergente se reconoce por su economía. Busca la respuesta que habla de ella.',
      },
      explanation: {
        fr: 'Un pays émergent a une économie qui grandit vite, avec de forts écarts entre riches et pauvres. Le Mexique compte environ deux fois plus d’habitants que la France. Les États-Unis et le Canada, en Amérique eux aussi, sont des pays développés.',
        es: 'Un país emergente tiene una economía que crece rápido, con grandes diferencias entre ricos y pobres. México tiene unas dos veces más habitantes que Francia. Estados Unidos y Canadá, también en América, son países desarrollados.',
      },
    },
    {
      id: 'calcul-banlieue',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'L’agglomération de Paris compte environ 11 millions d’habitants. Environ 2 millions vivent dans la ville de Paris. Combien de millions vivent dans le reste de l’agglomération ?',
        es: 'La aglomeración de París tiene unos 11 millones de habitantes. Unos 2 millones viven en la ciudad de París. ¿Cuántos millones viven en el resto de la aglomeración?',
      },
      answers: ['9'],
      suffix: { fr: 'millions', es: 'millones' },
      hint: {
        fr: 'Enlève les habitants de la ville-centre au total de l’agglomération.',
        es: 'Resta los habitantes de la ciudad central al total de la aglomeración.',
      },
      explanation: {
        fr: '11 − 2 = 9. Environ 9 millions de personnes vivent dans les communes autour de Paris : c’est la plus grande partie de l’agglomération.',
        es: '11 − 2 = 9. Unos 9 millones de personas viven en los municipios alrededor de París: son la mayor parte de la aglomeración.',
      },
    },
    {
      id: 'probleme-trajet',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Amara habite en banlieue. Elle part à 6 h 40 et arrive à son travail à 8 h 10. Combien de minutes dure son trajet ?',
        es: 'Amara vive en los suburbios. Sale a las 6:40 y llega a su trabajo a las 8:10. ¿Cuántos minutos dura su trayecto?',
      },
      answers: ['90'],
      suffix: 'min',
      hint: {
        fr: 'Compte d’abord jusqu’à 7 h, puis jusqu’à 8 h, puis jusqu’à 8 h 10.',
        es: 'Cuenta primero hasta las 7:00, luego hasta las 8:00 y luego hasta las 8:10.',
      },
      explanation: {
        fr: 'De 6 h 40 à 7 h : 20 min. De 7 h à 8 h : 60 min. De 8 h à 8 h 10 : 10 min. En tout, 20 + 60 + 10 = 90 minutes, soit 1 h 30.',
        es: 'De 6:40 a 7:00: 20 min. De 7:00 a 8:00: 60 min. De 8:00 a 8:10: 10 min. En total, 20 + 60 + 10 = 90 minutos, es decir, 1 h 30 min.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-definition',
      kind: 'choice',
      prompt: {
        fr: 'Quelle phrase décrit le mieux une métropole ?',
        es: '¿Qué frase describe mejor una metrópoli?',
      },
      options: [
        {
          id: 'remparts',
          text: {
            fr: 'Une ville ancienne entourée de remparts.',
            es: 'Una ciudad antigua rodeada de murallas.',
          },
        },
        {
          id: 'pays',
          text: {
            fr: 'Un pays où vivent beaucoup de gens.',
            es: 'Un país donde vive mucha gente.',
          },
        },
        {
          id: 'grande-ville',
          text: {
            fr: 'Une très grande ville qui rassemble habitants, emplois et pouvoirs, reliée au monde.',
            es: 'Una ciudad muy grande que reúne habitantes, empleos y poderes, conectada con el mundo.',
          },
        },
        {
          id: 'dix-mille',
          text: {
            fr: 'N’importe quelle ville de plus de 10 000 habitants.',
            es: 'Cualquier ciudad de más de 10 000 habitantes.',
          },
        },
      ],
      answer: 'grande-ville',
      explanation: {
        fr: 'Une métropole est une ville, pas un pays. Elle se reconnaît à sa taille, à ses pouvoirs et à ses liens avec le monde. 10 000 habitants, c’est une petite ville.',
        es: 'Una metrópoli es una ciudad, no un país. Se reconoce por su tamaño, sus poderes y sus conexiones con el mundo. 10 000 habitantes es una ciudad pequeña.',
      },
    },
    {
      id: 'quiz-site-mexico',
      kind: 'truefalse',
      prompt: {
        fr: 'Mexico est bâtie au bord de la mer.',
        es: 'Ciudad de México está construida a orillas del mar.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. Mexico est dans une haute vallée entourée de volcans, à environ 2 240 m d’altitude, sur un ancien lac asséché.',
        es: 'Falso. Ciudad de México está en un valle alto rodeado de volcanes, a unos 2 240 m de altitud. Está construida sobre un antiguo lago desecado.',
      },
    },
    {
      id: 'quiz-plus-peuplee',
      kind: 'choice',
      prompt: {
        fr: 'Quelle agglomération compte le plus d’habitants ?',
        es: '¿Qué aglomeración tiene más habitantes?',
      },
      options: [
        { id: 'paris', text: { fr: 'Paris', es: 'París' } },
        { id: 'mexico', text: { fr: 'Mexico', es: 'Ciudad de México' } },
        {
          id: 'egal',
          text: {
            fr: 'Elles en ont autant.',
            es: 'Tienen la misma cantidad.',
          },
        },
      ],
      answer: 'mexico',
      explanation: {
        fr: 'Mexico : environ 22 millions d’habitants. Paris : environ 11 millions. L’agglomération de Mexico en compte à peu près le double.',
        es: 'Ciudad de México: unos 22 millones de habitantes. París: unos 11 millones. La aglomeración de México tiene más o menos el doble.',
      },
    },
    {
      id: 'quiz-zones',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque mot à sa définition.',
        es: 'Une cada palabra con su definición.',
      },
      pairs: [
        {
          id: 'centre',
          left: { fr: 'le centre', es: 'el centro' },
          right: {
            fr: 'les monuments, les bureaux, le logement cher',
            es: 'los monumentos, las oficinas, la vivienda cara',
          },
        },
        {
          id: 'banlieue',
          left: { fr: 'la banlieue', es: 'los suburbios' },
          right: {
            fr: 'les communes collées à la ville-centre',
            es: 'los municipios pegados a la ciudad central',
          },
        },
        {
          id: 'peripherie',
          left: { fr: 'la périphérie', es: 'la periferia' },
          right: {
            fr: 'le bord, qui avance sur la campagne',
            es: 'el borde, que avanza sobre el campo',
          },
        },
        {
          id: 'agglomeration',
          left: { fr: 'l’agglomération', es: 'la aglomeración' },
          right: {
            fr: 'la ville-centre et toutes les communes autour',
            es: 'la ciudad central y todos los municipios de alrededor',
          },
        },
      ],
      explanation: {
        fr: 'Du milieu vers le bord : le centre, la banlieue, la périphérie. L’agglomération réunit la ville-centre et sa banlieue.',
        es: 'Del medio hacia el borde: el centro, los suburbios, la periferia. La aglomeración reúne la ciudad central y sus suburbios.',
      },
    },
    {
      id: 'quiz-fonctions',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque lieu selon sa fonction.',
        es: 'Clasifica cada lugar según su función.',
      },
      categories: [
        { id: 'commander', label: { fr: 'Commander', es: 'Dirigir' } },
        {
          id: 'former',
          label: {
            fr: 'Former, soigner, se cultiver',
            es: 'Formar, curar, cultivarse',
          },
        },
        { id: 'relier', label: { fr: 'Relier', es: 'Conectar' } },
      ],
      items: [
        {
          id: 'palais',
          text: {
            fr: 'le Palais national de Mexico',
            es: 'el Palacio Nacional de Ciudad de México',
          },
          category: 'commander',
        },
        {
          id: 'roissy',
          text: {
            fr: 'l’aéroport de Roissy-Charles-de-Gaulle',
            es: 'el aeropuerto de Roissy-Charles-de-Gaulle',
          },
          category: 'relier',
        },
        {
          id: 'unam',
          text: {
            fr: 'l’UNAM, à Mexico',
            es: 'la UNAM, en Ciudad de México',
          },
          category: 'former',
        },
        {
          id: 'defense',
          text: {
            fr: 'les tours de bureaux de La Défense',
            es: 'las torres de oficinas de La Défense',
          },
          category: 'commander',
        },
        {
          id: 'louvre',
          text: { fr: 'le musée du Louvre', es: 'el Museo del Louvre' },
          category: 'former',
        },
        {
          id: 'gare-routiere',
          text: {
            fr: 'une grande gare routière de Mexico',
            es: 'una gran terminal de autobuses de Ciudad de México',
          },
          category: 'relier',
        },
      ],
      explanation: {
        fr: 'Le Palais national et La Défense : on y décide. L’UNAM et le Louvre : on y apprend et on s’y cultive. L’aéroport et la gare routière relient la métropole au reste du pays et du monde.',
        es: 'El Palacio Nacional y La Défense: allí se decide. La UNAM y el Louvre: allí se aprende y uno se cultiva. El aeropuerto y la terminal de autobuses conectan la metrópoli con el resto del país y del mundo.',
      },
    },
    {
      id: 'quiz-mobilites',
      kind: 'choice',
      prompt: {
        fr: 'Comment appelle-t-on les allers-retours de chaque jour entre la maison et le travail ?',
        es: '¿Cómo se llaman las idas y vueltas de cada día entre la casa y el trabajo?',
      },
      options: [
        {
          id: 'migrations',
          text: {
            fr: 'des migrations internationales',
            es: 'migraciones internacionales',
          },
        },
        {
          id: 'mobilites',
          text: {
            fr: 'des mobilités quotidiennes',
            es: 'desplazamientos diarios (mobilités quotidiennes)',
          },
        },
        {
          id: 'tourisme',
          text: { fr: 'du tourisme', es: 'turismo' },
        },
        {
          id: 'fonctions',
          text: { fr: 'des fonctions', es: 'funciones' },
        },
      ],
      answer: 'mobilites',
      explanation: {
        fr: 'Ce sont des mobilités quotidiennes : on part le matin et on rentre le soir. Une migration internationale, c’est partir vivre dans un autre pays.',
        es: 'Son desplazamientos diarios: se sale en la mañana y se vuelve en la noche. Una migración internacional es irse a vivir a otro país.',
      },
    },
    {
      id: 'quiz-difference',
      kind: 'choice',
      prompt: {
        fr: 'Laquelle de ces phrases est juste ?',
        es: '¿Cuál de estas frases es correcta?',
      },
      options: [
        {
          id: 'pas-banlieue',
          text: {
            fr: 'Paris n’a pas de banlieue.',
            es: 'París no tiene suburbios.',
          },
        },
        {
          id: 'ecarts',
          text: {
            fr: 'À Mexico, les écarts entre quartiers riches et pauvres sont plus grands qu’à Paris.',
            es: 'En Ciudad de México, las diferencias entre barrios ricos y pobres son mayores que en París.',
          },
        },
        {
          id: 'pas-metro',
          text: {
            fr: 'Mexico n’a pas de métro.',
            es: 'Ciudad de México no tiene metro.',
          },
        },
        {
          id: 'paris-plus',
          text: {
            fr: 'L’agglomération de Paris est plus peuplée que celle de Mexico.',
            es: 'La aglomeración de París está más poblada que la de México.',
          },
        },
      ],
      answer: 'ecarts',
      explanation: {
        fr: 'Les deux métropoles ont une banlieue et un métro, et celle de Mexico compte environ deux fois plus d’habitants. Dans un pays émergent comme le Mexique, les écarts entre riches et pauvres sont plus grands.',
        es: 'Las dos metrópolis tienen suburbios y metro, y la de México tiene unas dos veces más habitantes. En un país emergente como México, las diferencias entre ricos y pobres son mayores.',
      },
    },
    {
      id: 'quiz-calcul',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'L’agglomération de Mexico compte environ 22 millions d’habitants, dont environ 9 millions dans la ville de Mexico. Combien de millions vivent hors de la ville ?',
        es: 'La aglomeración de México tiene unos 22 millones de habitantes, de los cuales unos 9 millones viven en Ciudad de México. ¿Cuántos millones viven fuera de la ciudad?',
      },
      answers: ['13'],
      suffix: { fr: 'millions', es: 'millones' },
      explanation: {
        fr: '22 − 9 = 13. Plus de la moitié des habitants de l’agglomération vivent hors de la ville de Mexico.',
        es: '22 − 9 = 13. Más de la mitad de los habitantes de la aglomeración vive fuera de Ciudad de México.',
      },
    },
  ],
  flashcards: [
    {
      id: 'metropole',
      front: {
        fr: 'Qu’est-ce qu’une métropole ?',
        es: '¿Qué es una metrópoli?',
      },
      back: {
        fr: 'Une très grande ville qui rassemble habitants, emplois et pouvoirs, reliée au monde.',
        es: 'Una ciudad muy grande que reúne habitantes, empleos y poderes, conectada con el mundo.',
      },
    },
    {
      id: 'fonctions',
      front: {
        fr: 'Cite les quatre fonctions d’une métropole.',
        es: 'Nombra las cuatro funciones de una metrópoli.',
      },
      back: {
        fr: 'Commander, produire et vendre, former et soigner, relier.',
        es: 'Dirigir, producir y vender, formar y curar, conectar.',
      },
    },
    {
      id: 'agglomeration',
      front: {
        fr: 'Qu’est-ce qu’une agglomération ?',
        es: '¿Qué es una aglomeración?',
      },
      back: {
        fr: 'La ville-centre et les communes collées à elle.',
        es: 'La ciudad central y los municipios pegados a ella.',
      },
    },
    {
      id: 'mobilites',
      front: {
        fr: 'Que sont les mobilités quotidiennes ?',
        es: '¿Qué son los desplazamientos diarios?',
      },
      back: {
        fr: 'Les allers-retours de chaque jour entre la maison et le travail ou l’école.',
        es: 'Las idas y vueltas de cada día entre la casa y el trabajo o la escuela.',
      },
    },
    {
      id: 'habitants',
      front: {
        fr: 'Combien d’habitants dans les agglomérations de Paris et de Mexico ?',
        es: '¿Cuántos habitantes hay en las aglomeraciones de París y de México?',
      },
      back: {
        fr: 'Environ 11 millions à Paris, environ 22 millions à Mexico.',
        es: 'Unos 11 millones en París y unos 22 millones en México.',
      },
    },
    {
      id: 'emergent',
      front: {
        fr: 'Qu’est-ce qu’un pays émergent ? Donne un exemple.',
        es: '¿Qué es un país emergente? Da un ejemplo.',
      },
      back: {
        fr: 'Un pays dont l’économie grandit vite, mais où les écarts restent grands. Le Mexique.',
        es: 'Un país cuya economía crece rápido, pero donde las diferencias siguen siendo grandes. México.',
      },
    },
  ],
}
