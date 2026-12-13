import type { Lesson } from '@/lib/content/schema'

export const CM2_HISTOIRE_GEO_MIEUX_HABITER: Lesson = {
  slug: 'mieux-habiter',
  title: {
    fr: 'Imaginer un quartier plus vert, plus propre et plus sobre',
    es: 'Imaginar un barrio más verde, más limpio y que gaste menos',
  },
  summary: {
    fr: 'Tu regardes ce que la nature apporte à une ville, où vont les déchets et comment un écoquartier dépense moins d’énergie et d’eau. Puis tu cherches ce qui peut changer près de chez toi.',
    es: 'Observas lo que la naturaleza le da a una ciudad, adónde va la basura y cómo un ecobarrio gasta menos energía y agua. Luego buscas lo que puede cambiar cerca de tu casa.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais dire ce que la nature apporte aux habitants d’une ville.',
      es: 'Sé decir lo que la naturaleza les da a los habitantes de una ciudad.',
    },
    {
      fr: 'Je sais expliquer la différence entre trier, recycler et jeter moins.',
      es: 'Sé explicar la diferencia entre separar, reciclar y botar menos.',
    },
    {
      fr: 'Je sais décrire un écoquartier.',
      es: 'Sé describir un ecobarrio.',
    },
    {
      fr: 'Je sais citer des gestes et des décisions qui économisent l’énergie et l’eau.',
      es: 'Sé citar acciones y decisiones que ahorran energía y agua.',
    },
  ],
  programme: ['cycle3-2023'],
  sections: [
    {
      id: 'nature-en-ville',
      title: {
        fr: 'Plus de nature dans la ville',
        es: 'Más naturaleza en la ciudad',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Un après-midi de grande chaleur, traverse un parking goudronné, puis assieds-toi sous les arbres d'une place. La différence se sent sur la peau. Le bitume garde la chaleur du soleil. Les arbres font de l'ombre, et leurs feuilles rafraîchissent l'air en rejetant de la vapeur d'eau.\n\nEn France, environ quatre habitants sur cinq vivent en ville. Y faire plus de place à la nature change leur vie de tous les jours.",
            es: 'Una tarde de mucho calor, cruza un estacionamiento asfaltado y luego siéntate bajo los árboles de una plaza. La diferencia se siente en la piel. El asfalto guarda el calor del sol. Los árboles dan sombra, y sus hojas refrescan el aire al soltar vapor de agua.\n\nEn Francia, más o menos cuatro de cada cinco habitantes viven en una ciudad. Darle más espacio a la naturaleza cambia su vida de todos los días.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Ce que la nature apporte en ville',
            es: 'Lo que la naturaleza le da a la ciudad',
          },
          headers: [
            {
              fr: 'Ce que l’on plante ou protège',
              es: 'Lo que se siembra o se protege',
            },
            { fr: 'Ce que cela apporte', es: 'Lo que eso aporta' },
          ],
          rows: [
            [
              {
                fr: 'Des arbres le long des rues',
                es: 'Árboles a lo largo de las calles',
              },
              {
                fr: 'De l’ombre et un air plus frais en été',
                es: 'Sombra y un aire más fresco en verano',
              },
            ],
            [
              {
                fr: 'Un sol en terre ou en herbe',
                es: 'Un suelo de tierra o de pasto',
              },
              {
                fr: 'La pluie s’infiltre au lieu de ruisseler : moins d’inondations',
                es: 'La lluvia se infiltra en vez de correr: menos inundaciones',
              },
            ],
            [
              {
                fr: 'Des haies, des mares, des prairies fleuries',
                es: 'Setos, charcas, praderas con flores',
              },
              {
                fr: 'Un abri et de la nourriture pour les oiseaux et les insectes',
                es: 'Refugio y alimento para las aves y los insectos',
              },
            ],
            [
              {
                fr: 'Un parc ou un jardin partagé',
                es: 'Un parque o una huerta compartida',
              },
              {
                fr: 'Un lieu pour jouer, se reposer, se rencontrer, cultiver',
                es: 'Un lugar para jugar, descansar, encontrarse, cultivar',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: "Les plantes et les animaux qui vivent dans un lieu forment sa **biodiversité**. Pour qu'ils circulent d'un espace vert à l'autre, des villes relient les parcs, les berges et les jardins par des bandes plantées. C'est une **trame verte**.",
            es: 'Las plantas y los animales que viven en un lugar forman su **biodiversidad** (*biodiversité*). Para que circulen de un espacio verde a otro, algunas ciudades unen los parques, las orillas de los ríos y los jardines con franjas sembradas. Es un **corredor verde** (*trame verte*).',
          },
        },
        {
          kind: 'callout',
          tone: 'exemple',
          title: {
            fr: 'À Paris et à San José',
            es: 'En París y en San José',
          },
          body: {
            fr: 'À Paris, des cours d’école goudronnées sont transformées : une partie du bitume est enlevée et des arbres sont plantés.\n\nÀ San José, au Costa Rica, des **corridors biologiques** suivent des rivières comme le río Torres et le río María Aguilar. Ils relient les espaces verts de la ville.',
            es: 'En París se transforman patios de escuela asfaltados: se quita una parte del asfalto y se siembran árboles.\n\nEn San José (Costa Rica), unos **corredores biológicos** siguen ríos como el río Torres y el río María Aguilar. Unen los espacios verdes de la ciudad.',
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
            fr: 'La plupart des habitants de France vivent dans ces villes ou autour d’elles. C’est là que la place de la nature se discute le plus.',
            es: 'La mayoría de los habitantes de Francia viven en estas ciudades o alrededor de ellas. Allí es donde más se discute el lugar de la naturaleza.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-orage',
            kind: 'choice',
            prompt: {
              fr: 'Pendant un gros orage, quel sol limite le plus les inondations ?',
              es: 'Durante una tormenta fuerte, ¿qué suelo limita más las inundaciones?',
            },
            options: [
              {
                id: 'terre',
                text: {
                  fr: 'Un sol en terre planté d’herbe et d’arbres',
                  es: 'Un suelo de tierra con pasto y árboles',
                },
              },
              {
                id: 'parking',
                text: {
                  fr: 'Un parking goudronné',
                  es: 'Un estacionamiento asfaltado',
                },
              },
              {
                id: 'beton',
                text: {
                  fr: 'Une cour en béton',
                  es: 'Un patio de concreto',
                },
              },
            ],
            answer: 'terre',
            hint: {
              fr: 'Dans quel sol l’eau peut-elle entrer ?',
              es: '¿En qué suelo puede entrar el agua?',
            },
            explanation: {
              fr: 'La terre laisse l’eau s’infiltrer et les racines la retiennent. Sur le bitume ou le béton, l’eau ruisselle d’un coup vers les rues et les égouts.',
              es: 'La tierra deja que el agua se infiltre y las raíces la retienen. Sobre el asfalto o el concreto, el agua corre de golpe hacia las calles y las alcantarillas.',
            },
          },
        },
      ],
    },
    {
      id: 'trier-recycler',
      title: {
        fr: 'Trier, recycler, et d’abord jeter moins',
        es: 'Separar, reciclar y, primero, botar menos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "En France, chaque habitant jette plus de 500 kilos de déchets de la maison par an. Cela fait plus d'un kilo par jour. Ce nombre varie selon les années et les communes.\n\nUn **déchet** est ce qu'on jette parce qu'on n'en a plus l'usage. **Trier**, c'est séparer les déchets selon leur matière. **Recycler**, c'est utiliser la matière d'un déchet pour fabriquer un nouvel objet.",
            es: 'En Francia, cada habitante bota más de 500 kilos de basura de la casa por año. Es más de un kilo por día. Ese número varía según los años y los municipios.\n\nUn **desecho** (*déchet*) es lo que se bota porque ya no se usa. **Separar** (*trier*) es clasificar los desechos según su material. **Reciclar** (*recycler*) es usar el material de un desecho para fabricar un objeto nuevo.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'La deuxième vie d’une bouteille en verre',
            es: 'La segunda vida de una botella de vidrio',
          },
          steps: [
            {
              text: {
                fr: 'Tu déposes la bouteille vide dans le conteneur à verre.',
                es: 'Dejas la botella vacía en el contenedor de vidrio.',
              },
            },
            {
              text: {
                fr: 'Un camion emporte le verre collecté vers une usine.',
                es: 'Un camión lleva el vidrio recogido a una fábrica.',
              },
            },
            {
              text: {
                fr: 'Le verre est trié, nettoyé, puis broyé en petits morceaux.',
                es: 'El vidrio se separa, se limpia y luego se tritura en pedacitos.',
              },
            },
            {
              text: {
                fr: 'Ces morceaux sont fondus dans un four à très haute température.',
                es: 'Esos pedacitos se funden en un horno a muy alta temperatura.',
              },
            },
            {
              text: {
                fr: 'Le verre fondu est moulé : une nouvelle bouteille sort de l’usine. Le verre peut refaire ce chemin un très grand nombre de fois.',
                es: 'El vidrio fundido se moldea: una botella nueva sale de la fábrica. El vidrio puede volver a hacer este camino muchísimas veces.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Trier ne suffit pas',
            es: 'Separar no alcanza',
          },
          body: {
            fr: 'Recycler demande des camions, de l’eau et de l’énergie. On dépense moins en produisant moins de déchets : réparer un objet, le donner, choisir un produit sans emballage, remplir une gourde.\n\nLes épluchures et les restes de repas peuvent devenir du **compost**, une terre riche pour le jardin.',
            es: 'Reciclar necesita camiones, agua y energía. Se gasta menos produciendo menos desechos: reparar un objeto, regalarlo, elegir un producto sin envoltorio, rellenar una botella reutilizable.\n\nLas cáscaras y los restos de comida pueden convertirse en **compost**, una tierra rica para el jardín.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Ouvre la poubelle d’une famille',
            es: 'Abre el basurero de una familia',
          },
          lab: {
            id: 'bar-chart',
            title: {
              fr: 'La poubelle d’une famille en une semaine (exemple inventé)',
              es: 'La basura de una familia en una semana (ejemplo inventado)',
            },
            unit: 'kg',
            data: [
              {
                label: {
                  fr: 'Restes de repas et épluchures',
                  es: 'Restos de comida y cáscaras',
                },
                value: 4,
              },
              {
                label: {
                  fr: 'Emballages (plastique, carton, métal)',
                  es: 'Envases (plástico, cartón, metal)',
                },
                value: 3,
              },
              { label: { fr: 'Verre', es: 'Vidrio' }, value: 2 },
              { label: { fr: 'Papier', es: 'Papel' }, value: 1 },
              {
                label: { fr: 'Autres déchets', es: 'Otros desechos' },
                value: 2,
              },
            ],
          },
          caption: {
            fr: 'La poubelle pèse 12 kg en tout. Quelle part pourrait aller au compost ? Quelle part pourrait être recyclée ?',
            es: 'La basura pesa 12 kg en total. ¿Qué parte podría ir al compost? ¿Qué parte podría reciclarse?',
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Les règles changent d’une commune à l’autre',
            es: 'Las reglas cambian de un municipio a otro',
          },
          body: {
            fr: 'Les règles de tri et les couleurs des bacs ne sont pas les mêmes partout, en France comme ailleurs. Lis les consignes affichées sur les bacs de ton quartier.',
            es: 'Las reglas para separar y los colores de los basureros no son iguales en todas partes, ni en Francia ni en otros países. Lee las indicaciones que aparecen en los basureros de tu barrio.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-recycler',
            kind: 'choice',
            prompt: {
              fr: 'Que veut dire « recycler » ?',
              es: '¿Qué quiere decir «recycler» (reciclar)?',
            },
            options: [
              {
                id: 'matiere',
                text: {
                  fr: 'Utiliser la matière d’un déchet pour fabriquer un nouvel objet.',
                  es: 'Usar el material de un desecho para fabricar un objeto nuevo.',
                },
              },
              {
                id: 'trier',
                text: {
                  fr: 'Mettre chaque déchet dans le bon bac.',
                  es: 'Poner cada desecho en el basurero correcto.',
                },
              },
              {
                id: 'bruler',
                text: {
                  fr: 'Brûler les déchets pour s’en débarrasser.',
                  es: 'Quemar los desechos para deshacerse de ellos.',
                },
              },
            ],
            answer: 'matiere',
            hint: {
              fr: 'Pense à la bouteille en verre : que devient-elle à la fin ?',
              es: 'Piensa en la botella de vidrio: ¿en qué se convierte al final?',
            },
            explanation: {
              fr: 'Recycler, c’est refaire un objet avec la matière d’un déchet. Mettre le déchet dans le bon bac, c’est trier : le tri vient avant et rend le recyclage possible.',
              es: 'Reciclar es volver a hacer un objeto con el material de un desecho. Poner el desecho en el basurero correcto es separar: eso viene antes y hace posible el reciclaje.',
            },
          },
        },
      ],
    },
    {
      id: 'ecoquartier',
      title: {
        fr: 'Habiter un écoquartier',
        es: 'Vivir en un ecobarrio',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Un **écoquartier** est un quartier pensé dès le départ pour dépenser peu d'énergie et peu d'eau. Il laisse de la place à la nature et rend la voiture moins nécessaire.\n\nOn y trouve des logements, une école, des commerces et des arrêts de bus ou de tramway à quelques minutes à pied.",
            es: 'Un **ecobarrio** (*écoquartier*) es un barrio pensado desde el principio para gastar poca energía y poca agua. Le deja espacio a la naturaleza y hace menos necesario el carro.\n\nAllí hay viviendas, una escuela, comercios y paradas de bus o de tranvía a pocos minutos a pie.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Un quartier construit sans y penser et un écoquartier',
            es: 'Un barrio construido sin pensarlo y un ecobarrio',
          },
          headers: [
            { fr: 'Pour…', es: 'Para…' },
            {
              fr: 'Quartier construit sans y penser',
              es: 'Barrio construido sin pensarlo',
            },
            { fr: 'Écoquartier', es: 'Ecobarrio' },
          ],
          rows: [
            [
              { fr: 'se chauffer', es: 'calentar las casas' },
              {
                fr: 'Des bâtiments mal isolés perdent leur chaleur.',
                es: 'Los edificios mal aislados pierden su calor.',
              },
              {
                fr: 'Des murs, des toits et des fenêtres bien isolés ; des panneaux solaires.',
                es: 'Paredes, techos y ventanas bien aislados; paneles solares.',
              },
            ],
            [
              { fr: 'se déplacer', es: 'desplazarse' },
              {
                fr: 'La voiture sert à presque tout.',
                es: 'El carro sirve para casi todo.',
              },
              {
                fr: 'On marche, on pédale, on prend le tramway.',
                es: 'Se camina, se pedalea, se toma el tranvía.',
              },
            ],
            [
              { fr: 'la pluie', es: 'la lluvia' },
              {
                fr: 'L’eau ruisselle sur le bitume.',
                es: 'El agua corre sobre el asfalto.',
              },
              {
                fr: 'L’eau s’infiltre dans le sol ou est récupérée pour arroser.',
                es: 'El agua se infiltra en el suelo o se recoge para regar.',
              },
            ],
            [
              { fr: 'les voisins', es: 'los vecinos' },
              {
                fr: 'Il y a peu de lieux communs.',
                es: 'Hay pocos lugares comunes.',
              },
              {
                fr: 'Jardins, compost et aires de jeux se partagent.',
                es: 'Se comparten huertas, compost y áreas de juego.',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: { fr: 'Deux exemples', es: 'Dos ejemplos' },
          body: {
            fr: 'À Grenoble, l’écoquartier de Bonne a été construit sur le terrain d’une ancienne caserne militaire. À Fribourg-en-Brisgau, en Allemagne, le quartier Vauban est connu pour ses rues presque sans voitures.\n\nEn France, l’État donne un label « ÉcoQuartier » aux projets qui respectent une liste d’engagements.',
            es: 'En Grenoble, el ecobarrio de Bonne se construyó en el terreno de un antiguo cuartel militar. En Friburgo de Brisgovia (Alemania), el barrio Vauban es conocido por sus calles casi sin carros.\n\nEn Francia, el Estado da un sello «ÉcoQuartier» a los proyectos que respetan una lista de compromisos.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-isolation',
            kind: 'choice',
            prompt: {
              fr: 'Pourquoi isole-t-on bien les bâtiments d’un écoquartier ?',
              es: '¿Por qué se aíslan bien los edificios de un ecobarrio?',
            },
            options: [
              {
                id: 'energie',
                text: {
                  fr: 'Pour dépenser moins d’énergie à chauffer en hiver et à rafraîchir en été.',
                  es: 'Para gastar menos energía en calentar en invierno y en refrescar en verano.',
                },
              },
              {
                id: 'electricite',
                text: {
                  fr: 'Pour produire de l’électricité.',
                  es: 'Para producir electricidad.',
                },
              },
              {
                id: 'pluie',
                text: {
                  fr: 'Pour récupérer l’eau de pluie.',
                  es: 'Para recoger el agua de lluvia.',
                },
              },
            ],
            answer: 'energie',
            hint: {
              fr: 'Un bâtiment isolé ressemble à une bouteille isotherme, qui garde la boisson chaude ou froide.',
              es: 'Un edificio aislado se parece a un termo que mantiene la bebida caliente o fría.',
            },
            explanation: {
              fr: 'L’isolation empêche la chaleur de sortir en hiver et d’entrer en été. Ce sont les panneaux solaires qui produisent de l’électricité, et les cuves qui récupèrent la pluie.',
              es: 'El aislamiento impide que el calor salga en invierno y entre en verano. Los paneles solares son los que producen electricidad, y los tanques los que recogen la lluvia.',
            },
          },
        },
      ],
    },
    {
      id: 'energie-et-eau',
      title: {
        fr: 'Dépenser moins d’énergie et moins d’eau',
        es: 'Gastar menos energía y menos agua',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Un quartier **sobre** utilise ce dont il a besoin, sans gaspiller. À la maison, l'énergie sert surtout à chauffer ou à rafraîchir les pièces, à chauffer l'eau, à cuisiner et à faire marcher les appareils.\n\nL'eau du robinet a été pompée, nettoyée et transportée jusqu'à toi. En France, chaque personne en utilise environ 150 litres par jour à la maison.",
            es: 'Un barrio **sobrio** (*sobre*) usa lo que necesita, sin desperdiciar. En la casa, la energía sirve sobre todo para calentar o refrescar los cuartos, calentar el agua, cocinar y hacer funcionar los aparatos.\n\nEl agua de la llave fue bombeada, limpiada y transportada hasta ti. En Francia, cada persona usa unos 150 litros por día en la casa.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Combien d’eau pour… ? (ordres de grandeur)',
            es: '¿Cuánta agua para…? (órdenes de magnitud)',
          },
          visual: {
            kind: 'bars',
            unit: 'L',
            data: [
              {
                label: { fr: 'Chasse d’eau', es: 'Descarga del inodoro' },
                value: 6,
              },
              {
                label: { fr: 'Lave-vaisselle', es: 'Lavaplatos' },
                value: 12,
              },
              { label: { fr: 'Lave-linge', es: 'Lavadora' }, value: 50 },
              {
                label: { fr: 'Douche de 5 minutes', es: 'Ducha de 5 minutos' },
                value: 60,
              },
              { label: { fr: 'Bain', es: 'Baño en tina' }, value: 150 },
            ],
          },
          caption: {
            fr: 'Ces nombres dépendent des appareils et des habitudes. Ils donnent une idée des écarts.',
            es: 'Estos números dependen de los aparatos y de las costumbres. Dan una idea de las diferencias.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Suis le chemin de l’énergie',
            es: 'Sigue el camino de la energía',
          },
          lab: { id: 'energy-chain' },
          caption: {
            fr: 'Chaque appareil reçoit son énergie d’une source. Suis ce chemin, puis demande-toi à quel endroit on peut en dépenser moins.',
            es: 'Cada aparato recibe su energía de una fuente. Sigue ese camino y luego pregúntate en qué punto se puede gastar menos.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'Éteindre la lumière et les appareils qu’on n’utilise pas.',
              es: 'Apagar la luz y los aparatos que no se usan.',
            },
            {
              fr: 'Mettre un pull avant de monter le chauffage ; fermer les volets quand il fait très chaud.',
              es: 'Ponerse un suéter antes de subir la calefacción; cerrar las persianas cuando hace mucho calor.',
            },
            {
              fr: 'Prendre une douche courte plutôt qu’un bain.',
              es: 'Darse una ducha corta en vez de un baño en tina.',
            },
            {
              fr: 'Réparer un robinet qui goutte et arroser avec l’eau de pluie.',
              es: 'Reparar una llave que gotea y regar con agua de lluvia.',
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-douche-bain',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Une douche de 5 minutes utilise environ 60 litres, un bain environ 150 litres. Combien de litres économise-t-on en choisissant la douche ?',
              es: 'Una ducha de 5 minutos usa unos 60 litros; un baño en tina, unos 150 litros. ¿Cuántos litros se ahorran al elegir la ducha?',
            },
            answers: ['90'],
            suffix: 'L',
            hint: {
              fr: 'Cherche l’écart entre les deux quantités.',
              es: 'Busca la diferencia entre las dos cantidades.',
            },
            explanation: {
              fr: '150 − 60 = 90. La douche économise environ 90 litres, soit quinze chasses d’eau de 6 litres.',
              es: '150 − 60 = 90. La ducha ahorra unos 90 litros, es decir, quince descargas de inodoro de 6 litros.',
            },
          },
        },
      ],
    },
    {
      id: 'agir-ensemble',
      title: {
        fr: 'Qui décide, et ce que tu peux faire',
        es: 'Quién decide y lo que puedes hacer',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Planter des arbres dans une rue, ouvrir une piste cyclable, installer des bacs à compost : ces choix se font à plusieurs. En France, le maire et le **conseil municipal** décident pour la commune. Les habitants donnent leur avis dans des réunions publiques.\n\nCes choix cherchent un **développement durable** : répondre aux besoins d'aujourd'hui sans empêcher les enfants de demain de répondre aux leurs.",
            es: 'Sembrar árboles en una calle, abrir una ciclovía, instalar composteras: esas decisiones se toman entre varios. En Francia, el alcalde y el *conseil municipal* (**concejo municipal**) deciden por el municipio. Los habitantes dan su opinión en reuniones públicas.\n\nEsas decisiones buscan un **desarrollo sostenible** (*développement durable*): responder a las necesidades de hoy sin impedir que los niños de mañana respondan a las suyas.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'À chacun son rôle',
            es: 'Cada quien tiene su papel',
          },
          headers: [
            { fr: 'Qui ?', es: '¿Quién?' },
            { fr: 'Ce qu’il peut faire', es: 'Lo que puede hacer' },
          ],
          rows: [
            [
              {
                fr: 'La commune, seule ou avec ses voisines',
                es: 'El municipio, solo o con sus vecinos',
              },
              {
                fr: 'Créer un parc, organiser la collecte des déchets, tracer des pistes cyclables',
                es: 'Crear un parque, organizar la recolección de la basura, trazar ciclovías',
              },
            ],
            [
              { fr: 'Les habitants', es: 'Los habitantes' },
              {
                fr: 'Donner leur avis, trier, composter, jardiner ensemble',
                es: 'Dar su opinión, separar, compostar, cultivar juntos',
              },
            ],
            [
              { fr: 'Les associations', es: 'Las asociaciones' },
              {
                fr: 'Organiser le nettoyage d’une rivière ou un atelier de réparation',
                es: 'Organizar la limpieza de un río o un taller de reparación',
              },
            ],
            [
              { fr: 'Les entreprises', es: 'Las empresas' },
              {
                fr: 'Construire des bâtiments isolés, recycler les matières',
                es: 'Construir edificios aislados, reciclar los materiales',
              },
            ],
            [
              { fr: 'Toi', es: 'Tú' },
              {
                fr: 'Marcher ou pédaler pour les petits trajets, fermer le robinet, proposer une idée',
                es: 'Caminar o pedalear en los trayectos cortos, cerrar la llave, proponer una idea',
              },
            ],
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-developpement-durable',
            kind: 'choice',
            prompt: {
              fr: 'Que cherche le développement durable ?',
              es: '¿Qué busca el desarrollo sostenible?',
            },
            options: [
              {
                id: 'besoins',
                text: {
                  fr: 'Répondre aux besoins d’aujourd’hui sans empêcher les générations suivantes de répondre aux leurs.',
                  es: 'Responder a las necesidades de hoy sin impedir que las generaciones siguientes respondan a las suyas.',
                },
              },
              {
                id: 'objets',
                text: {
                  fr: 'Fabriquer des objets qui durent le plus longtemps possible.',
                  es: 'Fabricar objetos que duren el mayor tiempo posible.',
                },
              },
              {
                id: 'arreter',
                text: {
                  fr: 'Arrêter de construire des logements.',
                  es: 'Dejar de construir viviendas.',
                },
              },
            ],
            answer: 'besoins',
            hint: {
              fr: 'Le mot « durable » parle ici du temps : aujourd’hui et demain.',
              es: 'La palabra «durable» habla aquí del tiempo: hoy y mañana.',
            },
            explanation: {
              fr: 'Le développement durable pense aux habitants d’aujourd’hui et à ceux de demain. On continue à construire et à fabriquer, mais en ménageant l’eau, l’énergie, les sols et le vivant.',
              es: 'El desarrollo sostenible piensa en los habitantes de hoy y en los de mañana. Se sigue construyendo y fabricando, pero cuidando el agua, la energía, los suelos y los seres vivos.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'En ville, les arbres et les sols en terre apportent de l’ombre, de la fraîcheur, moins d’inondations et un abri pour la **biodiversité**.',
      es: 'En la ciudad, los árboles y los suelos de tierra dan sombra, frescura, menos inundaciones y un refugio para la **biodiversidad**.',
    },
    {
      fr: '**Trier**, c’est séparer les déchets ; **recycler**, c’est refaire un objet avec leur matière. Jeter moins reste le plus économe.',
      es: '**Separar** es clasificar los desechos; **reciclar** es volver a hacer un objeto con su material. Botar menos sigue siendo lo que más ahorra.',
    },
    {
      fr: 'Un **écoquartier** a des bâtiments bien isolés, de la nature, des transports proches et des espaces partagés.',
      es: 'Un **ecobarrio** tiene edificios bien aislados, naturaleza, transporte cercano y espacios compartidos.',
    },
    {
      fr: 'Un quartier **sobre** utilise l’énergie et l’eau sans les gaspiller.',
      es: 'Un barrio **sobrio** usa la energía y el agua sin desperdiciarlas.',
    },
    {
      fr: 'La commune, les habitants, les associations et les entreprises décident et agissent ensemble pour un **développement durable**.',
      es: 'El municipio, los habitantes, las asociaciones y las empresas deciden y actúan juntos por un **desarrollo sostenible**.',
    },
  ],
  terms: [
    {
      term: { fr: 'biodiversité', es: 'biodiversité (biodiversidad)' },
      definition: {
        fr: 'L’ensemble des plantes et des animaux qui vivent dans un lieu.',
        es: 'El conjunto de plantas y animales que viven en un lugar.',
      },
    },
    {
      term: { fr: 'trame verte', es: 'trame verte (corredor verde)' },
      definition: {
        fr: 'Des bandes plantées qui relient les espaces verts d’une ville.',
        es: 'Franjas sembradas que unen los espacios verdes de una ciudad.',
      },
    },
    {
      term: { fr: 'trier', es: 'trier (separar)' },
      definition: {
        fr: 'Séparer les déchets selon leur matière : verre, papier, emballages, restes de repas.',
        es: 'Clasificar los desechos según su material: vidrio, papel, envases, restos de comida.',
      },
    },
    {
      term: { fr: 'recycler', es: 'recycler (reciclar)' },
      definition: {
        fr: 'Utiliser la matière d’un déchet pour fabriquer un nouvel objet.',
        es: 'Usar el material de un desecho para fabricar un objeto nuevo.',
      },
    },
    {
      term: 'compost',
      definition: {
        fr: 'Une terre riche obtenue en laissant se décomposer des épluchures et des restes de repas.',
        es: 'Una tierra rica que se obtiene dejando descomponer cáscaras y restos de comida.',
      },
    },
    {
      term: { fr: 'écoquartier', es: 'écoquartier (ecobarrio)' },
      definition: {
        fr: 'Un quartier pensé pour dépenser peu d’énergie et d’eau, avec de la nature et peu de voitures.',
        es: 'Un barrio pensado para gastar poca energía y agua, con naturaleza y pocos carros.',
      },
    },
    {
      term: { fr: 'sobre', es: 'sobre (sobrio, que gasta poco)' },
      definition: {
        fr: 'Qui utilise ce dont il a besoin, sans gaspiller.',
        es: 'Que usa lo que necesita, sin desperdiciar.',
      },
    },
    {
      term: {
        fr: 'développement durable',
        es: 'développement durable (desarrollo sostenible)',
      },
      definition: {
        fr: 'Une façon de vivre et de construire qui répond aux besoins d’aujourd’hui sans abîmer l’avenir.',
        es: 'Una manera de vivir y de construir que responde a las necesidades de hoy sin dañar el futuro.',
      },
    },
  ],
  practice: [
    {
      id: 'ombre-des-arbres',
      kind: 'choice',
      prompt: {
        fr: 'Pourquoi fait-il plus frais sous les arbres d’une place que sur un parking goudronné ?',
        es: '¿Por qué hace más fresco bajo los árboles de una plaza que en un estacionamiento asfaltado?',
      },
      options: [
        {
          id: 'ombre',
          text: {
            fr: 'Les arbres font de l’ombre et leurs feuilles rejettent de la vapeur d’eau.',
            es: 'Los árboles dan sombra y sus hojas sueltan vapor de agua.',
          },
        },
        {
          id: 'pluie',
          text: {
            fr: 'Il pleut plus souvent sous les arbres.',
            es: 'Llueve más seguido bajo los árboles.',
          },
        },
        {
          id: 'bitume',
          text: {
            fr: 'Le bitume renvoie toute la chaleur vers le ciel.',
            es: 'El asfalto devuelve todo el calor hacia el cielo.',
          },
        },
      ],
      answer: 'ombre',
      hint: {
        fr: 'Relis le début de la leçon : que font les feuilles ?',
        es: 'Vuelve a leer el comienzo de la lección: ¿qué hacen las hojas?',
      },
      explanation: {
        fr: 'L’ombre arrête les rayons du soleil, et la vapeur d’eau rejetée par les feuilles rafraîchit l’air. Le bitume, lui, garde la chaleur et la rend lentement.',
        es: 'La sombra detiene los rayos del sol, y el vapor de agua que sueltan las hojas refresca el aire. El asfalto, en cambio, guarda el calor y lo devuelve despacio.',
      },
    },
    {
      id: 'ou-va-ce-dechet',
      kind: 'classify',
      prompt: {
        fr: 'D’après les règles de tri les plus courantes en France, où va chaque déchet ?',
        es: 'Según las reglas de separación más comunes en Francia, ¿adónde va cada desecho?',
      },
      categories: [
        { id: 'compost', label: 'Compost' },
        {
          id: 'verre',
          label: { fr: 'Conteneur à verre', es: 'Contenedor de vidrio' },
        },
        {
          id: 'emballages',
          label: { fr: 'Bac des emballages', es: 'Basurero de envases' },
        },
      ],
      items: [
        {
          id: 'banane',
          text: { fr: 'des épluchures de banane', es: 'cáscaras de banano' },
          category: 'compost',
        },
        {
          id: 'cafe',
          text: { fr: 'du marc de café', es: 'residuos de café molido' },
          category: 'compost',
        },
        {
          id: 'bocal',
          text: {
            fr: 'un bocal de confiture vide',
            es: 'un frasco de mermelada vacío',
          },
          category: 'verre',
        },
        {
          id: 'jus',
          text: {
            fr: 'une bouteille de jus en verre',
            es: 'una botella de jugo de vidrio',
          },
          category: 'verre',
        },
        {
          id: 'plastique',
          text: {
            fr: 'une bouteille en plastique',
            es: 'una botella de plástico',
          },
          category: 'emballages',
        },
        {
          id: 'carton',
          text: {
            fr: 'une boîte de céréales en carton',
            es: 'una caja de cereal de cartón',
          },
          category: 'emballages',
        },
        {
          id: 'canette',
          text: { fr: 'une canette en métal', es: 'una lata de metal' },
          category: 'emballages',
        },
      ],
      hint: {
        fr: 'Regarde la matière de chaque déchet : vient-il d’une plante, est-il en verre, ou a-t-il servi à emballer ?',
        es: 'Mira el material de cada desecho: ¿viene de una planta, es de vidrio o sirvió para envolver?',
      },
      explanation: {
        fr: 'Les épluchures et le marc de café se décomposent : ils vont au compost. Le bocal et la bouteille en verre vont au conteneur à verre. Le plastique, le carton et le métal des emballages vont dans le bac de tri.',
        es: 'Las cáscaras y los residuos de café se descomponen: van al compost. El frasco y la botella de vidrio van al contenedor de vidrio. El plástico, el cartón y el metal de los envases van al basurero de reciclaje.',
      },
    },
    {
      id: 'bouteille-en-verre',
      kind: 'order',
      prompt: {
        fr: 'Remets dans l’ordre la deuxième vie d’une bouteille en verre.',
        es: 'Ordena la segunda vida de una botella de vidrio.',
      },
      items: [
        {
          id: 'conteneur',
          text: {
            fr: 'La bouteille vide est déposée dans le conteneur à verre.',
            es: 'La botella vacía se deja en el contenedor de vidrio.',
          },
        },
        {
          id: 'camion',
          text: {
            fr: 'Un camion emporte le verre à l’usine.',
            es: 'Un camión lleva el vidrio a la fábrica.',
          },
        },
        {
          id: 'broyage',
          text: {
            fr: 'Le verre est nettoyé et broyé.',
            es: 'El vidrio se limpia y se tritura.',
          },
        },
        {
          id: 'four',
          text: {
            fr: 'Les morceaux fondent dans un four.',
            es: 'Los pedacitos se funden en un horno.',
          },
        },
        {
          id: 'moule',
          text: {
            fr: 'Le verre fondu est moulé en bouteille neuve.',
            es: 'El vidrio fundido se moldea en una botella nueva.',
          },
        },
      ],
      hint: {
        fr: 'Commence par ton geste à toi, et finis par l’objet neuf.',
        es: 'Empieza por lo que haces tú y termina por el objeto nuevo.',
      },
      explanation: {
        fr: 'Le verre est d’abord collecté, puis transporté, broyé, fondu et moulé. Sans le premier geste, le tri, rien de la suite n’est possible.',
        es: 'El vidrio primero se recoge y luego se transporta, se tritura, se funde y se moldea. Sin el primer paso, la separación, nada de lo demás es posible.',
      },
    },
    {
      id: 'mots-du-quartier',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque mot à sa définition.',
        es: 'Une cada palabra con su definición.',
      },
      pairs: [
        {
          id: 'trame',
          left: { fr: 'trame verte', es: 'trame verte (corredor verde)' },
          right: {
            fr: 'des bandes plantées qui relient les espaces verts',
            es: 'franjas sembradas que unen los espacios verdes',
          },
        },
        {
          id: 'compost',
          left: 'compost',
          right: {
            fr: 'une terre riche faite d’épluchures décomposées',
            es: 'una tierra rica hecha de cáscaras descompuestas',
          },
        },
        {
          id: 'isolation',
          left: { fr: 'isolation', es: 'isolation (aislamiento)' },
          right: {
            fr: 'ce qui garde la chaleur dedans en hiver',
            es: 'lo que mantiene el calor adentro en invierno',
          },
        },
        {
          id: 'biodiversite',
          left: { fr: 'biodiversité', es: 'biodiversité (biodiversidad)' },
          right: {
            fr: 'les plantes et les animaux d’un lieu',
            es: 'las plantas y los animales de un lugar',
          },
        },
      ],
      hint: {
        fr: 'Commence par les mots dont tu es sûr ; les autres se placeront ensuite.',
        es: 'Empieza por las palabras de las que estás seguro; las otras se acomodarán después.',
      },
      explanation: {
        fr: 'La trame verte relie, le compost nourrit la terre, l’isolation garde la chaleur et la biodiversité désigne le vivant d’un lieu.',
        es: 'El corredor verde une, el compost alimenta la tierra, el aislamiento guarda el calor y la biodiversidad designa a los seres vivos de un lugar.',
      },
    },
    {
      id: 'verre-recyclable',
      kind: 'truefalse',
      prompt: {
        fr: 'Une bouteille en verre peut être fondue et refaite en bouteille un très grand nombre de fois.',
        es: 'Una botella de vidrio puede fundirse y volver a hacerse botella muchísimas veces.',
      },
      answer: true,
      hint: {
        fr: 'Relis la dernière étape de la deuxième vie de la bouteille.',
        es: 'Vuelve a leer el último paso de la segunda vida de la botella.',
      },
      explanation: {
        fr: 'Vrai. Le verre fondu garde ses qualités : on peut le recycler encore et encore, à condition de le trier.',
        es: 'Verdadero. El vidrio fundido conserva sus cualidades: se puede reciclar una y otra vez, siempre que se separe.',
      },
    },
    {
      id: 'signes-d-un-ecoquartier',
      kind: 'multi',
      prompt: {
        fr: 'Qu’est-ce qui montre qu’un quartier est un écoquartier ?',
        es: '¿Qué muestra que un barrio es un ecobarrio?',
      },
      options: [
        {
          id: 'isoles',
          text: {
            fr: 'Des bâtiments bien isolés, avec des panneaux solaires.',
            es: 'Edificios bien aislados, con paneles solares.',
          },
        },
        {
          id: 'transports',
          text: {
            fr: 'Des pistes cyclables et un arrêt de tramway tout proche.',
            es: 'Ciclovías y una parada de tranvía muy cerca.',
          },
        },
        {
          id: 'jardins',
          text: {
            fr: 'Des jardins et un compost partagés entre voisins.',
            es: 'Huertas y un compost compartidos entre vecinos.',
          },
        },
        {
          id: 'parking',
          text: {
            fr: 'Un grand parking goudronné au pied de chaque immeuble.',
            es: 'Un gran estacionamiento asfaltado al pie de cada edificio.',
          },
        },
        {
          id: 'pelouse',
          text: {
            fr: 'Des pelouses arrosées chaque jour à l’eau potable.',
            es: 'Céspedes regados cada día con agua potable.',
          },
        },
      ],
      answers: ['isoles', 'transports', 'jardins'],
      hint: {
        fr: 'Un écoquartier dépense peu d’énergie et d’eau, et rend la voiture moins nécessaire.',
        es: 'Un ecobarrio gasta poca energía y agua, y hace menos necesario el carro.',
      },
      explanation: {
        fr: 'L’isolation et le solaire économisent l’énergie, les transports proches remplacent la voiture, les jardins partagés font une place à la nature. Un grand parking et un arrosage à l’eau potable vont dans l’autre sens.',
        es: 'El aislamiento y la energía solar ahorran energía, el transporte cercano reemplaza al carro y las huertas compartidas le dan lugar a la naturaleza. Un gran estacionamiento y un riego con agua potable van en sentido contrario.',
      },
    },
    {
      id: 'eau-d-une-famille',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Dans une famille de 4 personnes, chacun utilise environ 150 litres d’eau par jour. Combien de litres la famille utilise-t-elle en une journée ?',
        es: 'En una familia de 4 personas, cada una usa unos 150 litros de agua por día. ¿Cuántos litros usa la familia en un día?',
      },
      answers: ['600'],
      suffix: 'L',
      hint: {
        fr: 'La même quantité revient quatre fois.',
        es: 'La misma cantidad se repite cuatro veces.',
      },
      explanation: {
        fr: '4 × 150 = 600. La famille utilise environ 600 litres par jour, soit quatre baignoires pleines.',
        es: '4 × 150 = 600. La familia usa unos 600 litros por día, es decir, cuatro tinas llenas.',
      },
    },
    {
      id: 'sol-et-pluie',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec le bon verbe.',
        es: 'Completa con el verbo correcto.',
      },
      text: {
        fr: 'Sur un sol couvert de bitume, l’eau de pluie {1}. Dans un sol planté, elle {2}. En été, les arbres {3} l’air de la rue.',
        es: 'Sobre un suelo cubierto de asfalto, el agua de lluvia {1}. En un suelo sembrado, {2}. En verano, los árboles {3} el aire de la calle.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'ruisselle', es: 'corre por encima' },
            { fr: 's’infiltre', es: 'se infiltra' },
          ],
          answer: 0,
        },
        {
          id: '2',
          options: [
            { fr: 'ruisselle', es: 'corre por encima' },
            { fr: 's’infiltre', es: 'se infiltra' },
          ],
          answer: 1,
        },
        {
          id: '3',
          options: [
            { fr: 'salissent', es: 'ensucian' },
            { fr: 'réchauffent', es: 'calientan' },
            { fr: 'rafraîchissent', es: 'refrescan' },
          ],
          answer: 2,
        },
      ],
      hint: {
        fr: '« Ruisseler », c’est couler à la surface ; « s’infiltrer », c’est entrer dans le sol.',
        es: '«Ruisseler» es correr por la superficie; «s’infiltrer» es entrar en el suelo.',
      },
      explanation: {
        fr: 'Le bitume est imperméable : l’eau ruisselle. La terre la laisse s’infiltrer. Les arbres rafraîchissent l’air par leur ombre et par la vapeur d’eau de leurs feuilles.',
        es: 'El asfalto es impermeable: el agua corre por encima. La tierra la deja infiltrarse. Los árboles refrescan el aire con su sombra y con el vapor de agua de sus hojas.',
      },
    },
    {
      id: 'poubelle-et-compost',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'La poubelle d’une famille pèse 12 kg par semaine. Un tiers de ce poids est fait d’épluchures et de restes de repas. La famille décide de les composter. Combien de kilos reste-t-il dans la poubelle ?',
        es: 'La basura de una familia pesa 12 kg por semana. Un tercio de ese peso son cáscaras y restos de comida. La familia decide compostarlos. ¿Cuántos kilos quedan en el basurero?',
      },
      answers: ['8'],
      suffix: 'kg',
      hint: {
        fr: 'Calcule d’abord le tiers de 12, puis enlève-le.',
        es: 'Calcula primero el tercio de 12 y luego réstalo.',
      },
      explanation: {
        fr: 'Un tiers de 12 kg, c’est 12 ÷ 3 = 4 kg. Il reste 12 − 4 = 8 kg dans la poubelle.',
        es: 'Un tercio de 12 kg es 12 ÷ 3 = 4 kg. Quedan 12 − 4 = 8 kg en el basurero.',
      },
    },
    {
      id: 'parking-en-place',
      kind: 'choice',
      prompt: {
        fr: 'Une commune veut transformer un parking goudronné en place publique. Quel projet rend le quartier plus agréable et plus sobre ?',
        es: 'Un municipio quiere transformar un estacionamiento asfaltado en una plaza pública. ¿Qué proyecto hace el barrio más agradable y más sobrio?',
      },
      options: [
        {
          id: 'arbres',
          text: {
            fr: 'Planter des arbres, laisser une partie du sol en terre, installer des bancs et un abri à vélos.',
            es: 'Sembrar árboles, dejar una parte del suelo en tierra, instalar bancas y un techo para bicicletas.',
          },
        },
        {
          id: 'fontaine',
          text: {
            fr: 'Installer une fontaine d’eau potable qui coule jour et nuit sur une dalle en béton.',
            es: 'Instalar una fuente de agua potable que corre día y noche sobre una losa de concreto.',
          },
        },
        {
          id: 'synthetique',
          text: {
            fr: 'Poser une pelouse en plastique sur tout le bitume.',
            es: 'Colocar un césped de plástico sobre todo el asfalto.',
          },
        },
        {
          id: 'etages',
          text: {
            fr: 'Ajouter un étage au parking pour accueillir plus de voitures.',
            es: 'Agregarle un piso al estacionamiento para recibir más carros.',
          },
        },
      ],
      answer: 'arbres',
      hint: {
        fr: 'Pour chaque projet, demande-toi ce qu’il fait à la chaleur, à la pluie, à l’eau et aux voitures.',
        es: 'Para cada proyecto, pregúntate qué le hace al calor, a la lluvia, al agua y a los carros.',
      },
      explanation: {
        fr: 'Les arbres rafraîchissent, la terre absorbe la pluie, les bancs servent aux habitants et l’abri encourage le vélo. La fontaine gaspille l’eau, le plastique garde la chaleur et l’étage attire des voitures.',
        es: 'Los árboles refrescan, la tierra absorbe la lluvia, las bancas les sirven a los habitantes y el techo anima a usar la bicicleta. La fuente desperdicia agua, el plástico guarda el calor y el piso atrae carros.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-nature',
      kind: 'multi',
      prompt: {
        fr: 'Que gagne une ville qui plante des arbres et garde des sols en terre ?',
        es: '¿Qué gana una ciudad que siembra árboles y conserva suelos de tierra?',
      },
      options: [
        {
          id: 'fraicheur',
          text: {
            fr: 'De l’ombre et de la fraîcheur en été.',
            es: 'Sombra y frescura en verano.',
          },
        },
        {
          id: 'inondations',
          text: {
            fr: 'Moins d’inondations quand il pleut fort.',
            es: 'Menos inundaciones cuando llueve fuerte.',
          },
        },
        {
          id: 'abri',
          text: {
            fr: 'Un abri pour les oiseaux et les insectes.',
            es: 'Un refugio para las aves y los insectos.',
          },
        },
        {
          id: 'voitures',
          text: {
            fr: 'Plus de place pour garer les voitures.',
            es: 'Más espacio para estacionar los carros.',
          },
        },
      ],
      answers: ['fraicheur', 'inondations', 'abri'],
      explanation: {
        fr: 'Les arbres et la terre rafraîchissent, absorbent la pluie et abritent la biodiversité. Ils prennent de la place aux voitures, ils n’en ajoutent pas.',
        es: 'Los árboles y la tierra refrescan, absorben la lluvia y dan refugio a la biodiversidad. Les quitan espacio a los carros, no les agregan.',
      },
    },
    {
      id: 'quiz-trame-verte',
      kind: 'choice',
      prompt: {
        fr: 'Qu’est-ce qu’une trame verte ?',
        es: '¿Qué es una «trame verte»?',
      },
      options: [
        {
          id: 'bandes',
          text: {
            fr: 'Des bandes plantées qui relient les espaces verts pour que plantes et animaux circulent.',
            es: 'Franjas sembradas que unen los espacios verdes para que las plantas y los animales circulen.',
          },
        },
        {
          id: 'peinture',
          text: {
            fr: 'Une piste cyclable peinte en vert.',
            es: 'Una ciclovía pintada de verde.',
          },
        },
        {
          id: 'bac',
          text: {
            fr: 'Le bac où l’on jette le verre.',
            es: 'El basurero donde se bota el vidrio.',
          },
        },
        {
          id: 'parc',
          text: {
            fr: 'Un grand parc fermé par une grille.',
            es: 'Un gran parque cerrado con una reja.',
          },
        },
      ],
      answer: 'bandes',
      explanation: {
        fr: 'Une trame verte relie les parcs, les berges et les jardins. Un parc isolé ne suffit pas : les animaux ont besoin de passages pour aller de l’un à l’autre.',
        es: 'Un corredor verde (*trame verte*) une los parques, las orillas y los jardines. Un parque aislado no alcanza: los animales necesitan pasos para ir de uno a otro.',
      },
    },
    {
      id: 'quiz-trier-suffit',
      kind: 'truefalse',
      prompt: {
        fr: 'Quand on trie bien ses déchets, il devient inutile d’en produire moins.',
        es: 'Cuando se separa bien la basura, ya no hace falta producir menos.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. Recycler demande du transport, de l’eau et de l’énergie. Réparer, donner et éviter les emballages économisent davantage.',
        es: 'Falso. Reciclar necesita transporte, agua y energía. Reparar, regalar y evitar los envoltorios ahorran más.',
      },
    },
    {
      id: 'quiz-recyclable',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Dans une poubelle de 12 kg, il y a 3 kg d’emballages, 2 kg de verre et 1 kg de papier. Ces trois matières se recyclent. Combien de kilos peuvent être recyclés ?',
        es: 'En una basura de 12 kg hay 3 kg de envases, 2 kg de vidrio y 1 kg de papel. Esos tres materiales se reciclan. ¿Cuántos kilos pueden reciclarse?',
      },
      answers: ['6'],
      suffix: 'kg',
      explanation: {
        fr: '3 + 2 + 1 = 6. La moitié de cette poubelle, 6 kg sur 12, peut être recyclée.',
        es: '3 + 2 + 1 = 6. La mitad de esta basura, 6 kg de 12, puede reciclarse.',
      },
    },
    {
      id: 'quiz-ecoquartier',
      kind: 'cloze',
      prompt: {
        fr: 'Complète la description d’un écoquartier.',
        es: 'Completa la descripción de un ecobarrio.',
      },
      text: {
        fr: 'Dans un écoquartier, les bâtiments sont bien {1} pour dépenser moins d’énergie. On s’y déplace surtout {2}. L’eau de pluie est {3}.',
        es: 'En un ecobarrio, los edificios están bien {1} para gastar menos energía. La gente se desplaza sobre todo {2}. El agua de lluvia {3}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'isolés', es: 'aislados' },
            { fr: 'éclairés', es: 'iluminados' },
            { fr: 'goudronnés', es: 'asfaltados' },
          ],
          answer: 0,
        },
        {
          id: '2',
          options: [
            { fr: 'en voiture', es: 'en carro' },
            {
              fr: 'à pied, à vélo ou en tramway',
              es: 'a pie, en bicicleta o en tranvía',
            },
          ],
          answer: 1,
        },
        {
          id: '3',
          options: [
            {
              fr: 'envoyée tout de suite à l’égout',
              es: 'se manda enseguida a la alcantarilla',
            },
            {
              fr: 'récupérée ou infiltrée dans le sol',
              es: 'se recoge o se infiltra en el suelo',
            },
          ],
          answer: 1,
        },
      ],
      explanation: {
        fr: 'L’isolation économise l’énergie, les trajets se font sans voiture, et la pluie arrose les jardins ou rejoint le sol.',
        es: 'El aislamiento ahorra energía, los trayectos se hacen sin carro, y la lluvia riega los jardines o llega al suelo.',
      },
    },
    {
      id: 'quiz-eau-ou-energie',
      kind: 'classify',
      prompt: {
        fr: 'Ce geste économise-t-il surtout de l’eau ou de l’énergie ?',
        es: '¿Esta acción ahorra sobre todo agua o energía?',
      },
      categories: [
        { id: 'eau', label: { fr: 'De l’eau', es: 'Agua' } },
        { id: 'energie', label: { fr: 'De l’énergie', es: 'Energía' } },
      ],
      items: [
        {
          id: 'pluie',
          text: {
            fr: 'Arroser le jardin avec l’eau de pluie.',
            es: 'Regar el jardín con agua de lluvia.',
          },
          category: 'eau',
        },
        {
          id: 'dents',
          text: {
            fr: 'Fermer le robinet pendant qu’on se brosse les dents.',
            es: 'Cerrar la llave mientras uno se cepilla los dientes.',
          },
          category: 'eau',
        },
        {
          id: 'fuite',
          text: {
            fr: 'Réparer un robinet qui goutte.',
            es: 'Reparar una llave que gotea.',
          },
          category: 'eau',
        },
        {
          id: 'toit',
          text: { fr: 'Isoler le toit.', es: 'Aislar el techo.' },
          category: 'energie',
        },
        {
          id: 'lumiere',
          text: {
            fr: 'Éteindre la lumière en quittant une pièce.',
            es: 'Apagar la luz al salir de un cuarto.',
          },
          category: 'energie',
        },
        {
          id: 'pull',
          text: {
            fr: 'Mettre un pull au lieu de monter le chauffage.',
            es: 'Ponerse un suéter en vez de subir la calefacción.',
          },
          category: 'energie',
        },
      ],
      explanation: {
        fr: 'L’eau de pluie, le robinet fermé et la fuite réparée évitent de tirer de l’eau potable. L’isolation, la lumière éteinte et le pull évitent de dépenser de l’électricité ou du chauffage.',
        es: 'El agua de lluvia, la llave cerrada y la fuga reparada evitan gastar agua potable. El aislamiento, la luz apagada y el suéter evitan gastar electricidad o calefacción.',
      },
    },
    {
      id: 'quiz-ordre-eau',
      kind: 'order',
      prompt: {
        fr: 'Range ces usages de celui qui demande le moins d’eau à celui qui en demande le plus.',
        es: 'Ordena estos usos del que necesita menos agua al que necesita más.',
      },
      items: [
        {
          id: 'chasse',
          text: {
            fr: 'Tirer une chasse d’eau',
            es: 'Descargar el inodoro una vez',
          },
        },
        {
          id: 'douche',
          text: {
            fr: 'Prendre une douche de 5 minutes',
            es: 'Darse una ducha de 5 minutos',
          },
        },
        {
          id: 'bain',
          text: { fr: 'Prendre un bain', es: 'Darse un baño en tina' },
        },
      ],
      explanation: {
        fr: 'Une chasse d’eau : environ 6 litres. Une douche de 5 minutes : environ 60 litres. Un bain : environ 150 litres.',
        es: 'Una descarga del inodoro: unos 6 litros. Una ducha de 5 minutos: unos 60 litros. Un baño en tina: unos 150 litros.',
      },
    },
    {
      id: 'quiz-qui-decide',
      kind: 'choice',
      prompt: {
        fr: 'Dans une commune française, qui décide de créer un nouveau parc ?',
        es: 'En un municipio francés, ¿quién decide crear un parque nuevo?',
      },
      options: [
        {
          id: 'conseil',
          text: {
            fr: 'Le maire et le conseil municipal',
            es: 'El alcalde y el concejo municipal',
          },
        },
        {
          id: 'president',
          text: {
            fr: 'Le président de la République',
            es: 'El presidente de la República',
          },
        },
        {
          id: 'entreprise',
          text: {
            fr: 'L’entreprise qui plante les arbres',
            es: 'La empresa que siembra los árboles',
          },
        },
      ],
      answer: 'conseil',
      explanation: {
        fr: 'Le maire et le conseil municipal décident pour la commune, après avoir écouté les habitants. L’entreprise réalise ensuite les travaux.',
        es: 'El alcalde y el concejo municipal deciden por el municipio, después de escuchar a los habitantes. La empresa hace luego las obras.',
      },
    },
  ],
  flashcards: [
    {
      id: 'arbres',
      front: {
        fr: 'Que font les arbres pour une rue en été ?',
        es: '¿Qué hacen los árboles por una calle en verano?',
      },
      back: {
        fr: 'Ils font de l’ombre et rafraîchissent l’air.',
        es: 'Dan sombra y refrescan el aire.',
      },
    },
    {
      id: 'trier-recycler',
      front: {
        fr: 'Quelle différence entre trier et recycler ?',
        es: '¿Qué diferencia hay entre separar y reciclar?',
      },
      back: {
        fr: 'Trier, c’est séparer les déchets selon leur matière. Recycler, c’est fabriquer un nouvel objet avec cette matière.',
        es: 'Separar es clasificar los desechos según su material. Reciclar es fabricar un objeto nuevo con ese material.',
      },
    },
    {
      id: 'compost',
      front: {
        fr: 'Qu’est-ce que le compost ?',
        es: '¿Qué es el compost?',
      },
      back: {
        fr: 'Une terre riche obtenue à partir d’épluchures et de restes de repas.',
        es: 'Una tierra rica que se obtiene de cáscaras y restos de comida.',
      },
    },
    {
      id: 'ecoquartier',
      front: {
        fr: 'Qu’est-ce qu’un écoquartier ?',
        es: '¿Qué es un ecobarrio?',
      },
      back: {
        fr: 'Un quartier pensé pour dépenser peu d’énergie et d’eau, avec de la nature et peu de voitures.',
        es: 'Un barrio pensado para gastar poca energía y agua, con naturaleza y pocos carros.',
      },
    },
    {
      id: 'trame-verte',
      front: {
        fr: 'Qu’est-ce qu’une trame verte ?',
        es: '¿Qué es una «trame verte»?',
      },
      back: {
        fr: 'Des bandes plantées qui relient les espaces verts d’une ville.',
        es: 'Franjas sembradas que unen los espacios verdes de una ciudad.',
      },
    },
    {
      id: 'economiser-eau',
      front: {
        fr: 'Cite deux gestes qui économisent l’eau.',
        es: 'Cita dos acciones que ahorran agua.',
      },
      back: {
        fr: 'Par exemple : une douche courte plutôt qu’un bain, fermer le robinet, réparer une fuite.',
        es: 'Por ejemplo: una ducha corta en vez de un baño en tina, cerrar la llave, reparar una fuga.',
      },
    },
    {
      id: 'developpement-durable',
      front: {
        fr: 'Que cherche le développement durable ?',
        es: '¿Qué busca el desarrollo sostenible?',
      },
      back: {
        fr: 'Répondre aux besoins d’aujourd’hui sans empêcher les générations suivantes de répondre aux leurs.',
        es: 'Responder a las necesidades de hoy sin impedir que las generaciones siguientes respondan a las suyas.',
      },
    },
  ],
}
