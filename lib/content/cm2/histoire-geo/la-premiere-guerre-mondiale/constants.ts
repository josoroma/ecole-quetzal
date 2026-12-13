import type { Lesson } from '@/lib/content/schema'

export const CM2_HISTOIRE_GEO_LA_PREMIERE_GUERRE_MONDIALE: Lesson = {
  slug: 'la-premiere-guerre-mondiale',
  title: {
    fr: 'Suivre la France dans la Première Guerre mondiale (1914-1918)',
    es: 'Seguir a Francia en la Primera Guerra Mundial (1914-1918)',
  },
  summary: {
    fr: 'De 1914 à 1918, les grandes puissances d’Europe et leurs empires se font la guerre. Tu vas voir pourquoi elle commence, comment vivent les soldats et les familles, et pourquoi chaque commune de France a un monument aux morts.',
    es: 'De 1914 a 1918, las grandes potencias de Europa y sus imperios se hacen la guerra. Vas a ver por qué empieza, cómo viven los soldados y las familias, y por qué cada municipio de Francia tiene un monumento a los muertos.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais expliquer avec des mots simples pourquoi la guerre commence en 1914 et pourquoi on l’appelle « mondiale ».',
      es: 'Sé explicar de forma sencilla por qué empieza la guerra en 1914 y por qué se llama «mundial».',
    },
    {
      fr: 'Je sais décrire la vie des soldats dans les tranchées.',
      es: 'Sé describir la vida de los soldados en las trincheras.',
    },
    {
      fr: 'Je sais dire qui fait la guerre à côté des soldats de France : les soldats des colonies, les femmes et les enfants à l’arrière.',
      es: 'Sé decir quién hace la guerra junto a los soldados de Francia: los soldados de las colonias, las mujeres y los niños en la retaguardia.',
    },
    {
      fr: 'Je sais expliquer ce que rappellent le 11 novembre et les monuments aux morts.',
      es: 'Sé explicar lo que recuerdan el 11 de noviembre y los monumentos a los muertos.',
    },
  ],
  programme: ['cycle3-2023'],
  sections: [
    {
      id: 'pourquoi-la-guerre',
      title: {
        fr: 'Comprendre pourquoi l’Europe entre en guerre',
        es: 'Entender por qué Europa entra en guerra',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Imagine une cour de récréation où deux bandes ont promis de se défendre. Une dispute entre deux élèves, et toute la cour se bat.\n\nEn 1914, l’Europe ressemble un peu à cette cour. Les grands pays sont rivaux : ils veulent plus de colonies, plus de commerce et des armées plus fortes. La France veut reprendre l’Alsace et la Moselle, que l’Allemagne lui a prises en 1871. Les pays sont liés par des **alliances** : des promesses de se défendre en cas de guerre.',
            es: 'Imagina un patio de recreo donde dos grupos prometieron defenderse. Basta una pelea entre dos alumnos para que todo el patio se pelee.\n\nEn 1914, Europa se parece un poco a ese patio. Los grandes países son rivales: quieren más colonias, más comercio y ejércitos más fuertes. Francia quiere recuperar Alsacia y Mosela, que Alemania le quitó en 1871. Los países están unidos por **alianzas**: promesas de defenderse en caso de guerra.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Le 28 juin 1914, à Sarajevo, un jeune nationaliste serbe tue l’héritier du trône d’Autriche-Hongrie. Un mois plus tard, l’Autriche-Hongrie déclare la guerre à la Serbie.\n\nLes alliances se mettent alors en marche. La Russie soutient la Serbie. L’Allemagne soutient l’Autriche-Hongrie et déclare la guerre à la Russie, puis à la France le 3 août. Le Royaume-Uni entre en guerre quand l’armée allemande envahit la Belgique. En quelques jours, toute l’Europe est en guerre.',
            es: 'El 28 de junio de 1914, en Sarajevo, un joven nacionalista serbio mata al heredero del trono de Austria-Hungría. Un mes después, Austria-Hungría le declara la guerra a Serbia.\n\nEntonces las alianzas se ponen en marcha. Rusia apoya a Serbia. Alemania apoya a Austria-Hungría y le declara la guerra a Rusia, y luego a Francia el 3 de agosto. El Reino Unido entra en la guerra cuando el ejército alemán invade Bélgica. En pocos días, toda Europa está en guerra.',
          },
        },
        {
          kind: 'table',
          caption: { fr: 'Les deux camps', es: 'Los dos bandos' },
          headers: [
            { fr: 'Les Alliés', es: 'Los Aliados' },
            { fr: 'Les Empires centraux', es: 'Los Imperios Centrales' },
          ],
          rows: [
            [
              { fr: 'France', es: 'Francia' },
              { fr: 'Allemagne', es: 'Alemania' },
            ],
            [
              { fr: 'Royaume-Uni', es: 'Reino Unido' },
              { fr: 'Autriche-Hongrie', es: 'Austria-Hungría' },
            ],
            [
              { fr: 'Russie (jusqu’en 1917)', es: 'Rusia (hasta 1917)' },
              { fr: 'Empire ottoman', es: 'Imperio otomano' },
            ],
            [
              { fr: 'Italie (à partir de 1915)', es: 'Italia (desde 1915)' },
              {
                fr: 'Bulgarie (à partir de 1915)',
                es: 'Bulgaria (desde 1915)',
              },
            ],
            [
              {
                fr: 'États-Unis (à partir de 1917)',
                es: 'Estados Unidos (desde 1917)',
              },
              '—',
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Pourquoi « mondiale » ?',
            es: '¿Por qué «mundial»?',
          },
          body: {
            fr: 'Les pays en guerre ont des colonies en Afrique, en Asie et en Océanie. Des soldats arrivent de ces territoires, mais aussi du Canada, d’Australie et, en 1917, des États-Unis. On se bat en Europe, au Moyen-Orient, en Afrique et sur les mers.',
            es: 'Los países en guerra tienen colonias en África, Asia y Oceanía. Llegan soldados de esos territorios, pero también de Canadá, de Australia y, en 1917, de Estados Unidos. Se combate en Europa, en Oriente Medio, en África y en los mares.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Parcours les quatre années de guerre',
            es: 'Recorre los cuatro años de guerra',
          },
          lab: {
            id: 'timeline',
            mode: 'explorer',
            start: 1913,
            end: 1920,
            events: [
              {
                year: 1914,
                label: {
                  fr: 'Début de la guerre',
                  es: 'Comienzo de la guerra',
                },
                detail: {
                  fr: 'Le 1er août, la France appelle ses hommes à l’armée : c’est la mobilisation générale. L’Allemagne déclare la guerre à la France le 3 août.',
                  es: 'El 1 de agosto, Francia llama a sus hombres al ejército: es la movilización general. Alemania le declara la guerra a Francia el 3 de agosto.',
                },
              },
              {
                year: 1914,
                label: {
                  fr: 'Bataille de la Marne',
                  es: 'Batalla del Marne',
                },
                detail: {
                  fr: 'En septembre, Français et Britanniques arrêtent l’armée allemande à l’est de Paris.',
                  es: 'En septiembre, franceses y británicos detienen al ejército alemán al este de París.',
                },
              },
              {
                year: 1914,
                end: 1918,
                label: {
                  fr: 'La guerre des tranchées',
                  es: 'La guerra de trincheras',
                },
                detail: {
                  fr: 'Fin 1914, les armées s’enterrent face à face, de la mer du Nord à la Suisse. Le front bouge très peu jusqu’en 1918.',
                  es: 'A fines de 1914, los ejércitos se entierran frente a frente, del mar del Norte a Suiza. El frente casi no se mueve hasta 1918.',
                },
              },
              {
                year: 1915,
                label: {
                  fr: 'Première grande attaque au gaz',
                  es: 'Primer gran ataque con gas',
                },
                detail: {
                  fr: 'En avril, l’armée allemande lâche un gaz toxique près d’Ypres, en Belgique. Les deux camps en utilisent ensuite.',
                  es: 'En abril, el ejército alemán suelta un gas tóxico cerca de Ypres, en Bélgica. Después, los dos bandos lo usan.',
                },
              },
              {
                year: 1916,
                label: {
                  fr: 'Bataille de Verdun',
                  es: 'Batalla de Verdún',
                },
                detail: {
                  fr: 'De février à décembre, Français et Allemands se battent autour de Verdun. Des centaines de milliers de soldats y sont tués ou blessés.',
                  es: 'De febrero a diciembre, franceses y alemanes combaten alrededor de Verdún. Cientos de miles de soldados mueren o quedan heridos allí.',
                },
              },
              {
                year: 1917,
                label: {
                  fr: 'Les États-Unis entrent en guerre',
                  es: 'Estados Unidos entra en la guerra',
                },
                detail: {
                  fr: 'En avril, ils rejoignent les Alliés. La même année, la Russie, en pleine révolution, arrête de se battre.',
                  es: 'En abril se unen a los Aliados. Ese mismo año, Rusia, en plena revolución, deja de combatir.',
                },
              },
              {
                year: 1918,
                label: {
                  fr: 'Armistice du 11 novembre',
                  es: 'Armisticio del 11 de noviembre',
                },
                detail: {
                  fr: 'L’Allemagne et les Alliés signent un accord pour arrêter les combats. À 11 heures, les armes se taisent.',
                  es: 'Alemania y los Aliados firman un acuerdo para detener los combates. A las 11 de la mañana, las armas callan.',
                },
              },
              {
                year: 1919,
                label: {
                  fr: 'Traité de Versailles',
                  es: 'Tratado de Versalles',
                },
                detail: {
                  fr: 'Signé le 28 juin, ce traité de paix rend l’Alsace et la Moselle à la France.',
                  es: 'Firmado el 28 de junio, este tratado de paz le devuelve Alsacia y Mosela a Francia.',
                },
              },
            ],
          },
          caption: {
            fr: 'Touche un événement pour lire ce qui se passe. La bande longue montre une période.',
            es: 'Toca un acontecimiento para leer lo que pasa. La franja larga muestra un período.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-declencheur',
            kind: 'choice',
            prompt: {
              fr: 'Quel événement déclenche la guerre à l’été 1914 ?',
              es: '¿Qué acontecimiento desencadena la guerra en el verano de 1914?',
            },
            options: [
              {
                id: 'sarajevo',
                text: {
                  fr: 'L’assassinat de l’héritier d’Autriche-Hongrie à Sarajevo',
                  es: 'El asesinato del heredero de Austria-Hungría en Sarajevo',
                },
              },
              {
                id: 'alsace',
                text: {
                  fr: 'La perte de l’Alsace et de la Moselle',
                  es: 'La pérdida de Alsacia y Mosela',
                },
              },
              {
                id: 'pologne',
                text: {
                  fr: 'L’invasion de la Pologne',
                  es: 'La invasión de Polonia',
                },
              },
            ],
            answer: 'sarajevo',
            hint: {
              fr: 'Cherche l’événement de juin 1914, pas une rivalité plus ancienne.',
              es: 'Busca el acontecimiento de junio de 1914, no una rivalidad más antigua.',
            },
            explanation: {
              fr: 'L’assassinat de Sarajevo, le 28 juin 1914, met les alliances en marche. La perte de l’Alsace-Moselle date de 1871 : c’est une rivalité ancienne. L’invasion de la Pologne déclenche la guerre suivante, en 1939.',
              es: 'El asesinato de Sarajevo, el 28 de junio de 1914, pone en marcha las alianzas. La pérdida de Alsacia-Mosela es de 1871: es una rivalidad antigua. La invasión de Polonia desencadena la guerra siguiente, en 1939.',
            },
          },
        },
      ],
    },
    {
      id: 'les-tranchees',
      title: {
        fr: 'Vivre et combattre dans les tranchées',
        es: 'Vivir y combatir en las trincheras',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'En août 1914, beaucoup pensent que la guerre sera courte. Elle va durer plus de quatre ans.\n\nUne **tranchée** est un long fossé creusé dans la terre, où les soldats s’abritent des balles et des obus. Les soldats français y vivent des jours et des nuits. On les surnomme les **poilus**.',
            es: 'En agosto de 1914, muchos creen que la guerra será corta. Va a durar más de cuatro años.\n\nUna **trinchera** es una larga zanja cavada en la tierra, donde los soldados se protegen de las balas y de los obuses. Los soldados franceses viven allí días y noches. Los llaman *poilus* («peludos»).',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: '1914 : comment les armées finissent sous terre',
            es: '1914: cómo los ejércitos terminan bajo tierra',
          },
          steps: [
            {
              text: {
                fr: 'Août : les armées allemandes traversent la Belgique et entrent en France. Elles avancent vers Paris.',
                es: 'Agosto: los ejércitos alemanes cruzan Bélgica y entran en Francia. Avanzan hacia París.',
              },
            },
            {
              text: {
                fr: 'Septembre : Français et Britanniques les arrêtent sur la Marne, une rivière à l’est de Paris.',
                es: 'Septiembre: franceses y británicos los detienen en el Marne, un río al este de París.',
              },
            },
            {
              text: {
                fr: 'Automne : chaque armée essaie de contourner l’autre par le nord, jusqu’à la mer.',
                es: 'Otoño: cada ejército intenta rodear al otro por el norte, hasta el mar.',
              },
            },
            {
              text: {
                fr: 'Fin 1914 : personne ne peut avancer. Les deux armées creusent des tranchées face à face, sur plus de 700 kilomètres, de la mer du Nord à la Suisse.',
                es: 'Fines de 1914: nadie puede avanzar. Los dos ejércitos cavan trincheras frente a frente, a lo largo de más de 700 kilómetros, del mar del Norte a Suiza.',
              },
            },
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Dans la tranchée, il y a la boue, le froid, les rats et les poux. Le bruit des obus ne s’arrête presque jamais. Entre les tranchées ennemies s’étend le **no man’s land**, une bande de terre où personne ne peut rester en vie.\n\nPour attaquer, les soldats sortent de la tranchée et courent sous le feu des mitrailleuses. En 1916, à **Verdun**, la bataille dure dix mois. En 1917, après une attaque très meurtrière, des soldats refusent de repartir à l’assaut : on parle des mutineries.',
            es: 'En la trinchera hay barro, frío, ratas y piojos. El ruido de los obuses casi nunca se detiene. Entre las trincheras enemigas se extiende la **tierra de nadie** (*no man’s land*), una franja donde nadie puede quedarse con vida.\n\nPara atacar, los soldados salen de la trinchera y corren bajo el fuego de las ametralladoras. En 1916, en **Verdún**, la batalla dura diez meses. En 1917, después de un ataque muy mortífero, algunos soldados se niegan a volver al asalto: se habla de los motines.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Des armes nouvelles, plus destructrices',
            es: 'Armas nuevas, más destructivas',
          },
          headers: [
            { fr: 'Arme', es: 'Arma' },
            { fr: 'Ce qu’elle fait', es: 'Lo que hace' },
          ],
          rows: [
            [
              { fr: 'Mitrailleuse', es: 'Ametralladora' },
              {
                fr: 'Elle tire des centaines de balles par minute.',
                es: 'Dispara cientos de balas por minuto.',
              },
            ],
            [
              { fr: 'Canon et obus', es: 'Cañón y obús' },
              {
                fr: 'L’obus explose en retombant et détruit tout autour.',
                es: 'El obús explota al caer y destruye todo a su alrededor.',
              },
            ],
            [
              { fr: 'Gaz de combat (1915)', es: 'Gas de combate (1915)' },
              {
                fr: 'Il brûle les yeux et les poumons. Les soldats portent des masques.',
                es: 'Quema los ojos y los pulmones. Los soldados usan máscaras.',
              },
            ],
            [
              { fr: 'Char (1916)', es: 'Tanque (1916)' },
              {
                fr: 'Un véhicule blindé qui roule sur les barbelés et les trous.',
                es: 'Un vehículo blindado que pasa sobre las alambradas y los hoyos.',
              },
            ],
            [
              { fr: 'Avion', es: 'Avión' },
              {
                fr: 'D’abord pour observer l’ennemi, puis pour combattre.',
                es: 'Primero para observar al enemigo, luego para combatir.',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Le front, ce n’est pas toute la France',
            es: 'El frente no es toda Francia',
          },
          body: {
            fr: 'Le **front** est la zone où les armées se font face. Il passe dans le nord et l’est du pays. Le reste du pays, loin des combats, s’appelle **l’arrière**.',
            es: 'El **frente** es la zona donde los ejércitos se enfrentan. Pasa por el norte y el este del país. El resto del país, lejos de los combates, se llama **la retaguardia**.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-tranchees',
            kind: 'truefalse',
            prompt: {
              fr: 'À la fin de 1914, une ligne de tranchées va de la mer du Nord à la Suisse.',
              es: 'A fines de 1914, una línea de trincheras va del mar del Norte a Suiza.',
            },
            answer: true,
            hint: {
              fr: 'Relis la dernière étape de 1914.',
              es: 'Vuelve a leer el último paso de 1914.',
            },
            explanation: {
              fr: 'Vrai. Aucune armée ne peut plus avancer. Les deux s’enterrent face à face sur plus de 700 kilomètres.',
              es: 'Verdadero. Ningún ejército puede avanzar. Los dos se entierran frente a frente a lo largo de más de 700 kilómetros.',
            },
          },
        },
      ],
    },
    {
      id: 'soldats-des-colonies',
      title: {
        fr: 'Reconnaître les soldats venus des colonies',
        es: 'Reconocer a los soldados venidos de las colonias',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une **colonie** est un territoire dominé et gouverné par un autre pays, souvent très loin de lui. En 1914, la France possède un grand empire colonial, surtout en Afrique et en Asie.\n\nPendant la guerre, la France fait venir plusieurs centaines de milliers de soldats de ses colonies. Beaucoup sont recrutés de force. Ils combattent sur le front, à Verdun et ailleurs. D’autres hommes viennent des colonies et de Chine pour travailler dans les usines et les ports.',
            es: 'Una **colonia** es un territorio dominado y gobernado por otro país, a menudo muy lejano. En 1914, Francia posee un gran imperio colonial, sobre todo en África y en Asia.\n\nDurante la guerra, Francia trae varios cientos de miles de soldados de sus colonias. Muchos son reclutados a la fuerza. Combaten en el frente, en Verdún y en otros lugares. Otros hombres llegan de las colonias y de China para trabajar en las fábricas y los puertos.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'D’où viennent les soldats de l’empire français ?',
            es: '¿De dónde vienen los soldados del imperio francés?',
          },
          headers: [
            { fr: 'Région de l’empire', es: 'Región del imperio' },
            { fr: 'Pays d’aujourd’hui', es: 'Países de hoy' },
          ],
          rows: [
            [
              { fr: 'Afrique du Nord', es: 'Norte de África' },
              {
                fr: 'Algérie, Tunisie, Maroc',
                es: 'Argelia, Túnez, Marruecos',
              },
            ],
            [
              { fr: 'Afrique de l’Ouest', es: 'África Occidental' },
              {
                fr: 'Sénégal, Mali, Guinée, Côte d’Ivoire, Bénin et d’autres',
                es: 'Senegal, Malí, Guinea, Costa de Marfil, Benín y otros',
              },
            ],
            ['Madagascar', 'Madagascar'],
            [
              { fr: 'Indochine', es: 'Indochina' },
              {
                fr: 'Viêt Nam, Laos, Cambodge',
                es: 'Vietnam, Laos, Camboya',
              },
            ],
            [
              {
                fr: 'Antilles, Guyane, La Réunion',
                es: 'Antillas, Guayana, La Reunión',
              },
              {
                fr: 'aujourd’hui des départements français',
                es: 'hoy departamentos franceses',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Les « tirailleurs sénégalais »',
            es: 'Los «tiradores senegaleses»',
          },
          body: {
            fr: 'On appelle ainsi les soldats d’Afrique de l’Ouest et d’Afrique centrale. Ils ne viennent pas tous du Sénégal : le nom vient du premier bataillon, créé au Sénégal en 1857.',
            es: 'Así se llama a los soldados de África Occidental y de África Central. No todos vienen de Senegal: el nombre viene del primer batallón, creado en Senegal en 1857.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'La plupart de ces soldats ne sont pas citoyens français. Même après avoir combattu, ils n’ont pas les mêmes droits que les soldats nés en France. Le Royaume-Uni fait lui aussi venir des soldats de son empire, par exemple d’Inde.',
            es: 'La mayoría de estos soldados no son ciudadanos franceses. Incluso después de haber combatido, no tienen los mismos derechos que los soldados nacidos en Francia. El Reino Unido también trae soldados de su imperio, por ejemplo de la India.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-tirailleurs',
            kind: 'truefalse',
            prompt: {
              fr: 'Les « tirailleurs sénégalais » viennent tous du Sénégal.',
              es: 'Los «tiradores senegaleses» vienen todos de Senegal.',
            },
            answer: false,
            hint: {
              fr: 'Relis d’où vient leur nom.',
              es: 'Vuelve a leer de dónde viene su nombre.',
            },
            explanation: {
              fr: 'Faux. Ils viennent de toute l’Afrique de l’Ouest et d’Afrique centrale. Le nom vient seulement du premier bataillon.',
              es: 'Falso. Vienen de toda África Occidental y de África Central. El nombre viene solo del primer batallón.',
            },
          },
        },
      ],
    },
    {
      id: 'l-arriere',
      title: {
        fr: 'Voir comment l’arrière travaille pour la guerre',
        es: 'Ver cómo la retaguardia trabaja para la guerra',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Environ 8 millions d’hommes partent à l’armée. Dans les villages, il reste les femmes, les enfants et les plus âgés. Ce sont eux qui font les moissons de l’été 1914.\n\nEn ville, des femmes prennent des métiers d’hommes : elles conduisent les tramways, distribuent le courrier, travaillent à l’usine. Celles qui fabriquent des obus sont appelées les **munitionnettes**.',
            es: 'Unos 8 millones de hombres se van al ejército. En los pueblos quedan las mujeres, los niños y los mayores. Son ellos quienes hacen las cosechas del verano de 1914.\n\nEn la ciudad, algunas mujeres toman oficios de hombres: manejan los tranvías, reparten el correo, trabajan en la fábrica. A las que fabrican obuses las llaman *munitionnettes* (obreras de las municiones).',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Qui fait quoi à l’arrière ?',
            es: '¿Quién hace qué en la retaguardia?',
          },
          headers: [
            { fr: 'Qui', es: 'Quién' },
            { fr: 'Ce qu’ils font', es: 'Lo que hacen' },
          ],
          rows: [
            [
              { fr: 'Paysannes', es: 'Campesinas' },
              {
                fr: 'Elles labourent, moissonnent et soignent les bêtes.',
                es: 'Aran, cosechan y cuidan a los animales.',
              },
            ],
            [
              { fr: 'Ouvrières', es: 'Obreras' },
              {
                fr: 'Elles fabriquent des obus et des armes dans les usines.',
                es: 'Fabrican obuses y armas en las fábricas.',
              },
            ],
            [
              { fr: 'Infirmières', es: 'Enfermeras' },
              {
                fr: 'Elles soignent les blessés dans les hôpitaux.',
                es: 'Cuidan a los heridos en los hospitales.',
              },
            ],
            [
              { fr: 'Enfants', es: 'Niños' },
              {
                fr: 'Ils aident aux champs, écrivent aux soldats, collectent de l’argent.',
                es: 'Ayudan en el campo, escriben a los soldados, juntan dinero.',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Les familles et les soldats s’écrivent des millions de lettres. Les lettres des soldats sont souvent lues par l’armée, qui efface ce qui pourrait renseigner l’ennemi.\n\nLes prix montent, certains produits manquent, et le sucre est rationné à la fin de la guerre : chacun n’a droit qu’à une petite quantité. Dans le nord et l’est, une partie du pays est occupée par l’armée allemande pendant toute la guerre.',
            es: 'Las familias y los soldados se escriben millones de cartas. El ejército suele leer las cartas de los soldados y borra lo que podría informar al enemigo.\n\nLos precios suben, faltan algunos productos y el azúcar se raciona al final de la guerra: cada persona solo tiene derecho a una pequeña cantidad. En el norte y el este, una parte del país está ocupada por el ejército alemán durante toda la guerra.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Après la guerre',
            es: 'Después de la guerra',
          },
          body: {
            fr: 'Les femmes ont fait tourner le pays pendant quatre ans. Pourtant, en France, elles n’obtiennent le droit de vote qu’en 1944.',
            es: 'Las mujeres mantuvieron el país en marcha durante cuatro años. Sin embargo, en Francia solo obtienen el derecho al voto en 1944.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-munitionnette',
            kind: 'choice',
            prompt: {
              fr: 'Qu’est-ce qu’une munitionnette ?',
              es: '¿Qué es una *munitionnette*?',
            },
            options: [
              {
                id: 'ouvriere',
                text: {
                  fr: 'Une ouvrière qui fabrique des obus',
                  es: 'Una obrera que fabrica obuses',
                },
              },
              {
                id: 'infirmiere',
                text: {
                  fr: 'Une infirmière qui soigne les blessés',
                  es: 'Una enfermera que cuida a los heridos',
                },
              },
              {
                id: 'soldate',
                text: {
                  fr: 'Une femme soldat dans les tranchées',
                  es: 'Una mujer soldado en las trincheras',
                },
              },
            ],
            answer: 'ouvriere',
            hint: {
              fr: 'Le mot ressemble à « munitions ».',
              es: 'La palabra se parece a «municiones».',
            },
            explanation: {
              fr: 'Les munitionnettes travaillent dans les usines d’armement. Les Françaises ne combattent pas dans les tranchées.',
              es: 'Las *munitionnettes* trabajan en las fábricas de armas. Las francesas no combaten en las trincheras.',
            },
          },
        },
      ],
    },
    {
      id: 'armistice-et-bilan',
      title: {
        fr: 'Comprendre le 11 novembre 1918 et le bilan de la guerre',
        es: 'Entender el 11 de noviembre de 1918 y el balance de la guerra',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'En 1918, avec l’aide des soldats américains et des chars, les Alliés repoussent l’armée allemande. L’Allemagne demande à arrêter les combats.\n\nLe **11 novembre 1918**, à l’aube, un **armistice** est signé dans un wagon, à Rethondes, dans la forêt de Compiègne. Un armistice est un accord pour arrêter les combats. À 11 heures, les clairons sonnent et les cloches des églises carillonnent dans toute la France. La paix est signée plus tard, au traité de Versailles, en 1919.',
            es: 'En 1918, con la ayuda de los soldados estadounidenses y de los tanques, los Aliados hacen retroceder al ejército alemán. Alemania pide detener los combates.\n\nEl **11 de noviembre de 1918**, al amanecer, se firma un **armisticio** en un vagón de tren, en Rethondes, en el bosque de Compiègne. Un armisticio es un acuerdo para detener los combates. A las 11, suenan las cornetas y repican las campanas de las iglesias en toda Francia. La paz se firma más tarde, en el tratado de Versalles, en 1919.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Environ un soldat français mobilisé sur six est mort',
            es: 'Murió cerca de uno de cada seis soldados franceses movilizados',
          },
          visual: { kind: 'grid', rows: 1, cols: 6, filled: 1 },
          caption: {
            fr: 'Selon les estimations des historiens, environ 1,4 million de soldats français sont morts. Des millions d’autres sont blessés.',
            es: 'Según las estimaciones de los historiadores, murieron unos 1,4 millones de soldados franceses. Millones más quedaron heridos.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Dans le monde, entre 8 et 10 millions de soldats sont morts, selon les estimations. Des millions de civils aussi. En France, des soldats reviennent avec le visage abîmé : on les appelle les **gueules cassées**. Des centaines de milliers d’enfants ont perdu leur père. Dans le nord-est, des villages entiers sont détruits ; autour de Verdun, plusieurs n’ont jamais été reconstruits.',
            es: 'En el mundo murieron entre 8 y 10 millones de soldados, según las estimaciones. También millones de civiles. En Francia, algunos soldados vuelven con el rostro destrozado: los llaman *gueules cassées* («caras rotas»). Cientos de miles de niños perdieron a su padre. En el noreste, pueblos enteros quedan destruidos; alrededor de Verdún, varios nunca se reconstruyeron.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-armistice',
            kind: 'choice',
            prompt: {
              fr: 'Qu’est-ce qu’un armistice ?',
              es: '¿Qué es un armisticio?',
            },
            options: [
              {
                id: 'accord',
                text: {
                  fr: 'Un accord pour arrêter les combats',
                  es: 'Un acuerdo para detener los combates',
                },
              },
              {
                id: 'traite',
                text: {
                  fr: 'Le traité de paix qui fixe les nouvelles frontières',
                  es: 'El tratado de paz que fija las nuevas fronteras',
                },
              },
              {
                id: 'bataille',
                text: {
                  fr: 'La dernière grande bataille de la guerre',
                  es: 'La última gran batalla de la guerra',
                },
              },
            ],
            answer: 'accord',
            hint: {
              fr: 'Le 11 novembre 1918, la guerre s’arrête, mais la paix n’est pas encore signée.',
              es: 'El 11 de noviembre de 1918 la guerra se detiene, pero la paz todavía no está firmada.',
            },
            explanation: {
              fr: 'L’armistice du 11 novembre 1918 arrête les combats. Le traité de paix, qui fixe les frontières, est signé à Versailles en 1919.',
              es: 'El armisticio del 11 de noviembre de 1918 detiene los combates. El tratado de paz, que fija las fronteras, se firma en Versalles en 1919.',
            },
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Replace les dates de la guerre et du souvenir',
            es: 'Vuelve a colocar las fechas de la guerra y del recuerdo',
          },
          lab: {
            id: 'timeline',
            mode: 'placer',
            start: 1912,
            end: 1924,
            events: [
              {
                year: 1914,
                label: {
                  fr: 'Début de la guerre',
                  es: 'Comienzo de la guerra',
                },
              },
              {
                year: 1916,
                label: {
                  fr: 'Bataille de Verdun',
                  es: 'Batalla de Verdún',
                },
              },
              {
                year: 1917,
                label: {
                  fr: 'Les États-Unis entrent en guerre',
                  es: 'Estados Unidos entra en la guerra',
                },
              },
              {
                year: 1918,
                label: {
                  fr: 'Armistice du 11 novembre',
                  es: 'Armisticio del 11 de noviembre',
                },
              },
              {
                year: 1919,
                label: {
                  fr: 'Traité de Versailles',
                  es: 'Tratado de Versalles',
                },
              },
              {
                year: 1921,
                label: {
                  fr: 'Le Soldat inconnu est enterré sous l’Arc de triomphe',
                  es: 'El Soldado Desconocido es enterrado bajo el Arco de Triunfo',
                },
              },
              {
                year: 1922,
                label: {
                  fr: 'Le 11 novembre devient un jour férié',
                  es: 'El 11 de noviembre se vuelve día feriado',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'monuments-aux-morts',
      title: {
        fr: 'Lire un monument aux morts',
        es: 'Leer un monumento a los muertos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Après la guerre, presque chaque commune de France construit un **monument aux morts**, la plupart au début des années 1920. On y grave les noms des soldats de la commune morts pour la France. Chaque 11 novembre, les habitants s’y rassemblent pour se souvenir.\n\nÀ Paris, un soldat dont on ne connaît pas le nom est enterré sous l’Arc de triomphe en 1921. Ce **Soldat inconnu** représente tous les morts. Depuis 1923, une flamme y est ravivée chaque soir.',
            es: 'Después de la guerra, casi todos los municipios de Francia construyen un **monumento a los muertos**, la mayoría a comienzos de la década de 1920. Allí se graban los nombres de los soldados del municipio muertos por Francia. Cada 11 de noviembre, los habitantes se reúnen allí para recordar.\n\nEn París, un soldado cuyo nombre no se conoce es enterrado bajo el Arco de Triunfo en 1921. Este **Soldado Desconocido** representa a todos los muertos. Desde 1923, allí se reaviva una llama cada noche.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Observer le monument de sa commune',
            es: 'Observar el monumento de tu municipio',
          },
          steps: [
            {
              text: {
                fr: 'Lis l’inscription : elle dit souvent que la commune honore ses enfants morts pour la France.',
                es: 'Lee la inscripción: a menudo dice que el municipio honra a sus hijos muertos por Francia.',
              },
            },
            {
              text: {
                fr: 'Regarde les dates : 1914-1918. Souvent, une autre liste a été ajoutée plus tard pour 1939-1945.',
                es: 'Mira las fechas: 1914-1918. A menudo se agregó más tarde otra lista para 1939-1945.',
              },
            },
            {
              text: {
                fr: 'Compte les noms. Dans un petit village, il y en a parfois des dizaines.',
                es: 'Cuenta los nombres. En un pueblo pequeño, a veces hay decenas.',
              },
            },
            {
              text: {
                fr: 'Cherche les noms de famille qui reviennent : ce sont souvent des frères ou des cousins.',
                es: 'Busca los apellidos que se repiten: a menudo son hermanos o primos.',
              },
            },
            {
              text: {
                fr: 'Observe la sculpture : un soldat, une femme en deuil, un coq ou une simple stèle.',
                es: 'Observa la escultura: un soldado, una mujer de luto, un gallo o una simple estela.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Une fleur pour se souvenir',
            es: 'Una flor para recordar',
          },
          body: {
            fr: 'En France, le symbole du souvenir est le **bleuet**, une fleur bleue des champs. Au Royaume-Uni, au Canada ou en Australie, on porte un **coquelicot** rouge en novembre.',
            es: 'En Francia, el símbolo del recuerdo es el **aciano** (*bleuet*), una flor azul de los campos. En el Reino Unido, Canadá o Australia, se lleva una **amapola** roja en noviembre.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-monument',
            kind: 'choice',
            prompt: {
              fr: 'Sur un monument aux morts, le même nom de famille revient trois fois. Que peux-tu en déduire ?',
              es: 'En un monumento a los muertos, el mismo apellido aparece tres veces. ¿Qué puedes deducir?',
            },
            options: [
              {
                id: 'famille',
                text: {
                  fr: 'Une même famille a peut-être perdu plusieurs fils, frères ou cousins.',
                  es: 'Quizás una misma familia perdió a varios hijos, hermanos o primos.',
                },
              },
              {
                id: 'erreur',
                text: {
                  fr: 'Le graveur s’est trompé.',
                  es: 'El grabador se equivocó.',
                },
              },
              {
                id: 'maire',
                text: {
                  fr: 'Ce sont les maires successifs de la commune.',
                  es: 'Son los sucesivos alcaldes del municipio.',
                },
              },
            ],
            answer: 'famille',
            hint: {
              fr: 'Pense à qui partait de chaque village en 1914.',
              es: 'Piensa en quiénes se iban de cada pueblo en 1914.',
            },
            explanation: {
              fr: 'Tous les hommes en âge de combattre partaient. Une famille pouvait perdre plusieurs fils ou cousins.',
              es: 'Todos los hombres en edad de combatir se iban. Una familia podía perder a varios hijos o primos.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'En 1914, le jeu des **alliances** entraîne les grandes puissances d’Europe dans la guerre. Avec leurs empires, puis les États-Unis, elle devient mondiale.',
      es: 'En 1914, el juego de las **alianzas** arrastra a la guerra a las grandes potencias de Europa. Con sus imperios, y luego Estados Unidos, se vuelve mundial.',
    },
    {
      fr: 'Sur le front, les poilus vivent dans les **tranchées** : boue, froid, obus et mitrailleuses. À Verdun, en 1916, la bataille dure dix mois.',
      es: 'En el frente, los *poilus* viven en las **trincheras**: barro, frío, obuses y ametralladoras. En Verdún, en 1916, la batalla dura diez meses.',
    },
    {
      fr: 'Des centaines de milliers de soldats viennent des **colonies**. À l’arrière, les femmes remplacent les hommes aux champs et à l’usine.',
      es: 'Cientos de miles de soldados vienen de las **colonias**. En la retaguardia, las mujeres reemplazan a los hombres en el campo y en la fábrica.',
    },
    {
      fr: 'L’**armistice** du 11 novembre 1918 arrête les combats. Environ 1,4 million de soldats français sont morts.',
      es: 'El **armisticio** del 11 de noviembre de 1918 detiene los combates. Murieron unos 1,4 millones de soldados franceses.',
    },
    {
      fr: 'Presque chaque commune a son **monument aux morts**. Chaque 11 novembre, on s’y rassemble pour se souvenir.',
      es: 'Casi cada municipio tiene su **monumento a los muertos**. Cada 11 de noviembre, la gente se reúne allí para recordar.',
    },
  ],
  terms: [
    {
      term: { fr: 'alliance', es: 'alianza' },
      definition: {
        fr: 'Une promesse entre pays de se défendre si l’un d’eux est attaqué.',
        es: 'Una promesa entre países de defenderse si uno de ellos es atacado.',
      },
    },
    {
      term: { fr: 'tranchée', es: 'trinchera' },
      definition: {
        fr: 'Un long fossé creusé dans la terre pour s’abriter des tirs.',
        es: 'Una larga zanja cavada en la tierra para protegerse de los disparos.',
      },
    },
    {
      term: { fr: 'poilu', es: 'poilu' },
      definition: {
        fr: 'Le surnom du soldat français de 1914-1918.',
        es: 'El apodo del soldado francés de 1914-1918.',
      },
    },
    {
      term: { fr: 'front', es: 'frente' },
      definition: {
        fr: 'La zone où les armées ennemies se font face et se battent.',
        es: 'La zona donde los ejércitos enemigos se enfrentan y combaten.',
      },
    },
    {
      term: { fr: 'arrière', es: 'retaguardia' },
      definition: {
        fr: 'Le reste du pays, loin des combats, où vivent les civils.',
        es: 'El resto del país, lejos de los combates, donde viven los civiles.',
      },
    },
    {
      term: { fr: 'colonie', es: 'colonia' },
      definition: {
        fr: 'Un territoire dominé et gouverné par un autre pays, souvent lointain.',
        es: 'Un territorio dominado y gobernado por otro país, a menudo lejano.',
      },
    },
    {
      term: { fr: 'armistice', es: 'armisticio' },
      definition: {
        fr: 'Un accord pour arrêter les combats, avant le traité de paix.',
        es: 'Un acuerdo para detener los combates, antes del tratado de paz.',
      },
    },
    {
      term: { fr: 'monument aux morts', es: 'monumento a los muertos' },
      definition: {
        fr: 'Un monument où sont gravés les noms des soldats d’une commune morts à la guerre.',
        es: 'Un monumento donde están grabados los nombres de los soldados de un municipio muertos en la guerra.',
      },
    },
  ],
  practice: [
    {
      id: 'mots-de-la-guerre',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque mot à ce qu’il désigne.',
        es: 'Une cada palabra con lo que designa.',
      },
      pairs: [
        {
          id: 'poilu',
          left: 'poilu',
          right: {
            fr: 'un soldat français de 1914-1918',
            es: 'un soldado francés de 1914-1918',
          },
        },
        {
          id: 'tranchee',
          left: { fr: 'tranchée', es: 'trinchera' },
          right: {
            fr: 'un fossé où les soldats s’abritent',
            es: 'una zanja donde se protegen los soldados',
          },
        },
        {
          id: 'arriere',
          left: { fr: 'arrière', es: 'retaguardia' },
          right: {
            fr: 'le pays loin des combats',
            es: 'el país lejos de los combates',
          },
        },
        {
          id: 'armistice',
          left: { fr: 'armistice', es: 'armisticio' },
          right: {
            fr: 'un accord pour arrêter les combats',
            es: 'un acuerdo para detener los combates',
          },
        },
      ],
      hint: {
        fr: 'Commence par le mot que tu connais le mieux, puis procède par élimination.',
        es: 'Empieza por la palabra que mejor conoces y luego descarta.',
      },
      explanation: {
        fr: 'Le poilu se bat au front, dans la tranchée. L’arrière est le reste du pays. L’armistice arrête les combats le 11 novembre 1918.',
        es: 'El *poilu* combate en el frente, en la trinchera. La retaguardia es el resto del país. El armisticio detiene los combates el 11 de noviembre de 1918.',
      },
    },
    {
      id: 'allies-de-la-france',
      kind: 'choice',
      prompt: {
        fr: 'En 1914, avec quels pays la France est-elle alliée ?',
        es: 'En 1914, ¿con qué países está aliada Francia?',
      },
      options: [
        {
          id: 'ru-russie',
          text: {
            fr: 'Le Royaume-Uni et la Russie',
            es: 'El Reino Unido y Rusia',
          },
        },
        {
          id: 'all-autriche',
          text: {
            fr: 'L’Allemagne et l’Autriche-Hongrie',
            es: 'Alemania y Austria-Hungría',
          },
        },
        {
          id: 'ottoman-bulgarie',
          text: {
            fr: 'L’Empire ottoman et la Bulgarie',
            es: 'El Imperio otomano y Bulgaria',
          },
        },
      ],
      answer: 'ru-russie',
      hint: {
        fr: 'Regarde la colonne des Alliés dans le tableau des deux camps.',
        es: 'Mira la columna de los Aliados en la tabla de los dos bandos.',
      },
      explanation: {
        fr: 'La France, le Royaume-Uni et la Russie forment le camp des Alliés. L’Allemagne et l’Autriche-Hongrie sont dans le camp d’en face.',
        es: 'Francia, el Reino Unido y Rusia forman el bando de los Aliados. Alemania y Austria-Hungría están en el bando contrario.',
      },
    },
    {
      id: 'deux-camps',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque pays dans son camp.',
        es: 'Coloca cada país en su bando.',
      },
      categories: [
        { id: 'allies', label: { fr: 'Les Alliés', es: 'Los Aliados' } },
        {
          id: 'centraux',
          label: { fr: 'Les Empires centraux', es: 'Los Imperios Centrales' },
        },
      ],
      items: [
        {
          id: 'france',
          text: { fr: 'France', es: 'Francia' },
          category: 'allies',
        },
        {
          id: 'royaume-uni',
          text: { fr: 'Royaume-Uni', es: 'Reino Unido' },
          category: 'allies',
        },
        {
          id: 'russie',
          text: { fr: 'Russie', es: 'Rusia' },
          category: 'allies',
        },
        {
          id: 'etats-unis',
          text: { fr: 'États-Unis', es: 'Estados Unidos' },
          category: 'allies',
        },
        {
          id: 'allemagne',
          text: { fr: 'Allemagne', es: 'Alemania' },
          category: 'centraux',
        },
        {
          id: 'autriche-hongrie',
          text: { fr: 'Autriche-Hongrie', es: 'Austria-Hungría' },
          category: 'centraux',
        },
        {
          id: 'empire-ottoman',
          text: { fr: 'Empire ottoman', es: 'Imperio otomano' },
          category: 'centraux',
        },
        {
          id: 'bulgarie',
          text: { fr: 'Bulgarie', es: 'Bulgaria' },
          category: 'centraux',
        },
      ],
      hint: {
        fr: 'Place d’abord la France et l’Allemagne, qui sont ennemies.',
        es: 'Coloca primero a Francia y a Alemania, que son enemigas.',
      },
      explanation: {
        fr: 'Les Alliés : France, Royaume-Uni, Russie, puis États-Unis en 1917. Les Empires centraux : Allemagne, Autriche-Hongrie, Empire ottoman, Bulgarie.',
        es: 'Los Aliados: Francia, Reino Unido, Rusia y, en 1917, Estados Unidos. Los Imperios Centrales: Alemania, Austria-Hungría, Imperio otomano, Bulgaria.',
      },
    },
    {
      id: 'seulement-en-france',
      kind: 'truefalse',
      prompt: {
        fr: 'La Première Guerre mondiale se déroule seulement en France.',
        es: 'La Primera Guerra Mundial ocurre solo en Francia.',
      },
      answer: false,
      hint: {
        fr: 'Relis pourquoi on l’appelle « mondiale ».',
        es: 'Vuelve a leer por qué se llama «mundial».',
      },
      explanation: {
        fr: 'Faux. On se bat aussi dans l’est de l’Europe, en Italie, au Moyen-Orient, en Afrique et sur les mers.',
        es: 'Falso. También se combate en el este de Europa, en Italia, en Oriente Medio, en África y en los mares.',
      },
    },
    {
      id: 'ordre-des-evenements',
      kind: 'order',
      prompt: {
        fr: 'Range ces événements du plus ancien au plus récent.',
        es: 'Ordena estos acontecimientos del más antiguo al más reciente.',
      },
      items: [
        {
          id: 'sarajevo',
          text: {
            fr: 'Assassinat à Sarajevo',
            es: 'Asesinato en Sarajevo',
          },
        },
        {
          id: 'marne',
          text: {
            fr: 'Bataille de la Marne',
            es: 'Batalla del Marne',
          },
        },
        {
          id: 'verdun',
          text: { fr: 'Bataille de Verdun', es: 'Batalla de Verdún' },
        },
        {
          id: 'etats-unis',
          text: {
            fr: 'Entrée en guerre des États-Unis',
            es: 'Entrada en la guerra de Estados Unidos',
          },
        },
        {
          id: 'armistice',
          text: { fr: 'Armistice', es: 'Armisticio' },
        },
        {
          id: 'versailles',
          text: { fr: 'Traité de Versailles', es: 'Tratado de Versalles' },
        },
      ],
      hint: {
        fr: 'Deux événements ont lieu en 1914 : l’un en juin, l’autre en septembre.',
        es: 'Dos acontecimientos ocurren en 1914: uno en junio y otro en septiembre.',
      },
      explanation: {
        fr: 'Sarajevo (juin 1914), la Marne (septembre 1914), Verdun (1916), les États-Unis (1917), l’armistice (1918), Versailles (1919).',
        es: 'Sarajevo (junio de 1914), el Marne (septiembre de 1914), Verdún (1916), Estados Unidos (1917), el armisticio (1918), Versalles (1919).',
      },
    },
    {
      id: 'vie-dans-la-tranchee',
      kind: 'multi',
      prompt: {
        fr: 'Qu’est-ce que les soldats subissent dans les tranchées ?',
        es: '¿Qué sufren los soldados en las trincheras?',
      },
      options: [
        {
          id: 'boue',
          text: { fr: 'La boue et le froid', es: 'El barro y el frío' },
        },
        {
          id: 'rats',
          text: { fr: 'Les rats et les poux', es: 'Las ratas y los piojos' },
        },
        {
          id: 'obus',
          text: {
            fr: 'Le bruit et le danger des obus',
            es: 'El ruido y el peligro de los obuses',
          },
        },
        {
          id: 'chauffage',
          text: {
            fr: 'Des chambres chauffées pour dormir',
            es: 'Habitaciones con calefacción para dormir',
          },
        },
        {
          id: 'retour',
          text: {
            fr: 'Un retour à la maison chaque semaine',
            es: 'Una vuelta a casa cada semana',
          },
        },
      ],
      answers: ['boue', 'rats', 'obus'],
      hint: {
        fr: 'Une tranchée est un fossé dans la terre, tout près de l’ennemi.',
        es: 'Una trinchera es una zanja en la tierra, muy cerca del enemigo.',
      },
      explanation: {
        fr: 'Les soldats vivent dans la boue, avec les rats, les poux et les obus. Ils ne rentrent chez eux que pendant de rares permissions.',
        es: 'Los soldados viven en el barro, con ratas, piojos y obuses. Solo vuelven a casa durante algunos permisos poco frecuentes.',
      },
    },
    {
      id: 'moissons-1914',
      kind: 'choice',
      prompt: {
        fr: 'Été 1914 : les paysans sont partis à l’armée. Qui fait les moissons ?',
        es: 'Verano de 1914: los campesinos se fueron al ejército. ¿Quién hace la cosecha?',
      },
      options: [
        {
          id: 'femmes',
          text: {
            fr: 'Les femmes, les enfants et les plus âgés',
            es: 'Las mujeres, los niños y los mayores',
          },
        },
        {
          id: 'soldats',
          text: {
            fr: 'Les soldats, qui rentrent chaque soir',
            es: 'Los soldados, que vuelven cada noche',
          },
        },
        {
          id: 'personne',
          text: {
            fr: 'Personne : les champs restent abandonnés',
            es: 'Nadie: los campos quedan abandonados',
          },
        },
      ],
      answer: 'femmes',
      hint: {
        fr: 'Demande-toi qui reste au village quand les hommes partent.',
        es: 'Pregúntate quién se queda en el pueblo cuando los hombres se van.',
      },
      explanation: {
        fr: 'Les femmes, les enfants et les plus âgés font les travaux des champs. Les soldats ne quittent pas le front chaque soir.',
        es: 'Las mujeres, los niños y los mayores hacen los trabajos del campo. Los soldados no dejan el frente cada noche.',
      },
    },
    {
      id: 'date-armistice',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec les bonnes dates.',
        es: 'Completa con las fechas correctas.',
      },
      text: {
        fr: 'L’armistice est signé le {1} 1918. Les combats s’arrêtent à {2} heures. Le traité de paix est signé à Versailles en {3}.',
        es: 'El armisticio se firma el {1} de 1918. Los combates se detienen a las {2}. El tratado de paz se firma en Versalles en {3}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: '11 novembre', es: '11 de noviembre' },
            { fr: '8 mai', es: '8 de mayo' },
            { fr: '14 juillet', es: '14 de julio' },
          ],
          answer: 0,
        },
        { id: '2', options: ['5', '11', '18'], answer: 1 },
        { id: '3', options: ['1918', '1919', '1939'], answer: 1 },
      ],
      hint: {
        fr: 'L’armistice arrête les combats ; la paix est signée l’année suivante.',
        es: 'El armisticio detiene los combates; la paz se firma al año siguiente.',
      },
      explanation: {
        fr: 'Armistice le 11 novembre 1918, combats arrêtés à 11 heures, paix signée à Versailles en 1919. Le 8 mai rappelle 1945 et le 14 juillet rappelle 1789.',
        es: 'Armisticio el 11 de noviembre de 1918, combates detenidos a las 11, paz firmada en Versalles en 1919. El 8 de mayo recuerda 1945 y el 14 de julio recuerda 1789.',
      },
    },
    {
      id: 'alsace-moselle',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'L’Alsace et la Moselle sont perdues en 1871 et rendues à la France en 1919. Pendant combien d’années ont-elles été allemandes ?',
        es: 'Alsacia y Mosela se pierden en 1871 y se devuelven a Francia en 1919. ¿Durante cuántos años fueron alemanas?',
      },
      answers: ['48'],
      suffix: { fr: 'ans', es: 'años' },
      hint: {
        fr: 'Fais une soustraction : l’année la plus récente moins la plus ancienne.',
        es: 'Haz una resta: el año más reciente menos el más antiguo.',
      },
      explanation: {
        fr: '1919 − 1871 = 48. L’Alsace et la Moselle ont été allemandes pendant 48 ans.',
        es: '1919 − 1871 = 48. Alsacia y Mosela fueron alemanas durante 48 años.',
      },
    },
    {
      id: 'age-du-soldat',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Imagine un soldat né le 2 mars 1896. Quel âge a-t-il le jour de l’armistice, le 11 novembre 1918 ?',
        es: 'Imagina un soldado nacido el 2 de marzo de 1896. ¿Qué edad tiene el día del armisticio, el 11 de noviembre de 1918?',
      },
      answers: ['22'],
      suffix: { fr: 'ans', es: 'años' },
      hint: {
        fr: 'Calcule 1918 − 1896, puis vérifie si son anniversaire est déjà passé en novembre.',
        es: 'Calcula 1918 − 1896 y luego verifica si su cumpleaños ya pasó en noviembre.',
      },
      explanation: {
        fr: '1918 − 1896 = 22. Son anniversaire, en mars, est déjà passé en novembre : il a 22 ans. Il en avait 18 quand la guerre a commencé.',
        es: '1918 − 1896 = 22. Su cumpleaños, en marzo, ya pasó en noviembre: tiene 22 años. Tenía 18 cuando empezó la guerra.',
      },
    },
    {
      id: 'ceremonie-11-novembre',
      kind: 'choice',
      prompt: {
        fr: 'Inès passe le 11 novembre chez ses grands-parents, dans un village de France. Que voit-elle sur la place ?',
        es: 'Inès pasa el 11 de noviembre en casa de sus abuelos, en un pueblo de Francia. ¿Qué ve en la plaza?',
      },
      options: [
        {
          id: 'ceremonie',
          text: {
            fr: 'Une cérémonie devant le monument aux morts',
            es: 'Una ceremonia frente al monumento a los muertos',
          },
        },
        {
          id: 'bastille',
          text: {
            fr: 'Une fête pour la prise de la Bastille',
            es: 'Una fiesta por la toma de la Bastilla',
          },
        },
        {
          id: 'liberation',
          text: {
            fr: 'Une fête pour la fin de la Seconde Guerre mondiale',
            es: 'Una fiesta por el fin de la Segunda Guerra Mundial',
          },
        },
      ],
      answer: 'ceremonie',
      hint: {
        fr: 'Que s’est-il passé un 11 novembre ?',
        es: '¿Qué pasó un 11 de noviembre?',
      },
      explanation: {
        fr: 'Le 11 novembre rappelle l’armistice de 1918. Les habitants se rassemblent devant le monument aux morts. La Bastille, c’est le 14 juillet ; la fin de la Seconde Guerre mondiale en Europe, c’est le 8 mai.',
        es: 'El 11 de noviembre recuerda el armisticio de 1918. Los habitantes se reúnen frente al monumento a los muertos. La Bastilla es el 14 de julio; el fin de la Segunda Guerra Mundial en Europa es el 8 de mayo.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-mondiale',
      kind: 'choice',
      prompt: {
        fr: 'Pourquoi parle-t-on de guerre « mondiale » ?',
        es: '¿Por qué se habla de guerra «mundial»?',
      },
      options: [
        {
          id: 'continents',
          text: {
            fr: 'Des pays de plusieurs continents et leurs empires y participent.',
            es: 'Participan países de varios continentes y sus imperios.',
          },
        },
        {
          id: 'tous',
          text: {
            fr: 'Tous les pays du monde se battent.',
            es: 'Todos los países del mundo combaten.',
          },
        },
        {
          id: 'longue',
          text: {
            fr: 'Elle dure plus longtemps que toutes les autres guerres.',
            es: 'Dura más que todas las demás guerras.',
          },
        },
      ],
      answer: 'continents',
      explanation: {
        fr: 'Les empires coloniaux, puis les États-Unis, entraînent des soldats de plusieurs continents. Mais tous les pays du monde ne combattent pas.',
        es: 'Los imperios coloniales, y luego Estados Unidos, arrastran a soldados de varios continentes. Pero no todos los países del mundo combaten.',
      },
    },
    {
      id: 'quiz-meme-camp',
      kind: 'truefalse',
      prompt: {
        fr: 'En 1914, la France et l’Allemagne sont dans le même camp.',
        es: 'En 1914, Francia y Alemania están en el mismo bando.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. L’Allemagne déclare la guerre à la France le 3 août 1914. La France est du côté des Alliés.',
        es: 'Falso. Alemania le declara la guerra a Francia el 3 de agosto de 1914. Francia está del lado de los Aliados.',
      },
    },
    {
      id: 'quiz-no-mans-land',
      kind: 'choice',
      prompt: {
        fr: 'Qu’est-ce que le no man’s land ?',
        es: '¿Qué es la tierra de nadie (*no man’s land*)?',
      },
      options: [
        {
          id: 'entre',
          text: {
            fr: 'La bande de terre entre les tranchées ennemies',
            es: 'La franja de tierra entre las trincheras enemigas',
          },
        },
        {
          id: 'arriere',
          text: {
            fr: 'Le pays loin des combats',
            es: 'El país lejos de los combates',
          },
        },
        {
          id: 'neutre',
          text: {
            fr: 'Un pays qui ne fait pas la guerre',
            es: 'Un país que no hace la guerra',
          },
        },
      ],
      answer: 'entre',
      explanation: {
        fr: 'Le no man’s land sépare les tranchées des deux camps. Personne ne peut y rester en vie sous les tirs.',
        es: 'La tierra de nadie separa las trincheras de los dos bandos. Nadie puede quedarse allí con vida bajo los disparos.',
      },
    },
    {
      id: 'quiz-verdun',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'En quelle année a lieu la bataille de Verdun ?',
        es: '¿En qué año ocurre la batalla de Verdún?',
      },
      answers: ['1916'],
      explanation: {
        fr: 'La bataille de Verdun dure de février à décembre 1916.',
        es: 'La batalla de Verdún dura de febrero a diciembre de 1916.',
      },
    },
    {
      id: 'quiz-femmes',
      kind: 'multi',
      prompt: {
        fr: 'Que font des Françaises pendant la guerre ?',
        es: '¿Qué hacen las francesas durante la guerra?',
      },
      options: [
        {
          id: 'champs',
          text: {
            fr: 'Elles travaillent aux champs.',
            es: 'Trabajan en el campo.',
          },
        },
        {
          id: 'obus',
          text: { fr: 'Elles fabriquent des obus.', es: 'Fabrican obuses.' },
        },
        {
          id: 'soigner',
          text: {
            fr: 'Elles soignent les blessés.',
            es: 'Cuidan a los heridos.',
          },
        },
        {
          id: 'voter',
          text: {
            fr: 'Elles votent aux élections.',
            es: 'Votan en las elecciones.',
          },
        },
        {
          id: 'tranchees',
          text: {
            fr: 'Elles combattent dans les tranchées.',
            es: 'Combaten en las trincheras.',
          },
        },
      ],
      answers: ['champs', 'obus', 'soigner'],
      explanation: {
        fr: 'Elles travaillent aux champs, à l’usine et à l’hôpital. Elles ne combattent pas au front et ne votent pas : le droit de vote arrive en 1944.',
        es: 'Trabajan en el campo, en la fábrica y en el hospital. No combaten en el frente ni votan: el derecho al voto llega en 1944.',
      },
    },
    {
      id: 'quiz-tirailleurs',
      kind: 'choice',
      prompt: {
        fr: 'D’où viennent les « tirailleurs sénégalais » ?',
        es: '¿De dónde vienen los «tiradores senegaleses»?',
      },
      options: [
        {
          id: 'afrique-ouest',
          text: {
            fr: 'De toute l’Afrique de l’Ouest et d’Afrique centrale',
            es: 'De toda África Occidental y de África Central',
          },
        },
        {
          id: 'senegal',
          text: {
            fr: 'Seulement du Sénégal',
            es: 'Solo de Senegal',
          },
        },
        {
          id: 'indochine',
          text: { fr: 'D’Indochine', es: 'De Indochina' },
        },
      ],
      answer: 'afrique-ouest',
      explanation: {
        fr: 'Le nom vient du premier bataillon, créé au Sénégal. Les soldats viennent de nombreux territoires d’Afrique de l’Ouest et d’Afrique centrale.',
        es: 'El nombre viene del primer batallón, creado en Senegal. Los soldados vienen de muchos territorios de África Occidental y de África Central.',
      },
    },
    {
      id: 'quiz-dates',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque date à l’événement.',
        es: 'Une cada fecha con el acontecimiento.',
      },
      pairs: [
        {
          id: 'verdun',
          left: '1916',
          right: { fr: 'Bataille de Verdun', es: 'Batalla de Verdún' },
        },
        {
          id: 'armistice',
          left: { fr: '11 novembre 1918', es: '11 de noviembre de 1918' },
          right: { fr: 'Armistice', es: 'Armisticio' },
        },
        {
          id: 'versailles',
          left: '1919',
          right: { fr: 'Traité de Versailles', es: 'Tratado de Versalles' },
        },
        {
          id: 'inconnu',
          left: '1921',
          right: {
            fr: 'Le Soldat inconnu sous l’Arc de triomphe',
            es: 'El Soldado Desconocido bajo el Arco de Triunfo',
          },
        },
      ],
      explanation: {
        fr: 'Verdun en 1916, l’armistice le 11 novembre 1918, la paix de Versailles en 1919, le Soldat inconnu à Paris en 1921.',
        es: 'Verdún en 1916, el armisticio el 11 de noviembre de 1918, la paz de Versalles en 1919, el Soldado Desconocido en París en 1921.',
      },
    },
    {
      id: 'quiz-monument',
      kind: 'choice',
      prompt: {
        fr: 'Que trouve-t-on gravé sur un monument aux morts ?',
        es: '¿Qué se encuentra grabado en un monumento a los muertos?',
      },
      options: [
        {
          id: 'soldats',
          text: {
            fr: 'Les noms des soldats de la commune morts à la guerre',
            es: 'Los nombres de los soldados del municipio muertos en la guerra',
          },
        },
        {
          id: 'habitants',
          text: {
            fr: 'Les noms de tous les habitants de la commune',
            es: 'Los nombres de todos los habitantes del municipio',
          },
        },
        {
          id: 'generaux',
          text: {
            fr: 'Les noms des généraux qui ont gagné la guerre',
            es: 'Los nombres de los generales que ganaron la guerra',
          },
        },
      ],
      answer: 'soldats',
      explanation: {
        fr: 'Chaque commune grave les noms de ses habitants morts pour la France. C’est pour cela que les listes sont si longues, même dans les petits villages.',
        es: 'Cada municipio graba los nombres de sus habitantes muertos por Francia. Por eso las listas son tan largas, incluso en los pueblos pequeños.',
      },
    },
  ],
  flashcards: [
    {
      id: 'date-armistice',
      front: {
        fr: 'Quand l’armistice de la Première Guerre mondiale est-il signé ?',
        es: '¿Cuándo se firma el armisticio de la Primera Guerra Mundial?',
      },
      back: {
        fr: 'Le 11 novembre 1918. Les combats s’arrêtent à 11 heures.',
        es: 'El 11 de noviembre de 1918. Los combates se detienen a las 11.',
      },
    },
    {
      id: 'declencheur',
      front: {
        fr: 'Quel événement déclenche la guerre en 1914 ?',
        es: '¿Qué acontecimiento desencadena la guerra en 1914?',
      },
      back: {
        fr: 'L’assassinat de l’héritier d’Autriche-Hongrie à Sarajevo, le 28 juin 1914.',
        es: 'El asesinato del heredero de Austria-Hungría en Sarajevo, el 28 de junio de 1914.',
      },
    },
    {
      id: 'poilu',
      front: {
        fr: 'Qui sont les poilus ?',
        es: '¿Quiénes son los *poilus*?',
      },
      back: {
        fr: 'Les soldats français de 1914-1918.',
        es: 'Los soldados franceses de 1914-1918.',
      },
    },
    {
      id: 'verdun',
      front: {
        fr: 'Quand a lieu la bataille de Verdun, et combien de temps dure-t-elle ?',
        es: '¿Cuándo ocurre la batalla de Verdún y cuánto dura?',
      },
      back: {
        fr: 'En 1916. Elle dure dix mois, de février à décembre.',
        es: 'En 1916. Dura diez meses, de febrero a diciembre.',
      },
    },
    {
      id: 'mondiale',
      front: {
        fr: 'Pourquoi la guerre de 1914-1918 est-elle mondiale ?',
        es: '¿Por qué la guerra de 1914-1918 es mundial?',
      },
      back: {
        fr: 'Les empires coloniaux et les États-Unis y entraînent des soldats de plusieurs continents.',
        es: 'Los imperios coloniales y Estados Unidos arrastran a soldados de varios continentes.',
      },
    },
    {
      id: 'munitionnette',
      front: {
        fr: 'Qu’est-ce qu’une munitionnette ?',
        es: '¿Qué es una *munitionnette*?',
      },
      back: {
        fr: 'Une ouvrière qui fabrique des obus pendant la guerre.',
        es: 'Una obrera que fabrica obuses durante la guerra.',
      },
    },
    {
      id: 'monument',
      front: {
        fr: 'Qu’est-ce qu’un monument aux morts ?',
        es: '¿Qué es un monumento a los muertos?',
      },
      back: {
        fr: 'Le monument où une commune grave les noms de ses soldats morts à la guerre.',
        es: 'El monumento donde un municipio graba los nombres de sus soldados muertos en la guerra.',
      },
    },
  ],
}
