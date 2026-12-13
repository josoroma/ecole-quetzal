import type { Lesson } from '@/lib/content/schema'

export const SIXIEME_HISTOIRE_GEO_HABITER_UN_ESPACE_CONTRAIGNANT: Lesson = {
  slug: 'habiter-un-espace-contraignant',
  title: {
    fr: 'Déserts, forêts, montagnes, côtes : comprendre comment on y vit',
    es: 'Desiertos, selvas, montañas, costas: entender cómo se vive allí',
  },
  summary: {
    fr: 'Certains lieux sont très secs, très froids, très humides ou très pentus. Peu de gens y vivent, et ceux qui y vivent s’adaptent. Tu vas voir comment, et ce que le réchauffement climatique y change.',
    es: 'Algunos lugares son muy secos, muy fríos, muy húmedos o muy empinados. Poca gente vive allí, y quienes viven allí se adaptan. Vas a ver cómo, y qué cambia allí el calentamiento global.',
  },
  minutes: 50,
  objectives: [
    {
      fr: 'Je sais dire ce qu’est une contrainte naturelle et en donner des exemples.',
      es: 'Sé decir qué es una limitación natural y dar ejemplos.',
    },
    {
      fr: 'Je sais situer et décrire un désert chaud, un désert froid et une forêt tropicale.',
      es: 'Sé ubicar y describir un desierto cálido, un desierto frío y una selva tropical.',
    },
    {
      fr: 'Je sais expliquer comment des habitants s’adaptent : oasis, terrasses, digues.',
      es: 'Sé explicar cómo se adaptan los habitantes: oasis, terrazas, diques.',
    },
    {
      fr: 'Je sais dire ce que le réchauffement climatique change en haute montagne et sur les côtes basses.',
      es: 'Sé decir qué cambia el calentamiento global en la alta montaña y en las costas bajas.',
    },
  ],
  programme: ['histoire-geo-2026'],
  sections: [
    {
      id: 'contraintes',
      title: {
        fr: 'Des lieux où vivre demande plus d’efforts',
        es: 'Lugares donde vivir exige más esfuerzo',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Imagine un jardin là où il ne pleut presque jamais. Ou une maison sur un sol gelé, une route sur une pente très raide. Tout cela est possible, mais demande beaucoup d’efforts.\n\nCe qui, dans la nature, rend la vie ou le travail difficile s’appelle une **contrainte naturelle**. La sécheresse, le grand froid, la chaleur humide, l’altitude, la pente et la mer qui monte en sont des exemples.',
            es: 'Imagina un huerto donde casi nunca llueve. O una casa sobre un suelo congelado, una carretera en una pendiente muy empinada. Todo eso es posible, pero exige mucho esfuerzo.\n\nLo que, en la naturaleza, hace difícil la vida o el trabajo se llama una **limitación natural** (*contrainte naturelle*). La sequía, el frío intenso, el calor húmedo, la altitud, la pendiente y el mar que sube son ejemplos.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Ces espaces sont souvent **peu peuplés**. On le mesure avec la **densité** : le nombre moyen d’habitants sur chaque kilomètre carré. Au Groenland, il y a moins d’un habitant par kilomètre carré.\n\nPourtant, des humains vivent dans ces lieux depuis des siècles, parfois des millénaires. Ils ont trouvé des façons de s’y adapter.',
            es: 'Estos espacios suelen estar **poco poblados**. Se mide con la **densidad** (*densité*): el número medio de habitantes en cada kilómetro cuadrado. En Groenlandia hay menos de un habitante por kilómetro cuadrado.\n\nSin embargo, hay seres humanos que viven en estos lugares desde hace siglos, a veces milenios. Encontraron maneras de adaptarse.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Où sont ces espaces difficiles ?',
            es: '¿Dónde están estos espacios difíciles?',
          },
          lab: { id: 'world-map', mode: 'trouver' },
          caption: {
            fr: 'Le Sahara est au nord de l’Afrique, l’Amazonie en Amérique du Sud. Le Groenland est une grande île près du pôle Nord. Les îles Tuvalu sont dans l’océan Pacifique.',
            es: 'El Sahara está en el norte de África y la Amazonia en América del Sur. Groenlandia es una gran isla cerca del polo norte. Las islas de Tuvalu están en el océano Pacífico.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-contrainte',
            kind: 'choice',
            prompt: {
              fr: 'Laquelle de ces difficultés est une contrainte naturelle ?',
              es: '¿Cuál de estas dificultades es una limitación natural?',
            },
            options: [
              {
                id: 'loyer',
                text: {
                  fr: 'Les loyers sont très chers.',
                  es: 'Los alquileres son muy caros.',
                },
              },
              {
                id: 'bouchons',
                text: {
                  fr: 'Les routes sont pleines d’embouteillages.',
                  es: 'Las carreteras están llenas de tráfico.',
                },
              },
              {
                id: 'secheresse',
                text: {
                  fr: 'Il ne pleut presque jamais.',
                  es: 'Casi nunca llueve.',
                },
              },
              {
                id: 'ecole',
                text: {
                  fr: 'L’école est loin.',
                  es: 'La escuela está lejos.',
                },
              },
            ],
            answer: 'secheresse',
            hint: {
              fr: 'Cherche la difficulté qui viendrait de la nature, même sans les humains.',
              es: 'Busca la dificultad que vendría de la naturaleza, incluso sin los seres humanos.',
            },
            explanation: {
              fr: 'La sécheresse vient du climat : c’est une contrainte naturelle. Les loyers, les embouteillages et la distance de l’école dépendent des choix des humains.',
              es: 'La sequía viene del clima: es una limitación natural. Los alquileres, el tráfico y la distancia de la escuela dependen de las decisiones de los seres humanos.',
            },
          },
        },
      ],
    },
    {
      id: 'deserts',
      title: {
        fr: 'Vivre dans un désert chaud ou froid',
        es: 'Vivir en un desierto cálido o frío',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un **désert** est un espace où presque personne ne vit, parce que le climat est trop sec ou trop froid. Le **Sahara**, au nord de l’Afrique, est un **désert chaud** : il y pleut très peu et il fait très chaud le jour. Le **Groenland** et l’**Antarctique** sont des **déserts froids** : une épaisse couche de glace y couvre la plus grande partie du sol.',
            es: 'Un **desierto** es un espacio donde casi nadie vive, porque el clima es demasiado seco o demasiado frío. El **Sahara**, en el norte de África, es un **desierto cálido**: llueve muy poco y de día hace mucho calor. **Groenlandia** y la **Antártida** son **desiertos fríos**: una gruesa capa de hielo cubre la mayor parte del suelo.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Au Sahara, la vie se regroupe dans les **oasis**. Ce sont des lieux où l’on trouve de l’eau sous la terre. Les habitants y cultivent des palmiers-dattiers et, à leur ombre, des légumes et des fruits. Des éleveurs **nomades** traversent aussi le désert avec leurs troupeaux de dromadaires et de chèvres.\n\nAu Groenland, la plupart des habitants sont des Inuits. Ils vivent sur les côtes, car l’intérieur est couvert de glace. Ils pêchent et chassent le phoque. Aujourd’hui, ils ont des maisons chauffées, des bateaux à moteur, des motoneiges et des avions. L’Antarctique, lui, n’a pas d’habitants permanents : seuls des scientifiques y séjournent, dans des bases, puis repartent.',
            es: 'En el Sahara, la vida se agrupa en los **oasis**. Son lugares donde hay agua bajo la tierra. Los habitantes cultivan palmeras datileras y, a su sombra, verduras y frutas. Algunos pastores **nómadas** también cruzan el desierto con sus rebaños de dromedarios y cabras.\n\nEn Groenlandia, la mayoría de los habitantes son inuit. Viven en las costas, porque el interior está cubierto de hielo. Pescan y cazan focas. Hoy tienen casas con calefacción, barcos de motor, motos de nieve y aviones. La Antártida, en cambio, no tiene habitantes permanentes: solo la visitan científicos, que se quedan un tiempo en bases y luego se van.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Deux déserts comparés',
            es: 'Dos desiertos comparados',
          },
          headers: [
            { fr: 'Question', es: 'Pregunta' },
            'Sahara',
            { fr: 'Groenland', es: 'Groenlandia' },
          ],
          rows: [
            [
              { fr: 'Où ?', es: '¿Dónde?' },
              { fr: 'le nord de l’Afrique', es: 'el norte de África' },
              {
                fr: 'une île près du pôle Nord',
                es: 'una isla cerca del polo norte',
              },
            ],
            [
              { fr: 'La contrainte principale', es: 'La limitación principal' },
              {
                fr: 'la sécheresse et la chaleur',
                es: 'la sequía y el calor',
              },
              { fr: 'le froid et la glace', es: 'el frío y el hielo' },
            ],
            [
              { fr: 'Où vivent les gens ?', es: '¿Dónde vive la gente?' },
              {
                fr: 'dans les oasis et quelques villes',
                es: 'en los oasis y en algunas ciudades',
              },
              {
                fr: 'sur les côtes, dans des petites villes et des villages',
                es: 'en las costas, en pueblos y ciudades pequeñas',
              },
            ],
            [
              { fr: 'Ce qu’ils font', es: 'Lo que hacen' },
              {
                fr: 'cultures d’oasis, élevage, pétrole et gaz, tourisme',
                es: 'cultivos de oasis, ganadería, petróleo y gas, turismo',
              },
              {
                fr: 'pêche, chasse, tourisme',
                es: 'pesca, caza, turismo',
              },
            ],
            [
              { fr: 'Comment ils s’adaptent', es: 'Cómo se adaptan' },
              {
                fr: 'puits, galeries sous la terre, maisons aux murs épais',
                es: 'pozos, galerías bajo tierra, casas de muros gruesos',
              },
              {
                fr: 'maisons chauffées, bateaux, motoneiges, avions',
                es: 'casas con calefacción, barcos, motos de nieve, aviones',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: { fr: 'Les foggaras', es: 'Las foggaras' },
          body: {
            fr: 'Dans certaines oasis du Sahara, en Algérie, des galeries creusées sous la terre amènent l’eau jusqu’aux jardins. L’eau y coule toute seule, grâce à une pente très douce. Ces galeries s’appellent des *foggaras*.',
            es: 'En algunos oasis del Sahara, en Argelia, unas galerías excavadas bajo tierra llevan el agua hasta los huertos. El agua corre sola, gracias a una pendiente muy suave. Esas galerías se llaman *foggaras*.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-desert',
            kind: 'truefalse',
            prompt: {
              fr: 'Un désert est toujours un endroit chaud et couvert de sable.',
              es: 'Un desierto es siempre un lugar caliente y cubierto de arena.',
            },
            answer: false,
            hint: {
              fr: 'Pense au Groenland et à l’Antarctique.',
              es: 'Piensa en Groenlandia y en la Antártida.',
            },
            explanation: {
              fr: 'Faux. Un désert est un espace où presque personne ne vit. Il peut être chaud, comme le Sahara, ou froid, comme l’Antarctique. Même au Sahara, le sable ne couvre qu’une partie du sol : il y a aussi des plateaux de pierre et des montagnes.',
              es: 'Falso. Un desierto es un espacio donde casi nadie vive. Puede ser cálido, como el Sahara, o frío, como la Antártida. Incluso en el Sahara, la arena solo cubre una parte del suelo: también hay mesetas de piedra y montañas.',
            },
          },
        },
      ],
    },
    {
      id: 'foret-tropicale',
      title: {
        fr: 'Vivre dans une forêt tropicale',
        es: 'Vivir en una selva tropical',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Près de l’équateur, il fait chaud toute l’année et il pleut beaucoup. Les arbres poussent très haut et très serrés : c’est la **forêt tropicale**. La plus grande est l’**Amazonie**, en Amérique du Sud. Il y en a aussi en Afrique centrale, en Asie du Sud-Est et en Amérique centrale, au Costa Rica par exemple.\n\nLa chaleur humide, les insectes et le manque de routes compliquent la vie. Des peuples autochtones y vivent depuis des milliers d’années. Ils chassent, pêchent, cueillent des fruits et cultivent de petits champs ouverts dans la forêt. Les fleuves servent de routes : on se déplace en pirogue ou en bateau.',
            es: 'Cerca del ecuador hace calor todo el año y llueve mucho. Los árboles crecen muy altos y muy juntos: es la **selva tropical** (*forêt tropicale*). La más grande es la **Amazonia**, en América del Sur. También hay selvas en África central, en el Sudeste Asiático y en América Central, por ejemplo en Costa Rica.\n\nEl calor húmedo, los insectos y la falta de carreteras complican la vida. Varios pueblos indígenas viven allí desde hace miles de años. Cazan, pescan, recogen frutos y cultivan pequeños campos abiertos en la selva. Los ríos sirven de caminos: la gente se desplaza en canoa o en barco.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Il y a aussi des villes. **Manaus**, au Brésil, compte environ 2 millions d’habitants en pleine forêt. On y arrive surtout par le fleuve ou par avion.',
            es: 'También hay ciudades. **Manaos**, en Brasil, tiene unos 2 millones de habitantes en plena selva. Se llega sobre todo por el río o en avión.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Combien de pluie en un an ?',
            es: '¿Cuánta lluvia en un año?',
          },
          lab: {
            id: 'bar-chart',
            title: {
              fr: 'La pluie d’une année en trois lieux (moyennes arrondies)',
              es: 'La lluvia de un año en tres lugares (promedios redondeados)',
            },
            unit: { fr: 'mm par an', es: 'mm al año' },
            data: [
              { label: 'Tamanrasset (Sahara)', value: 60 },
              {
                label: { fr: 'Paris (France)', es: 'París (Francia)' },
                value: 630,
              },
              {
                label: { fr: 'Manaus (Amazonie)', es: 'Manaos (Amazonia)' },
                value: 2400,
              },
            ],
          },
          caption: {
            fr: 'Un millimètre de pluie, c’est un litre d’eau tombé sur un mètre carré. Manaus reçoit environ 40 fois plus de pluie que Tamanrasset.',
            es: 'Un milímetro de lluvia es un litro de agua caído sobre un metro cuadrado. Manaos recibe unas 40 veces más lluvia que Tamanrasset.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'La forêt recule', es: 'La selva retrocede' },
          body: {
            fr: 'Chaque année, une partie de l’Amazonie est abattue ou brûlée. On la remplace surtout par des prairies pour les vaches et par des champs de soja. Les peuples de la forêt perdent des terres, et beaucoup d’animaux et de plantes perdent leur milieu de vie.',
            es: 'Cada año se tala o se quema una parte de la Amazonia. Se reemplaza sobre todo por potreros para las vacas y por campos de soya. Los pueblos de la selva pierden tierras, y muchos animales y plantas pierden su hábitat.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-fleuves',
            kind: 'choice',
            prompt: {
              fr: 'Pourquoi les fleuves comptent-ils autant en Amazonie ?',
              es: '¿Por qué los ríos son tan importantes en la Amazonia?',
            },
            options: [
              {
                id: 'secheresse',
                text: {
                  fr: 'Ils apportent de l’eau, car il ne pleut presque jamais.',
                  es: 'Traen agua, porque casi nunca llueve.',
                },
              },
              {
                id: 'routes',
                text: {
                  fr: 'Ils servent de routes là où la forêt rend les routes rares.',
                  es: 'Sirven de caminos donde la selva hace que haya pocas carreteras.',
                },
              },
              {
                id: 'froid',
                text: {
                  fr: 'Ils réchauffent l’air, car il fait froid.',
                  es: 'Calientan el aire, porque hace frío.',
                },
              },
            ],
            answer: 'routes',
            hint: {
              fr: 'Regarde la pluie de Manaus sur le graphique, puis pense aux déplacements.',
              es: 'Mira la lluvia de Manaos en el gráfico y luego piensa en los desplazamientos.',
            },
            explanation: {
              fr: 'En Amazonie, il pleut beaucoup et la forêt est très dense. Les routes sont rares : on se déplace en bateau ou en pirogue sur les fleuves.',
              es: 'En la Amazonia llueve mucho y la selva es muy densa. Hay pocas carreteras: la gente se desplaza en barco o en canoa por los ríos.',
            },
          },
        },
      ],
    },
    {
      id: 'haute-montagne',
      title: {
        fr: 'S’adapter à la haute montagne',
        es: 'Adaptarse a la alta montaña',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'En haute montagne, l’air est froid et contient moins d’oxygène : on s’essouffle vite. Les pentes sont raides et la terre plate est rare. Des chutes de pierres, de neige ou de boue peuvent couper les routes.\n\nDans les **Andes**, en Bolivie, La Paz et sa voisine El Alto forment une grande agglomération. Une grande partie s’étend à plus de 3 500 mètres d’altitude. Ses habitants se sont adaptés de plusieurs façons.',
            es: 'En la alta montaña el aire es frío y tiene menos oxígeno: uno se cansa rápido. Las pendientes son empinadas y la tierra plana es escasa. Los derrumbes de piedras, de nieve o de lodo pueden cortar las carreteras.\n\nEn los **Andes**, en Bolivia, La Paz y su vecina El Alto forman una gran aglomeración. Gran parte de ella está a más de 3 500 metros de altitud. Sus habitantes se adaptaron de varias maneras.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Quatre façons de s’adapter dans les Andes',
            es: 'Cuatro formas de adaptarse en los Andes',
          },
          steps: [
            {
              text: {
                fr: 'Pour cultiver sur les pentes, les paysans construisent des **terrasses** : des marches de terre plate tenues par des murets de pierre.',
                es: 'Para cultivar en las pendientes, los campesinos construyen **terrazas** (*terrasses*; en los Andes se llaman *andenes*): escalones de tierra plana sostenidos por muros de piedra.',
              },
            },
            {
              text: {
                fr: 'Ils cultivent des plantes qui supportent le froid, comme la pomme de terre et le quinoa. Ils élèvent des lamas et des alpagas.',
                es: 'Cultivan plantas que resisten el frío, como la papa y la quinua. Crían llamas y alpacas.',
              },
            },
            {
              text: {
                fr: 'La Paz est au fond d’une vallée, El Alto sur le plateau au-dessus. Depuis 2014, des téléphériques relient les deux villes en passant au-dessus des maisons.',
                es: 'La Paz está en el fondo de un valle y El Alto en la meseta de arriba. Desde 2014, unos teleféricos unen las dos ciudades pasando por encima de las casas.',
              },
            },
            {
              text: {
                fr: 'Avec le **réchauffement climatique**, les glaciers fondent. Celui de Chacaltaya, près de La Paz, a disparu vers 2009. Or les glaciers fournissent une partie de l’eau des deux villes, surtout pendant la saison sèche.',
                es: 'Con el **calentamiento global**, los glaciares se derriten. El de Chacaltaya, cerca de La Paz, desapareció hacia 2009. Y los glaciares dan parte del agua de las dos ciudades, sobre todo en la estación seca.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: { fr: 'Et dans les Alpes ?', es: '¿Y en los Alpes?' },
          body: {
            fr: 'En France aussi, les glaciers reculent. Près de Chamonix, la Mer de Glace a beaucoup perdu en épaisseur. Pour l’atteindre depuis la gare du Montenvers, il faut descendre de plus en plus de marches.',
            es: 'En Francia también retroceden los glaciares. Cerca de Chamonix, el glaciar llamado Mer de Glace ha perdido mucho espesor. Para llegar a él desde la estación de Montenvers, hay que bajar cada vez más escalones.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-terrasses',
            kind: 'choice',
            prompt: {
              fr: 'À quoi servent les terrasses dans les Andes ?',
              es: '¿Para qué sirven las terrazas en los Andes?',
            },
            options: [
              {
                id: 'mer',
                text: { fr: 'À arrêter la mer.', es: 'Para detener el mar.' },
              },
              {
                id: 'soleil',
                text: {
                  fr: 'À se protéger du soleil.',
                  es: 'Para protegerse del sol.',
                },
              },
              {
                id: 'cultiver',
                text: {
                  fr: 'À cultiver sur une pente sans que la terre glisse.',
                  es: 'Para cultivar en una pendiente sin que la tierra se deslice.',
                },
              },
            ],
            answer: 'cultiver',
            hint: {
              fr: 'Pense à ce qui arrive à la terre d’un champ en pente quand il pleut.',
              es: 'Piensa en lo que le pasa a la tierra de un campo en pendiente cuando llueve.',
            },
            explanation: {
              fr: 'Les terrasses transforment une pente en marches plates. La pluie n’emporte plus la terre, et on peut cultiver. Arrêter la mer, c’est le rôle d’une digue.',
              es: 'Las terrazas transforman una pendiente en escalones planos. La lluvia ya no se lleva la tierra, y se puede cultivar. Detener el mar es la tarea de un dique.',
            },
          },
        },
      ],
    },
    {
      id: 'cote-menacee',
      title: {
        fr: 'Habiter une côte que la mer menace',
        es: 'Vivir en una costa amenazada por el mar',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Avec le réchauffement climatique, les glaciers et les grandes calottes de glace fondent. En se réchauffant, l’eau des océans prend aussi plus de place. Le niveau de la mer monte : environ 20 centimètres depuis 1900, et il continue.\n\nLes côtes basses sont les plus menacées. Pendant une tempête ou une grande marée, la mer peut envahir les terres : c’est une **submersion marine**.',
            es: 'Con el calentamiento global, los glaciares y los grandes casquetes de hielo se derriten. Al calentarse, el agua de los océanos también ocupa más espacio. El nivel del mar sube: unos 20 centímetros desde 1900, y sigue subiendo.\n\nLas costas bajas son las más amenazadas. Durante una tormenta o una marea muy alta, el mar puede invadir las tierras: es una **inundación marina** (*submersion marine*).',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Aux **Tuvalu**, un petit pays d’îles de l’océan Pacifique, aucun point ne dépasse 5 mètres au-dessus de la mer. Les habitants surélèvent des terres et plantent des arbres au bord de l’eau. En 2023, leur gouvernement a signé un accord avec l’Australie : chaque année, un petit nombre d’habitants peut aller y vivre.\n\nAux **Pays-Bas**, en Europe, environ un quart du pays est sous le niveau de la mer. Depuis des siècles, les habitants construisent des **digues** et pompent l’eau. Ils ont ainsi gagné des terres sur la mer et sur des lacs : les **polders**.',
            es: 'En **Tuvalu**, un pequeño país de islas del océano Pacífico, ningún punto supera los 5 metros sobre el mar. Los habitantes elevan terrenos y plantan árboles a la orilla del agua. En 2023, su gobierno firmó un acuerdo con Australia: cada año, un pequeño número de habitantes puede irse a vivir allí.\n\nEn los **Países Bajos**, en Europa, cerca de una cuarta parte del país está por debajo del nivel del mar. Desde hace siglos, sus habitantes construyen **diques** y bombean el agua. Así le ganaron tierras al mar y a algunos lagos: los **pólderes**.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Deux pays face à la mer qui monte',
            es: 'Dos países frente al mar que sube',
          },
          headers: [
            { fr: 'Question', es: 'Pregunta' },
            'Tuvalu',
            { fr: 'Pays-Bas', es: 'Países Bajos' },
          ],
          rows: [
            [
              { fr: 'Où ?', es: '¿Dónde?' },
              {
                fr: 'des îles de l’océan Pacifique',
                es: 'islas del océano Pacífico',
              },
              {
                fr: 'au bord de la mer du Nord, en Europe',
                es: 'a orillas del mar del Norte, en Europa',
              },
            ],
            [
              { fr: 'Le danger', es: 'El peligro' },
              {
                fr: 'des îles très basses, que la mer peut recouvrir',
                es: 'islas muy bajas, que el mar puede cubrir',
              },
              {
                fr: 'environ un quart du pays sous le niveau de la mer',
                es: 'cerca de una cuarta parte del país bajo el nivel del mar',
              },
            ],
            [
              { fr: 'Ce qu’on fait', es: 'Lo que se hace' },
              {
                fr: 'surélever des terres, planter des arbres, préparer des départs',
                es: 'elevar terrenos, plantar árboles, preparar partidas',
              },
              {
                fr: 'des digues, des barrages contre les tempêtes, des pompes',
                es: 'diques, barreras contra las tormentas, bombas',
              },
            ],
            [
              { fr: 'Les moyens', es: 'Los recursos' },
              {
                fr: 'un petit pays aux ressources limitées',
                es: 'un país pequeño con recursos limitados',
              },
              {
                fr: 'un pays riche, qui peut payer de grands travaux',
                es: 'un país rico, que puede pagar grandes obras',
              },
            ],
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-moyens',
            kind: 'choice',
            prompt: {
              fr: 'Pourquoi les Pays-Bas se protègent-ils plus facilement de la mer que les Tuvalu ?',
              es: '¿Por qué los Países Bajos se protegen del mar con más facilidad que Tuvalu?',
            },
            options: [
              {
                id: 'plus-haut',
                text: {
                  fr: 'Leurs terres sont plus hautes au-dessus de la mer.',
                  es: 'Sus tierras están más altas sobre el mar.',
                },
              },
              {
                id: 'riches',
                text: {
                  fr: 'Ils ont les moyens de construire et d’entretenir de grandes digues.',
                  es: 'Tienen los recursos para construir y mantener grandes diques.',
                },
              },
              {
                id: 'pas-monte',
                text: {
                  fr: 'La mer du Nord ne monte pas.',
                  es: 'El mar del Norte no sube.',
                },
              },
            ],
            answer: 'riches',
            hint: {
              fr: 'Regarde la dernière ligne du tableau.',
              es: 'Mira la última fila de la tabla.',
            },
            explanation: {
              fr: 'Une partie des Pays-Bas est même sous le niveau de la mer. Mais c’est un pays riche, qui paie depuis des siècles des digues et des pompes. Les Tuvalu ont beaucoup moins de moyens.',
              es: 'Una parte de los Países Bajos incluso está bajo el nivel del mar. Pero es un país rico, que paga diques y bombas desde hace siglos. Tuvalu tiene muchos menos recursos.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Une **contrainte naturelle** rend la vie difficile : sécheresse, froid, chaleur humide, altitude, pente, mer qui monte.',
      es: 'Una **limitación natural** hace difícil la vida: sequía, frío, calor húmedo, altitud, pendiente, mar que sube.',
    },
    {
      fr: 'Ces espaces sont souvent peu peuplés : leur **densité** est faible. Des humains y vivent pourtant, et s’y adaptent.',
      es: 'Estos espacios suelen estar poco poblados: su **densidad** es baja. Sin embargo, hay seres humanos que viven allí y se adaptan.',
    },
    {
      fr: 'Au Sahara, la vie se regroupe dans les **oasis** ; au Groenland, sur les côtes ; en Amazonie, les fleuves servent de routes.',
      es: 'En el Sahara, la vida se agrupa en los **oasis**; en Groenlandia, en las costas; en la Amazonia, los ríos sirven de caminos.',
    },
    {
      fr: 'En haute montagne, on cultive en **terrasses**. Le réchauffement climatique y fait fondre les glaciers.',
      es: 'En la alta montaña se cultiva en **terrazas**. El calentamiento global derrite allí los glaciares.',
    },
    {
      fr: 'La mer monte et menace les côtes basses. Un pays riche peut construire des **digues** plus facilement qu’un petit pays pauvre.',
      es: 'El mar sube y amenaza las costas bajas. Un país rico puede construir **diques** con más facilidad que un país pequeño y pobre.',
    },
  ],
  terms: [
    {
      term: {
        fr: 'contrainte naturelle',
        es: 'contrainte naturelle (limitación natural)',
      },
      definition: {
        fr: 'Ce qui, dans la nature, rend la vie ou le travail difficile : la sécheresse, le froid, la pente…',
        es: 'Lo que, en la naturaleza, hace difícil la vida o el trabajo: la sequía, el frío, la pendiente…',
      },
    },
    {
      term: { fr: 'densité', es: 'densité (densidad)' },
      definition: {
        fr: 'Le nombre moyen d’habitants sur un kilomètre carré.',
        es: 'El número medio de habitantes en un kilómetro cuadrado.',
      },
    },
    {
      term: { fr: 'désert', es: 'désert (desierto)' },
      definition: {
        fr: 'Un espace où presque personne ne vit, parce qu’il y fait trop sec ou trop froid.',
        es: 'Un espacio donde casi nadie vive, porque es demasiado seco o demasiado frío.',
      },
    },
    {
      term: { fr: 'oasis', es: 'oasis (oasis)' },
      definition: {
        fr: 'Un lieu du désert où l’on trouve de l’eau, et donc des cultures et des habitants.',
        es: 'Un lugar del desierto donde hay agua y, por eso, cultivos y habitantes.',
      },
    },
    {
      term: { fr: 'nomade', es: 'nomade (nómada)' },
      definition: {
        fr: 'Une personne qui se déplace avec son troupeau au lieu de vivre toujours au même endroit.',
        es: 'Una persona que se desplaza con su rebaño en vez de vivir siempre en el mismo lugar.',
      },
    },
    {
      term: { fr: 'forêt tropicale', es: 'forêt tropicale (selva tropical)' },
      definition: {
        fr: 'Une forêt très dense, près de l’équateur, où il fait chaud et où il pleut beaucoup.',
        es: 'Un bosque muy denso, cerca del ecuador, donde hace calor y llueve mucho.',
      },
    },
    {
      term: { fr: 'terrasse', es: 'terrasse (terraza)' },
      definition: {
        fr: 'Une marche de terre plate, tenue par un muret, pour cultiver sur une pente.',
        es: 'Un escalón de tierra plana, sostenido por un muro, para cultivar en una pendiente.',
      },
    },
    {
      term: {
        fr: 'submersion marine',
        es: 'submersion marine (inundación marina)',
      },
      definition: {
        fr: 'La mer qui envahit des terres basses, pendant une tempête ou une grande marée.',
        es: 'El mar que invade tierras bajas, durante una tormenta o una marea muy alta.',
      },
    },
  ],
  practice: [
    {
      id: 'nature-ou-humains',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque difficulté : vient-elle de la nature ou des humains ?',
        es: 'Clasifica cada dificultad: ¿viene de la naturaleza o de los seres humanos?',
      },
      categories: [
        {
          id: 'nature',
          label: { fr: 'Vient de la nature', es: 'Viene de la naturaleza' },
        },
        {
          id: 'humains',
          label: {
            fr: 'Vient des humains',
            es: 'Viene de los seres humanos',
          },
        },
      ],
      items: [
        {
          id: 'secheresse',
          text: { fr: 'la sécheresse', es: 'la sequía' },
          category: 'nature',
        },
        {
          id: 'loyer',
          text: { fr: 'un loyer très cher', es: 'un alquiler muy caro' },
          category: 'humains',
        },
        {
          id: 'froid',
          text: { fr: 'le grand froid', es: 'el frío intenso' },
          category: 'nature',
        },
        {
          id: 'pente',
          text: {
            fr: 'une pente très raide',
            es: 'una pendiente muy empinada',
          },
          category: 'nature',
        },
        {
          id: 'bouchons',
          text: { fr: 'des embouteillages', es: 'el tráfico pesado' },
          category: 'humains',
        },
        {
          id: 'altitude',
          text: { fr: 'l’altitude', es: 'la altitud' },
          category: 'nature',
        },
        {
          id: 'route',
          text: {
            fr: 'une route mal entretenue',
            es: 'una carretera mal mantenida',
          },
          category: 'humains',
        },
        {
          id: 'tempete',
          text: { fr: 'une tempête', es: 'una tormenta' },
          category: 'nature',
        },
      ],
      hint: {
        fr: 'Demande-toi : cette difficulté existerait-elle sans les humains ?',
        es: 'Pregúntate: ¿esta dificultad existiría sin los seres humanos?',
      },
      explanation: {
        fr: 'Sécheresse, froid, pente, altitude et tempête viennent de la nature : ce sont des contraintes naturelles. Les loyers, les embouteillages et l’entretien des routes dépendent des humains.',
        es: 'La sequía, el frío, la pendiente, la altitud y la tormenta vienen de la naturaleza: son limitaciones naturales. Los alquileres, el tráfico y el mantenimiento de las carreteras dependen de los seres humanos.',
      },
    },
    {
      id: 'situer',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque espace à l’endroit où il se trouve.',
        es: 'Une cada espacio con el lugar donde se encuentra.',
      },
      pairs: [
        {
          id: 'sahara',
          left: { fr: 'le Sahara', es: 'el Sahara' },
          right: { fr: 'le nord de l’Afrique', es: 'el norte de África' },
        },
        {
          id: 'amazonie',
          left: { fr: 'l’Amazonie', es: 'la Amazonia' },
          right: {
            fr: 'le nord de l’Amérique du Sud',
            es: 'el norte de América del Sur',
          },
        },
        {
          id: 'groenland',
          left: { fr: 'le Groenland', es: 'Groenlandia' },
          right: {
            fr: 'une grande île près du pôle Nord',
            es: 'una gran isla cerca del polo norte',
          },
        },
        {
          id: 'tuvalu',
          left: { fr: 'les Tuvalu', es: 'Tuvalu' },
          right: { fr: 'l’océan Pacifique', es: 'el océano Pacífico' },
        },
        {
          id: 'pays-bas',
          left: { fr: 'les Pays-Bas', es: 'los Países Bajos' },
          right: {
            fr: 'les bords de la mer du Nord',
            es: 'las orillas del mar del Norte',
          },
        },
      ],
      hint: {
        fr: 'Pense d’abord au continent ou à l’océan, puis à la région.',
        es: 'Piensa primero en el continente o en el océano y luego en la región.',
      },
      explanation: {
        fr: 'Le Sahara est au nord de l’Afrique, l’Amazonie au nord de l’Amérique du Sud. Le Groenland est près du pôle Nord, les Tuvalu dans le Pacifique, les Pays-Bas au bord de la mer du Nord.',
        es: 'El Sahara está en el norte de África y la Amazonia en el norte de América del Sur. Groenlandia está cerca del polo norte, Tuvalu en el Pacífico y los Países Bajos a orillas del mar del Norte.',
      },
    },
    {
      id: 'antarctique',
      kind: 'truefalse',
      prompt: {
        fr: 'L’Antarctique n’a pas d’habitants permanents.',
        es: 'La Antártida no tiene habitantes permanentes.',
      },
      answer: true,
      hint: {
        fr: 'Qui séjourne dans les bases de l’Antarctique, et pour combien de temps ?',
        es: '¿Quién se queda en las bases de la Antártida, y por cuánto tiempo?',
      },
      explanation: {
        fr: 'Vrai. Seuls des scientifiques et des techniciens y séjournent, dans des bases, puis repartent.',
        es: 'Verdadero. Solo científicos y técnicos se quedan allí un tiempo, en bases, y luego se van.',
      },
    },
    {
      id: 'oasis',
      kind: 'choice',
      prompt: {
        fr: 'Qu’est-ce qu’une oasis ?',
        es: '¿Qué es un oasis?',
      },
      options: [
        {
          id: 'mirage',
          text: {
            fr: 'Une image d’eau qu’on croit voir au loin, mais qui n’existe pas.',
            es: 'Una imagen de agua que uno cree ver a lo lejos, pero que no existe.',
          },
        },
        {
          id: 'eau',
          text: {
            fr: 'Un lieu du désert où l’on trouve de l’eau, et donc des cultures.',
            es: 'Un lugar del desierto donde hay agua y, por eso, cultivos.',
          },
        },
        {
          id: 'dune',
          text: {
            fr: 'Une grande colline de sable.',
            es: 'Una gran colina de arena.',
          },
        },
      ],
      answer: 'eau',
      hint: {
        fr: 'Pense à ce qui permet aux palmiers-dattiers de pousser.',
        es: 'Piensa en lo que permite crecer a las palmeras datileras.',
      },
      explanation: {
        fr: 'Une oasis est un lieu du désert où l’eau est présente, souvent sous la terre. On y cultive des palmiers-dattiers et des jardins. Une image d’eau qui n’existe pas, c’est un mirage ; une colline de sable, c’est une dune.',
        es: 'Un oasis es un lugar del desierto donde hay agua, a menudo bajo tierra. Allí se cultivan palmeras datileras y huertos. Una imagen de agua que no existe es un espejismo; una colina de arena es una duna.',
      },
    },
    {
      id: 'adaptations',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque façon de s’adapter avec l’espace où on la trouve.',
        es: 'Clasifica cada forma de adaptarse según el espacio donde se encuentra.',
      },
      categories: [
        {
          id: 'desert-chaud',
          label: { fr: 'Désert chaud', es: 'Desierto cálido' },
        },
        {
          id: 'desert-froid',
          label: { fr: 'Désert froid', es: 'Desierto frío' },
        },
        {
          id: 'montagne',
          label: { fr: 'Haute montagne', es: 'Alta montaña' },
        },
        { id: 'cote', label: { fr: 'Côte basse', es: 'Costa baja' } },
      ],
      items: [
        {
          id: 'foggara',
          text: {
            fr: 'des galeries d’eau sous la terre',
            es: 'galerías de agua bajo tierra',
          },
          category: 'desert-chaud',
        },
        {
          id: 'motoneige',
          text: { fr: 'des motoneiges', es: 'motos de nieve' },
          category: 'desert-froid',
        },
        {
          id: 'terrasses',
          text: { fr: 'des terrasses de culture', es: 'terrazas de cultivo' },
          category: 'montagne',
        },
        {
          id: 'digues',
          text: { fr: 'des digues', es: 'diques' },
          category: 'cote',
        },
        {
          id: 'dattiers',
          text: { fr: 'des palmiers-dattiers', es: 'palmeras datileras' },
          category: 'desert-chaud',
        },
        {
          id: 'phoque',
          text: { fr: 'la chasse au phoque', es: 'la caza de focas' },
          category: 'desert-froid',
        },
        {
          id: 'lamas',
          text: { fr: 'l’élevage de lamas', es: 'la cría de llamas' },
          category: 'montagne',
        },
        {
          id: 'polders',
          text: { fr: 'des polders', es: 'pólderes' },
          category: 'cote',
        },
      ],
      hint: {
        fr: 'Pour chacun, demande-toi contre quoi il aide : la sécheresse, le froid, la pente ou la mer ?',
        es: 'Para cada uno, pregúntate contra qué ayuda: ¿la sequía, el frío, la pendiente o el mar?',
      },
      explanation: {
        fr: 'Galeries et palmiers-dattiers : le désert chaud. Motoneiges et chasse au phoque : le désert froid. Terrasses et lamas : la haute montagne. Digues et polders : la côte basse.',
        es: 'Galerías y palmeras datileras: el desierto cálido. Motos de nieve y caza de focas: el desierto frío. Terrazas y llamas: la alta montaña. Diques y pólderes: la costa baja.',
      },
    },
    {
      id: 'amazonie',
      kind: 'cloze',
      prompt: {
        fr: 'Complète la description de l’Amazonie.',
        es: 'Completa la descripción de la Amazonia.',
      },
      text: {
        fr: 'En Amazonie, il fait {1} toute l’année et il pleut {2}. On se déplace souvent en {3} sur les fleuves.',
        es: 'En la Amazonia hace {1} todo el año y llueve {2}. La gente suele desplazarse en {3} por los ríos.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'froid', es: 'frío' },
            { fr: 'chaud', es: 'calor' },
            { fr: 'frais', es: 'fresco' },
          ],
          answer: 1,
        },
        {
          id: '2',
          options: [
            { fr: 'très peu', es: 'muy poco' },
            { fr: 'seulement l’hiver', es: 'solo en invierno' },
            { fr: 'beaucoup', es: 'mucho' },
          ],
          answer: 2,
        },
        {
          id: '3',
          options: [
            { fr: 'pirogue', es: 'canoa' },
            { fr: 'motoneige', es: 'moto de nieve' },
            { fr: 'dromadaire', es: 'dromedario' },
          ],
          answer: 0,
        },
      ],
      hint: {
        fr: 'Repense à la barre de Manaus sur le graphique de pluie.',
        es: 'Recuerda la barra de Manaos en el gráfico de lluvia.',
      },
      explanation: {
        fr: 'L’Amazonie est près de l’équateur : il y fait chaud et il pleut beaucoup. Les routes sont rares, alors on circule en pirogue ou en bateau.',
        es: 'La Amazonia está cerca del ecuador: hace calor y llueve mucho. Hay pocas carreteras, así que la gente circula en canoa o en barco.',
      },
    },
    {
      id: 'pluie',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: 'Range ces lieux du plus sec au plus pluvieux.',
        es: 'Ordena estos lugares del más seco al más lluvioso.',
      },
      items: [
        { id: 'tamanrasset', text: 'Tamanrasset (Sahara)' },
        { id: 'paris', text: { fr: 'Paris', es: 'París' } },
        {
          id: 'manaus',
          text: { fr: 'Manaus (Amazonie)', es: 'Manaos (Amazonia)' },
        },
      ],
      hint: {
        fr: 'Compare les barres du graphique de pluie.',
        es: 'Compara las barras del gráfico de lluvia.',
      },
      explanation: {
        fr: 'Environ 60 mm par an à Tamanrasset, 630 mm à Paris et 2 400 mm à Manaus.',
        es: 'Unos 60 mm al año en Tamanrasset, 630 mm en París y 2 400 mm en Manaos.',
      },
    },
    {
      id: 'rechauffement',
      kind: 'multi',
      prompt: {
        fr: 'Lesquelles sont des conséquences du réchauffement climatique ?',
        es: '¿Cuáles son consecuencias del calentamiento global?',
      },
      options: [
        {
          id: 'glaciers',
          text: {
            fr: 'Les glaciers des Andes et des Alpes fondent.',
            es: 'Los glaciares de los Andes y de los Alpes se derriten.',
          },
        },
        {
          id: 'sahara-foret',
          text: {
            fr: 'Le Sahara se couvre de forêts.',
            es: 'El Sahara se cubre de bosques.',
          },
        },
        {
          id: 'mer',
          text: {
            fr: 'Le niveau de la mer monte.',
            es: 'El nivel del mar sube.',
          },
        },
        {
          id: 'glaciers-grandissent',
          text: {
            fr: 'Les glaciers grandissent partout.',
            es: 'Los glaciares crecen en todas partes.',
          },
        },
        {
          id: 'iles',
          text: {
            fr: 'Des îles basses risquent d’être submergées.',
            es: 'Algunas islas bajas corren el riesgo de quedar bajo el agua.',
          },
        },
      ],
      answers: ['glaciers', 'mer', 'iles'],
      hint: {
        fr: 'Pense à ce que la chaleur fait à la glace, puis à l’eau qui en sort.',
        es: 'Piensa en lo que el calor le hace al hielo y luego en el agua que sale de él.',
      },
      explanation: {
        fr: 'Plus de chaleur, c’est plus de glace qui fond. Cette eau rejoint la mer, qui monte et menace les îles basses. Le Sahara, lui, reste un désert.',
        es: 'Más calor significa más hielo que se derrite. Esa agua llega al mar, que sube y amenaza las islas bajas. El Sahara sigue siendo un desierto.',
      },
    },
    {
      id: 'densite',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Une vallée de montagne de 200 km² compte 4 000 habitants. Combien d’habitants y a-t-il en moyenne par km² ?',
        es: 'Un valle de montaña de 200 km² tiene 4 000 habitantes. ¿Cuántos habitantes hay en promedio por km²?',
      },
      answers: ['20'],
      suffix: { fr: 'hab./km²', es: 'hab./km²' },
      hint: {
        fr: 'La densité, c’est le nombre d’habitants divisé par la superficie.',
        es: 'La densidad es el número de habitantes dividido entre la superficie.',
      },
      explanation: {
        fr: '4 000 ÷ 200 = 20. Il y a en moyenne 20 habitants par kilomètre carré.',
        es: '4 000 ÷ 200 = 20. Hay en promedio 20 habitantes por kilómetro cuadrado.',
      },
    },
    {
      id: 'probleme-ile',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Le point le plus haut d’une petite île est à 4 m au-dessus de la mer. Si la mer monte de 20 cm, à combien de centimètres au-dessus de la mer sera ce point ?',
        es: 'El punto más alto de una pequeña isla está a 4 m sobre el mar. Si el mar sube 20 cm, ¿a cuántos centímetros sobre el mar quedará ese punto?',
      },
      answers: ['380'],
      suffix: 'cm',
      hint: {
        fr: 'Convertis d’abord 4 m en centimètres.',
        es: 'Convierte primero 4 m en centímetros.',
      },
      explanation: {
        fr: '4 m = 400 cm. 400 − 20 = 380 cm. Quand la mer monte, la terre qui reste au-dessus de l’eau diminue.',
        es: '4 m = 400 cm. 400 − 20 = 380 cm. Cuando el mar sube, la tierra que queda por encima del agua disminuye.',
      },
    },
    {
      id: 'probleme-andes',
      kind: 'choice',
      prompt: {
        fr: 'Une famille vit sur une pente raide des Andes, à 3 800 m d’altitude. Que peut-elle faire pour cultiver ?',
        es: 'Una familia vive en una pendiente empinada de los Andes, a 3 800 m de altitud. ¿Qué puede hacer para cultivar?',
      },
      options: [
        {
          id: 'dattiers',
          text: {
            fr: 'Planter des palmiers-dattiers.',
            es: 'Plantar palmeras datileras.',
          },
        },
        {
          id: 'terrasses',
          text: {
            fr: 'Construire des terrasses et planter des pommes de terre.',
            es: 'Construir terrazas y sembrar papas.',
          },
        },
        {
          id: 'digue',
          text: { fr: 'Construire une digue.', es: 'Construir un dique.' },
        },
      ],
      answer: 'terrasses',
      hint: {
        fr: 'Il faut répondre à deux contraintes : la pente et le froid.',
        es: 'Hay que responder a dos limitaciones: la pendiente y el frío.',
      },
      explanation: {
        fr: 'Les terrasses règlent le problème de la pente, et la pomme de terre supporte le froid. Le palmier-dattier a besoin de chaleur ; la digue protège de la mer.',
        es: 'Las terrazas resuelven el problema de la pendiente, y la papa resiste el frío. La palmera datilera necesita calor; el dique protege del mar.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-contrainte',
      kind: 'choice',
      prompt: {
        fr: 'Laquelle de ces difficultés n’est pas une contrainte naturelle ?',
        es: '¿Cuál de estas dificultades no es una limitación natural?',
      },
      options: [
        { id: 'froid', text: { fr: 'le grand froid', es: 'el frío intenso' } },
        {
          id: 'loyer',
          text: { fr: 'un loyer trop cher', es: 'un alquiler demasiado caro' },
        },
        {
          id: 'pente',
          text: { fr: 'une pente raide', es: 'una pendiente empinada' },
        },
        { id: 'secheresse', text: { fr: 'la sécheresse', es: 'la sequía' } },
      ],
      answer: 'loyer',
      explanation: {
        fr: 'Le loyer est fixé par des humains. Le froid, la pente et la sécheresse viennent de la nature : ce sont des contraintes naturelles.',
        es: 'El alquiler lo fijan los seres humanos. El frío, la pendiente y la sequía vienen de la naturaleza: son limitaciones naturales.',
      },
    },
    {
      id: 'quiz-groenland',
      kind: 'truefalse',
      prompt: {
        fr: 'Au Groenland, la plupart des habitants vivent sur les côtes.',
        es: 'En Groenlandia, la mayoría de los habitantes vive en las costas.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai. L’intérieur de l’île est couvert d’une épaisse couche de glace. Les villes et les villages sont au bord de la mer.',
        es: 'Verdadero. El interior de la isla está cubierto por una gruesa capa de hielo. Las ciudades y los pueblos están a orillas del mar.',
      },
    },
    {
      id: 'quiz-foret',
      kind: 'choice',
      prompt: {
        fr: 'Où se trouve la plus grande forêt tropicale du monde ?',
        es: '¿Dónde está la selva tropical más grande del mundo?',
      },
      options: [
        {
          id: 'afrique-nord',
          text: { fr: 'au nord de l’Afrique', es: 'en el norte de África' },
        },
        {
          id: 'amerique-sud',
          text: { fr: 'en Amérique du Sud', es: 'en América del Sur' },
        },
        { id: 'europe', text: { fr: 'en Europe', es: 'en Europa' } },
        {
          id: 'pole',
          text: { fr: 'près du pôle Nord', es: 'cerca del polo norte' },
        },
      ],
      answer: 'amerique-sud',
      explanation: {
        fr: 'C’est l’Amazonie, en Amérique du Sud. Le nord de l’Afrique, c’est le Sahara, un désert chaud.',
        es: 'Es la Amazonia, en América del Sur. En el norte de África está el Sahara, un desierto cálido.',
      },
    },
    {
      id: 'quiz-adaptations',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque façon de s’adapter à l’espace où on la trouve.',
        es: 'Une cada forma de adaptarse con el espacio donde se encuentra.',
      },
      pairs: [
        {
          id: 'oasis',
          left: { fr: 'une oasis', es: 'un oasis' },
          right: { fr: 'un désert chaud', es: 'un desierto cálido' },
        },
        {
          id: 'motoneige',
          left: { fr: 'une motoneige', es: 'una moto de nieve' },
          right: { fr: 'un désert froid', es: 'un desierto frío' },
        },
        {
          id: 'terrasses',
          left: { fr: 'des terrasses', es: 'terrazas' },
          right: { fr: 'la haute montagne', es: 'la alta montaña' },
        },
        {
          id: 'pirogue',
          left: { fr: 'une pirogue', es: 'una canoa' },
          right: { fr: 'la forêt tropicale', es: 'la selva tropical' },
        },
        {
          id: 'digue',
          left: { fr: 'une digue', es: 'un dique' },
          right: { fr: 'une côte basse', es: 'una costa baja' },
        },
      ],
      explanation: {
        fr: 'L’oasis répond à la sécheresse, la motoneige au froid, les terrasses à la pente. La pirogue remplace les routes en forêt, la digue retient la mer.',
        es: 'El oasis responde a la sequía, la moto de nieve al frío y las terrazas a la pendiente. La canoa reemplaza las carreteras en la selva, y el dique contiene el mar.',
      },
    },
    {
      id: 'quiz-mer',
      kind: 'cloze',
      prompt: {
        fr: 'Complète la phrase.',
        es: 'Completa la frase.',
      },
      text: {
        fr: 'Avec le réchauffement climatique, le niveau de la mer {1}. Les côtes {2} sont les plus menacées par la {3}.',
        es: 'Con el calentamiento global, el nivel del mar {1}. Las costas {2} son las más amenazadas por la {3}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'baisse', es: 'baja' },
            { fr: 'monte', es: 'sube' },
            { fr: 'ne change pas', es: 'no cambia' },
          ],
          answer: 1,
        },
        {
          id: '2',
          options: [
            { fr: 'basses', es: 'bajas' },
            { fr: 'hautes', es: 'altas' },
            { fr: 'rocheuses', es: 'rocosas' },
          ],
          answer: 0,
        },
        {
          id: '3',
          options: [
            { fr: 'sécheresse', es: 'sequía' },
            { fr: 'neige', es: 'nieve' },
            { fr: 'submersion marine', es: 'inundación marina' },
          ],
          answer: 2,
        },
      ],
      explanation: {
        fr: 'La glace fond et l’eau des océans se dilate : la mer monte. Les côtes basses sont les premières envahies, pendant les tempêtes et les grandes marées.',
        es: 'El hielo se derrite y el agua de los océanos se dilata: el mar sube. Las costas bajas son las primeras invadidas, durante las tormentas y las mareas muy altas.',
      },
    },
    {
      id: 'quiz-glaciers',
      kind: 'choice',
      prompt: {
        fr: 'Pourquoi la fonte des glaciers inquiète-t-elle les habitants de La Paz et d’El Alto ?',
        es: '¿Por qué el deshielo de los glaciares preocupa a los habitantes de La Paz y El Alto?',
      },
      options: [
        {
          id: 'mer',
          text: {
            fr: 'Les glaciers protègent leurs villes de la mer.',
            es: 'Los glaciares protegen sus ciudades del mar.',
          },
        },
        {
          id: 'eau',
          text: {
            fr: 'Les glaciers leur fournissent une partie de leur eau, surtout en saison sèche.',
            es: 'Los glaciares les dan parte de su agua, sobre todo en la estación seca.',
          },
        },
        {
          id: 'maisons',
          text: {
            fr: 'Ils construisent leurs maisons avec de la glace.',
            es: 'Construyen sus casas con hielo.',
          },
        },
      ],
      answer: 'eau',
      explanation: {
        fr: 'L’eau de fonte des glaciers alimente les deux villes, surtout quand il ne pleut pas. Un glacier qui disparaît, c’est une réserve d’eau en moins.',
        es: 'El agua de deshielo de los glaciares abastece a las dos ciudades, sobre todo cuando no llueve. Un glaciar que desaparece es una reserva de agua menos.',
      },
    },
    {
      id: 'quiz-densite',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Une île de 30 km² compte 9 000 habitants. Quelle est sa densité, en habitants par km² ?',
        es: 'Una isla de 30 km² tiene 9 000 habitantes. ¿Cuál es su densidad, en habitantes por km²?',
      },
      answers: ['300'],
      suffix: { fr: 'hab./km²', es: 'hab./km²' },
      explanation: {
        fr: '9 000 ÷ 30 = 300. Il y a en moyenne 300 habitants par kilomètre carré.',
        es: '9 000 ÷ 30 = 300. Hay en promedio 300 habitantes por kilómetro cuadrado.',
      },
    },
    {
      id: 'quiz-moyens',
      kind: 'truefalse',
      prompt: {
        fr: 'Tous les pays ont les mêmes moyens pour se protéger de la mer qui monte.',
        es: 'Todos los países tienen los mismos recursos para protegerse del mar que sube.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. Les Pays-Bas, pays riche, construisent des digues depuis des siècles. Les Tuvalu, petit pays aux ressources limitées, ont beaucoup moins de moyens.',
        es: 'Falso. Los Países Bajos, un país rico, construyen diques desde hace siglos. Tuvalu, un país pequeño con recursos limitados, tiene muchos menos medios.',
      },
    },
  ],
  flashcards: [
    {
      id: 'contrainte-naturelle',
      front: {
        fr: 'Qu’est-ce qu’une contrainte naturelle ?',
        es: '¿Qué es una limitación natural?',
      },
      back: {
        fr: 'Ce qui, dans la nature, rend la vie difficile : sécheresse, froid, pente, altitude, mer qui monte.',
        es: 'Lo que, en la naturaleza, hace difícil la vida: sequía, frío, pendiente, altitud, mar que sube.',
      },
    },
    {
      id: 'deux-deserts',
      front: {
        fr: 'Cite un désert chaud et un désert froid.',
        es: 'Nombra un desierto cálido y un desierto frío.',
      },
      back: {
        fr: 'Chaud : le Sahara. Froid : le Groenland ou l’Antarctique.',
        es: 'Cálido: el Sahara. Frío: Groenlandia o la Antártida.',
      },
    },
    {
      id: 'oasis',
      front: {
        fr: 'Qu’est-ce qu’une oasis ?',
        es: '¿Qué es un oasis?',
      },
      back: {
        fr: 'Un lieu du désert où l’on trouve de l’eau, donc des cultures et des habitants.',
        es: 'Un lugar del desierto donde hay agua y, por eso, cultivos y habitantes.',
      },
    },
    {
      id: 'densite',
      front: {
        fr: 'Comment calcule-t-on une densité ?',
        es: '¿Cómo se calcula una densidad?',
      },
      back: {
        fr: 'On divise le nombre d’habitants par la superficie en km².',
        es: 'Se divide el número de habitantes entre la superficie en km².',
      },
    },
    {
      id: 'terrasses',
      front: {
        fr: 'À quoi servent les terrasses en montagne ?',
        es: '¿Para qué sirven las terrazas en la montaña?',
      },
      back: {
        fr: 'À cultiver sur une pente sans que la terre glisse.',
        es: 'Para cultivar en una pendiente sin que la tierra se deslice.',
      },
    },
    {
      id: 'amazonie',
      front: {
        fr: 'Comment se déplace-t-on souvent en Amazonie ?',
        es: '¿Cómo se desplaza a menudo la gente en la Amazonia?',
      },
      back: {
        fr: 'En bateau ou en pirogue, sur les fleuves.',
        es: 'En barco o en canoa, por los ríos.',
      },
    },
    {
      id: 'submersion',
      front: {
        fr: 'Qu’est-ce qu’une submersion marine ?',
        es: '¿Qué es una inundación marina?',
      },
      back: {
        fr: 'La mer qui envahit des terres basses, pendant une tempête ou une grande marée.',
        es: 'El mar que invade tierras bajas, durante una tormenta o una marea muy alta.',
      },
    },
  ],
}
