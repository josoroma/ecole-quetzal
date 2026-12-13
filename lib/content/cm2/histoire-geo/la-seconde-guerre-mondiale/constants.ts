import type { Lesson } from '@/lib/content/schema'

export const CM2_HISTOIRE_GEO_LA_SECONDE_GUERRE_MONDIALE: Lesson = {
  slug: 'la-seconde-guerre-mondiale',
  title: {
    fr: 'Comprendre ce que vit la France pendant la Seconde Guerre mondiale (1939-1945)',
    es: 'Entender lo que vive Francia durante la Segunda Guerra Mundial (1939-1945)',
  },
  summary: {
    fr: 'De 1939 à 1945, une nouvelle guerre touche le monde entier. Tu vas suivre la France vaincue, occupée, partagée entre collaboration et Résistance, puis libérée, et comprendre ce qu’a été la Shoah.',
    es: 'De 1939 a 1945, una nueva guerra afecta al mundo entero. Vas a seguir a Francia vencida, ocupada, dividida entre colaboración y Resistencia, y luego liberada, y a entender lo que fue la Shoá.',
  },
  minutes: 50,
  objectives: [
    {
      fr: 'Je sais raconter la défaite de 1940 et dire ce qu’est l’Occupation.',
      es: 'Sé contar la derrota de 1940 y decir qué es la Ocupación.',
    },
    {
      fr: 'Je sais expliquer ce que sont le régime de Vichy, la collaboration et la Résistance.',
      es: 'Sé explicar qué son el régimen de Vichy, la colaboración y la Resistencia.',
    },
    {
      fr: 'Je sais dire ce qu’est la Shoah et comment les Juifs de France ont été persécutés.',
      es: 'Sé decir qué es la Shoá y cómo fueron perseguidos los judíos de Francia.',
    },
    {
      fr: 'Je sais situer le débarquement de 1944 et la fin de la guerre en Europe, le 8 mai 1945.',
      es: 'Sé situar el desembarco de 1944 y el fin de la guerra en Europa, el 8 de mayo de 1945.',
    },
  ],
  programme: ['cycle3-2023'],
  sections: [
    {
      id: 'une-nouvelle-guerre',
      title: {
        fr: 'Situer une nouvelle guerre, vingt et un ans après la première',
        es: 'Situar una nueva guerra, veintiún años después de la primera',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Sur beaucoup de monuments aux morts, sous la liste 1914-1918, une deuxième liste porte les dates 1939-1945. Vingt et un ans après l’armistice de 1918, la guerre recommence.\n\nEn 1933, Adolf Hitler arrive au pouvoir en Allemagne avec son parti, les **nazis**. Il supprime les libertés et persécute les Juifs. Les nazis sont racistes : ils prétendent que certains peuples valent plus que d’autres. Hitler veut conquérir des territoires, surtout à l’est de l’Europe.',
            es: 'En muchos monumentos a los muertos, debajo de la lista 1914-1918, una segunda lista lleva las fechas 1939-1945. Veintiún años después del armisticio de 1918, la guerra vuelve a empezar.\n\nEn 1933, Adolf Hitler llega al poder en Alemania con su partido, los **nazis**. Suprime las libertades y persigue a los judíos. Los nazis son racistas: afirman que algunos pueblos valen más que otros. Hitler quiere conquistar territorios, sobre todo en el este de Europa.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'En 1938 et 1939, il s’empare de l’Autriche, puis d’une grande partie de la Tchécoslovaquie. Le **1er septembre 1939**, l’armée allemande envahit la Pologne. Deux jours plus tard, le Royaume-Uni et la France déclarent la guerre à l’Allemagne.',
            es: 'En 1938 y 1939 se apodera de Austria y luego de gran parte de Checoslovaquia. El **1 de septiembre de 1939**, el ejército alemán invade Polonia. Dos días después, el Reino Unido y Francia le declaran la guerra a Alemania.',
          },
        },
        {
          kind: 'table',
          caption: { fr: 'Les deux camps', es: 'Los dos bandos' },
          headers: [
            { fr: 'Les Alliés', es: 'Los Aliados' },
            { fr: 'L’Axe', es: 'El Eje' },
          ],
          rows: [
            [
              { fr: 'Royaume-Uni', es: 'Reino Unido' },
              { fr: 'Allemagne', es: 'Alemania' },
            ],
            [
              {
                fr: 'France, puis la France libre après 1940',
                es: 'Francia, y luego la Francia Libre después de 1940',
              },
              { fr: 'Italie', es: 'Italia' },
            ],
            [
              { fr: 'URSS (à partir de 1941)', es: 'URSS (desde 1941)' },
              { fr: 'Japon', es: 'Japón' },
            ],
            [
              {
                fr: 'États-Unis (à partir de décembre 1941)',
                es: 'Estados Unidos (desde diciembre de 1941)',
              },
              '—',
            ],
            [{ fr: 'Chine', es: 'China' }, '—'],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Une guerre sur tous les océans',
            es: 'Una guerra en todos los océanos',
          },
          body: {
            fr: 'En juin 1941, l’Allemagne attaque l’URSS. En décembre 1941, le Japon, allié de l’Allemagne, attaque les États-Unis à Pearl Harbor, dans le Pacifique. On se bat alors en Europe, en Afrique, en Asie et sur tous les océans.',
            es: 'En junio de 1941, Alemania ataca a la URSS. En diciembre de 1941, Japón, aliado de Alemania, ataca a Estados Unidos en Pearl Harbor, en el Pacífico. Entonces se combate en Europa, África, Asia y en todos los océanos.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Parcours la guerre de 1939 à 1945',
            es: 'Recorre la guerra de 1939 a 1945',
          },
          lab: {
            id: 'timeline',
            mode: 'explorer',
            start: 1932,
            end: 1946,
            events: [
              {
                year: 1933,
                label: {
                  fr: 'Hitler au pouvoir en Allemagne',
                  es: 'Hitler en el poder en Alemania',
                },
                detail: {
                  fr: 'Les nazis suppriment les libertés et commencent à persécuter les Juifs.',
                  es: 'Los nazis suprimen las libertades y empiezan a perseguir a los judíos.',
                },
              },
              {
                year: 1939,
                label: {
                  fr: 'L’Allemagne envahit la Pologne',
                  es: 'Alemania invade Polonia',
                },
                detail: {
                  fr: 'Le 1er septembre. Le 3 septembre, le Royaume-Uni et la France déclarent la guerre à l’Allemagne.',
                  es: 'El 1 de septiembre. El 3 de septiembre, el Reino Unido y Francia le declaran la guerra a Alemania.',
                },
              },
              {
                year: 1940,
                label: {
                  fr: 'Défaite de la France',
                  es: 'Derrota de Francia',
                },
                detail: {
                  fr: 'En six semaines environ, l’armée française est battue. L’armistice est signé le 22 juin.',
                  es: 'En unas seis semanas, el ejército francés es vencido. El armisticio se firma el 22 de junio.',
                },
              },
              {
                year: 1940,
                end: 1944,
                label: { fr: 'L’Occupation', es: 'La Ocupación' },
                detail: {
                  fr: 'L’armée allemande occupe le nord et l’ouest de la France, puis la zone sud aussi à partir de novembre 1942.',
                  es: 'El ejército alemán ocupa el norte y el oeste de Francia, y también la zona sur a partir de noviembre de 1942.',
                },
              },
              {
                year: 1941,
                label: {
                  fr: 'L’URSS et les États-Unis entrent en guerre',
                  es: 'La URSS y Estados Unidos entran en la guerra',
                },
                detail: {
                  fr: 'En juin, l’Allemagne attaque l’URSS. En décembre, le Japon attaque les États-Unis.',
                  es: 'En junio, Alemania ataca a la URSS. En diciembre, Japón ataca a Estados Unidos.',
                },
              },
              {
                year: 1942,
                label: {
                  fr: 'Rafle du Vél d’Hiv',
                  es: 'Redada del Velódromo de Invierno',
                },
                detail: {
                  fr: 'Les 16 et 17 juillet, à Paris, la police française arrête plus de 13 000 Juifs, dont plus de 4 000 enfants.',
                  es: 'El 16 y el 17 de julio, en París, la policía francesa detiene a más de 13 000 judíos, entre ellos más de 4000 niños.',
                },
              },
              {
                year: 1944,
                label: {
                  fr: 'Débarquement en Normandie',
                  es: 'Desembarco de Normandía',
                },
                detail: {
                  fr: 'Le 6 juin, les Alliés débarquent sur les plages de Normandie. Paris est libéré le 25 août.',
                  es: 'El 6 de junio, los Aliados desembarcan en las playas de Normandía. París es liberado el 25 de agosto.',
                },
              },
              {
                year: 1945,
                label: {
                  fr: 'Capitulation de l’Allemagne',
                  es: 'Capitulación de Alemania',
                },
                detail: {
                  fr: 'Le 8 mai, l’Allemagne se rend. La guerre est finie en Europe.',
                  es: 'El 8 de mayo, Alemania se rinde. La guerra termina en Europa.',
                },
              },
              {
                year: 1945,
                label: {
                  fr: 'Fin de la guerre en Asie',
                  es: 'Fin de la guerra en Asia',
                },
                detail: {
                  fr: 'En août, deux bombes atomiques détruisent Hiroshima et Nagasaki. Le Japon capitule le 2 septembre.',
                  es: 'En agosto, dos bombas atómicas destruyen Hiroshima y Nagasaki. Japón capitula el 2 de septiembre.',
                },
              },
            ],
          },
          caption: {
            fr: 'Touche un événement pour lire ce qui se passe. La bande longue montre les années d’Occupation.',
            es: 'Toca un acontecimiento para leer lo que pasa. La franja larga muestra los años de la Ocupación.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-1939',
            kind: 'choice',
            prompt: {
              fr: 'Quel événement fait entrer la France dans la guerre en septembre 1939 ?',
              es: '¿Qué acontecimiento hace entrar a Francia en la guerra en septiembre de 1939?',
            },
            options: [
              {
                id: 'pologne',
                text: {
                  fr: 'L’invasion de la Pologne par l’Allemagne',
                  es: 'La invasión de Polonia por Alemania',
                },
              },
              {
                id: 'sarajevo',
                text: {
                  fr: 'L’assassinat de l’héritier d’Autriche-Hongrie à Sarajevo',
                  es: 'El asesinato del heredero de Austria-Hungría en Sarajevo',
                },
              },
              {
                id: 'pearl-harbor',
                text: {
                  fr: 'L’attaque de Pearl Harbor',
                  es: 'El ataque a Pearl Harbor',
                },
              },
            ],
            answer: 'pologne',
            hint: {
              fr: 'Regarde ce qui se passe en 1939 sur la ligne du temps.',
              es: 'Mira lo que pasa en 1939 en la línea del tiempo.',
            },
            explanation: {
              fr: 'Le 1er septembre 1939, l’Allemagne envahit la Pologne. La France et le Royaume-Uni lui déclarent la guerre le 3. Sarajevo, c’est 1914 ; Pearl Harbor, c’est décembre 1941.',
              es: 'El 1 de septiembre de 1939, Alemania invade Polonia. Francia y el Reino Unido le declaran la guerra el día 3. Sarajevo es 1914; Pearl Harbor es diciembre de 1941.',
            },
          },
        },
      ],
    },
    {
      id: 'defaite-et-occupation',
      title: {
        fr: 'Comprendre la défaite de 1940 et l’Occupation',
        es: 'Entender la derrota de 1940 y la Ocupación',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le 10 mai 1940, l’armée allemande attaque les Pays-Bas, la Belgique, le Luxembourg et la France. En six semaines environ, l’armée française est battue. Des millions de civils fuient vers le sud, à pied, en charrette ou en voiture : c’est l’**exode**.',
            es: 'El 10 de mayo de 1940, el ejército alemán ataca los Países Bajos, Bélgica, Luxemburgo y Francia. En unas seis semanas, el ejército francés es vencido. Millones de civiles huyen hacia el sur, a pie, en carreta o en carro: es el **éxodo**.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Juin 1940, jour après jour',
            es: 'Junio de 1940, día tras día',
          },
          steps: [
            {
              text: {
                fr: '14 juin : les soldats allemands entrent dans Paris.',
                es: '14 de junio: los soldados alemanes entran en París.',
              },
            },
            {
              text: {
                fr: '17 juin : le maréchal Pétain, qui vient de prendre la tête du gouvernement, annonce à la radio qu’il faut cesser le combat.',
                es: '17 de junio: el mariscal Pétain, que acaba de tomar la dirección del gobierno, anuncia por radio que hay que dejar de combatir.',
              },
            },
            {
              text: {
                fr: '18 juin : depuis Londres, le général de Gaulle appelle à la radio les Français à continuer la lutte.',
                es: '18 de junio: desde Londres, el general de Gaulle llama por radio a los franceses a seguir luchando.',
              },
            },
            {
              text: {
                fr: '22 juin : l’armistice est signé à Rethondes, dans le wagon même de 1918. Plus d’un million et demi de soldats français sont prisonniers ; beaucoup restent en Allemagne jusqu’en 1945.',
                es: '22 de junio: el armisticio se firma en Rethondes, en el mismo vagón de 1918. Más de un millón y medio de soldados franceses están prisioneros; muchos se quedan en Alemania hasta 1945.',
              },
            },
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'La France est coupée en deux par une **ligne de démarcation**, une frontière intérieure gardée par des soldats. Au nord et à l’ouest, l’armée allemande occupe le pays. Au sud, une zone dite « libre » est gouvernée depuis Vichy. L’Alsace et la Moselle sont annexées par l’Allemagne : elle les prend et les traite comme son territoire.',
            es: 'Francia queda cortada en dos por una **línea de demarcación**, una frontera interior vigilada por soldados. En el norte y el oeste, el ejército alemán ocupa el país. En el sur, una zona llamada «libre» se gobierna desde Vichy. Alsacia y Mosela son anexadas por Alemania: las toma y las trata como su territorio.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'La France coupée en zones',
            es: 'Francia cortada en zonas',
          },
          headers: [
            { fr: 'Zone', es: 'Zona' },
            { fr: 'Qui commande', es: 'Quién manda' },
            { fr: 'Ce qui s’y passe', es: 'Lo que ocurre allí' },
          ],
          rows: [
            [
              {
                fr: 'Zone occupée : nord, ouest, côte atlantique',
                es: 'Zona ocupada: norte, oeste, costa atlántica',
              },
              { fr: 'L’armée allemande', es: 'El ejército alemán' },
              {
                fr: 'Soldats allemands dans les rues, couvre-feu le soir',
                es: 'Soldados alemanes en las calles, toque de queda por la noche',
              },
            ],
            [
              { fr: 'Zone « libre » : sud', es: 'Zona «libre»: sur' },
              {
                fr: 'Le gouvernement de Vichy',
                es: 'El gobierno de Vichy',
              },
              {
                fr: 'Occupée à son tour par l’armée allemande en novembre 1942',
                es: 'Ocupada a su vez por el ejército alemán en noviembre de 1942',
              },
            ],
            [
              { fr: 'Alsace et Moselle', es: 'Alsacia y Mosela' },
              {
                fr: 'L’Allemagne, qui les annexe',
                es: 'Alemania, que las anexa',
              },
              {
                fr: 'Des jeunes hommes sont forcés d’entrer dans l’armée allemande.',
                es: 'Algunos jóvenes son obligados a entrar en el ejército alemán.',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Pendant l’**Occupation**, la vie est dure. La nourriture, le charbon et les vêtements manquent. Pour acheter du pain, de la viande ou du sucre, il faut des tickets de rationnement, et faire la queue. Les journaux et la radio sont contrôlés. Écouter la radio de Londres est interdit ; beaucoup l’écoutent en cachette.',
            es: 'Durante la **Ocupación**, la vida es dura. Faltan comida, carbón y ropa. Para comprar pan, carne o azúcar se necesitan cupones de racionamiento, y hay que hacer fila. Los periódicos y la radio están controlados. Escuchar la radio de Londres está prohibido; muchos la escuchan a escondidas.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Une zone « libre » sans libertés',
            es: 'Una zona «libre» sin libertades',
          },
          body: {
            fr: 'Jusqu’en novembre 1942, la zone sud n’a pas de soldats allemands. Le gouvernement de Vichy y supprime pourtant les libertés, lui aussi.',
            es: 'Hasta noviembre de 1942, la zona sur no tiene soldados alemanes. Sin embargo, el gobierno de Vichy también suprime allí las libertades.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-zone-sud',
            kind: 'truefalse',
            prompt: {
              fr: 'En novembre 1942, l’armée allemande occupe aussi la zone sud.',
              es: 'En noviembre de 1942, el ejército alemán ocupa también la zona sur.',
            },
            answer: true,
            hint: {
              fr: 'Relis la ligne « Zone libre » du tableau.',
              es: 'Vuelve a leer la fila «Zona libre» de la tabla.',
            },
            explanation: {
              fr: 'Vrai. À partir de novembre 1942, toute la France est occupée. La ligne de démarcation perd son sens.',
              es: 'Verdadero. A partir de noviembre de 1942, toda Francia está ocupada. La línea de demarcación pierde su sentido.',
            },
          },
        },
      ],
    },
    {
      id: 'vichy-et-resistance',
      title: {
        fr: 'Distinguer la collaboration et la Résistance',
        es: 'Distinguir la colaboración y la Resistencia',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le 10 juillet 1940, à Vichy, une ville du centre de la France, la plupart des députés et des sénateurs donnent tous les pouvoirs au maréchal Pétain. Quatre-vingts d’entre eux votent contre. La République est supprimée. Pétain dirige l’« État français », qu’on appelle aussi le **régime de Vichy**. Il n’y a plus d’élections. La devise « Liberté, Égalité, Fraternité » est remplacée par « Travail, Famille, Patrie ».\n\nAu début, beaucoup de Français font confiance à Pétain, qu’on présente comme le vainqueur de Verdun.',
            es: 'El 10 de julio de 1940, en Vichy, una ciudad del centro de Francia, la mayoría de los diputados y los senadores le dan todos los poderes al mariscal Pétain. Ochenta de ellos votan en contra. La República queda suprimida. Pétain dirige el «Estado francés», que también se llama **régimen de Vichy**. Ya no hay elecciones. El lema «Libertad, Igualdad, Fraternidad» se reemplaza por «Trabajo, Familia, Patria».\n\nAl principio, muchos franceses confían en Pétain, a quien presentan como el vencedor de Verdún.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Le régime de Vichy choisit la **collaboration** : il travaille avec l’Allemagne nazie. La police française aide à arrêter des Juifs et des résistants. À partir de 1943, le Service du travail obligatoire (STO) envoie des centaines de milliers de jeunes Français travailler en Allemagne.\n\nD’autres Français refusent la défaite et l’Occupation : c’est la **Résistance**. À Londres, le général de Gaulle organise la France libre et son armée. En France, des hommes et des femmes impriment des journaux interdits, renseignent les Alliés, sabotent des voies ferrées et cachent des personnes recherchées.',
            es: 'El régimen de Vichy elige la **colaboración**: trabaja con la Alemania nazi. La policía francesa ayuda a detener a judíos y a miembros de la Resistencia. A partir de 1943, el Servicio de Trabajo Obligatorio (STO) envía a cientos de miles de jóvenes franceses a trabajar en Alemania.\n\nOtros franceses rechazan la derrota y la Ocupación: es la **Resistencia**. En Londres, el general de Gaulle organiza la Francia Libre y su ejército. En Francia, hombres y mujeres imprimen periódicos prohibidos, informan a los Aliados, sabotean vías férreas y esconden a personas buscadas.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Deux choix opposés',
            es: 'Dos opciones opuestas',
          },
          headers: [
            { fr: 'Collaborer', es: 'Colaborar' },
            { fr: 'Résister', es: 'Resistir' },
          ],
          rows: [
            [
              {
                fr: 'Le gouvernement de Vichy travaille avec l’Allemagne nazie.',
                es: 'El gobierno de Vichy trabaja con la Alemania nazi.',
              },
              {
                fr: 'Depuis Londres, de Gaulle continue la guerre avec la France libre.',
                es: 'Desde Londres, de Gaulle continúa la guerra con la Francia Libre.',
              },
            ],
            [
              {
                fr: 'La police française aide à arrêter des Juifs et des résistants.',
                es: 'La policía francesa ayuda a detener a judíos y a resistentes.',
              },
              {
                fr: 'Des familles cachent des Juifs et des aviateurs alliés.',
                es: 'Algunas familias esconden a judíos y a aviadores aliados.',
              },
            ],
            [
              {
                fr: 'Le STO envoie des jeunes travailler en Allemagne.',
                es: 'El STO envía a jóvenes a trabajar en Alemania.',
              },
              {
                fr: 'Des jeunes refusent le STO et rejoignent les maquis.',
                es: 'Algunos jóvenes rechazan el STO y se unen a los maquis.',
              },
            ],
            [
              {
                fr: 'La Milice, créée par Vichy en 1943, pourchasse les résistants.',
                es: 'La Milicia, creada por Vichy en 1943, persigue a los resistentes.',
              },
              {
                fr: 'Des résistants sabotent des trains qui servent l’armée allemande.',
                es: 'Algunos resistentes sabotean trenes que sirven al ejército alemán.',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Les **maquis** sont des groupes de résistants cachés dans les forêts et les montagnes. En 1943, Jean Moulin, envoyé par de Gaulle, réunit les mouvements de résistance. Arrêté en juin 1943, il meurt aux mains des nazis.\n\nLes résistants risquent la prison, la déportation ou la mort. Ils sont peu nombreux au début, de plus en plus nombreux ensuite. La plupart des Français essaient surtout de survivre.',
            es: 'Los **maquis** son grupos de resistentes escondidos en los bosques y las montañas. En 1943, Jean Moulin, enviado por de Gaulle, reúne a los movimientos de resistencia. Detenido en junio de 1943, muere en manos de los nazis.\n\nLos resistentes arriesgan la cárcel, la deportación o la muerte. Al principio son pocos, y luego cada vez más. La mayoría de los franceses intenta sobre todo sobrevivir.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Des femmes dans la Résistance',
            es: 'Mujeres en la Resistencia',
          },
          body: {
            fr: 'Des femmes transportent des messages et des armes, cachent des gens, impriment des journaux. En 1944, le gouvernement du général de Gaulle donne le droit de vote aux femmes. Elles votent pour la première fois en 1945.',
            es: 'Algunas mujeres transportan mensajes y armas, esconden a personas, imprimen periódicos. En 1944, el gobierno del general de Gaulle les da el derecho al voto a las mujeres. Votan por primera vez en 1945.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-collaboration',
            kind: 'choice',
            prompt: {
              fr: 'Qu’est-ce que la collaboration ?',
              es: '¿Qué es la colaboración?',
            },
            options: [
              {
                id: 'travailler-avec',
                text: {
                  fr: 'Travailler avec l’Allemagne nazie qui occupe le pays',
                  es: 'Trabajar con la Alemania nazi que ocupa el país',
                },
              },
              {
                id: 'lutter',
                text: {
                  fr: 'Refuser la défaite et lutter contre l’occupant',
                  es: 'Rechazar la derrota y luchar contra el ocupante',
                },
              },
              {
                id: 'fuir',
                text: {
                  fr: 'Fuir vers le sud en juin 1940',
                  es: 'Huir hacia el sur en junio de 1940',
                },
              },
            ],
            answer: 'travailler-avec',
            hint: {
              fr: 'Collaborer, c’est travailler avec quelqu’un. Avec qui, ici ?',
              es: 'Colaborar es trabajar con alguien. ¿Con quién, aquí?',
            },
            explanation: {
              fr: 'Collaborer, c’est travailler avec l’occupant nazi. Lutter contre lui, c’est résister. Fuir vers le sud en 1940, c’est l’exode.',
              es: 'Colaborar es trabajar con el ocupante nazi. Luchar contra él es resistir. Huir hacia el sur en 1940 es el éxodo.',
            },
          },
        },
      ],
    },
    {
      id: 'la-shoah',
      title: {
        fr: 'Comprendre la persécution et le génocide des Juifs',
        es: 'Entender la persecución y el genocidio de los judíos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Les nazis sont **antisémites** : ils haïssent les Juifs. Ils les accusent, à tort, d’être la cause des malheurs de l’Allemagne. Dès 1933, en Allemagne, les Juifs perdent peu à peu leurs droits.\n\nEn France, le régime de Vichy fait lui-même des lois contre les Juifs, dès octobre 1940. Ils n’ont plus le droit d’être professeurs, fonctionnaires ou journalistes. Ils doivent aussi se faire inscrire sur des listes, que la police utilise ensuite pour les arrêter. Dans la zone occupée, à partir de juin 1942, les Juifs doivent porter une étoile jaune sur leurs vêtements, dès l’âge de 6 ans.',
            es: 'Los nazis son **antisemitas**: odian a los judíos. Los acusan, falsamente, de ser la causa de las desgracias de Alemania. Desde 1933, en Alemania, los judíos pierden poco a poco sus derechos.\n\nEn Francia, el propio régimen de Vichy hace leyes contra los judíos, desde octubre de 1940. Ya no tienen derecho a ser profesores, funcionarios ni periodistas. También deben inscribirse en listas, que la policía usa después para detenerlos. En la zona ocupada, a partir de junio de 1942, los judíos deben llevar una estrella amarilla en la ropa, desde los 6 años.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Les nazis décident ensuite d’assassiner tous les Juifs d’Europe. Ils les arrêtent, les entassent dans des trains et les **déportent** vers des camps, surtout en Pologne occupée. À Auschwitz-Birkenau, la plupart sont tués dès leur arrivée, dans des chambres à gaz. Dans l’est de l’Europe, beaucoup sont aussi fusillés.\n\nPrès de 6 millions de Juifs d’Europe sont assassinés : des hommes, des femmes, des enfants. C’est la **Shoah**, un mot hébreu qui veut dire « catastrophe ».',
            es: 'Luego los nazis deciden asesinar a todos los judíos de Europa. Los detienen, los amontonan en trenes y los **deportan** a campos, sobre todo en la Polonia ocupada. En Auschwitz-Birkenau, la mayoría son asesinados en cuanto llegan, en cámaras de gas. En el este de Europa, muchos también son fusilados.\n\nCasi 6 millones de judíos de Europa son asesinados: hombres, mujeres, niños. Es la **Shoá**, una palabra hebrea que significa «catástrofe».',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Ce qu’est un génocide',
            es: 'Qué es un genocidio',
          },
          body: {
            fr: 'Un **génocide** est la volonté de détruire tout un peuple. Les victimes de la Shoah sont tuées parce que les nazis les ont désignées comme juives, quel que soit leur âge et quoi qu’elles aient fait.',
            es: 'Un **genocidio** es la voluntad de destruir a todo un pueblo. Las víctimas de la Shoá son asesinadas porque los nazis las señalaron como judías, sin importar su edad ni lo que hubieran hecho.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'En France, de l’exclusion à la déportation',
            es: 'En Francia, de la exclusión a la deportación',
          },
          steps: [
            {
              text: {
                fr: 'Exclure : à partir d’octobre 1940, des lois de Vichy chassent les Juifs de nombreux métiers.',
                es: 'Excluir: a partir de octubre de 1940, unas leyes de Vichy expulsan a los judíos de muchos oficios.',
              },
            },
            {
              text: {
                fr: 'Marquer : en juin 1942, l’étoile jaune devient obligatoire en zone occupée.',
                es: 'Marcar: en junio de 1942, la estrella amarilla se vuelve obligatoria en la zona ocupada.',
              },
            },
            {
              text: {
                fr: 'Arrêter : les 16 et 17 juillet 1942, à Paris, la police française arrête plus de 13 000 Juifs, dont plus de 4 000 enfants. Des familles sont enfermées plusieurs jours au vélodrome d’Hiver : c’est la rafle du Vél d’Hiv.',
                es: 'Detener: el 16 y el 17 de julio de 1942, en París, la policía francesa detiene a más de 13 000 judíos, entre ellos más de 4000 niños. Muchas familias quedan encerradas varios días en el Velódromo de Invierno: es la redada del *Vél d’Hiv*.',
              },
            },
            {
              text: {
                fr: 'Déporter : du camp de Drancy, près de Paris, des trains partent vers Auschwitz.',
                es: 'Deportar: desde el campo de Drancy, cerca de París, salen trenes hacia Auschwitz.',
              },
            },
            {
              text: {
                fr: 'En tout, environ 76 000 Juifs sont déportés de France, dont plus de 11 000 enfants. À peine 3 sur 100 sont revenus.',
                es: 'En total, unos 76 000 judíos son deportados desde Francia, entre ellos más de 11 000 niños. Apenas 3 de cada 100 regresaron.',
              },
            },
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Les nazis persécutent aussi d’autres personnes. Des centaines de milliers de Tsiganes, c’est-à-dire de Roms et de Sinti, sont assassinés. En France, des familles de nomades sont enfermées dans des camps. Des personnes handicapées et des opposants politiques sont aussi tués.\n\nDes Français ont caché des enfants et des familles juives, au risque de leur vie. Après la guerre, le mémorial de Yad Vashem, en Israël, leur donne le titre de **Justes parmi les Nations**. Plus de 4 000 Français l’ont reçu.',
            es: 'Los nazis también persiguen a otras personas. Cientos de miles de gitanos, es decir, de romaníes y sinti, son asesinados. En Francia, familias nómadas son encerradas en campos. También son asesinadas personas con discapacidad y opositores políticos.\n\nAlgunos franceses escondieron a niños y familias judías, arriesgando su vida. Después de la guerra, el memorial de Yad Vashem, en Israel, les da el título de **Justos entre las Naciones**. Más de 4000 franceses lo recibieron.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-shoah',
            kind: 'choice',
            prompt: {
              fr: 'Qu’est-ce que la Shoah ?',
              es: '¿Qué es la Shoá?',
            },
            options: [
              {
                id: 'genocide',
                text: {
                  fr: 'L’assassinat de près de 6 millions de Juifs d’Europe par les nazis',
                  es: 'El asesinato de casi 6 millones de judíos de Europa por los nazis',
                },
              },
              {
                id: 'bataille',
                text: {
                  fr: 'Une grande bataille de 1944',
                  es: 'Una gran batalla de 1944',
                },
              },
              {
                id: 'exode',
                text: {
                  fr: 'La fuite des Français vers le sud en 1940',
                  es: 'La huida de los franceses hacia el sur en 1940',
                },
              },
            ],
            answer: 'genocide',
            hint: {
              fr: 'Relis ce que veut dire le mot hébreu et qui en sont les victimes.',
              es: 'Vuelve a leer qué significa la palabra hebrea y quiénes son las víctimas.',
            },
            explanation: {
              fr: 'La Shoah est le génocide des Juifs d’Europe : près de 6 millions de personnes assassinées par les nazis. La fuite de 1940 s’appelle l’exode.',
              es: 'La Shoá es el genocidio de los judíos de Europa: casi 6 millones de personas asesinadas por los nazis. La huida de 1940 se llama el éxodo.',
            },
          },
        },
      ],
    },
    {
      id: 'liberation',
      title: {
        fr: 'Suivre la libération, de 1944 au 8 mai 1945',
        es: 'Seguir la liberación, de 1944 al 8 de mayo de 1945',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'À partir de 1943, les Alliés prennent l’avantage. Au début de l’année, l’armée soviétique bat l’armée allemande à Stalingrad. Les Alliés ont déjà débarqué en Afrique du Nord, puis ils débarquent en Italie.\n\nLe **6 juin 1944**, les Alliés débarquent sur les plages de Normandie. Un **débarquement** est l’arrivée de soldats par la mer sur une côte tenue par l’ennemi. Le premier jour, plus de 150 000 soldats américains, britanniques, canadiens et d’autres pays, dont des Français, arrivent en Normandie. Les résistants sabotent les voies ferrées pour ralentir l’armée allemande.',
            es: 'A partir de 1943, los Aliados toman la delantera. A comienzos de ese año, el ejército soviético vence al ejército alemán en Stalingrado. Los Aliados ya desembarcaron en el norte de África y luego desembarcan en Italia.\n\nEl **6 de junio de 1944**, los Aliados desembarcan en las playas de Normandía. Un **desembarco** es la llegada de soldados por mar a una costa controlada por el enemigo. El primer día, más de 150 000 soldados estadounidenses, británicos, canadienses y de otros países, entre ellos franceses, llegan a Normandía. Los resistentes sabotean las vías férreas para frenar al ejército alemán.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'De la Normandie à la victoire',
            es: 'De Normandía a la victoria',
          },
          steps: [
            {
              text: {
                fr: '6 juin 1944 : débarquement en Normandie.',
                es: '6 de junio de 1944: desembarco de Normandía.',
              },
            },
            {
              text: {
                fr: '15 août 1944 : second débarquement, en Provence, avec une grande armée française. Beaucoup de ses soldats viennent d’Afrique du Nord et d’Afrique de l’Ouest.',
                es: '15 de agosto de 1944: segundo desembarco, en Provenza, con un gran ejército francés. Muchos de sus soldados vienen del norte de África y de África Occidental.',
              },
            },
            {
              text: {
                fr: '25 août 1944 : Paris est libéré par les résistants, les soldats français du général Leclerc et l’armée américaine.',
                es: '25 de agosto de 1944: París es liberado por los resistentes, los soldados franceses del general Leclerc y el ejército estadounidense.',
              },
            },
            {
              text: {
                fr: 'Fin 1944 : presque toute la France est libérée. Le général de Gaulle dirige un gouvernement provisoire et rétablit la République.',
                es: 'Fines de 1944: casi toda Francia está liberada. El general de Gaulle dirige un gobierno provisional y restablece la República.',
              },
            },
            {
              text: {
                fr: '8 mai 1945 : l’Allemagne capitule, c’est-à-dire qu’elle se rend. La guerre est finie en Europe.',
                es: '8 de mayo de 1945: Alemania capitula, es decir, se rinde. La guerra termina en Europa.',
              },
            },
            {
              text: {
                fr: '2 septembre 1945 : le Japon capitule à son tour, après les bombes atomiques d’Hiroshima et de Nagasaki.',
                es: '2 de septiembre de 1945: Japón capitula a su vez, después de las bombas atómicas de Hiroshima y Nagasaki.',
              },
            },
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Pendant les combats de 1944, des soldats allemands commettent des massacres de civils. Le 10 juin 1944, à Oradour-sur-Glane, des soldats SS tuent plus de 600 personnes, dont des femmes et des enfants.\n\nEn 1945, les armées alliées ouvrent les camps. Les survivants, peu nombreux, rentrent chez eux. Le monde découvre ce qui s’y est passé.',
            es: 'Durante los combates de 1944, algunos soldados alemanes cometen masacres de civiles. El 10 de junio de 1944, en Oradour-sur-Glane, soldados de las SS matan a más de 600 personas, entre ellas mujeres y niños.\n\nEn 1945, los ejércitos aliados abren los campos. Los sobrevivientes, pocos, vuelven a sus casas. El mundo descubre lo que pasó allí.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-6-juin',
            kind: 'choice',
            prompt: {
              fr: 'Que se passe-t-il le 6 juin 1944 ?',
              es: '¿Qué pasa el 6 de junio de 1944?',
            },
            options: [
              {
                id: 'debarquement',
                text: {
                  fr: 'Les Alliés débarquent en Normandie.',
                  es: 'Los Aliados desembarcan en Normandía.',
                },
              },
              {
                id: 'paris',
                text: {
                  fr: 'Paris est libéré.',
                  es: 'París es liberado.',
                },
              },
              {
                id: 'capitulation',
                text: {
                  fr: 'L’Allemagne capitule.',
                  es: 'Alemania capitula.',
                },
              },
            ],
            answer: 'debarquement',
            hint: {
              fr: 'Relis la première étape de la libération.',
              es: 'Vuelve a leer el primer paso de la liberación.',
            },
            explanation: {
              fr: 'Le 6 juin 1944, c’est le débarquement en Normandie. Paris est libéré le 25 août 1944 et l’Allemagne capitule le 8 mai 1945.',
              es: 'El 6 de junio de 1944 es el desembarco de Normandía. París es liberado el 25 de agosto de 1944 y Alemania capitula el 8 de mayo de 1945.',
            },
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Replace les grandes dates de la guerre',
            es: 'Vuelve a colocar las grandes fechas de la guerra',
          },
          lab: {
            id: 'timeline',
            mode: 'placer',
            start: 1930,
            end: 1947,
            events: [
              {
                year: 1933,
                label: {
                  fr: 'Hitler au pouvoir en Allemagne',
                  es: 'Hitler en el poder en Alemania',
                },
              },
              {
                year: 1939,
                label: {
                  fr: 'L’Allemagne envahit la Pologne',
                  es: 'Alemania invade Polonia',
                },
              },
              {
                year: 1940,
                label: {
                  fr: 'Défaite de la France et armistice',
                  es: 'Derrota de Francia y armisticio',
                },
              },
              {
                year: 1941,
                label: {
                  fr: 'L’Allemagne attaque l’URSS',
                  es: 'Alemania ataca a la URSS',
                },
              },
              {
                year: 1942,
                label: {
                  fr: 'Rafle du Vél d’Hiv',
                  es: 'Redada del Velódromo de Invierno',
                },
              },
              {
                year: 1943,
                label: {
                  fr: 'Jean Moulin réunit la Résistance',
                  es: 'Jean Moulin reúne a la Resistencia',
                },
              },
              {
                year: 1944,
                label: {
                  fr: 'Débarquement en Normandie',
                  es: 'Desembarco de Normandía',
                },
              },
              {
                year: 1945,
                label: {
                  fr: 'Capitulation de l’Allemagne',
                  es: 'Capitulación de Alemania',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'se-souvenir',
      title: {
        fr: 'Repérer les traces de la guerre autour de soi',
        es: 'Encontrar las huellas de la guerra a tu alrededor',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'La Seconde Guerre mondiale fait des dizaines de millions de morts dans le monde, plus de civils que de soldats. Beaucoup meurent sous les bombardements, dans les massacres ou dans les camps.\n\nEn France, les traces de cette guerre sont partout. Sur les monuments aux morts, une liste 1939-1945 a été ajoutée. Des plaques rappellent des résistants fusillés. Sur les murs de nombreuses écoles, d’autres rappellent les élèves juifs déportés. Beaucoup de rues portent le nom de Jean Moulin ou du 8 mai 1945. Le village d’Oradour-sur-Glane est resté en ruines, pour qu’on n’oublie pas.',
            es: 'La Segunda Guerra Mundial causa decenas de millones de muertos en el mundo, más civiles que soldados. Muchos mueren bajo los bombardeos, en las masacres o en los campos.\n\nEn Francia, las huellas de esta guerra están por todas partes. En los monumentos a los muertos se agregó una lista 1939-1945. Unas placas recuerdan a resistentes fusilados. En las paredes de muchas escuelas, otras recuerdan a los alumnos judíos deportados. Muchas calles llevan el nombre de Jean Moulin o del 8 de mayo de 1945. El pueblo de Oradour-sur-Glane quedó en ruinas, para que no se olvide.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Des jours pour se souvenir',
            es: 'Días para recordar',
          },
          headers: [
            { fr: 'Date', es: 'Fecha' },
            { fr: 'Ce que l’on rappelle', es: 'Lo que se recuerda' },
          ],
          rows: [
            [
              { fr: '8 mai (jour férié)', es: '8 de mayo (día feriado)' },
              {
                fr: 'La victoire de 1945 et la fin de la guerre en Europe',
                es: 'La victoria de 1945 y el fin de la guerra en Europa',
              },
            ],
            [
              {
                fr: 'Dernier dimanche d’avril',
                es: 'Último domingo de abril',
              },
              {
                fr: 'Les victimes et les héros de la déportation',
                es: 'Las víctimas y los héroes de la deportación',
              },
            ],
            [
              { fr: '18 juin', es: '18 de junio' },
              {
                fr: 'L’appel du général de Gaulle, en 1940',
                es: 'El llamado del general de Gaulle, en 1940',
              },
            ],
            [
              { fr: 'Autour du 16 juillet', es: 'Alrededor del 16 de julio' },
              {
                fr: 'Les victimes des persécutions antisémites de l’État français, et les Justes',
                es: 'Las víctimas de las persecuciones antisemitas del Estado francés, y los Justos',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'En 1995, le président de la République reconnaît que l’État français a participé à la déportation des Juifs.',
            es: 'En 1995, el presidente de la República reconoce que el Estado francés participó en la deportación de los judíos.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Pour ne pas recommencer',
            es: 'Para no repetirlo',
          },
          body: {
            fr: 'En 1945, des pays fondent l’Organisation des Nations unies (ONU) pour garder la paix dans le monde. En Europe, d’anciens ennemis vont bientôt décider de s’unir.',
            es: 'En 1945, varios países fundan la Organización de las Naciones Unidas (ONU) para mantener la paz en el mundo. En Europa, antiguos enemigos pronto decidirán unirse.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-place-8-mai',
            kind: 'choice',
            prompt: {
              fr: 'Dans ta ville, une place s’appelle « place du 8-Mai-1945 ». Que rappelle ce nom ?',
              es: 'En tu ciudad, una plaza se llama «plaza del 8 de mayo de 1945». ¿Qué recuerda ese nombre?',
            },
            options: [
              {
                id: 'fin-europe',
                text: {
                  fr: 'La fin de la Seconde Guerre mondiale en Europe',
                  es: 'El fin de la Segunda Guerra Mundial en Europa',
                },
              },
              {
                id: 'armistice-1918',
                text: {
                  fr: 'L’armistice de la Première Guerre mondiale',
                  es: 'El armisticio de la Primera Guerra Mundial',
                },
              },
              {
                id: 'debarquement',
                text: {
                  fr: 'Le débarquement en Normandie',
                  es: 'El desembarco de Normandía',
                },
              },
            ],
            answer: 'fin-europe',
            hint: {
              fr: 'Cherche le 8 mai dans le tableau des jours pour se souvenir.',
              es: 'Busca el 8 de mayo en la tabla de días para recordar.',
            },
            explanation: {
              fr: 'Le 8 mai 1945, l’Allemagne capitule : la guerre est finie en Europe. L’armistice de 1918, c’est le 11 novembre ; le débarquement, le 6 juin 1944.',
              es: 'El 8 de mayo de 1945, Alemania capitula: la guerra termina en Europa. El armisticio de 1918 es el 11 de noviembre; el desembarco, el 6 de junio de 1944.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Le 1er septembre 1939, l’Allemagne **nazie** d’Hitler envahit la Pologne : la guerre recommence, vingt et un ans après 1918.',
      es: 'El 1 de septiembre de 1939, la Alemania **nazi** de Hitler invade Polonia: la guerra vuelve a empezar, veintiún años después de 1918.',
    },
    {
      fr: 'En juin 1940, la France est vaincue et **occupée**. Le **régime de Vichy** de Pétain supprime la République et collabore avec l’Allemagne nazie.',
      es: 'En junio de 1940, Francia es vencida y **ocupada**. El **régimen de Vichy** de Pétain suprime la República y colabora con la Alemania nazi.',
    },
    {
      fr: 'Des Français choisissent la **Résistance**, à Londres avec de Gaulle ou en France, au risque de leur vie.',
      es: 'Algunos franceses eligen la **Resistencia**, en Londres con de Gaulle o en Francia, arriesgando su vida.',
    },
    {
      fr: 'Les nazis assassinent près de 6 millions de Juifs d’Europe : c’est la **Shoah**. Environ 76 000 Juifs sont déportés de France, avec l’aide de la police de Vichy.',
      es: 'Los nazis asesinan a casi 6 millones de judíos de Europa: es la **Shoá**. Unos 76 000 judíos son deportados desde Francia, con la ayuda de la policía de Vichy.',
    },
    {
      fr: 'Après le **débarquement** du 6 juin 1944, la France est libérée. L’Allemagne capitule le 8 mai 1945.',
      es: 'Después del **desembarco** del 6 de junio de 1944, Francia es liberada. Alemania capitula el 8 de mayo de 1945.',
    },
  ],
  terms: [
    {
      term: { fr: 'Occupation', es: 'Ocupación' },
      definition: {
        fr: 'Les années 1940-1944, quand l’armée allemande contrôle la France.',
        es: 'Los años 1940-1944, cuando el ejército alemán controla Francia.',
      },
    },
    {
      term: { fr: 'régime de Vichy', es: 'régimen de Vichy' },
      definition: {
        fr: 'Le gouvernement de Pétain, de 1940 à 1944, qui remplace la République.',
        es: 'El gobierno de Pétain, de 1940 a 1944, que reemplaza a la República.',
      },
    },
    {
      term: { fr: 'collaboration', es: 'colaboración' },
      definition: {
        fr: 'Le choix de travailler avec l’Allemagne nazie qui occupe le pays.',
        es: 'La decisión de trabajar con la Alemania nazi que ocupa el país.',
      },
    },
    {
      term: { fr: 'Résistance', es: 'Resistencia' },
      definition: {
        fr: 'L’action de ceux qui luttent contre l’occupant et contre Vichy.',
        es: 'La acción de quienes luchan contra el ocupante y contra Vichy.',
      },
    },
    {
      term: { fr: 'antisémitisme', es: 'antisemitismo' },
      definition: {
        fr: 'La haine des Juifs.',
        es: 'El odio a los judíos.',
      },
    },
    {
      term: { fr: 'déportation', es: 'deportación' },
      definition: {
        fr: 'Le fait d’envoyer de force des personnes vers des camps, loin de chez elles.',
        es: 'El hecho de enviar a la fuerza a personas a campos, lejos de su casa.',
      },
    },
    {
      term: { fr: 'Shoah', es: 'Shoá' },
      definition: {
        fr: 'Le génocide des Juifs d’Europe par les nazis : près de 6 millions de morts.',
        es: 'El genocidio de los judíos de Europa por los nazis: casi 6 millones de muertos.',
      },
    },
    {
      term: { fr: 'débarquement', es: 'desembarco' },
      definition: {
        fr: 'L’arrivée de soldats par la mer sur une côte tenue par l’ennemi.',
        es: 'La llegada de soldados por mar a una costa controlada por el enemigo.',
      },
    },
  ],
  practice: [
    {
      id: 'mots-de-la-guerre',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque mot à sa définition.',
        es: 'Une cada palabra con su definición.',
      },
      pairs: [
        {
          id: 'collaboration',
          left: { fr: 'collaboration', es: 'colaboración' },
          right: {
            fr: 'travailler avec l’occupant nazi',
            es: 'trabajar con el ocupante nazi',
          },
        },
        {
          id: 'resistance',
          left: { fr: 'Résistance', es: 'Resistencia' },
          right: {
            fr: 'lutter contre l’occupant',
            es: 'luchar contra el ocupante',
          },
        },
        {
          id: 'exode',
          left: { fr: 'exode', es: 'éxodo' },
          right: {
            fr: 'la fuite des civils vers le sud en 1940',
            es: 'la huida de los civiles hacia el sur en 1940',
          },
        },
        {
          id: 'debarquement',
          left: { fr: 'débarquement', es: 'desembarco' },
          right: {
            fr: 'l’arrivée de soldats par la mer',
            es: 'la llegada de soldados por mar',
          },
        },
      ],
      hint: {
        fr: 'Commence par le mot que tu connais le mieux, puis procède par élimination.',
        es: 'Empieza por la palabra que mejor conoces y luego descarta.',
      },
      explanation: {
        fr: 'Collaborer, c’est travailler avec l’occupant ; résister, c’est lutter contre lui. L’exode est la fuite de 1940. Le débarquement amène des soldats par la mer.',
        es: 'Colaborar es trabajar con el ocupante; resistir es luchar contra él. El éxodo es la huida de 1940. El desembarco trae soldados por mar.',
      },
    },
    {
      id: 'appel-18-juin',
      kind: 'choice',
      prompt: {
        fr: 'Qui appelle les Français à continuer le combat, à la radio de Londres, le 18 juin 1940 ?',
        es: '¿Quién llama a los franceses a seguir combatiendo, por la radio de Londres, el 18 de junio de 1940?',
      },
      options: [
        {
          id: 'de-gaulle',
          text: { fr: 'Le général de Gaulle', es: 'El general de Gaulle' },
        },
        {
          id: 'petain',
          text: { fr: 'Le maréchal Pétain', es: 'El mariscal Pétain' },
        },
        {
          id: 'moulin',
          text: { fr: 'Jean Moulin', es: 'Jean Moulin' },
        },
      ],
      answer: 'de-gaulle',
      hint: {
        fr: 'Pétain, lui, demande l’armistice la veille.',
        es: 'Pétain, en cambio, pide el armisticio el día anterior.',
      },
      explanation: {
        fr: 'Le général de Gaulle refuse la défaite et parle depuis Londres. Pétain demande l’armistice le 17 juin. Jean Moulin réunit la Résistance plus tard, en 1943.',
        es: 'El general de Gaulle rechaza la derrota y habla desde Londres. Pétain pide el armisticio el 17 de junio. Jean Moulin reúne a la Resistencia más tarde, en 1943.',
      },
    },
    {
      id: 'zone-libre',
      kind: 'truefalse',
      prompt: {
        fr: 'Dans la zone « libre », les Français gardent toutes leurs libertés.',
        es: 'En la zona «libre», los franceses conservan todas sus libertades.',
      },
      answer: false,
      hint: {
        fr: 'Qui gouverne la zone sud, et que fait ce gouvernement ?',
        es: '¿Quién gobierna la zona sur y qué hace ese gobierno?',
      },
      explanation: {
        fr: 'Faux. La zone sud est gouvernée par le régime de Vichy, qui supprime les élections et les libertés.',
        es: 'Falso. La zona sur está gobernada por el régimen de Vichy, que suprime las elecciones y las libertades.',
      },
    },
    {
      id: 'collaborer-ou-resister',
      kind: 'classify',
      prompt: {
        fr: 'Collaboration ou Résistance ? Range chaque action.',
        es: '¿Colaboración o Resistencia? Clasifica cada acción.',
      },
      categories: [
        {
          id: 'collaboration',
          label: { fr: 'Collaboration', es: 'Colaboración' },
        },
        { id: 'resistance', label: { fr: 'Résistance', es: 'Resistencia' } },
      ],
      items: [
        {
          id: 'police',
          text: {
            fr: 'La police arrête des familles juives.',
            es: 'La policía detiene a familias judías.',
          },
          category: 'collaboration',
        },
        {
          id: 'milice',
          text: {
            fr: 'La Milice pourchasse des résistants.',
            es: 'La Milicia persigue a resistentes.',
          },
          category: 'collaboration',
        },
        {
          id: 'sto',
          text: {
            fr: 'Vichy envoie des jeunes travailler en Allemagne.',
            es: 'Vichy envía a jóvenes a trabajar en Alemania.',
          },
          category: 'collaboration',
        },
        {
          id: 'radio',
          text: {
            fr: 'De Gaulle parle à la radio de Londres.',
            es: 'De Gaulle habla por la radio de Londres.',
          },
          category: 'resistance',
        },
        {
          id: 'sabotage',
          text: {
            fr: 'Un cheminot sabote une voie ferrée.',
            es: 'Un ferroviario sabotea una vía férrea.',
          },
          category: 'resistance',
        },
        {
          id: 'journal',
          text: {
            fr: 'Une résistante imprime un journal interdit.',
            es: 'Una resistente imprime un periódico prohibido.',
          },
          category: 'resistance',
        },
        {
          id: 'cacher',
          text: {
            fr: 'Une famille cache un enfant juif.',
            es: 'Una familia esconde a un niño judío.',
          },
          category: 'resistance',
        },
      ],
      hint: {
        fr: 'Pour chaque action, demande-toi : aide-t-elle l’occupant nazi ou lutte-t-elle contre lui ?',
        es: 'Para cada acción, pregúntate: ¿ayuda al ocupante nazi o lucha contra él?',
      },
      explanation: {
        fr: 'Arrêter des Juifs, pourchasser les résistants et envoyer des jeunes en Allemagne aident l’occupant. Parler depuis Londres, saboter, imprimer en secret et cacher des persécutés, c’est résister.',
        es: 'Detener a judíos, perseguir a resistentes y enviar jóvenes a Alemania ayudan al ocupante. Hablar desde Londres, sabotear, imprimir en secreto y esconder a perseguidos es resistir.',
      },
    },
    {
      id: 'ete-1940',
      kind: 'order',
      prompt: {
        fr: 'Remets dans l’ordre les événements de l’été 1940.',
        es: 'Ordena los acontecimientos del verano de 1940.',
      },
      items: [
        {
          id: 'paris',
          text: {
            fr: 'Les soldats allemands entrent dans Paris.',
            es: 'Los soldados alemanes entran en París.',
          },
        },
        {
          id: 'petain',
          text: {
            fr: 'Pétain annonce qu’il faut cesser le combat.',
            es: 'Pétain anuncia que hay que dejar de combatir.',
          },
        },
        {
          id: 'appel',
          text: {
            fr: 'De Gaulle lance son appel depuis Londres.',
            es: 'De Gaulle lanza su llamado desde Londres.',
          },
        },
        {
          id: 'armistice',
          text: {
            fr: 'L’armistice est signé à Rethondes.',
            es: 'Se firma el armisticio en Rethondes.',
          },
        },
        {
          id: 'pleins-pouvoirs',
          text: {
            fr: 'Pétain reçoit tous les pouvoirs à Vichy.',
            es: 'Pétain recibe todos los poderes en Vichy.',
          },
        },
      ],
      hint: {
        fr: 'Les quatre premiers ont lieu en juin, le dernier en juillet. De Gaulle répond à Pétain.',
        es: 'Los cuatro primeros ocurren en junio y el último en julio. De Gaulle le responde a Pétain.',
      },
      explanation: {
        fr: 'Paris (14 juin), Pétain (17 juin), l’appel du général de Gaulle (18 juin), l’armistice (22 juin), les pleins pouvoirs (10 juillet).',
        es: 'París (14 de junio), Pétain (17 de junio), el llamado del general de Gaulle (18 de junio), el armisticio (22 de junio), los plenos poderes (10 de julio).',
      },
    },
    {
      id: 'juin-1940',
      kind: 'cloze',
      prompt: {
        fr: 'Complète le récit.',
        es: 'Completa el relato.',
      },
      text: {
        fr: 'En juin 1940, l’armée {1} entre dans Paris. Le maréchal {2} demande l’armistice. Son gouvernement s’installe ensuite à {3}.',
        es: 'En junio de 1940, el ejército {1} entra en París. El mariscal {2} pide el armisticio. Luego su gobierno se instala en {3}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'allemande', es: 'alemán' },
            { fr: 'italienne', es: 'italiano' },
            { fr: 'britannique', es: 'británico' },
          ],
          answer: 0,
        },
        { id: '2', options: ['Pétain', 'de Gaulle', 'Leclerc'], answer: 0 },
        { id: '3', options: ['Vichy', 'Londres', 'Strasbourg'], answer: 0 },
      ],
      hint: {
        fr: 'Londres est la ville de la France libre ; Leclerc libère Paris en 1944.',
        es: 'Londres es la ciudad de la Francia Libre; Leclerc libera París en 1944.',
      },
      explanation: {
        fr: 'L’armée allemande entre dans Paris le 14 juin. Pétain demande l’armistice, puis gouverne depuis Vichy. De Gaulle est à Londres ; Leclerc libère Paris en 1944.',
        es: 'El ejército alemán entra en París el 14 de junio. Pétain pide el armisticio y luego gobierna desde Vichy. De Gaulle está en Londres; Leclerc libera París en 1944.',
      },
    },
    {
      id: 'lois-de-vichy',
      kind: 'multi',
      prompt: {
        fr: 'Que fait le régime de Vichy contre les Juifs ?',
        es: '¿Qué hace el régimen de Vichy contra los judíos?',
      },
      options: [
        {
          id: 'metiers',
          text: {
            fr: 'Il leur interdit de nombreux métiers.',
            es: 'Les prohíbe muchos oficios.',
          },
        },
        {
          id: 'police',
          text: {
            fr: 'Sa police participe aux arrestations.',
            es: 'Su policía participa en las detenciones.',
          },
        },
        {
          id: 'recenser',
          text: {
            fr: 'Il les fait recenser, c’est-à-dire inscrire sur des listes.',
            es: 'Los hace censar, es decir, inscribir en listas.',
          },
        },
        {
          id: 'proteger',
          text: {
            fr: 'Il les protège tous de la déportation.',
            es: 'Los protege a todos de la deportación.',
          },
        },
        {
          id: 'londres',
          text: {
            fr: 'Il les aide à fuir vers Londres.',
            es: 'Los ayuda a huir hacia Londres.',
          },
        },
      ],
      answers: ['metiers', 'police', 'recenser'],
      hint: {
        fr: 'Vichy collabore avec l’Allemagne nazie, qui veut tuer les Juifs.',
        es: 'Vichy colabora con la Alemania nazi, que quiere matar a los judíos.',
      },
      explanation: {
        fr: 'Vichy exclut les Juifs de nombreux métiers, les fait inscrire sur des listes et sa police aide à les arrêter. Ce sont des Français, souvent anonymes, qui en ont caché et sauvé.',
        es: 'Vichy excluye a los judíos de muchos oficios, los hace inscribir en listas y su policía ayuda a detenerlos. Fueron franceses, a menudo anónimos, quienes escondieron y salvaron a algunos.',
      },
    },
    {
      id: 'maquis',
      kind: 'choice',
      prompt: {
        fr: 'En 1943, pourquoi des jeunes hommes partent-ils se cacher dans les maquis ?',
        es: 'En 1943, ¿por qué algunos jóvenes se van a esconder en los maquis?',
      },
      options: [
        {
          id: 'sto',
          text: {
            fr: 'Pour échapper au STO et lutter contre l’occupant',
            es: 'Para escapar del STO y luchar contra el ocupante',
          },
        },
        {
          id: 'travailler',
          text: {
            fr: 'Pour aller travailler en Allemagne',
            es: 'Para ir a trabajar a Alemania',
          },
        },
        {
          id: 'fin',
          text: {
            fr: 'Parce que la guerre est finie',
            es: 'Porque la guerra terminó',
          },
        },
      ],
      answer: 'sto',
      hint: {
        fr: 'Que doivent faire les jeunes Français à partir de 1943 ?',
        es: '¿Qué deben hacer los jóvenes franceses a partir de 1943?',
      },
      explanation: {
        fr: 'Le STO oblige les jeunes à partir travailler en Allemagne. Beaucoup refusent, se cachent dans les forêts et les montagnes et rejoignent la Résistance.',
        es: 'El STO obliga a los jóvenes a ir a trabajar a Alemania. Muchos se niegan, se esconden en los bosques y las montañas y se unen a la Resistencia.',
      },
    },
    {
      id: 'entre-deux-guerres',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Combien d’années séparent la fin de la Première Guerre mondiale (1918) et le début de la Seconde (1939) ?',
        es: '¿Cuántos años separan el fin de la Primera Guerra Mundial (1918) y el comienzo de la Segunda (1939)?',
      },
      answers: ['21'],
      suffix: { fr: 'ans', es: 'años' },
      hint: {
        fr: 'Soustrais l’année la plus ancienne de la plus récente.',
        es: 'Resta el año más antiguo del más reciente.',
      },
      explanation: {
        fr: '1939 − 1918 = 21. Un enfant né en 1918 fête ses 21 ans en 1939, l’année où la nouvelle guerre commence.',
        es: '1939 − 1918 = 21. Un niño nacido en 1918 cumple 21 años en 1939, el año en que empieza la nueva guerra.',
      },
    },
    {
      id: 'vote-des-femmes',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'En France, les hommes votent au suffrage universel depuis 1848. Les femmes votent pour la première fois en 1945. Combien d’années d’écart ?',
        es: 'En Francia, los hombres votan por sufragio universal desde 1848. Las mujeres votan por primera vez en 1945. ¿Cuántos años de diferencia hay?',
      },
      answers: ['97'],
      suffix: { fr: 'ans', es: 'años' },
      hint: {
        fr: 'Pose la soustraction 1945 − 1848.',
        es: 'Haz la resta 1945 − 1848.',
      },
      explanation: {
        fr: '1945 − 1848 = 97. Les Françaises ont attendu près d’un siècle de plus que les hommes.',
        es: '1945 − 1848 = 97. Las francesas esperaron casi un siglo más que los hombres.',
      },
    },
    {
      id: 'liste-deportes',
      kind: 'choice',
      prompt: {
        fr: 'Sur un monument aux morts, Yanis lit une liste « 1939-1945 » avec le mot « déportés ». Qui sont ces personnes ?',
        es: 'En un monumento a los muertos, Yanis lee una lista «1939-1945» con la palabra «deportados». ¿Quiénes son esas personas?',
      },
      options: [
        {
          id: 'camps',
          text: {
            fr: 'Des habitants arrêtés et envoyés dans des camps nazis, d’où ils ne sont pas revenus',
            es: 'Habitantes detenidos y enviados a campos nazis, de donde no volvieron',
          },
        },
        {
          id: 'exode',
          text: {
            fr: 'Des habitants partis vers le sud pendant l’exode',
            es: 'Habitantes que se fueron hacia el sur durante el éxodo',
          },
        },
        {
          id: 'poilus',
          text: {
            fr: 'Des soldats morts dans les tranchées',
            es: 'Soldados muertos en las trincheras',
          },
        },
      ],
      answer: 'camps',
      hint: {
        fr: 'Relis la définition de la déportation.',
        es: 'Vuelve a leer la definición de deportación.',
      },
      explanation: {
        fr: 'Les déportés ont été envoyés de force dans des camps nazis : des Juifs, des résistants, d’autres persécutés. Sur un monument, ce sont ceux qui y sont morts. Les tranchées, c’est 1914-1918.',
        es: 'Los deportados fueron enviados a la fuerza a campos nazis: judíos, resistentes y otros perseguidos. En un monumento, son los que murieron allí. Las trincheras son de 1914-1918.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-juin-1940',
      kind: 'choice',
      prompt: {
        fr: 'Que se passe-t-il en juin 1940 ?',
        es: '¿Qué pasa en junio de 1940?',
      },
      options: [
        {
          id: 'defaite',
          text: {
            fr: 'La France est vaincue et signe un armistice.',
            es: 'Francia es vencida y firma un armisticio.',
          },
        },
        {
          id: 'liberee',
          text: {
            fr: 'La France est libérée.',
            es: 'Francia es liberada.',
          },
        },
        {
          id: 'capitule',
          text: {
            fr: 'L’Allemagne capitule.',
            es: 'Alemania capitula.',
          },
        },
      ],
      answer: 'defaite',
      explanation: {
        fr: 'En juin 1940, l’armée française est battue en six semaines environ et l’armistice est signé le 22 juin. La libération vient en 1944, la capitulation allemande en 1945.',
        es: 'En junio de 1940, el ejército francés es vencido en unas seis semanas y el armisticio se firma el 22 de junio. La liberación llega en 1944 y la capitulación alemana en 1945.',
      },
    },
    {
      id: 'quiz-tickets',
      kind: 'truefalse',
      prompt: {
        fr: 'Pendant l’Occupation, il faut des tickets de rationnement pour acheter du pain, de la viande ou du sucre.',
        es: 'Durante la Ocupación, se necesitan cupones de racionamiento para comprar pan, carne o azúcar.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai. La nourriture manque. Chacun n’a droit qu’à une quantité limitée, et il faut faire la queue.',
        es: 'Verdadero. Falta comida. Cada persona solo tiene derecho a una cantidad limitada, y hay que hacer fila.',
      },
    },
    {
      id: 'quiz-vichy',
      kind: 'choice',
      prompt: {
        fr: 'Qu’est-ce que le régime de Vichy ?',
        es: '¿Qué es el régimen de Vichy?',
      },
      options: [
        {
          id: 'petain',
          text: {
            fr: 'Le gouvernement de Pétain, qui remplace la République et collabore avec l’Allemagne',
            es: 'El gobierno de Pétain, que reemplaza a la República y colabora con Alemania',
          },
        },
        {
          id: 'france-libre',
          text: {
            fr: 'Le gouvernement de la France libre, à Londres',
            es: 'El gobierno de la Francia Libre, en Londres',
          },
        },
        {
          id: 'resistance',
          text: {
            fr: 'Un mouvement de résistance',
            es: 'Un movimiento de resistencia',
          },
        },
      ],
      answer: 'petain',
      explanation: {
        fr: 'Le régime de Vichy est l’« État français » de Pétain, de 1940 à 1944. La France libre, à Londres, est dirigée par de Gaulle.',
        es: 'El régimen de Vichy es el «Estado francés» de Pétain, de 1940 a 1944. La Francia Libre, en Londres, la dirige de Gaulle.',
      },
    },
    {
      id: 'quiz-personnages',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque personne à son rôle.',
        es: 'Une a cada persona con su papel.',
      },
      pairs: [
        {
          id: 'petain',
          left: 'Philippe Pétain',
          right: {
            fr: 'chef du régime de Vichy',
            es: 'jefe del régimen de Vichy',
          },
        },
        {
          id: 'de-gaulle',
          left: 'Charles de Gaulle',
          right: {
            fr: 'chef de la France libre, à Londres',
            es: 'jefe de la Francia Libre, en Londres',
          },
        },
        {
          id: 'moulin',
          left: 'Jean Moulin',
          right: {
            fr: 'réunit les mouvements de résistance',
            es: 'reúne a los movimientos de resistencia',
          },
        },
        {
          id: 'hitler',
          left: 'Adolf Hitler',
          right: {
            fr: 'chef de l’Allemagne nazie',
            es: 'jefe de la Alemania nazi',
          },
        },
      ],
      explanation: {
        fr: 'Pétain dirige Vichy et collabore ; de Gaulle continue la guerre depuis Londres ; Jean Moulin unit la Résistance en France ; Hitler dirige l’Allemagne nazie.',
        es: 'Pétain dirige Vichy y colabora; de Gaulle continúa la guerra desde Londres; Jean Moulin une a la Resistencia en Francia; Hitler dirige la Alemania nazi.',
      },
    },
    {
      id: 'quiz-genocide',
      kind: 'choice',
      prompt: {
        fr: 'Qu’est-ce qu’un génocide ?',
        es: '¿Qué es un genocidio?',
      },
      options: [
        {
          id: 'peuple',
          text: {
            fr: 'La volonté de détruire tout un peuple',
            es: 'La voluntad de destruir a todo un pueblo',
          },
        },
        {
          id: 'bataille',
          text: {
            fr: 'Une bataille où beaucoup de soldats meurent',
            es: 'Una batalla donde mueren muchos soldados',
          },
        },
        {
          id: 'guerre',
          text: {
            fr: 'Une guerre entre deux pays voisins',
            es: 'Una guerra entre dos países vecinos',
          },
        },
      ],
      answer: 'peuple',
      explanation: {
        fr: 'Un génocide vise un peuple entier, enfants compris, pour ce qu’il est. La Shoah est le génocide des Juifs d’Europe.',
        es: 'Un genocidio apunta a un pueblo entero, incluidos los niños, por lo que es. La Shoá es el genocidio de los judíos de Europa.',
      },
    },
    {
      id: 'quiz-vel-d-hiv',
      kind: 'truefalse',
      prompt: {
        fr: 'Lors de la rafle du Vél d’Hiv, en juillet 1942, ce sont des policiers français qui arrêtent les Juifs à Paris.',
        es: 'Durante la redada del Velódromo de Invierno, en julio de 1942, son policías franceses quienes detienen a los judíos en París.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai. Le régime de Vichy collabore : sa police arrête plus de 13 000 Juifs, dont plus de 4 000 enfants.',
        es: 'Verdadero. El régimen de Vichy colabora: su policía detiene a más de 13 000 judíos, entre ellos más de 4000 niños.',
      },
    },
    {
      id: 'quiz-debarquement',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'En quelle année a lieu le débarquement en Normandie ?',
        es: '¿En qué año ocurre el desembarco de Normandía?',
      },
      answers: ['1944'],
      explanation: {
        fr: 'Le débarquement en Normandie a lieu le 6 juin 1944.',
        es: 'El desembarco de Normandía ocurre el 6 de junio de 1944.',
      },
    },
    {
      id: 'quiz-fin',
      kind: 'cloze',
      prompt: {
        fr: 'Complète.',
        es: 'Completa.',
      },
      text: {
        fr: 'L’Allemagne capitule le {1} 1945. La guerre continue en Asie jusqu’à la capitulation du {2}, en septembre.',
        es: 'Alemania capitula el {1} de 1945. La guerra continúa en Asia hasta la capitulación de {2}, en septiembre.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: '8 mai', es: '8 de mayo' },
            { fr: '11 novembre', es: '11 de noviembre' },
            { fr: '6 juin', es: '6 de junio' },
          ],
          answer: 0,
        },
        {
          id: '2',
          options: [
            { fr: 'Japon', es: 'Japón' },
            { fr: 'Royaume-Uni', es: 'Reino Unido' },
            { fr: 'Canada', es: 'Canadá' },
          ],
          answer: 0,
        },
      ],
      explanation: {
        fr: 'L’Allemagne capitule le 8 mai 1945. Le Japon, son allié, capitule le 2 septembre 1945. Le Royaume-Uni et le Canada sont des Alliés vainqueurs.',
        es: 'Alemania capitula el 8 de mayo de 1945. Japón, su aliado, capitula el 2 de septiembre de 1945. El Reino Unido y Canadá son Aliados vencedores.',
      },
    },
  ],
  flashcards: [
    {
      id: 'debut-guerre',
      front: {
        fr: 'Quand et comment la Seconde Guerre mondiale commence-t-elle ?',
        es: '¿Cuándo y cómo empieza la Segunda Guerra Mundial?',
      },
      back: {
        fr: 'Le 1er septembre 1939, quand l’Allemagne nazie envahit la Pologne.',
        es: 'El 1 de septiembre de 1939, cuando la Alemania nazi invade Polonia.',
      },
    },
    {
      id: 'appel-18-juin',
      front: {
        fr: 'Que se passe-t-il le 18 juin 1940 ?',
        es: '¿Qué pasa el 18 de junio de 1940?',
      },
      back: {
        fr: 'Depuis Londres, le général de Gaulle appelle les Français à continuer le combat.',
        es: 'Desde Londres, el general de Gaulle llama a los franceses a seguir combatiendo.',
      },
    },
    {
      id: 'vichy',
      front: {
        fr: 'Qui dirige le régime de Vichy, et que fait-il ?',
        es: '¿Quién dirige el régimen de Vichy y qué hace?',
      },
      back: {
        fr: 'Le maréchal Pétain. Il supprime la République et collabore avec l’Allemagne nazie.',
        es: 'El mariscal Pétain. Suprime la República y colabora con la Alemania nazi.',
      },
    },
    {
      id: 'shoah',
      front: {
        fr: 'Qu’est-ce que la Shoah ?',
        es: '¿Qué es la Shoá?',
      },
      back: {
        fr: 'Le génocide des Juifs d’Europe par les nazis : près de 6 millions de morts.',
        es: 'El genocidio de los judíos de Europa por los nazis: casi 6 millones de muertos.',
      },
    },
    {
      id: 'justes',
      front: {
        fr: 'Qui sont les Justes parmi les Nations ?',
        es: '¿Quiénes son los Justos entre las Naciones?',
      },
      back: {
        fr: 'Des personnes qui ont caché et sauvé des Juifs, au risque de leur vie.',
        es: 'Personas que escondieron y salvaron a judíos, arriesgando su vida.',
      },
    },
    {
      id: 'six-juin',
      front: {
        fr: 'Que se passe-t-il le 6 juin 1944 ?',
        es: '¿Qué pasa el 6 de junio de 1944?',
      },
      back: {
        fr: 'Le débarquement des Alliés en Normandie.',
        es: 'El desembarco de los Aliados en Normandía.',
      },
    },
    {
      id: 'huit-mai',
      front: {
        fr: 'Que rappelle le 8 mai 1945 ?',
        es: '¿Qué recuerda el 8 de mayo de 1945?',
      },
      back: {
        fr: 'La capitulation de l’Allemagne et la fin de la guerre en Europe.',
        es: 'La capitulación de Alemania y el fin de la guerra en Europa.',
      },
    },
  ],
}
