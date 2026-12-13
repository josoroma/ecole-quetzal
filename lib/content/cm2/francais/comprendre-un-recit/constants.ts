import type { Lesson } from '@/lib/content/schema'

export const CM2_FRANCAIS_COMPRENDRE_UN_RECIT: Lesson = {
  slug: 'comprendre-un-recit',
  title: {
    fr: 'Comprendre une histoire : qui, où, quand, et ce que le texte ne dit pas',
    es: 'Comprender una historia: quién, dónde, cuándo y lo que el texto no dice',
  },
  summary: {
    fr: 'Tu vas lire l’histoire de Teo en trois parties. Tu repéreras les personnages, le lieu, le moment et l’ordre des événements. Puis tu chercheras les indices de ce que l’auteur ne dit pas.',
    es: 'Vas a leer en francés la historia de Teo, en tres partes. Vas a ubicar los personajes, el lugar, el momento y el orden de los hechos, y luego buscarás las pistas de lo que el autor no dice.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais dire qui sont les personnages d’un récit, où et quand il se passe.',
      es: 'Sé decir quiénes son los personajes de un relato, dónde y cuándo ocurre.',
    },
    {
      fr: 'Je sais remettre les événements d’un récit dans l’ordre.',
      es: 'Sé poner en orden los hechos de un relato.',
    },
    {
      fr: 'Je sais trouver, grâce à des indices, ce que le texte ne dit pas.',
      es: 'Sé encontrar, gracias a pistas, lo que el texto no dice.',
    },
    {
      fr: 'Je sais expliquer comment un personnage change entre le début et la fin.',
      es: 'Sé explicar cómo cambia un personaje entre el principio y el final.',
    },
    {
      fr: 'Je sais lire un texte à voix haute avec fluidité et mesurer une minute de lecture avec un adulte.',
      es: 'Sé leer un texto en voz alta con fluidez y medir un minuto de lectura con un adulto.',
    },
  ],
  programme: ['francais-cycle3-2025'],
  sections: [
    {
      id: 'qui-ou-quand',
      title: {
        fr: 'Trouver qui, où et quand',
        es: 'Encontrar quién, dónde y cuándo',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Au début d’une histoire, l’auteur installe le décor. Tu dois pouvoir répondre à trois questions. **Qui ?** Ce sont les **personnages**. **Où ?** C’est le **lieu**. **Quand ?** C’est le **moment**.\n\nLis la première partie de l’histoire de Teo. Cherche les mots qui répondent à ces trois questions.',
            es: 'Al comienzo de una historia, el autor monta el escenario. Debes poder responder tres preguntas. **¿Quién?** Son los **personajes** (*personnages*). **¿Dónde?** Es el **lugar** (*lieu*). **¿Cuándo?** Es el **momento** (*moment*).\n\nLee en francés la primera parte de la historia de Teo. Busca las palabras que responden a esas tres preguntas.',
          },
        },
        {
          kind: 'reading',
          language: 'fr',
          title: 'Treize nuits : l’arrivée',
          credit: {
            fr: 'Texte écrit pour ce cours.',
            es: 'Texto escrito para este curso.',
          },
          paragraphs: [
            'Teo arriva chez sa grand-mère un samedi de juillet, à la fin de l’après-midi. Elle habitait une maison bleue, tout au bout d’un village de pêcheurs, au bord de l’océan.',
            'Dans ce village, il n’y avait ni magasin ni terrain de football. Il y avait la plage, des palmiers et le bruit des vagues, jour et nuit.',
            'Teo posa son sac dans la petite chambre. Pendant le repas, il répondit à peine aux questions de sa grand-mère. Il repoussait son riz du bout de sa fourchette. « Deux semaines ici… », murmura-t-il en regardant par la fenêtre.',
          ],
          glossary: [
            {
              word: 'à peine',
              meaning: { fr: 'presque pas', es: 'apenas, casi nada' },
            },
            {
              word: 'repousser',
              meaning: {
                fr: 'pousser loin de soi',
                es: 'apartar, empujar lejos de sí',
              },
            },
            {
              word: 'murmurer',
              meaning: { fr: 'parler tout bas', es: 'murmurar' },
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-lieu',
            kind: 'choice',
            prompt: {
              fr: 'Où se passe le début de l’histoire ?',
              es: '¿Dónde ocurre el comienzo de la historia?',
            },
            options: [
              {
                id: 'village',
                text: {
                  fr: 'Dans un village de pêcheurs, au bord de l’océan.',
                  es: 'En un pueblo de pescadores, a la orilla del océano.',
                },
              },
              {
                id: 'ville',
                text: {
                  fr: 'Dans la ville où habitent les amis de Teo.',
                  es: 'En la ciudad donde viven los amigos de Teo.',
                },
              },
              {
                id: 'stade',
                text: {
                  fr: 'Près d’un terrain de football.',
                  es: 'Cerca de una cancha de fútbol.',
                },
              },
            ],
            answer: 'village',
            hint: {
              fr: 'Relis la deuxième phrase : elle décrit la maison de la grand-mère.',
              es: 'Vuelve a leer la segunda oración: describe la casa de la abuela.',
            },
            explanation: {
              fr: 'Le texte dit : « tout au bout d’un village de pêcheurs, au bord de l’océan ». Il précise même qu’il n’y a pas de terrain de football.',
              es: 'El texto dice: « tout au bout d’un village de pêcheurs, au bord de l’océan » (al final de un pueblo de pescadores, a la orilla del océano). Incluso precisa que no hay cancha de fútbol.',
            },
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les trois questions du début et les mots du texte qui y répondent.',
            es: 'Las tres preguntas del comienzo y las palabras del texto que las responden.',
          },
          headers: [
            { fr: 'Question', es: 'Pregunta' },
            { fr: 'Réponse', es: 'Respuesta' },
            { fr: 'Les mots du texte', es: 'Las palabras del texto' },
          ],
          rows: [
            [
              { fr: 'Qui ?', es: '¿Quién?' },
              { fr: 'Teo et sa grand-mère', es: 'Teo y su abuela' },
              '« Teo arriva chez sa grand-mère »',
            ],
            [
              { fr: 'Où ?', es: '¿Dónde?' },
              {
                fr: 'Dans un village de pêcheurs, au bord de l’océan',
                es: 'En un pueblo de pescadores, a la orilla del océano',
              },
              '« au bout d’un village de pêcheurs, au bord de l’océan »',
            ],
            [
              { fr: 'Quand ?', es: '¿Cuándo?' },
              {
                fr: 'Un samedi de juillet, en fin d’après-midi',
                es: 'Un sábado de julio, al final de la tarde',
              },
              '« un samedi de juillet, à la fin de l’après-midi »',
            ],
          ],
        },
      ],
    },
    {
      id: 'evenements',
      title: {
        fr: 'Suivre les événements dans l’ordre',
        es: 'Seguir los hechos en orden',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un récit raconte des **événements** : des actions qui arrivent les unes après les autres. Pour ne pas te perdre, repère les mots qui marquent le temps : *vers dix heures*, *puis*, *au bout d’un long moment*.\n\nLis la deuxième partie. Que se passe-t-il cette nuit-là ?',
            es: 'Un relato cuenta **hechos** (*événements*): acciones que ocurren una después de otra. Para no perderte, ubica las palabras que marcan el tiempo: *vers dix heures* (hacia las diez), *puis* (luego), *au bout d’un long moment* (después de un largo rato).\n\nLee la segunda parte. ¿Qué pasa esa noche?',
          },
        },
        {
          kind: 'reading',
          language: 'fr',
          title: 'Treize nuits : sur la plage',
          credit: {
            fr: 'Texte écrit pour ce cours.',
            es: 'Texto escrito para este curso.',
          },
          paragraphs: [
            'Vers dix heures du soir, sa grand-mère frappa à sa porte. « Mets tes sandales et prends ta lampe, dit-elle. Je veux te montrer quelque chose. »',
            'Ils marchèrent sur le sable jusqu’à un coin de plage entouré de petits piquets. Des voisins attendaient déjà, assis en silence.',
            '« Maintenant, éteins ta lampe », chuchota sa grand-mère. Teo obéit. Au bout d’un long moment, le sable se mit à bouger. Une petite tête sortit, puis une autre, puis des dizaines. Des bébés tortues, pas plus grands que la paume d’une main, se dépêchaient vers les vagues qui brillaient sous la lune.',
          ],
          glossary: [
            {
              word: 'un piquet',
              meaning: {
                fr: 'un petit bâton planté dans le sol',
                es: 'una estaca clavada en el suelo',
              },
            },
            {
              word: 'chuchoter',
              meaning: { fr: 'parler très bas', es: 'susurrar' },
            },
            {
              word: 'obéir',
              meaning: {
                fr: 'faire ce qu’on te demande',
                es: 'obedecer, hacer lo que te piden',
              },
            },
            {
              word: 'la paume',
              meaning: {
                fr: 'le creux de la main',
                es: 'la palma de la mano',
              },
            },
          ],
        },
        {
          kind: 'steps',
          title: {
            fr: 'Suivre la nuit de Teo avec les mots du temps',
            es: 'Seguir la noche de Teo con las palabras del tiempo',
          },
          steps: [
            {
              text: {
                fr: '« **Vers dix heures du soir** » : la grand-mère vient chercher Teo.',
                es: '« **Vers dix heures du soir** » (hacia las diez de la noche): la abuela viene a buscar a Teo.',
              },
            },
            {
              text: {
                fr: 'Ils marchent jusqu’au coin de plage entouré de piquets. Les voisins y sont **déjà**.',
                es: 'Caminan hasta el rincón de playa rodeado de estacas. Los vecinos **ya** están ahí (*déjà*).',
              },
            },
            {
              text: {
                fr: '« **Maintenant** » : Teo éteint sa lampe.',
                es: '« **Maintenant** » (ahora): Teo apaga su linterna.',
              },
            },
            {
              text: {
                fr: '« **Au bout d’un long moment** » : le sable bouge, une tête sort, **puis** une autre, **puis** des dizaines.',
                es: '« **Au bout d’un long moment** » (después de un largo rato): la arena se mueve, sale una cabeza, **luego** (*puis*) otra, **luego** decenas.',
              },
            },
            {
              text: {
                fr: 'Les bébés tortues se dépêchent vers les vagues.',
                es: 'Las tortugas bebé se apresuran hacia las olas.',
              },
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-ordre-nuit',
            kind: 'order',
            prompt: {
              fr: 'Range ces moments de la nuit dans l’ordre du texte.',
              es: 'Ordena estos momentos de la noche según el texto.',
            },
            items: [
              {
                id: 'porte',
                text: {
                  fr: 'La grand-mère frappe à la porte.',
                  es: 'La abuela toca a la puerta.',
                },
              },
              {
                id: 'plage',
                text: {
                  fr: 'Ils arrivent près des piquets.',
                  es: 'Llegan cerca de las estacas.',
                },
              },
              {
                id: 'lampe',
                text: {
                  fr: 'Teo éteint sa lampe.',
                  es: 'Teo apaga su linterna.',
                },
              },
              {
                id: 'tortues',
                text: {
                  fr: 'Les bébés tortues sortent du sable.',
                  es: 'Las tortugas bebé salen de la arena.',
                },
              },
            ],
            hint: {
              fr: 'Suis les mots du temps : vers dix heures, maintenant, au bout d’un long moment.',
              es: 'Sigue las palabras del tiempo: vers dix heures, maintenant, au bout d’un long moment.',
            },
            explanation: {
              fr: 'La grand-mère vient chercher Teo et ils marchent jusqu’aux piquets. Teo éteint sa lampe. Les tortues sortent « au bout d’un long moment ».',
              es: 'La abuela viene a buscar a Teo, caminan hasta las estacas, él apaga la linterna, y es « au bout d’un long moment » (después de un largo rato) cuando salen las tortugas.',
            },
          },
        },
      ],
    },
    {
      id: 'implicite',
      title: {
        fr: 'Comprendre ce que le texte ne dit pas',
        es: 'Comprender lo que el texto no dice',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'L’auteur ne dit pas tout. Il ne dit jamais que Teo est triste ou qu’il s’ennuie. Pourtant, tu l’as compris. Tu as relié des **indices** du texte à ce que tu sais déjà de la vie.\n\nTrouver une idée qui n’est pas écrite, grâce à des indices, s’appelle faire une **inférence**.',
            es: 'El autor no lo dice todo. Nunca dice que Teo está triste o aburrido. Sin embargo, lo entendiste. Uniste **pistas** del texto (*indices*) con lo que ya sabes de la vida.\n\nEncontrar una idea que no está escrita, gracias a pistas, se llama hacer una **inferencia** (*inférence*).',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Faire une inférence, pas à pas',
            es: 'Hacer una inferencia, paso a paso',
          },
          steps: [
            {
              text: {
                fr: 'Je pose une question à laquelle le texte ne répond pas en toutes lettres : *comment se sent Teo en arrivant ?*',
                es: 'Hago una pregunta que el texto no responde con todas sus letras: *¿cómo se siente Teo al llegar?*',
              },
            },
            {
              text: {
                fr: 'Je cherche des indices : il répond **à peine**, il **repousse son riz**, il murmure « **Deux semaines ici…** ».',
                es: 'Busco pistas: responde **à peine** (apenas), **repousse son riz** (aparta su arroz), murmura « **Deux semaines ici…** » (dos semanas aquí…).',
              },
            },
            {
              text: {
                fr: 'J’ajoute ce que je sais : quand on n’a pas envie d’être quelque part, on parle peu et on mange peu.',
                es: 'Agrego lo que sé: cuando uno no tiene ganas de estar en un lugar, habla poco y come poco.',
              },
            },
            {
              text: {
                fr: 'Je conclus : **Teo n’est pas content d’être là. Les vacances lui semblent longues.**',
                es: 'Concluyo: **Teo no está contento de estar ahí. Las vacaciones le parecen largas.**',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Une inférence s’appuie sur le texte',
            es: 'Una inferencia se apoya en el texto',
          },
          body: {
            fr: 'Une inférence part toujours d’un indice écrit. Si tu dis « Teo a peur du noir », cherche la phrase qui le montre. Si tu ne la trouves pas, ton idée vient de toi et non du texte.',
            es: 'Una inferencia siempre parte de una pista escrita. Si dices « Teo le tiene miedo a la oscuridad », busca la oración que lo muestra. Si no la encuentras, tu idea viene de ti y no del texto.',
          },
        },
        {
          kind: 'reading',
          language: 'fr',
          title: 'Treize nuits : le matin',
          credit: {
            fr: 'Texte écrit pour ce cours.',
            es: 'Texto escrito para este curso.',
          },
          paragraphs: [
            'Teo resta immobile jusqu’à ce que la dernière tortue disparaisse dans l’écume. Sur le chemin du retour, il posa une question, puis dix. Combien d’œufs y avait-il ? Pourquoi les tortues sortaient-elles la nuit ?',
            'Sa grand-mère riait. « Elles suivent la lumière de la lune et des étoiles sur l’eau, expliqua-t-elle. Voilà pourquoi on reste dans le noir. »',
            'Le lendemain, Teo se leva avant tout le monde. Il ouvrit un cahier neuf et dessina une petite tortue sur la première page. En dessous, il écrivit : « Nuit 1 ». Quand sa grand-mère entra dans la cuisine, il leva la tête. « On y retourne ce soir ? Il reste encore treize nuits. »',
          ],
          glossary: [
            {
              word: 'immobile',
              meaning: { fr: 'qui ne bouge pas', es: 'inmóvil, quieto' },
            },
            {
              word: 'l’écume',
              meaning: {
                fr: 'la mousse blanche des vagues',
                es: 'la espuma blanca de las olas',
              },
            },
            {
              word: 'le lendemain',
              meaning: { fr: 'le jour d’après', es: 'el día siguiente' },
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-lampe',
            kind: 'choice',
            prompt: {
              fr: 'Pourquoi la grand-mère demande-t-elle à Teo d’éteindre sa lampe ?',
              es: '¿Por qué la abuela le pide a Teo que apague su linterna?',
            },
            options: [
              {
                id: 'lumiere',
                text: {
                  fr: 'Pour que les tortues suivent la lumière du ciel sur la mer, et non la lampe.',
                  es: 'Para que las tortugas sigan la luz del cielo sobre el mar, y no la linterna.',
                },
              },
              {
                id: 'pile',
                text: {
                  fr: 'Pour ne pas user la pile de la lampe.',
                  es: 'Para no gastar la pila de la linterna.',
                },
              },
              {
                id: 'voisins',
                text: {
                  fr: 'Pour ne pas réveiller les voisins.',
                  es: 'Para no despertar a los vecinos.',
                },
              },
              {
                id: 'peur',
                text: {
                  fr: 'Parce que Teo a peur du noir.',
                  es: 'Porque Teo le tiene miedo a la oscuridad.',
                },
              },
            ],
            answer: 'lumiere',
            hint: {
              fr: 'Relis ce que la grand-mère explique sur le chemin du retour, puis relis la fin de la deuxième partie.',
              es: 'Vuelve a leer lo que explica la abuela en el camino de regreso y luego el final de la segunda parte.',
            },
            explanation: {
              fr: 'Deux indices se rejoignent. Les tortues vont « vers les vagues qui brillaient sous la lune ». Elles « suivent la lumière de la lune et des étoiles sur l’eau ». Une lampe allumée pourrait les attirer du mauvais côté.',
              es: 'Dos pistas se juntan: las tortugas van « vers les vagues qui brillaient sous la lune » (hacia las olas que brillaban bajo la luna) y « suivent la lumière de la lune et des étoiles sur l’eau » (siguen la luz de la luna y de las estrellas sobre el agua). Una linterna encendida podría atraerlas hacia el lado equivocado.',
            },
          },
        },
      ],
    },
    {
      id: 'personnage-change',
      title: {
        fr: 'Voir comment le personnage change',
        es: 'Ver cómo cambia el personaje',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dans beaucoup de récits, ce qui arrive transforme le **personnage principal**. Pour le voir, compare ce qu’il fait et ce qu’il dit au début, puis à la fin.\n\nRegarde la même idée chez Teo : la durée de ses vacances. Au début, il dit « Deux semaines ici… ». À la fin, il dit « Il reste encore treize nuits ».',
            es: 'En muchos relatos, lo que ocurre transforma al **personaje principal** (*personnage principal*). Para verlo, compara lo que hace y dice al principio y luego al final.\n\nMira la misma idea en Teo: la duración de sus vacaciones. Al principio dice « Deux semaines ici… » (dos semanas aquí…). Al final dice « Il reste encore treize nuits » (todavía quedan trece noches).',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Teo au début et à la fin de l’histoire, avec les indices du texte.',
            es: 'Teo al principio y al final de la historia, con las pistas del texto.',
          },
          headers: [
            { fr: 'Au début', es: 'Al principio' },
            { fr: 'À la fin', es: 'Al final' },
          ],
          rows: [
            ['« il répondit à peine »', '« il posa une question, puis dix »'],
            [
              '« Il repoussait son riz »',
              '« Teo se leva avant tout le monde »',
            ],
            ['« Deux semaines ici… »', '« Il reste encore treize nuits. »'],
            [
              {
                fr: 'Il trouve le temps long.',
                es: 'El tiempo se le hace largo.',
              },
              {
                fr: 'Il est curieux et veut revenir chaque nuit.',
                es: 'Siente curiosidad y quiere volver cada noche.',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Chercher la cause du changement',
            es: 'Buscar la causa del cambio',
          },
          body: {
            fr: 'Après avoir vu le changement, demande-toi **ce qui l’a provoqué**. Ici, c’est la nuit des tortues. Sans elle, Teo serait peut-être resté boudeur.',
            es: 'Después de ver el cambio, pregúntate **qué lo provocó**. Aquí, es la noche de las tortugas. Sin ella, quizás Teo habría seguido de mal humor.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-changement',
            kind: 'cloze',
            prompt: {
              fr: 'Complète le résumé du changement de Teo.',
              es: 'Completa el resumen del cambio de Teo. Las opciones están en francés.',
            },
            text: 'Au début, Teo {1}. Après la nuit des tortues, il {2}.',
            gaps: [
              {
                id: '1',
                options: [
                  'trouve ses vacances trop longues',
                  'a hâte d’aller à la plage',
                  'a peur de sa grand-mère',
                ],
                answer: 0,
              },
              {
                id: '2',
                options: [
                  'veut rentrer en ville',
                  'compte les nuits qui restent pour y retourner',
                  'ne pose plus de questions',
                ],
                answer: 1,
              },
            ],
            hint: {
              fr: 'Compare « Deux semaines ici… » et « Il reste encore treize nuits ».',
              es: 'Compara « Deux semaines ici… » y « Il reste encore treize nuits ».',
            },
            explanation: {
              fr: 'Au début, deux semaines lui paraissent longues. À la fin, il compte les treize nuits qui restent parce qu’il veut revoir les tortues.',
              es: 'Al principio, dos semanas le parecen largas. Al final, cuenta las trece noches que quedan porque quiere volver a ver las tortugas.',
            },
          },
        },
      ],
    },
    {
      id: 'lire-a-voix-haute',
      title: {
        fr: 'Lire l’histoire à voix haute',
        es: 'Leer la historia en voz alta',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Tu connais maintenant toute l’histoire. Appuie sur le bouton d’écoute d’une des trois parties : une voix la lit pour toi. Écoute où elle s’arrête, où elle baisse le ton, comment elle fait parler la grand-mère. Ensuite, lis la même partie toi-même.\n\nLe programme de français en vigueur en CM2 depuis la rentrée 2026 donne un repère : en fin de CM2, un élève lit à voix haute environ **120 mots en une minute**, correctement. C’est un repère pour la fin de l’année. En septembre, tu peux en être encore loin.',
            es: 'Ya conoces toda la historia. Pulsa el botón de escucha de una de las tres partes: una voz la lee para ti. Escucha dónde se detiene, dónde baja el tono y cómo hace hablar a la abuela. Luego lee tú la misma parte.\n\nEl programa francés de lengua que se aplica en CM2 (último año de primaria) desde septiembre de 2026 da una referencia: al final del CM2, un alumno lee en voz alta unas **120 palabras por minuto**, correctamente. Es una referencia para el final del año. En septiembre puedes estar todavía lejos de ella.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Mesurer une minute de lecture avec un adulte',
            es: 'Medir un minuto de lectura con un adulto',
          },
          steps: [
            {
              text: {
                fr: 'Installe-toi à côté d’un adulte. Il prend une montre ou un minuteur réglé sur **une minute**. Toi, tu prends l’histoire de Teo.',
                es: 'Siéntate al lado de un adulto. Él toma un reloj o un temporizador programado en **un minuto**. Tú tomas la historia de Teo.',
              },
            },
            {
              text: {
                fr: 'Au signal, lis à voix haute comme si tu racontais l’histoire à quelqu’un. Respecte les points et les virgules.',
                es: 'A la señal, lee en voz alta como si le contaras la historia a alguien. Respeta los puntos y las comas.',
              },
            },
            {
              text: {
                fr: 'Quand la minute est finie, l’adulte dit « stop » et marque le mot où tu es arrivé.',
                es: 'Cuando termina el minuto, el adulto dice « stop » y marca la palabra a la que llegaste.',
              },
            },
            {
              text: {
                fr: 'Avec l’adulte, compte les mots bien lus. Un mot sauté ou mal lu ne compte pas. Un mot que tu as corrigé toi-même compte.',
                es: 'Con el adulto, cuenta las palabras bien leídas. Una palabra saltada o mal leída no cuenta. Una palabra que corregiste tú mismo sí cuenta.',
              },
            },
            {
              text: {
                fr: 'Note le nombre et la date dans un cahier. Recommence dans un mois avec un autre texte : tu te compares à toi-même, jamais aux autres.',
                es: 'Anota el número y la fecha en un cuaderno. Repite dentro de un mes con otro texto: te comparas contigo mismo, nunca con los demás.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Lire bien avant de lire vite',
            es: 'Leer bien antes que leer rápido',
          },
          body: {
            fr: 'Si tu avales les mots pour gagner du temps, tu ne comprends plus l’histoire, et celui qui t’écoute non plus. Une bonne lecture à voix haute est claire et vivante. La vitesse vient avec l’habitude : lire à voix haute quelques minutes chaque jour aide à progresser.',
            es: 'Si te tragas las palabras para ganar tiempo, ya no entiendes la historia, y quien te escucha tampoco. Una buena lectura en voz alta es clara y viva. La velocidad llega con la costumbre: leer en voz alta unos minutos cada día ayuda a avanzar.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-lecture-orale',
            kind: 'choice',
            prompt: {
              fr: 'Pendant ta minute de lecture, que dois-tu chercher à faire ?',
              es: 'Durante tu minuto de lectura, ¿qué debes intentar hacer?',
            },
            options: [
              {
                id: 'clair',
                text: {
                  fr: 'Lire de façon claire, en respectant la ponctuation et en comprenant.',
                  es: 'Leer de forma clara, respetando la puntuación y entendiendo.',
                },
              },
              {
                id: 'vite',
                text: {
                  fr: 'Lire le plus vite possible, même en sautant des mots.',
                  es: 'Leer lo más rápido posible, aunque saltes palabras.',
                },
              },
              {
                id: 'sans-pause',
                text: {
                  fr: 'Ne jamais s’arrêter, même aux points.',
                  es: 'No detenerse nunca, ni siquiera en los puntos.',
                },
              },
            ],
            answer: 'clair',
            hint: {
              fr: 'Relis l’encadré « Lire bien avant de lire vite ».',
              es: 'Vuelve a leer el recuadro « Leer bien antes que leer rápido ».',
            },
            explanation: {
              fr: 'Les mots sautés ne comptent pas, et une lecture sans pauses devient difficile à comprendre. On cherche une lecture claire ; la vitesse vient ensuite.',
              es: 'Las palabras saltadas no cuentan, y una lectura sin pausas se vuelve difícil de entender. Se busca una lectura clara; la velocidad llega después.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Au début d’un récit, je cherche **qui** (les personnages), **où** (le lieu) et **quand** (le moment).',
      es: 'Al comienzo de un relato busco **quién** (los personajes), **dónde** (el lugar) y **cuándo** (el momento).',
    },
    {
      fr: 'Les **mots du temps** (puis, soudain, le lendemain…) m’aident à suivre l’ordre des événements.',
      es: 'Las **palabras del tiempo** (*puis*, *soudain*, *le lendemain*…) me ayudan a seguir el orden de los hechos.',
    },
    {
      fr: 'Faire une **inférence**, c’est trouver une idée non écrite en reliant des indices du texte à ce que je sais.',
      es: 'Hacer una **inferencia** es encontrar una idea no escrita uniendo pistas del texto con lo que sé.',
    },
    {
      fr: 'Pour voir comment un personnage change, je compare ce qu’il fait et dit au **début** et à la **fin**.',
      es: 'Para ver cómo cambia un personaje, comparo lo que hace y dice al **principio** y al **final**.',
    },
    {
      fr: 'À voix haute, je lis d’abord **clairement**. En fin de CM2, le repère est d’environ 120 mots par minute.',
      es: 'En voz alta leo primero con **claridad**. Al final del CM2, la referencia es de unas 120 palabras por minuto.',
    },
  ],
  terms: [
    {
      term: { fr: 'récit', es: 'récit (relato)' },
      definition: {
        fr: 'Un texte qui raconte une histoire, avec des personnages et des événements.',
        es: 'Un texto que cuenta una historia, con personajes y hechos.',
      },
    },
    {
      term: { fr: 'personnage', es: 'personnage (personaje)' },
      definition: {
        fr: 'Une personne ou un animal qui agit dans l’histoire.',
        es: 'Una persona o un animal que actúa en la historia.',
      },
    },
    {
      term: { fr: 'indice', es: 'indice (pista)' },
      definition: {
        fr: 'Un mot ou une phrase du texte qui aide à deviner ce qui n’est pas écrit.',
        es: 'Una palabra u oración del texto que ayuda a adivinar lo que no está escrito.',
      },
    },
    {
      term: { fr: 'inférence', es: 'inférence (inferencia)' },
      definition: {
        fr: 'Une idée que l’on trouve en reliant des indices du texte à ce que l’on sait.',
        es: 'Una idea que se encuentra uniendo pistas del texto con lo que uno sabe.',
      },
    },
    {
      term: { fr: 'chuchoter', es: 'chuchoter (susurrar)' },
      definition: {
        fr: 'Parler très bas, presque sans voix.',
        es: 'Hablar muy bajo, casi sin voz.',
      },
    },
    {
      term: { fr: 'l’écume', es: 'l’écume (la espuma)' },
      definition: {
        fr: 'La mousse blanche qui se forme sur les vagues.',
        es: 'La espuma blanca que se forma sobre las olas.',
      },
    },
  ],
  practice: [
    {
      id: 'personnage-principal',
      kind: 'choice',
      prompt: {
        fr: 'Qui est le personnage principal de « Treize nuits » ?',
        es: '¿Quién es el personaje principal de « Treize nuits »?',
      },
      options: [
        { id: 'teo', text: 'Teo' },
        {
          id: 'grand-mere',
          text: { fr: 'La grand-mère', es: 'La abuela' },
        },
        { id: 'voisins', text: { fr: 'Les voisins', es: 'Los vecinos' } },
        {
          id: 'tortues',
          text: { fr: 'Les bébés tortues', es: 'Las tortugas bebé' },
        },
      ],
      answer: 'teo',
      hint: {
        fr: 'Le personnage principal est celui que l’on suit du début à la fin.',
        es: 'El personaje principal es aquel al que se sigue del principio al final.',
      },
      explanation: {
        fr: 'On suit Teo dans les trois parties : son arrivée, sa nuit sur la plage, son matin. Les autres personnages comptent, mais l’histoire parle de lui.',
        es: 'Seguimos a Teo en las tres partes: su llegada, su noche en la playa, su mañana. Los otros personajes cuentan, pero la historia habla de él.',
      },
    },
    {
      id: 'questions-debut',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque question à la réponse que donne le texte.',
        es: 'Une cada pregunta con la respuesta que da el texto.',
      },
      pairs: [
        {
          id: 'qui',
          left: { fr: 'Qui ?', es: '¿Quién?' },
          right: { fr: 'Teo et sa grand-mère', es: 'Teo y su abuela' },
        },
        {
          id: 'ou',
          left: { fr: 'Où ?', es: '¿Dónde?' },
          right: {
            fr: 'Dans un village de pêcheurs',
            es: 'En un pueblo de pescadores',
          },
        },
        {
          id: 'quand',
          left: { fr: 'Quand arrive Teo ?', es: '¿Cuándo llega Teo?' },
          right: {
            fr: 'Un samedi de juillet',
            es: 'Un sábado de julio',
          },
        },
        {
          id: 'quoi',
          left: {
            fr: 'Que se passe-t-il la nuit ?',
            es: '¿Qué pasa en la noche?',
          },
          right: {
            fr: 'Des bébés tortues rejoignent la mer',
            es: 'Unas tortugas bebé llegan al mar',
          },
        },
      ],
      hint: {
        fr: 'Les réponses à qui, où et quand sont dans la première partie.',
        es: 'Las respuestas a quién, dónde y cuándo están en la primera parte.',
      },
      explanation: {
        fr: 'Le début installe les personnages, le lieu et le moment. L’événement de la nuit arrive dans la deuxième partie.',
        es: 'El comienzo presenta los personajes, el lugar y el momento. El hecho de la noche llega en la segunda parte.',
      },
    },
    {
      id: 'ordre-histoire',
      kind: 'order',
      prompt: {
        fr: 'Range les événements de toute l’histoire dans l’ordre.',
        es: 'Ordena los hechos de toda la historia.',
      },
      items: [
        {
          id: 'arrivee',
          text: {
            fr: 'Teo arrive chez sa grand-mère.',
            es: 'Teo llega a casa de su abuela.',
          },
        },
        {
          id: 'repas',
          text: {
            fr: 'Il mange à peine pendant le repas.',
            es: 'Casi no come durante la cena.',
          },
        },
        {
          id: 'sortie',
          text: {
            fr: 'Ils vont sur la plage, le soir.',
            es: 'Van a la playa, en la noche.',
          },
        },
        {
          id: 'naissance',
          text: {
            fr: 'Les bébés tortues rejoignent les vagues.',
            es: 'Las tortugas bebé llegan a las olas.',
          },
        },
        {
          id: 'questions',
          text: {
            fr: 'Teo pose beaucoup de questions.',
            es: 'Teo hace muchas preguntas.',
          },
        },
        {
          id: 'cahier',
          text: {
            fr: 'Il dessine une tortue dans un cahier.',
            es: 'Dibuja una tortuga en un cuaderno.',
          },
        },
      ],
      hint: {
        fr: 'Chaque partie du texte correspond à un moment : l’arrivée, la nuit, le matin.',
        es: 'Cada parte del texto corresponde a un momento: la llegada, la noche, la mañana.',
      },
      explanation: {
        fr: 'L’arrivée et le repas ouvrent l’histoire. La nuit sur la plage vient ensuite. Les questions arrivent sur le chemin du retour, et le cahier le lendemain matin.',
        es: 'La llegada y la cena abren la historia. Luego viene la noche en la playa. Las preguntas llegan en el camino de regreso, y el cuaderno a la mañana siguiente.',
      },
    },
    {
      id: 'ecrit-ou-pas',
      kind: 'truefalse',
      prompt: {
        fr: 'Le texte écrit en toutes lettres : « Teo s’ennuie ».',
        es: 'El texto escribe con todas sus letras: « Teo s’ennuie » (Teo se aburre).',
      },
      answer: false,
      hint: {
        fr: 'Cherche cette phrase exacte dans la première partie.',
        es: 'Busca esa oración exacta en la primera parte.',
      },
      explanation: {
        fr: 'Faux : cette phrase n’est pas dans le texte. On le devine grâce à des indices : il répond à peine, il repousse son riz, il murmure « Deux semaines ici… ».',
        es: 'Falso: esa oración no está en el texto. Se adivina gracias a pistas: responde apenas, aparta su arroz, murmura « Deux semaines ici… ».',
      },
    },
    {
      id: 'indices-humeur',
      kind: 'multi',
      prompt: {
        fr: 'Quels indices montrent que Teo n’est pas content en arrivant ?',
        es: '¿Qué pistas muestran que Teo no está contento al llegar?',
      },
      options: [
        {
          id: 'repond',
          text: '« il répondit à peine aux questions »',
        },
        {
          id: 'riz',
          text: '« Il repoussait son riz du bout de sa fourchette »',
        },
        {
          id: 'murmure',
          text: '« Deux semaines ici… », murmura-t-il',
        },
        {
          id: 'sac',
          text: '« Teo posa son sac dans la petite chambre »',
        },
        {
          id: 'maison',
          text: '« Elle habitait une maison bleue »',
        },
      ],
      answers: ['repond', 'riz', 'murmure'],
      hint: {
        fr: 'Garde seulement les phrases qui disent quelque chose de son humeur.',
        es: 'Quédate solo con las oraciones que dicen algo de su estado de ánimo.',
      },
      explanation: {
        fr: 'Répondre à peine, repousser son plat et murmurer « Deux semaines ici… » montrent un garçon qui n’a pas envie d’être là. Poser son sac et la couleur de la maison ne disent rien de ce qu’il ressent.',
        es: 'Responder apenas, apartar el plato y murmurar « Deux semaines ici… » muestran a un niño que no tiene ganas de estar ahí. Dejar su mochila y el color de la casa no dicen nada de lo que siente.',
      },
    },
    {
      id: 'dit-ou-devine',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque idée : est-elle écrite dans le texte, ou devinée grâce à des indices ?',
        es: 'Clasifica cada idea: ¿está escrita en el texto o se adivina gracias a pistas?',
      },
      categories: [
        {
          id: 'ecrit',
          label: { fr: 'Écrit dans le texte', es: 'Escrito en el texto' },
        },
        {
          id: 'devine',
          label: {
            fr: 'Deviné grâce à des indices',
            es: 'Adivinado gracias a pistas',
          },
        },
      ],
      items: [
        {
          id: 'maison-bleue',
          text: {
            fr: 'La maison de la grand-mère est bleue.',
            es: 'La casa de la abuela es azul.',
          },
          category: 'ecrit',
        },
        {
          id: 'piquets',
          text: {
            fr: 'Le coin de plage est entouré de piquets.',
            es: 'El rincón de playa está rodeado de estacas.',
          },
          category: 'ecrit',
        },
        {
          id: 'lune',
          text: {
            fr: 'Les tortues suivent la lumière de la lune et des étoiles sur l’eau.',
            es: 'Las tortugas siguen la luz de la luna y de las estrellas sobre el agua.',
          },
          category: 'ecrit',
        },
        {
          id: 'pas-content',
          text: {
            fr: 'Teo n’a pas envie de rester chez sa grand-mère.',
            es: 'Teo no tiene ganas de quedarse en casa de su abuela.',
          },
          category: 'devine',
        },
        {
          id: 'emerveille',
          text: {
            fr: 'Teo est émerveillé par les tortues.',
            es: 'Teo está maravillado con las tortugas.',
          },
          category: 'devine',
        },
        {
          id: 'journal',
          text: {
            fr: 'Teo commence un journal de ses nuits.',
            es: 'Teo empieza un diario de sus noches.',
          },
          category: 'devine',
        },
      ],
      hint: {
        fr: 'Pour chaque idée, cherche une phrase du texte qui la dit avec presque les mêmes mots.',
        es: 'Para cada idea, busca una oración del texto que la diga casi con las mismas palabras.',
      },
      explanation: {
        fr: 'La maison bleue, les piquets et la lune sont écrits. Le reste se devine : Teo reste immobile et pose dix questions, il note « Nuit 1 » dans un cahier neuf.',
        es: 'La casa azul, las estacas y la luna están escritas. Lo demás se adivina: Teo se queda inmóvil y hace diez preguntas, anota « Nuit 1 » (noche 1) en un cuaderno nuevo.',
      },
    },
    {
      id: 'mot-silence',
      kind: 'choice',
      prompt: {
        fr: 'Quels mots montrent que les voisins font attention à ne pas déranger les tortues ?',
        es: '¿Qué palabras muestran que los vecinos tienen cuidado de no molestar a las tortugas?',
      },
      options: [
        { id: 'silence', text: '« assis en silence »' },
        { id: 'deja', text: '« attendaient déjà »' },
        { id: 'sable', text: '« sur le sable »' },
        { id: 'riait', text: '« Sa grand-mère riait »' },
      ],
      answer: 'silence',
      hint: {
        fr: 'Que fait-on quand on ne veut pas faire fuir un animal ?',
        es: '¿Qué se hace cuando no se quiere espantar a un animal?',
      },
      explanation: {
        fr: '« En silence » : les voisins se taisent pour ne pas effrayer les tortues. « Déjà » dit seulement qu’ils sont arrivés avant Teo.',
        es: '« En silence » (en silencio): los vecinos se callan para no asustar a las tortugas. « Déjà » (ya) solo dice que llegaron antes que Teo.',
      },
    },
    {
      id: 'nuits-restantes',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Teo reste deux semaines. Il a déjà passé une nuit. Combien de nuits lui reste-t-il, d’après la dernière phrase ?',
        es: 'Teo se queda dos semanas. Ya pasó una noche. ¿Cuántas noches le quedan, según la última oración?',
      },
      answers: ['13'],
      hint: {
        fr: 'Deux semaines, cela fait combien de nuits ?',
        es: 'Dos semanas, ¿cuántas noches son?',
      },
      explanation: {
        fr: 'Deux semaines font 14 nuits. Une est passée : 14 − 1 = 13. C’est bien ce que dit Teo : « Il reste encore treize nuits. »',
        es: 'Dos semanas son 14 noches. Ya pasó una: 14 − 1 = 13. Es justo lo que dice Teo: « Il reste encore treize nuits ».',
      },
    },
    {
      id: 'pourquoi-cahier',
      kind: 'choice',
      prompt: {
        fr: 'Pourquoi Teo écrit-il « Nuit 1 » sous son dessin ?',
        es: '¿Por qué Teo escribe « Nuit 1 » (noche 1) debajo de su dibujo?',
      },
      options: [
        {
          id: 'journal',
          text: {
            fr: 'Il commence à noter chaque nuit passée avec les tortues.',
            es: 'Empieza a anotar cada noche pasada con las tortugas.',
          },
        },
        {
          id: 'devoir',
          text: {
            fr: 'Sa maîtresse lui a donné un devoir de vacances.',
            es: 'Su maestra le dejó una tarea de vacaciones.',
          },
        },
        {
          id: 'compte',
          text: {
            fr: 'Il compte les jours avant de rentrer en ville.',
            es: 'Cuenta los días que faltan para volver a la ciudad.',
          },
        },
      ],
      answer: 'journal',
      hint: {
        fr: 'Relis ce qu’il demande juste après à sa grand-mère.',
        es: 'Vuelve a leer lo que le pregunta justo después a su abuela.',
      },
      explanation: {
        fr: 'Il demande « On y retourne ce soir ? » : il veut d’autres nuits sur la plage. « Nuit 1 » est le début d’un journal. Le texte ne parle d’aucun devoir, et Teo ne veut plus partir.',
        es: 'Pregunta « On y retourne ce soir ? » (¿volvemos esta noche?): quiere más noches en la playa. « Nuit 1 » es el comienzo de un diario. El texto no habla de ninguna tarea, y Teo ya no quiere irse.',
      },
    },
    {
      id: 'inference-pluie',
      kind: 'choice',
      prompt: {
        fr: 'Lis ce nouveau texte : « Aïcha entra en courant. Ses cheveux dégoulinaient et elle tenait un parapluie retourné. » Que peut-on en déduire ?',
        es: 'Lee este nuevo texto en francés: « Aïcha entra en courant. Ses cheveux dégoulinaient et elle tenait un parapluie retourné. » (Aïcha entró corriendo. Su pelo chorreaba y llevaba un paraguas volteado.) ¿Qué se puede deducir?',
      },
      options: [
        {
          id: 'orage',
          text: {
            fr: 'Dehors, il pleut et le vent souffle fort.',
            es: 'Afuera llueve y el viento sopla fuerte.',
          },
        },
        {
          id: 'piscine',
          text: {
            fr: 'Aïcha sort de la piscine.',
            es: 'Aïcha sale de la piscina.',
          },
        },
        {
          id: 'fete',
          text: {
            fr: 'Aïcha est en retard pour une fête.',
            es: 'Aïcha llega tarde a una fiesta.',
          },
        },
      ],
      answer: 'orage',
      hint: {
        fr: 'Relie les deux indices : les cheveux mouillés et le parapluie retourné.',
        es: 'Une las dos pistas: el pelo mojado y el paraguas volteado.',
      },
      explanation: {
        fr: 'Les cheveux qui dégoulinent montrent la pluie. Un parapluie se retourne quand le vent est fort. Le texte ne dit rien d’une piscine ni d’une fête.',
        es: 'El pelo que chorrea muestra la lluvia. Un paraguas se voltea cuando el viento es fuerte. El texto no dice nada de una piscina ni de una fiesta.',
      },
    },
    {
      id: 'changement-nouveau',
      kind: 'choice',
      prompt: {
        fr: 'Lis : « Au début de l’année, Iván ne parlait à personne. En juin, il organisa le grand jeu de la récréation. » Comment Iván a-t-il changé ?',
        es: 'Lee: « Au début de l’année, Iván ne parlait à personne. En juin, il organisa le grand jeu de la récréation. » (Al comienzo del año, Iván no hablaba con nadie. En junio organizó el gran juego del recreo.) ¿Cómo cambió Iván?',
      },
      options: [
        {
          id: 'confiance',
          text: {
            fr: 'Il était timide ; il a pris confiance en lui.',
            es: 'Era tímido; ganó confianza en sí mismo.',
          },
        },
        {
          id: 'fache',
          text: {
            fr: 'Il était joyeux ; il est devenu triste.',
            es: 'Era alegre; se volvió triste.',
          },
        },
        {
          id: 'pareil',
          text: {
            fr: 'Il n’a pas changé.',
            es: 'No cambió.',
          },
        },
      ],
      answer: 'confiance',
      hint: {
        fr: 'Compare ce qu’il fait au début et ce qu’il fait à la fin.',
        es: 'Compara lo que hace al principio y lo que hace al final.',
      },
      explanation: {
        fr: 'Au début, il ne parle à personne. À la fin, il mène un jeu pour toute la cour. Il est passé de timide à sûr de lui.',
        es: 'Al principio no habla con nadie. Al final dirige un juego para todo el patio. Pasó de tímido a seguro de sí mismo.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-quand',
      kind: 'choice',
      prompt: {
        fr: 'À quel moment de la journée la grand-mère emmène-t-elle Teo sur la plage ?',
        es: '¿En qué momento del día la abuela lleva a Teo a la playa?',
      },
      options: [
        {
          id: 'soir',
          text: {
            fr: 'Vers dix heures du soir',
            es: 'Hacia las diez de la noche',
          },
        },
        {
          id: 'apres-midi',
          text: {
            fr: 'À la fin de l’après-midi',
            es: 'Al final de la tarde',
          },
        },
        {
          id: 'matin',
          text: { fr: 'Tôt le matin', es: 'Temprano en la mañana' },
        },
      ],
      answer: 'soir',
      explanation: {
        fr: 'La deuxième partie commence par « Vers dix heures du soir ». La fin de l’après-midi, c’est l’heure de l’arrivée de Teo.',
        es: 'La segunda parte empieza con « Vers dix heures du soir » (hacia las diez de la noche). El final de la tarde es la hora en que llega Teo.',
      },
    },
    {
      id: 'quiz-ordre',
      kind: 'order',
      prompt: {
        fr: 'Range ces phrases dans l’ordre de l’histoire.',
        es: 'Ordena estas oraciones según la historia.',
      },
      items: [
        {
          id: 'lampe',
          text: {
            fr: 'Teo prend sa lampe.',
            es: 'Teo toma su linterna.',
          },
        },
        {
          id: 'tete',
          text: {
            fr: 'Une petite tête sort du sable.',
            es: 'Una cabecita sale de la arena.',
          },
        },
        {
          id: 'retour',
          text: {
            fr: 'Teo pose dix questions.',
            es: 'Teo hace diez preguntas.',
          },
        },
        {
          id: 'leve',
          text: {
            fr: 'Teo se lève avant tout le monde.',
            es: 'Teo se levanta antes que todos.',
          },
        },
      ],
      explanation: {
        fr: 'Il prend sa lampe avant de partir. Les tortues sortent sur la plage. Il pose ses questions sur le chemin du retour, et il se lève tôt le lendemain.',
        es: 'Toma su linterna antes de salir, las tortugas salen en la playa, hace sus preguntas en el camino de regreso y se levanta temprano al día siguiente.',
      },
    },
    {
      id: 'quiz-inference',
      kind: 'truefalse',
      prompt: {
        fr: 'On peut deviner que Teo a aimé la nuit des tortues, même si le texte ne le dit pas.',
        es: 'Se puede adivinar que a Teo le gustó la noche de las tortugas, aunque el texto no lo diga.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai : il reste immobile, pose dix questions et veut y retourner le soir même. Ces indices montrent qu’il a aimé.',
        es: 'Verdadero: se queda inmóvil, hace diez preguntas y quiere volver esa misma noche. Esas pistas muestran que le gustó.',
      },
    },
    {
      id: 'quiz-indice',
      kind: 'choice',
      prompt: {
        fr: 'Quel indice montre le mieux que Teo est curieux, à la fin ?',
        es: '¿Qué pista muestra mejor que Teo siente curiosidad, al final?',
      },
      options: [
        { id: 'questions', text: '« il posa une question, puis dix »' },
        { id: 'riait', text: '« Sa grand-mère riait »' },
        { id: 'cuisine', text: '« sa grand-mère entra dans la cuisine »' },
        { id: 'tete', text: '« il leva la tête »' },
      ],
      answer: 'questions',
      explanation: {
        fr: 'Poser beaucoup de questions, c’est vouloir comprendre : c’est le signe de la curiosité. Les autres phrases décrivent des gestes sans rapport avec elle.',
        es: 'Hacer muchas preguntas es querer entender: es la señal de la curiosidad. Las otras oraciones describen gestos que no tienen que ver con ella.',
      },
    },
    {
      id: 'quiz-changement',
      kind: 'choice',
      prompt: {
        fr: 'Qu’est-ce qui fait changer Teo ?',
        es: '¿Qué hace cambiar a Teo?',
      },
      options: [
        {
          id: 'tortues',
          text: {
            fr: 'La nuit où il voit les bébés tortues partir vers la mer',
            es: 'La noche en que ve a las tortugas bebé ir hacia el mar',
          },
        },
        {
          id: 'repas',
          text: {
            fr: 'Le repas du premier soir',
            es: 'La cena de la primera noche',
          },
        },
        {
          id: 'cahier',
          text: { fr: 'Le cahier neuf', es: 'El cuaderno nuevo' },
        },
      ],
      answer: 'tortues',
      explanation: {
        fr: 'Avant la plage, Teo trouve le séjour long. Après avoir vu les tortues, il veut revenir chaque nuit. Le cahier est une conséquence du changement, pas sa cause.',
        es: 'Antes de la playa, a Teo la estancia le parece larga. Después de ver las tortugas, quiere volver cada noche. El cuaderno es una consecuencia del cambio, no su causa.',
      },
    },
    {
      id: 'quiz-mots-temps',
      kind: 'multi',
      prompt: {
        fr: 'Quels mots du texte marquent le temps ?',
        es: '¿Qué palabras del texto marcan el tiempo?',
      },
      options: [
        { id: 'lendemain', text: 'le lendemain' },
        { id: 'bout', text: 'au bout d’un long moment' },
        { id: 'puis', text: 'puis' },
        { id: 'sable', text: 'sur le sable' },
        { id: 'silence', text: 'en silence' },
      ],
      answers: ['lendemain', 'bout', 'puis'],
      explanation: {
        fr: '« Le lendemain », « au bout d’un long moment » et « puis » disent quand les choses arrivent. « Sur le sable » dit où, « en silence » dit comment.',
        es: '« Le lendemain » (al día siguiente), « au bout d’un long moment » (después de un largo rato) y « puis » (luego) dicen cuándo ocurren las cosas. « Sur le sable » (sobre la arena) dice dónde y « en silence » (en silencio) dice cómo.',
      },
    },
    {
      id: 'quiz-chrono',
      kind: 'choice',
      prompt: {
        fr: 'Tu mesures une minute de lecture avec un adulte. Quels mots faut-il compter ?',
        es: 'Mides un minuto de lectura con un adulto. ¿Qué palabras hay que contar?',
      },
      options: [
        {
          id: 'bien-lus',
          text: {
            fr: 'Les mots bien lus, y compris ceux que j’ai corrigés moi-même',
            es: 'Las palabras bien leídas, incluidas las que corregí yo mismo',
          },
        },
        {
          id: 'tous',
          text: {
            fr: 'Tous les mots, même ceux que j’ai sautés',
            es: 'Todas las palabras, incluso las que salté',
          },
        },
        {
          id: 'longs',
          text: {
            fr: 'Seulement les mots longs',
            es: 'Solo las palabras largas',
          },
        },
      ],
      answer: 'bien-lus',
      explanation: {
        fr: 'Seuls les mots bien lus comptent. Un mot que tu corriges toi-même est bien lu. Un mot sauté ne compte pas.',
        es: 'Solo cuentan las palabras bien leídas. Una palabra que corriges tú mismo está bien leída. Una palabra saltada no cuenta.',
      },
    },
  ],
  flashcards: [
    {
      id: 'trois-questions',
      front: {
        fr: 'Quelles questions poser au début d’un récit ?',
        es: '¿Qué preguntas hacer al comienzo de un relato?',
      },
      back: {
        fr: 'Qui ? Où ? Quand ?',
        es: '¿Quién? ¿Dónde? ¿Cuándo?',
      },
    },
    {
      id: 'inference',
      front: {
        fr: 'Qu’est-ce qu’une inférence ?',
        es: '¿Qué es una inferencia?',
      },
      back: {
        fr: 'Une idée non écrite, trouvée grâce aux indices du texte et à ce que je sais.',
        es: 'Una idea no escrita, encontrada gracias a las pistas del texto y a lo que sé.',
      },
    },
    {
      id: 'ordre',
      front: {
        fr: 'Qu’est-ce qui aide à suivre l’ordre des événements ?',
        es: '¿Qué ayuda a seguir el orden de los hechos?',
      },
      back: {
        fr: 'Les mots du temps : puis, soudain, le lendemain…',
        es: 'Las palabras del tiempo: puis, soudain, le lendemain…',
      },
    },
    {
      id: 'changement',
      front: {
        fr: 'Comment voir qu’un personnage a changé ?',
        es: '¿Cómo ver que un personaje cambió?',
      },
      back: {
        fr: 'Je compare ce qu’il fait et dit au début et à la fin.',
        es: 'Comparo lo que hace y dice al principio y al final.',
      },
    },
    {
      id: 'repere-fluence',
      front: {
        fr: 'Quel est le repère de lecture à voix haute en fin de CM2 ?',
        es: '¿Cuál es la referencia de lectura en voz alta al final del CM2?',
      },
      back: {
        fr: 'Environ 120 mots bien lus en une minute.',
        es: 'Unas 120 palabras bien leídas en un minuto.',
      },
    },
    {
      id: 'lire-bien',
      front: {
        fr: 'À voix haute, qu’est-ce qui passe en premier ?',
        es: 'En voz alta, ¿qué va primero?',
      },
      back: {
        fr: 'Lire clairement et comprendre. La vitesse vient ensuite.',
        es: 'Leer con claridad y entender. La velocidad llega después.',
      },
    },
  ],
}
