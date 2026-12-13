import type { Lesson } from '@/lib/content/schema'

export const CM2_HISTOIRE_GEO_L_AGE_INDUSTRIEL: Lesson = {
  slug: 'l-age-industriel',
  title: {
    fr: 'Voir comment le charbon et les machines changent le travail et les villes',
    es: 'Ver cómo el carbón y las máquinas cambian el trabajo y las ciudades',
  },
  summary: {
    fr: "Au XIXe siècle, la France passe de l'atelier à l'usine. Tu vas suivre le charbon de la mine à la locomotive, entrer dans une usine et voir comment des lois ont peu à peu protégé les enfants.",
    es: 'En el siglo XIX, Francia pasa del taller a la fábrica. Vas a seguir el carbón de la mina a la locomotora, entrar en una fábrica y ver cómo unas leyes fueron protegiendo poco a poco a los niños.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais expliquer comment le charbon fait tourner une machine à vapeur.',
      es: 'Sé explicar cómo el carbón hace funcionar una máquina de vapor.',
    },
    {
      fr: "Je sais décrire le travail à la mine, à l'usine et dans un grand magasin.",
      es: 'Sé describir el trabajo en la mina, en la fábrica y en un gran almacén.',
    },
    {
      fr: 'Je sais citer les lois qui ont limité le travail des enfants.',
      es: 'Sé nombrar las leyes que limitaron el trabajo de los niños.',
    },
    {
      fr: 'Je sais dire comment le chemin de fer change les villes et les campagnes.',
      es: 'Sé decir cómo el ferrocarril cambia las ciudades y el campo.',
    },
  ],
  programme: ['cycle3-2023'],
  sections: [
    {
      id: 'charbon-et-vapeur',
      title: {
        fr: 'Du charbon pour faire bouger les machines',
        es: 'Carbón para mover las máquinas',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Pose un couvercle sur une casserole d'eau qui bout : il se soulève. La vapeur pousse. Cette force peut déplacer bien plus qu'un couvercle.\n\nJusqu'au XVIIIe siècle, on travaille avec la force des bras, des animaux, de l'eau des rivières et du vent. Puis des ingénieurs inventent la **machine à vapeur**. L'Écossais James Watt l'améliore à partir de 1769. On brûle du **charbon** pour chauffer de l'eau, la vapeur pousse un piston, et le piston fait tourner une roue.\n\nUne seule machine à vapeur fait tourner des dizaines de machines à tisser. Elle tire aussi des wagons et fait avancer des bateaux. Au XIXe siècle, le charbon est la première source d'énergie des usines et des transports.",
            es: 'Pon una tapa sobre una olla de agua hirviendo: la tapa se levanta. El vapor empuja. Esa fuerza puede mover mucho más que una tapa.\n\nHasta el siglo XVIII se trabaja con la fuerza de los brazos, de los animales, del agua de los ríos y del viento. Luego unos ingenieros inventan la **máquina de vapor**. El escocés James Watt la mejora a partir de 1769. Se quema **carbón** para calentar agua, el vapor empuja un pistón y el pistón hace girar una rueda.\n\nUna sola máquina de vapor mueve decenas de máquinas de tejer. También arrastra vagones y hace avanzar barcos. En el siglo XIX, el carbón es la primera fuente de energía de las fábricas y los transportes.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: "Suis l'énergie, de la source au mouvement",
            es: 'Sigue la energía, de la fuente al movimiento',
          },
          lab: { id: 'energy-chain' },
          caption: {
            fr: "Repère chaque fois la source d'énergie, ce qui la transforme et ce qu'on obtient.",
            es: 'Fíjate cada vez en la fuente de energía, en lo que la transforma y en lo que se obtiene.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: "Les énergies de l'âge industriel",
            es: 'Las energías de la era industrial',
          },
          headers: [
            { fr: 'Énergie', es: 'Energía' },
            { fr: 'Quand', es: 'Cuándo' },
            { fr: "Ce qu'elle fait fonctionner", es: 'Lo que pone en marcha' },
          ],
          rows: [
            [
              {
                fr: 'Bras, animaux, eau, vent',
                es: 'Brazos, animales, agua, viento',
              },
              {
                fr: 'depuis toujours, et encore longtemps',
                es: 'desde siempre, y todavía por mucho tiempo',
              },
              {
                fr: 'moulins, charrettes, bateaux à voile',
                es: 'molinos, carretas, barcos de vela',
              },
            ],
            [
              { fr: 'Charbon et vapeur', es: 'Carbón y vapor' },
              {
                fr: 'en France, surtout à partir des années 1830',
                es: 'en Francia, sobre todo desde la década de 1830',
              },
              {
                fr: 'machines des usines, locomotives, bateaux à vapeur',
                es: 'máquinas de las fábricas, locomotoras, barcos de vapor',
              },
            ],
            [
              { fr: 'Pétrole', es: 'Petróleo' },
              { fr: 'fin du XIXe siècle', es: 'fines del siglo XIX' },
              {
                fr: 'lampes, puis moteurs des premières automobiles',
                es: 'lámparas, luego motores de los primeros automóviles',
              },
            ],
            [
              { fr: 'Électricité', es: 'Electricidad' },
              { fr: 'fin du XIXe siècle', es: 'fines del siglo XIX' },
              {
                fr: 'éclairage, tramways, métro de Paris (1900)',
                es: 'alumbrado, tranvías, metro de París (1900)',
              },
            ],
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-vapeur',
            kind: 'order',
            prompt: {
              fr: 'Remets dans l’ordre ce qui se passe dans une machine à vapeur.',
              es: 'Ordena lo que ocurre en una máquina de vapor.',
            },
            items: [
              {
                id: 'bruler',
                text: {
                  fr: 'On brûle du charbon.',
                  es: 'Se quema carbón.',
                },
              },
              {
                id: 'chauffer',
                text: {
                  fr: "L'eau chauffe et devient vapeur.",
                  es: 'El agua se calienta y se vuelve vapor.',
                },
              },
              {
                id: 'pousser',
                text: {
                  fr: 'La vapeur pousse un piston.',
                  es: 'El vapor empuja un pistón.',
                },
              },
              {
                id: 'tourner',
                text: {
                  fr: 'Le piston fait tourner une roue.',
                  es: 'El pistón hace girar una rueda.',
                },
              },
            ],
            hint: {
              fr: 'Pense à la casserole : il faut d’abord du feu.',
              es: 'Piensa en la olla: primero hace falta fuego.',
            },
            explanation: {
              fr: "Le charbon brûle, l'eau devient vapeur, la vapeur pousse le piston, le piston entraîne la roue. La chaleur est devenue du mouvement.",
              es: 'El carbón arde, el agua se vuelve vapor, el vapor empuja el pistón y el pistón mueve la rueda. El calor se convirtió en movimiento.',
            },
          },
        },
      ],
    },
    {
      id: 'la-mine-et-l-usine',
      title: {
        fr: "Descendre à la mine, entrer à l'usine",
        es: 'Bajar a la mina, entrar en la fábrica',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Le charbon se trouve sous terre. Dans le nord de la France et autour de Saint-Étienne, des **mineurs** descendent chaque jour à des centaines de mètres de profondeur. Ils creusent des galeries, détachent le charbon au pic et le remontent dans des wagonnets. L'air est chaud et plein de poussière. Le danger est permanent : la galerie peut s'effondrer, et le **grisou**, un gaz qui s'échappe du charbon, peut exploser.\n\nEn 1906, à Courrières, dans le nord de la France, une explosion tue 1 099 mineurs. C'est la plus grave catastrophe minière d'Europe.",
            es: 'El carbón está bajo tierra. En el norte de Francia y alrededor de Saint-Étienne, los **mineros** bajan cada día a cientos de metros de profundidad. Cavan galerías, arrancan el carbón con el pico y lo suben en vagonetas. El aire es caliente y está lleno de polvo. El peligro es constante: la galería puede derrumbarse, y el **grisú**, un gas que sale del carbón, puede explotar.\n\nEn 1906, en Courrières, en el norte de Francia, una explosión mata a 1 099 mineros. Es la catástrofe minera más grave de Europa.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: "À la surface, l'**usine** remplace peu à peu l'atelier. Dans un atelier, quelques artisans fabriquent un objet du début à la fin. Dans une usine, des centaines d'**ouvriers** travaillent autour des machines, et chacun répète le même geste. La sirène ou la cloche donne l'heure. Les journées durent souvent douze heures, au moins six jours par semaine, pour un salaire faible.",
            es: 'En la superficie, la **fábrica** reemplaza poco a poco al taller. En un taller, unos pocos artesanos fabrican un objeto de principio a fin. En una fábrica, cientos de **obreros** trabajan alrededor de las máquinas, y cada uno repite el mismo gesto. La sirena o la campana marca la hora. Las jornadas duran a menudo doce horas, al menos seis días por semana, por un salario bajo.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: "De l'atelier à l'usine",
            es: 'Del taller a la fábrica',
          },
          headers: [
            { fr: "Ce qu'on compare", es: 'Lo que se compara' },
            { fr: 'Atelier', es: 'Taller' },
            { fr: 'Usine', es: 'Fábrica' },
          ],
          rows: [
            [
              { fr: 'Qui travaille', es: 'Quién trabaja' },
              { fr: 'quelques artisans', es: 'unos pocos artesanos' },
              {
                fr: "des dizaines ou des centaines d'ouvriers",
                es: 'decenas o cientos de obreros',
              },
            ],
            [
              { fr: 'Énergie', es: 'Energía' },
              {
                fr: 'les bras, parfois une roue à eau',
                es: 'los brazos, a veces una rueda de agua',
              },
              { fr: 'la machine à vapeur', es: 'la máquina de vapor' },
            ],
            [
              { fr: 'Travail', es: 'Trabajo' },
              {
                fr: "l'artisan fabrique l'objet entier",
                es: 'el artesano fabrica el objeto entero',
              },
              {
                fr: 'chaque ouvrier répète une étape',
                es: 'cada obrero repite una etapa',
              },
            ],
            [
              { fr: 'Rythme', es: 'Ritmo' },
              {
                fr: "l'artisan organise sa journée",
                es: 'el artesano organiza su jornada',
              },
              {
                fr: "la machine et l'horloge commandent",
                es: 'mandan la máquina y el reloj',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'exemple',
          title: {
            fr: 'Le Creusot, une ville autour de son usine',
            es: 'Le Creusot, una ciudad alrededor de su fábrica',
          },
          body: {
            fr: "Au Creusot, dans le centre-est de la France, la famille Schneider dirige à partir de 1836 des usines qui fabriquent des rails, des locomotives et des canons. L'entreprise fait aussi construire des logements, des écoles et un hôpital pour ses ouvriers. Toute la ville vit aux horaires de l'usine.",
            es: 'En Le Creusot, en el centro-este de Francia, la familia Schneider dirige a partir de 1836 unas fábricas que producen rieles, locomotoras y cañones. La empresa también hace construir viviendas, escuelas y un hospital para sus obreros. Toda la ciudad vive con los horarios de la fábrica.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-usine',
            kind: 'choice',
            prompt: {
              fr: "Qu'est-ce qui change quand on passe de l'atelier à l'usine ?",
              es: '¿Qué cambia cuando se pasa del taller a la fábrica?',
            },
            options: [
              {
                id: 'etape',
                text: {
                  fr: 'Chaque ouvrier répète une étape, au rythme des machines.',
                  es: 'Cada obrero repite una etapa, al ritmo de las máquinas.',
                },
              },
              {
                id: 'entier',
                text: {
                  fr: 'Chaque ouvrier fabrique seul un objet entier.',
                  es: 'Cada obrero fabrica solo un objeto entero.',
                },
              },
              {
                id: 'moins',
                text: {
                  fr: 'On travaille moins longtemps chaque jour.',
                  es: 'Se trabaja menos tiempo cada día.',
                },
              },
              {
                id: 'energie',
                text: {
                  fr: "On n'a plus besoin d'énergie.",
                  es: 'Ya no hace falta energía.',
                },
              },
            ],
            answer: 'etape',
            hint: {
              fr: 'Compare la ligne « Travail » du tableau.',
              es: 'Compara la fila «Trabajo» de la tabla.',
            },
            explanation: {
              fr: "À l'usine, le travail est découpé : chacun refait le même geste, et la machine donne la cadence. Les journées restent très longues.",
              es: 'En la fábrica, el trabajo está dividido: cada uno repite el mismo gesto y la máquina marca el ritmo. Las jornadas siguen siendo muy largas.',
            },
          },
        },
      ],
    },
    {
      id: 'les-enfants-au-travail',
      title: {
        fr: "Des enfants à l'usine, puis des lois pour les protéger",
        es: 'Niños en la fábrica, y luego leyes para protegerlos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Au début de l'âge industriel, des enfants de six ou sept ans travaillent dans les usines de tissu et dans les mines. Ils sont petits : ils se glissent sous les machines pour rattacher les fils, ou poussent les wagonnets dans les galeries basses. On les paie bien moins qu'un adulte, et leur salaire aide la famille à manger.\n\nDes médecins et des députés s'en inquiètent. En 1840, le médecin Louis-René Villermé publie une enquête sur la santé des ouvriers du textile. Il y décrit des enfants épuisés par des journées trop longues. L'année suivante, une première loi est votée.",
            es: 'Al comienzo de la era industrial, niños de seis o siete años trabajan en las fábricas de telas y en las minas. Son pequeños: se meten debajo de las máquinas para volver a atar los hilos, o empujan las vagonetas en las galerías bajas. Se les paga mucho menos que a un adulto, y su salario ayuda a la familia a comer.\n\nAlgunos médicos y diputados se preocupan. En 1840, el médico Louis-René Villermé publica una investigación sobre la salud de los obreros textiles. Describe a niños agotados por jornadas demasiado largas. Al año siguiente se aprueba una primera ley.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Trois lois sur le travail des enfants',
            es: 'Tres leyes sobre el trabajo de los niños',
          },
          headers: [
            { fr: 'Année', es: 'Año' },
            {
              fr: 'Âge minimum pour travailler',
              es: 'Edad mínima para trabajar',
            },
            { fr: 'Autre règle', es: 'Otra regla' },
          ],
          rows: [
            [
              '1841',
              {
                fr: '8 ans, dans les usines à machines et les ateliers de plus de 20 ouvriers',
                es: '8 años, en las fábricas con máquinas y los talleres de más de 20 obreros',
              },
              {
                fr: 'de 8 à 12 ans, 8 heures par jour au plus',
                es: 'de 8 a 12 años, 8 horas por día como máximo',
              },
            ],
            [
              '1874',
              {
                fr: '12 ans (10 ans dans quelques métiers)',
                es: '12 años (10 años en algunos oficios)',
              },
              {
                fr: 'des inspecteurs contrôlent les usines',
                es: 'unos inspectores controlan las fábricas',
              },
            ],
            [
              '1892',
              {
                fr: "13 ans (12 ans avec le certificat d'études, l'examen de fin d'école primaire)",
                es: '13 años (12 con el certificado de estudios, el examen de fin de primaria)',
              },
              {
                fr: 'avant 16 ans, 10 heures par jour au plus',
                es: 'antes de los 16 años, 10 horas por día como máximo',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: "Ces lois sont longtemps mal appliquées : il y a peu de contrôles, et des familles pauvres ont besoin de ce salaire. La loi de 1882 sur l'instruction obligatoire aide aussi. Un enfant qui doit être instruit jusqu'à 13 ans ne peut pas passer ses journées à l'usine.",
            es: 'Durante mucho tiempo estas leyes se cumplen mal: hay pocos controles y las familias pobres necesitan ese salario. La ley de 1882 sobre la instrucción obligatoria también ayuda. Un niño que debe estudiar hasta los 13 años no puede pasar sus días en la fábrica.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Les adultes gagnent aussi des droits',
            es: 'Los adultos también ganan derechos',
          },
          body: {
            fr: 'Les ouvriers obtiennent des droits un par un. En 1864, ils ont le droit de faire **grève** : arrêter le travail ensemble pour demander un meilleur salaire ou des journées moins longues. En 1884, ils peuvent former des **syndicats**, des groupes qui défendent les travailleurs. En 1906, un jour de repos par semaine devient obligatoire.',
            es: 'Los obreros consiguen derechos uno por uno. En 1864 obtienen el derecho de **huelga**: dejar de trabajar todos juntos para pedir un mejor salario o jornadas más cortas. En 1884 pueden formar **sindicatos**, grupos que defienden a los trabajadores. En 1906, un día de descanso por semana pasa a ser obligatorio.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-loi-1841',
            kind: 'choice',
            prompt: {
              fr: 'Que décide la loi de 1841 ?',
              es: '¿Qué decide la ley de 1841?',
            },
            options: [
              {
                id: 'huit',
                text: {
                  fr: 'Pas de travail en usine avant 8 ans.',
                  es: 'Nada de trabajo en fábrica antes de los 8 años.',
                },
              },
              {
                id: 'seize',
                text: {
                  fr: 'Plus aucun travail avant 16 ans.',
                  es: 'Ningún trabajo antes de los 16 años.',
                },
              },
              {
                id: 'ecole',
                text: {
                  fr: "L'école devient obligatoire.",
                  es: 'La escuela pasa a ser obligatoria.',
                },
              },
              {
                id: 'adultes',
                text: {
                  fr: 'Les adultes ne travaillent plus que 8 heures.',
                  es: 'Los adultos ya solo trabajan 8 horas.',
                },
              },
            ],
            answer: 'huit',
            hint: {
              fr: 'Regarde la première ligne du tableau.',
              es: 'Mira la primera fila de la tabla.',
            },
            explanation: {
              fr: "La loi de 1841 fixe un premier âge minimum : 8 ans. Elle limite à 8 heures la journée des enfants de 8 à 12 ans. L'instruction obligatoire attend 1882.",
              es: 'La ley de 1841 fija una primera edad mínima: 8 años. Limita a 8 horas la jornada de los niños de 8 a 12 años. La instrucción obligatoria espera hasta 1882.',
            },
          },
        },
      ],
    },
    {
      id: 'le-train-et-le-grand-magasin',
      title: {
        fr: 'Le train rapproche les villes, le grand magasin attire les clients',
        es: 'El tren acerca las ciudades, el gran almacén atrae a los clientes',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "En 1837, une ligne de chemin de fer ouvre aux voyageurs près de Paris, vers Saint-Germain. Une locomotive à vapeur tire les wagons sur des rails de fer. En quelques dizaines d'années, les lignes couvrent le pays.\n\nAvant le train, on voyage en diligence, une grande voiture tirée par des chevaux. Aller de Paris à Marseille prend alors plusieurs jours. Avec le train, moins d'une journée suffit. Le train transporte aussi le charbon, le blé, le vin, les journaux et le courrier.",
            es: 'En 1837 se abre a los viajeros una línea de ferrocarril cerca de París, hacia Saint-Germain. Una locomotora de vapor arrastra los vagones sobre rieles de hierro. En unas décadas, las líneas cubren el país.\n\nAntes del tren se viaja en diligencia, un coche grande tirado por caballos. Ir de París a Marsella lleva entonces varios días. Con el tren basta menos de un día. El tren también transporta carbón, trigo, vino, periódicos y cartas.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Longueur des voies ferrées en France',
            es: 'Longitud de las vías férreas en Francia',
          },
          visual: {
            kind: 'bars',
            unit: 'km',
            data: [
              { label: '1850', value: 3000 },
              { label: '1870', value: 17000 },
              { label: '1914', value: 40000 },
            ],
          },
          caption: {
            fr: 'Chiffres arrondis, sans les petites lignes locales. En 1914, le train arrive dans la plupart des petites villes.',
            es: 'Cifras redondeadas, sin contar las pequeñas líneas locales. En 1914, el tren llega a la mayoría de las ciudades pequeñas.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: "Le train apporte en ville des marchandises et des clients. À Paris, à partir de 1852, Aristide Boucicaut transforme une boutique, Le Bon Marché, en un commerce d'un genre nouveau : le **grand magasin**. On y entre librement, sans être obligé d'acheter. Les prix sont fixes et affichés, alors qu'ailleurs on les discute. Sous un même toit, on trouve des tissus, des vêtements et des centaines d'autres articles. Des centaines d'employés y travaillent, debout toute la journée.",
            es: 'El tren trae a la ciudad mercancías y clientes. En París, a partir de 1852, Aristide Boucicaut transforma una tienda, Le Bon Marché, en un comercio de un tipo nuevo: el **gran almacén** (*grand magasin*), una tienda por departamentos. Se entra libremente, sin obligación de comprar. Los precios son fijos y están a la vista, mientras que en otras tiendas se regatean. Bajo un mismo techo hay telas, ropa y cientos de otros artículos. Allí trabajan cientos de empleados, de pie todo el día.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-grand-magasin',
            kind: 'multi',
            prompt: {
              fr: "Qu'y a-t-il de nouveau dans un grand magasin comme Le Bon Marché ?",
              es: '¿Qué hay de nuevo en un gran almacén como Le Bon Marché?',
            },
            options: [
              {
                id: 'prix',
                text: {
                  fr: 'Les prix sont fixes et affichés.',
                  es: 'Los precios son fijos y están a la vista.',
                },
              },
              {
                id: 'entree',
                text: {
                  fr: 'On peut entrer sans acheter.',
                  es: 'Se puede entrar sin comprar.',
                },
              },
              {
                id: 'discuter',
                text: {
                  fr: 'Il faut discuter chaque prix avec le vendeur.',
                  es: 'Hay que regatear cada precio con el vendedor.',
                },
              },
              {
                id: 'choix',
                text: {
                  fr: "On y trouve beaucoup d'articles différents.",
                  es: 'Hay muchos artículos diferentes.',
                },
              },
              {
                id: 'artisan',
                text: {
                  fr: 'Chaque objet est fabriqué sur place par un artisan.',
                  es: 'Cada objeto lo fabrica allí mismo un artesano.',
                },
              },
            ],
            answers: ['prix', 'entree', 'choix'],
            hint: {
              fr: 'Trois réponses sont justes. Compare avec une petite boutique de l’époque.',
              es: 'Hay tres respuestas correctas. Compara con una tienda pequeña de la época.',
            },
            explanation: {
              fr: "Entrée libre, prix fixes et affichés, grand choix sous un même toit : ce sont les nouveautés du grand magasin. Discuter les prix, c'était l'habitude des boutiques. Les articles viennent des usines.",
              es: 'Entrada libre, precios fijos y a la vista, mucha variedad bajo un mismo techo: esas son las novedades del gran almacén. Regatear era la costumbre de las tiendas pequeñas. Los artículos vienen de las fábricas.',
            },
          },
        },
      ],
    },
    {
      id: 'villes-et-campagnes',
      title: {
        fr: 'Les villes grossissent, les campagnes changent',
        es: 'Las ciudades crecen, el campo cambia',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Les usines ont besoin de bras. Beaucoup de familles quittent leur village pour chercher du travail en ville : c'est l'**exode rural**. Vers 1850, environ un Français sur quatre vit en ville. En 1931, c'est un peu plus d'un sur deux.\n\nAutour des mines et des usines, des quartiers ouvriers sortent de terre. Dans le Nord, les compagnies minières construisent des **corons**, de longues rangées de maisons de brique toutes pareilles. Le paysage change : hautes cheminées, fumées noires, rivières salies et collines de déchets de mine.",
            es: 'Las fábricas necesitan brazos. Muchas familias dejan su pueblo para buscar trabajo en la ciudad: es el **éxodo rural**. Hacia 1850, cerca de un francés de cada cuatro vive en una ciudad. En 1931 es un poco más de uno de cada dos.\n\nAlrededor de las minas y las fábricas surgen barrios obreros. En el norte, las compañías mineras construyen *corons*, largas hileras de casas de ladrillo todas iguales. El paisaje cambia: chimeneas altas, humo negro, ríos ensuciados y montañas de desechos de mina.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Part des Français qui vivent en ville',
            es: 'Parte de los franceses que viven en ciudades',
          },
          visual: {
            kind: 'bars',
            unit: '%',
            data: [
              { label: { fr: 'vers 1850', es: 'hacia 1850' }, value: 25 },
              { label: '1931', value: 51 },
            ],
          },
          caption: {
            fr: 'Valeurs arrondies. En 1931, pour la première fois, les habitants des villes sont les plus nombreux.',
            es: 'Valores redondeados. En 1931, por primera vez, los habitantes de las ciudades son mayoría.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: "La campagne ne se vide pas. Vers 1900, la majorité des Français y vit encore. Mais le travail se transforme : des machines fauchent et battent le blé, et les engrais augmentent les récoltes. Grâce au train, une région peut vendre au loin ce qu'elle produit le mieux, comme le vin du Sud ou le beurre de Normandie.",
            es: 'El campo no se vacía. Hacia 1900, la mayoría de los franceses todavía vive allí. Pero el trabajo cambia: unas máquinas siegan y trillan el trigo, y los abonos aumentan las cosechas. Gracias al tren, una región puede vender lejos lo que mejor produce, como el vino del sur o la mantequilla de Normandía.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Des rails sur tous les continents',
            es: 'Rieles en todos los continentes',
          },
          body: {
            fr: 'Le chemin de fer gagne le monde entier dans la seconde moitié du XIXe siècle. En Amérique latine, beaucoup de lignes relient les plantations et les mines aux ports. Au Costa Rica, la ligne entre San José et le port de Limón est achevée en 1890 : elle emporte le café vers les bateaux.',
            es: 'El ferrocarril se extiende por el mundo entero en la segunda mitad del siglo XIX. En América Latina, muchas líneas unen las plantaciones y las minas con los puertos. En Costa Rica, la línea entre San José y el puerto de Limón se termina en 1890: lleva el café hasta los barcos.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-campagne-1900',
            kind: 'truefalse',
            prompt: {
              fr: 'En 1900, la plupart des Français vivent déjà en ville.',
              es: 'En 1900, la mayoría de los franceses ya vive en ciudades.',
            },
            answer: false,
            hint: {
              fr: 'Regarde en quelle année les villes passent devant les campagnes.',
              es: 'Mira en qué año las ciudades superan al campo.',
            },
            explanation: {
              fr: "Faux. Vers 1900, la majorité vit encore à la campagne. Les villes ne l'emportent qu'en 1931.",
              es: 'Falso. Hacia 1900, la mayoría todavía vive en el campo. Las ciudades solo lo superan en 1931.',
            },
          },
        },
        {
          kind: 'lab',
          title: {
            fr: "Replace les dates de l'âge industriel",
            es: 'Vuelve a colocar las fechas de la era industrial',
          },
          lab: {
            id: 'timeline',
            mode: 'placer',
            start: 1760,
            end: 1910,
            events: [
              {
                year: 1769,
                label: {
                  fr: 'James Watt améliore la machine à vapeur',
                  es: 'James Watt mejora la máquina de vapor',
                },
                detail: {
                  fr: 'En Grande-Bretagne. Sa machine consomme moins de charbon et se répand dans les usines.',
                  es: 'En Gran Bretaña. Su máquina consume menos carbón y se difunde en las fábricas.',
                },
              },
              {
                year: 1837,
                label: {
                  fr: 'Ligne de chemin de fer de Paris à Saint-Germain',
                  es: 'Línea de ferrocarril de París a Saint-Germain',
                },
                detail: {
                  fr: 'Une des premières lignes françaises ouvertes aux voyageurs.',
                  es: 'Una de las primeras líneas francesas abiertas a los viajeros.',
                },
              },
              {
                year: 1841,
                label: {
                  fr: 'Première loi sur le travail des enfants',
                  es: 'Primera ley sobre el trabajo de los niños',
                },
                detail: {
                  fr: 'Pas de travail en usine avant 8 ans.',
                  es: 'Nada de trabajo en fábrica antes de los 8 años.',
                },
              },
              {
                year: 1852,
                label: {
                  fr: 'Le Bon Marché devient un grand magasin',
                  es: 'Le Bon Marché se convierte en un gran almacén',
                },
                detail: {
                  fr: "Prix fixes, entrée libre, des centaines d'articles.",
                  es: 'Precios fijos, entrada libre, cientos de artículos.',
                },
              },
              {
                year: 1864,
                label: { fr: 'Droit de grève', es: 'Derecho de huelga' },
              },
              {
                year: 1874,
                label: {
                  fr: 'Pas de travail avant 12 ans',
                  es: 'Nada de trabajo antes de los 12 años',
                },
                detail: {
                  fr: 'Des inspecteurs commencent à contrôler les usines.',
                  es: 'Unos inspectores empiezan a controlar las fábricas.',
                },
              },
              {
                year: 1884,
                label: {
                  fr: 'Les syndicats sont autorisés',
                  es: 'Se autorizan los sindicatos',
                },
              },
              {
                year: 1892,
                label: {
                  fr: 'Pas de travail avant 13 ans',
                  es: 'Nada de trabajo antes de los 13 años',
                },
              },
              {
                year: 1900,
                label: {
                  fr: 'Première ligne du métro de Paris',
                  es: 'Primera línea del metro de París',
                },
                detail: {
                  fr: "Le métro roule à l'électricité.",
                  es: 'El metro funciona con electricidad.',
                },
              },
              {
                year: 1906,
                label: {
                  fr: 'Catastrophe minière de Courrières',
                  es: 'Catástrofe minera de Courrières',
                },
                detail: {
                  fr: '1 099 mineurs tués. La même année, un jour de repos par semaine devient obligatoire.',
                  es: '1 099 mineros muertos. Ese mismo año, un día de descanso por semana pasa a ser obligatorio.',
                },
              },
            ],
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: "Au XIXe siècle, le **charbon** et la **machine à vapeur** font tourner les usines et rouler les trains. Le pétrole et l'électricité arrivent à la fin du siècle.",
      es: 'En el siglo XIX, el **carbón** y la **máquina de vapor** mueven las fábricas y los trenes. El petróleo y la electricidad llegan a fines del siglo.',
    },
    {
      fr: "L'**usine** rassemble des centaines d'ouvriers autour des machines. Le travail y est long, répétitif et mal payé. À la mine, il est dangereux.",
      es: 'La **fábrica** reúne a cientos de obreros alrededor de las máquinas. El trabajo es largo, repetitivo y mal pagado. En la mina, es peligroso.',
    },
    {
      fr: 'Des lois limitent peu à peu le travail des enfants : pas avant 8 ans en 1841, 12 ans en 1874, 13 ans en 1892.',
      es: 'Unas leyes limitan poco a poco el trabajo de los niños: no antes de los 8 años en 1841, de los 12 en 1874 y de los 13 en 1892.',
    },
    {
      fr: 'Le **chemin de fer** relie les villes, transporte les marchandises et amène des clients aux grands magasins.',
      es: 'El **ferrocarril** une las ciudades, transporta las mercancías y lleva clientes a los grandes almacenes.',
    },
    {
      fr: "Les villes grossissent avec l'**exode rural**, mais la majorité des Français vit encore à la campagne vers 1900.",
      es: 'Las ciudades crecen con el **éxodo rural**, pero la mayoría de los franceses todavía vive en el campo hacia 1900.',
    },
  ],
  terms: [
    {
      term: { fr: 'machine à vapeur', es: 'máquina de vapor' },
      definition: {
        fr: "Machine qui transforme la chaleur du charbon en mouvement, grâce à la vapeur d'eau.",
        es: 'Máquina que transforma el calor del carbón en movimiento, gracias al vapor de agua.',
      },
    },
    {
      term: { fr: 'usine', es: 'fábrica (usine)' },
      definition: {
        fr: "Grand bâtiment où beaucoup d'ouvriers fabriquent des objets avec des machines.",
        es: 'Edificio grande donde muchos obreros fabrican objetos con máquinas.',
      },
    },
    {
      term: { fr: 'ouvrier, ouvrière', es: 'obrero, obrera' },
      definition: {
        fr: 'Personne qui travaille de ses mains dans une usine ou une mine, contre un salaire.',
        es: 'Persona que trabaja con sus manos en una fábrica o una mina a cambio de un salario.',
      },
    },
    {
      term: { fr: 'grisou', es: 'grisú' },
      definition: {
        fr: 'Gaz qui s’échappe du charbon et peut exploser dans la mine.',
        es: 'Gas que sale del carbón y puede explotar en la mina.',
      },
    },
    {
      term: { fr: 'grève', es: 'huelga' },
      definition: {
        fr: 'Arrêt du travail décidé ensemble pour obtenir de meilleures conditions.',
        es: 'Paro del trabajo decidido en conjunto para conseguir mejores condiciones.',
      },
    },
    {
      term: { fr: 'syndicat', es: 'sindicato' },
      definition: {
        fr: 'Groupe de travailleurs qui défendent ensemble leurs salaires et leurs droits.',
        es: 'Grupo de trabajadores que defienden juntos sus salarios y sus derechos.',
      },
    },
    {
      term: { fr: 'grand magasin', es: 'gran almacén (grand magasin)' },
      definition: {
        fr: "Très grand commerce où l'on trouve toutes sortes d'articles à prix fixes.",
        es: 'Comercio muy grande donde hay toda clase de artículos a precios fijos.',
      },
    },
    {
      term: { fr: 'exode rural', es: 'éxodo rural' },
      definition: {
        fr: 'Départ de nombreux habitants des campagnes vers les villes.',
        es: 'Salida de muchos habitantes del campo hacia las ciudades.',
      },
    },
  ],
  practice: [
    {
      id: 'energie-1850',
      kind: 'choice',
      prompt: {
        fr: 'Vers 1850, quelle énergie fait tourner la plupart des machines des usines ?',
        es: 'Hacia 1850, ¿qué energía mueve la mayoría de las máquinas de las fábricas?',
      },
      options: [
        {
          id: 'charbon',
          text: {
            fr: 'le charbon, grâce à la machine à vapeur',
            es: 'el carbón, gracias a la máquina de vapor',
          },
        },
        { id: 'petrole', text: { fr: 'le pétrole', es: 'el petróleo' } },
        {
          id: 'electricite',
          text: { fr: "l'électricité", es: 'la electricidad' },
        },
        { id: 'vent', text: { fr: 'le vent', es: 'el viento' } },
      ],
      answer: 'charbon',
      hint: {
        fr: "Le pétrole et l'électricité n'arrivent qu'à la fin du siècle.",
        es: 'El petróleo y la electricidad solo llegan a fines del siglo.',
      },
      explanation: {
        fr: "Vers 1850, c'est le charbon : il chauffe l'eau des machines à vapeur. Le pétrole et l'électricité se répandent à la fin du XIXe siècle.",
        es: 'Hacia 1850 es el carbón: calienta el agua de las máquinas de vapor. El petróleo y la electricidad se difunden a fines del siglo XIX.',
      },
    },
    {
      id: 'lieux-de-travail',
      kind: 'match',
      prompt: {
        fr: "Relie chaque lieu à ce qu'on y fait.",
        es: 'Une cada lugar con lo que se hace allí.',
      },
      pairs: [
        {
          id: 'mine',
          left: { fr: 'la mine', es: 'la mina' },
          right: { fr: 'extraire le charbon', es: 'extraer el carbón' },
        },
        {
          id: 'usine',
          left: { fr: "l'usine", es: 'la fábrica' },
          right: {
            fr: 'fabriquer en grande quantité avec des machines',
            es: 'fabricar en gran cantidad con máquinas',
          },
        },
        {
          id: 'atelier',
          left: { fr: "l'atelier", es: 'el taller' },
          right: {
            fr: 'fabriquer à la main, à quelques artisans',
            es: 'fabricar a mano, entre pocos artesanos',
          },
        },
        {
          id: 'magasin',
          left: { fr: 'le grand magasin', es: 'el gran almacén' },
          right: {
            fr: "vendre toutes sortes d'articles à prix fixes",
            es: 'vender toda clase de artículos a precios fijos',
          },
        },
      ],
      hint: {
        fr: 'Un seul de ces lieux sert à vendre, un seul est sous terre.',
        es: 'Solo uno de estos lugares sirve para vender, y solo uno está bajo tierra.',
      },
      explanation: {
        fr: "On extrait le charbon à la mine. L'atelier fabrique à la main, l'usine en grande quantité avec des machines. Le grand magasin vend.",
        es: 'El carbón se extrae en la mina. El taller fabrica a mano y la fábrica, en gran cantidad con máquinas. El gran almacén vende.',
      },
    },
    {
      id: 'avant-ou-industriel',
      kind: 'classify',
      prompt: {
        fr: "Cela existe-t-il déjà avant 1800, ou cela apparaît-il à l'âge industriel ?",
        es: '¿Ya existe antes de 1800, o aparece en la era industrial?',
      },
      categories: [
        {
          id: 'avant',
          label: {
            fr: 'Existe déjà avant 1800',
            es: 'Ya existe antes de 1800',
          },
        },
        {
          id: 'industriel',
          label: {
            fr: "Apparaît à l'âge industriel",
            es: 'Aparece en la era industrial',
          },
        },
      ],
      items: [
        {
          id: 'diligence',
          text: { fr: 'la diligence', es: 'la diligencia' },
          category: 'avant',
        },
        {
          id: 'locomotive',
          text: { fr: 'la locomotive', es: 'la locomotora' },
          category: 'industriel',
        },
        {
          id: 'moulin',
          text: { fr: 'le moulin à vent', es: 'el molino de viento' },
          category: 'avant',
        },
        {
          id: 'magasin',
          text: { fr: 'le grand magasin', es: 'el gran almacén' },
          category: 'industriel',
        },
        {
          id: 'voilier',
          text: { fr: 'le bateau à voile', es: 'el barco de vela' },
          category: 'avant',
        },
        {
          id: 'metro',
          text: { fr: 'le métro', es: 'el metro' },
          category: 'industriel',
        },
      ],
      hint: {
        fr: 'Demande-toi ce qui fait avancer ou fonctionner chaque chose.',
        es: 'Pregúntate qué hace avanzar o funcionar cada cosa.',
      },
      explanation: {
        fr: "Chevaux et vent font avancer la diligence, le moulin et le voilier depuis longtemps. La locomotive, le métro et le grand magasin naissent avec la vapeur, l'électricité et les usines.",
        es: 'Los caballos y el viento mueven la diligencia, el molino y el velero desde hace mucho. La locomotora, el metro y el gran almacén nacen con el vapor, la electricidad y las fábricas.',
      },
    },
    {
      id: 'ordre-lois',
      kind: 'order',
      prompt: {
        fr: 'Range ces lois de la plus ancienne à la plus récente.',
        es: 'Ordena estas leyes de la más antigua a la más reciente.',
      },
      items: [
        {
          id: 'l1841',
          text: {
            fr: 'pas de travail en usine avant 8 ans',
            es: 'nada de trabajo en fábrica antes de los 8 años',
          },
        },
        {
          id: 'l1864',
          text: { fr: 'droit de grève', es: 'derecho de huelga' },
        },
        {
          id: 'l1874',
          text: {
            fr: 'pas de travail avant 12 ans',
            es: 'nada de trabajo antes de los 12 años',
          },
        },
        {
          id: 'l1884',
          text: { fr: 'syndicats autorisés', es: 'sindicatos autorizados' },
        },
        {
          id: 'l1892',
          text: {
            fr: 'pas de travail avant 13 ans',
            es: 'nada de trabajo antes de los 13 años',
          },
        },
      ],
      hint: {
        fr: "L'âge minimum monte à chaque loi. La grève est permise vingt ans avant les syndicats.",
        es: 'La edad mínima sube con cada ley. La huelga se permite veinte años antes que los sindicatos.',
      },
      explanation: {
        fr: '1841 (8 ans), 1864 (grève), 1874 (12 ans), 1884 (syndicats), 1892 (13 ans).',
        es: '1841 (8 años), 1864 (huelga), 1874 (12 años), 1884 (sindicatos), 1892 (13 años).',
      },
    },
    {
      id: 'texte-mine',
      kind: 'cloze',
      prompt: {
        fr: 'Complète le texte sur la mine.',
        es: 'Completa el texto sobre la mina.',
      },
      text: {
        fr: "Au fond des galeries, les {1} détachent le charbon au pic. Le {2}, un gaz, peut exploser. En 1906, la catastrophe de {3} tue 1 099 d'entre eux.",
        es: 'En el fondo de las galerías, los {1} arrancan el carbón con el pico. El {2}, un gas, puede explotar. En 1906, la catástrofe de {3} mata a 1 099 de ellos.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'artisans', es: 'artesanos' },
            { fr: 'mineurs', es: 'mineros' },
            { fr: 'vendeurs', es: 'vendedores' },
          ],
          answer: 1,
        },
        {
          id: '2',
          options: [
            { fr: 'grisou', es: 'grisú' },
            { fr: 'charbon', es: 'carbón' },
            { fr: 'piston', es: 'pistón' },
          ],
          answer: 0,
        },
        {
          id: '3',
          options: ['Saint-Germain', 'Le Creusot', 'Courrières'],
          answer: 2,
        },
      ],
      hint: {
        fr: 'Les trois lieux proposés sont dans la leçon : une ligne de train, une ville-usine, une mine.',
        es: 'Los tres lugares propuestos están en la lección: una línea de tren, una ciudad-fábrica y una mina.',
      },
      explanation: {
        fr: 'Les mineurs extraient le charbon. Le grisou est le gaz qui explose. La catastrophe de 1906 a lieu à Courrières.',
        es: 'Los mineros extraen el carbón. El grisú es el gas que explota. La catástrofe de 1906 ocurre en Courrières.',
      },
    },
    {
      id: 'date-premiere-loi',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'En quelle année une première loi limite-t-elle le travail des enfants en France ?',
        es: '¿En qué año una primera ley limita el trabajo de los niños en Francia?',
      },
      answers: ['1841'],
      hint: {
        fr: "Elle est votée l'année qui suit l'enquête du médecin Villermé.",
        es: 'Se aprueba al año siguiente de la investigación del médico Villermé.',
      },
      explanation: {
        fr: "En 1841, un an après l'enquête de Villermé. Elle interdit le travail en usine avant 8 ans.",
        es: 'En 1841, un año después de la investigación de Villermé. Prohíbe el trabajo en fábrica antes de los 8 años.',
      },
    },
    {
      id: 'apres-1841',
      kind: 'truefalse',
      prompt: {
        fr: 'Après la loi de 1841, plus aucun enfant ne travaille en usine.',
        es: 'Después de la ley de 1841, ningún niño vuelve a trabajar en una fábrica.',
      },
      answer: false,
      hint: {
        fr: "Regarde l'âge fixé par cette loi, et demande-toi si elle était bien contrôlée.",
        es: 'Mira la edad que fija esa ley y pregúntate si se controlaba bien.',
      },
      explanation: {
        fr: 'Faux. La loi autorise encore le travail dès 8 ans, et elle est mal appliquée. Il faut attendre 1874 puis 1892 pour que l’âge monte à 12 et 13 ans.',
        es: 'Falso. La ley todavía permite trabajar desde los 8 años, y se cumple mal. Hay que esperar a 1874 y luego a 1892 para que la edad suba a 12 y 13 años.',
      },
    },
    {
      id: 'effets-du-train',
      kind: 'multi',
      prompt: {
        fr: 'Quels changements le chemin de fer apporte-t-il ?',
        es: '¿Qué cambios trae el ferrocarril?',
      },
      options: [
        {
          id: 'voyages',
          text: {
            fr: 'Les voyages deviennent bien plus courts.',
            es: 'Los viajes se vuelven mucho más cortos.',
          },
        },
        {
          id: 'marchandises',
          text: {
            fr: 'Les marchandises circulent loin et vite.',
            es: 'Las mercancías circulan lejos y rápido.',
          },
        },
        {
          id: 'charbon',
          text: {
            fr: "Les usines n'ont plus besoin de charbon.",
            es: 'Las fábricas ya no necesitan carbón.',
          },
        },
        {
          id: 'regions',
          text: {
            fr: 'Une région peut vendre ses produits dans tout le pays.',
            es: 'Una región puede vender sus productos en todo el país.',
          },
        },
        {
          id: 'vide',
          text: {
            fr: 'Les campagnes se vident complètement.',
            es: 'El campo se vacía por completo.',
          },
        },
      ],
      answers: ['voyages', 'marchandises', 'regions'],
      hint: {
        fr: 'Le train lui-même brûle du charbon. Et pense à la part des Français qui vivent à la campagne vers 1900.',
        es: 'El propio tren quema carbón. Y piensa en la parte de los franceses que vive en el campo hacia 1900.',
      },
      explanation: {
        fr: 'Le train raccourcit les voyages, transporte les marchandises et ouvre de nouveaux marchés aux régions. Il consomme du charbon, et la majorité des Français vit encore à la campagne vers 1900.',
        es: 'El tren acorta los viajes, transporta las mercancías y abre nuevos mercados a las regiones. Consume carbón, y la mayoría de los franceses sigue viviendo en el campo hacia 1900.',
      },
    },
    {
      id: 'lire-graphique-rails',
      kind: 'choice',
      prompt: {
        fr: "D'après ce graphique, que devient le réseau de chemin de fer entre 1850 et 1914 ?",
        es: 'Según este gráfico, ¿qué ocurre con la red de ferrocarril entre 1850 y 1914?',
      },
      visual: {
        kind: 'bars',
        unit: 'km',
        data: [
          { label: '1850', value: 3000 },
          { label: '1870', value: 17000 },
          { label: '1914', value: 40000 },
        ],
      },
      options: [
        {
          id: 'dix',
          text: {
            fr: 'Il devient plus de dix fois plus long.',
            es: 'Se vuelve más de diez veces más larga.',
          },
        },
        {
          id: 'double',
          text: { fr: 'Il double.', es: 'Se duplica.' },
        },
        {
          id: 'stable',
          text: {
            fr: 'Il ne change plus après 1870.',
            es: 'Ya no cambia después de 1870.',
          },
        },
        {
          id: 'baisse',
          text: { fr: 'Il raccourcit.', es: 'Se acorta.' },
        },
      ],
      answer: 'dix',
      hint: {
        fr: 'Compare la première barre et la dernière : combien de fois 3 000 dans 40 000 ?',
        es: 'Compara la primera barra con la última: ¿cuántas veces cabe 3 000 en 40 000?',
      },
      explanation: {
        fr: '3 000 × 10 = 30 000, et 40 000 est encore au-dessus. Le réseau est plus de dix fois plus long en 1914 qu’en 1850.',
        es: '3 000 × 10 = 30 000, y 40 000 está todavía por encima. La red es más de diez veces más larga en 1914 que en 1850.',
      },
    },
    {
      id: 'definition-exode',
      kind: 'choice',
      prompt: {
        fr: "Qu'est-ce que l'exode rural ?",
        es: '¿Qué es el éxodo rural?',
      },
      options: [
        {
          id: 'vers-ville',
          text: {
            fr: "Le départ d'habitants des campagnes vers les villes.",
            es: 'La salida de habitantes del campo hacia las ciudades.',
          },
        },
        {
          id: 'vers-campagne',
          text: {
            fr: "Le départ d'habitants des villes vers les campagnes.",
            es: 'La salida de habitantes de las ciudades hacia el campo.',
          },
        },
        {
          id: 'machines',
          text: {
            fr: "L'arrivée des machines dans les fermes.",
            es: 'La llegada de las máquinas a las granjas.',
          },
        },
        {
          id: 'train',
          text: {
            fr: 'Un long voyage en train.',
            es: 'Un largo viaje en tren.',
          },
        },
      ],
      answer: 'vers-ville',
      hint: {
        fr: '« Rural » vient d’un mot latin qui veut dire campagne. Un exode est un départ.',
        es: '«Rural» viene de una palabra latina que significa campo. Un éxodo es una salida.',
      },
      explanation: {
        fr: "L'exode rural, c'est le départ de familles des campagnes vers les villes, où les usines embauchent.",
        es: 'El éxodo rural es la salida de familias del campo hacia las ciudades, donde las fábricas contratan.',
      },
    },
    {
      id: 'probleme-ville-campagne',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Vers 1850, sur 100 Français, environ 25 vivent en ville. Combien vivent à la campagne ?',
        es: 'Hacia 1850, de cada 100 franceses, cerca de 25 viven en ciudades. ¿Cuántos viven en el campo?',
      },
      answers: ['75'],
      hint: {
        fr: 'Ceux qui ne vivent pas en ville vivent à la campagne.',
        es: 'Los que no viven en ciudades viven en el campo.',
      },
      explanation: {
        fr: '100 − 25 = 75. Vers 1850, trois Français sur quatre vivent encore à la campagne.',
        es: '100 − 25 = 75. Hacia 1850, tres franceses de cada cuatro todavía viven en el campo.',
      },
    },
    {
      id: 'probleme-deux-freres',
      kind: 'choice',
      prompt: {
        fr: "En 1880, un garçon de 12 ans a le droit de travailler à l'usine. En 1895, son petit frère a 12 ans à son tour et n'a pas le certificat d'études. A-t-il le droit d'y travailler ?",
        es: 'En 1880, un niño de 12 años tiene derecho a trabajar en la fábrica. En 1895, su hermano menor cumple 12 años y no tiene el certificado de estudios. ¿Tiene derecho a trabajar allí?',
      },
      options: [
        {
          id: 'non',
          text: {
            fr: "Non : depuis 1892, il faut avoir 13 ans, ou 12 ans avec le certificat d'études.",
            es: 'No: desde 1892 hay que tener 13 años, o 12 con el certificado de estudios.',
          },
        },
        {
          id: 'oui-huit',
          text: {
            fr: 'Oui : la loi autorise le travail dès 8 ans.',
            es: 'Sí: la ley permite trabajar desde los 8 años.',
          },
        },
        {
          id: 'oui-douze',
          text: {
            fr: "Oui : la règle est la même qu'en 1880.",
            es: 'Sí: la regla es la misma que en 1880.',
          },
        },
      ],
      answer: 'non',
      hint: {
        fr: 'Cherche quelle loi est en vigueur en 1880, puis en 1895.',
        es: 'Busca qué ley está vigente en 1880 y luego en 1895.',
      },
      explanation: {
        fr: "En 1880 s'applique la loi de 1874 : travail permis à 12 ans. En 1895 s'applique la loi de 1892 : 13 ans, ou 12 ans avec le certificat d'études. Le petit frère doit attendre.",
        es: 'En 1880 se aplica la ley de 1874: se permite trabajar a los 12 años. En 1895 se aplica la ley de 1892: 13 años, o 12 con el certificado de estudios. El hermano menor tiene que esperar.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-role-charbon',
      kind: 'choice',
      prompt: {
        fr: 'Dans une machine à vapeur, à quoi sert le charbon ?',
        es: 'En una máquina de vapor, ¿para qué sirve el carbón?',
      },
      options: [
        {
          id: 'chauffer',
          text: {
            fr: "À chauffer l'eau pour produire de la vapeur.",
            es: 'Para calentar el agua y producir vapor.',
          },
        },
        {
          id: 'graisser',
          text: {
            fr: 'À graisser les roues.',
            es: 'Para engrasar las ruedas.',
          },
        },
        {
          id: 'rails',
          text: {
            fr: 'À fabriquer les rails.',
            es: 'Para fabricar los rieles.',
          },
        },
        {
          id: 'refroidir',
          text: {
            fr: 'À refroidir la machine.',
            es: 'Para enfriar la máquina.',
          },
        },
      ],
      answer: 'chauffer',
      explanation: {
        fr: "Le charbon brûle et chauffe l'eau. La vapeur pousse le piston, qui fait tourner la roue.",
        es: 'El carbón arde y calienta el agua. El vapor empuja el pistón, que hace girar la rueda.',
      },
    },
    {
      id: 'quiz-atelier-usine',
      kind: 'classify',
      prompt: {
        fr: 'Atelier ou usine ?',
        es: '¿Taller o fábrica?',
      },
      categories: [
        { id: 'atelier', label: { fr: 'Atelier', es: 'Taller' } },
        { id: 'usine', label: { fr: 'Usine', es: 'Fábrica' } },
      ],
      items: [
        {
          id: 'i1',
          text: { fr: 'quelques artisans', es: 'unos pocos artesanos' },
          category: 'atelier',
        },
        {
          id: 'i2',
          text: { fr: "des centaines d'ouvriers", es: 'cientos de obreros' },
          category: 'usine',
        },
        {
          id: 'i3',
          text: {
            fr: 'une machine à vapeur entraîne les autres machines',
            es: 'una máquina de vapor mueve las otras máquinas',
          },
          category: 'usine',
        },
        {
          id: 'i4',
          text: {
            fr: "la même personne fabrique l'objet du début à la fin",
            es: 'la misma persona fabrica el objeto de principio a fin',
          },
          category: 'atelier',
        },
        {
          id: 'i5',
          text: {
            fr: 'chacun répète le même geste toute la journée',
            es: 'cada uno repite el mismo gesto todo el día',
          },
          category: 'usine',
        },
      ],
      explanation: {
        fr: "L'atelier réunit quelques artisans qui fabriquent l'objet entier. L'usine réunit beaucoup d'ouvriers autour de machines, chacun à une étape.",
        es: 'El taller reúne a unos pocos artesanos que fabrican el objeto entero. La fábrica reúne a muchos obreros alrededor de máquinas, cada uno en una etapa.',
      },
    },
    {
      id: 'quiz-ages',
      kind: 'match',
      prompt: {
        fr: "Relie chaque loi à l'âge minimum qu'elle fixe pour travailler.",
        es: 'Une cada ley con la edad mínima que fija para trabajar.',
      },
      pairs: [
        {
          id: 'a1841',
          left: { fr: 'loi de 1841', es: 'ley de 1841' },
          right: { fr: '8 ans', es: '8 años' },
        },
        {
          id: 'a1874',
          left: { fr: 'loi de 1874', es: 'ley de 1874' },
          right: { fr: '12 ans', es: '12 años' },
        },
        {
          id: 'a1892',
          left: { fr: 'loi de 1892', es: 'ley de 1892' },
          right: { fr: '13 ans', es: '13 años' },
        },
      ],
      explanation: {
        fr: "L'âge monte de loi en loi : 8 ans en 1841, 12 ans en 1874, 13 ans en 1892.",
        es: 'La edad sube de una ley a otra: 8 años en 1841, 12 en 1874 y 13 en 1892.',
      },
    },
    {
      id: 'quiz-grisou',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Comment appelle-t-on le gaz qui provoque des explosions dans les mines de charbon ?',
        es: '¿Cómo se llama el gas que provoca explosiones en las minas de carbón?',
      },
      answers: [
        'grisou',
        'le grisou',
        'grisú',
        'el grisú',
        'grisu',
        'el grisu',
      ],
      explanation: {
        fr: "C'est le grisou. En 1906, à Courrières, une explosion tue 1 099 mineurs.",
        es: 'Es el grisú (*grisou* en francés). En 1906, en Courrières, una explosión mata a 1 099 mineros.',
      },
    },
    {
      id: 'quiz-prix-fixes',
      kind: 'truefalse',
      prompt: {
        fr: 'Dans un grand magasin, les prix sont fixes et affichés.',
        es: 'En un gran almacén, los precios son fijos y están a la vista.',
      },
      answer: true,
      explanation: {
        fr: "Vrai. C'est une des nouveautés du Bon Marché, avec l'entrée libre et le grand choix d'articles.",
        es: 'Verdadero. Es una de las novedades de Le Bon Marché, junto con la entrada libre y la gran variedad de artículos.',
      },
    },
    {
      id: 'quiz-droits-ouvriers',
      kind: 'multi',
      prompt: {
        fr: 'Quels droits les ouvriers obtiennent-ils entre 1864 et 1906 ?',
        es: '¿Qué derechos consiguen los obreros entre 1864 y 1906?',
      },
      options: [
        {
          id: 'greve',
          text: { fr: 'le droit de grève', es: 'el derecho de huelga' },
        },
        {
          id: 'conges',
          text: {
            fr: 'cinq semaines de vacances payées',
            es: 'cinco semanas de vacaciones pagadas',
          },
        },
        {
          id: 'syndicats',
          text: {
            fr: 'le droit de former des syndicats',
            es: 'el derecho de formar sindicatos',
          },
        },
        {
          id: 'repos',
          text: {
            fr: 'un jour de repos par semaine',
            es: 'un día de descanso por semana',
          },
        },
        {
          id: 'quatre-heures',
          text: {
            fr: 'la journée de quatre heures',
            es: 'la jornada de cuatro horas',
          },
        },
      ],
      answers: ['greve', 'syndicats', 'repos'],
      explanation: {
        fr: 'Grève en 1864, syndicats en 1884, repos hebdomadaire en 1906. Les vacances payées viendront bien plus tard, et la journée de quatre heures n’a jamais existé.',
        es: 'Huelga en 1864, sindicatos en 1884, descanso semanal en 1906. Las vacaciones pagadas llegarán mucho más tarde, y la jornada de cuatro horas nunca existió.',
      },
    },
    {
      id: 'quiz-villes',
      kind: 'choice',
      prompt: {
        fr: "Pourquoi les villes grossissent-elles à l'âge industriel ?",
        es: '¿Por qué crecen las ciudades en la era industrial?',
      },
      options: [
        {
          id: 'usines',
          text: {
            fr: 'Des familles quittent la campagne pour travailler dans les usines.',
            es: 'Muchas familias dejan el campo para trabajar en las fábricas.',
          },
        },
        {
          id: 'loi',
          text: {
            fr: 'Une loi oblige les paysans à déménager.',
            es: 'Una ley obliga a los campesinos a mudarse.',
          },
        },
        {
          id: 'fermes',
          text: {
            fr: 'Il n’y a plus de fermes.',
            es: 'Ya no hay granjas.',
          },
        },
        {
          id: 'train',
          text: {
            fr: 'Le train ne s’arrête que dans les grandes villes.',
            es: 'El tren solo para en las grandes ciudades.',
          },
        },
      ],
      answer: 'usines',
      explanation: {
        fr: "C'est l'exode rural : les usines embauchent, et des familles viennent s'installer près d'elles. Les fermes continuent d'exister.",
        es: 'Es el éxodo rural: las fábricas contratan y muchas familias se instalan cerca de ellas. Las granjas siguen existiendo.',
      },
    },
    {
      id: 'quiz-part-villes',
      kind: 'cloze',
      prompt: {
        fr: 'Complète.',
        es: 'Completa.',
      },
      text: {
        fr: "Vers 1850, environ un Français sur {1} vit en ville. En 1931, c'est un peu plus d'un sur {2}.",
        es: 'Hacia 1850, cerca de un francés de cada {1} vive en una ciudad. En 1931 es un poco más de uno de cada {2}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'deux', es: 'dos' },
            { fr: 'quatre', es: 'cuatro' },
            { fr: 'dix', es: 'diez' },
          ],
          answer: 1,
        },
        {
          id: '2',
          options: [
            { fr: 'deux', es: 'dos' },
            { fr: 'quatre', es: 'cuatro' },
            { fr: 'dix', es: 'diez' },
          ],
          answer: 0,
        },
      ],
      explanation: {
        fr: 'Un sur quatre vers 1850, un peu plus d’un sur deux en 1931 : la part des habitants des villes a doublé.',
        es: 'Uno de cada cuatro hacia 1850, un poco más de uno de cada dos en 1931: la parte de los habitantes de las ciudades se duplicó.',
      },
    },
  ],
  flashcards: [
    {
      id: 'machine-a-vapeur',
      front: {
        fr: 'Comment fonctionne une machine à vapeur ?',
        es: '¿Cómo funciona una máquina de vapor?',
      },
      back: {
        fr: "Le charbon chauffe l'eau, la vapeur pousse un piston, le piston fait tourner une roue.",
        es: 'El carbón calienta el agua, el vapor empuja un pistón y el pistón hace girar una rueda.',
      },
    },
    {
      id: 'atelier-usine',
      front: {
        fr: 'Quelle différence entre un atelier et une usine ?',
        es: '¿Qué diferencia hay entre un taller y una fábrica?',
      },
      back: {
        fr: "Atelier : quelques artisans fabriquent à la main. Usine : beaucoup d'ouvriers autour de machines.",
        es: 'Taller: unos pocos artesanos fabrican a mano. Fábrica: muchos obreros alrededor de máquinas.',
      },
    },
    {
      id: 'ages-lois',
      front: {
        fr: 'Quels âges minimums fixent les lois de 1841, 1874 et 1892 ?',
        es: '¿Qué edades mínimas fijan las leyes de 1841, 1874 y 1892?',
      },
      back: { fr: '8 ans, 12 ans, 13 ans.', es: '8 años, 12 años, 13 años.' },
    },
    {
      id: 'greve',
      front: {
        fr: "Qu'est-ce qu'une grève ?",
        es: '¿Qué es una huelga?',
      },
      back: {
        fr: 'Un arrêt du travail décidé ensemble pour obtenir de meilleures conditions. Droit reconnu en 1864.',
        es: 'Un paro del trabajo decidido en conjunto para conseguir mejores condiciones. Derecho reconocido en 1864.',
      },
    },
    {
      id: 'grand-magasin',
      front: {
        fr: "Qu'apporte de nouveau le grand magasin ?",
        es: '¿Qué novedades trae el gran almacén?',
      },
      back: {
        fr: "L'entrée libre, des prix fixes et affichés, un grand choix sous un même toit.",
        es: 'La entrada libre, precios fijos y a la vista, mucha variedad bajo un mismo techo.',
      },
    },
    {
      id: 'exode-rural',
      front: {
        fr: "Qu'est-ce que l'exode rural ?",
        es: '¿Qué es el éxodo rural?',
      },
      back: {
        fr: 'Le départ de nombreux habitants des campagnes vers les villes et leurs usines.',
        es: 'La salida de muchos habitantes del campo hacia las ciudades y sus fábricas.',
      },
    },
    {
      id: 'grisou',
      front: {
        fr: "Qu'est-ce que le grisou ?",
        es: '¿Qué es el grisú?',
      },
      back: {
        fr: 'Un gaz qui s’échappe du charbon et peut exploser dans la mine.',
        es: 'Un gas que sale del carbón y puede explotar en la mina.',
      },
    },
  ],
}
