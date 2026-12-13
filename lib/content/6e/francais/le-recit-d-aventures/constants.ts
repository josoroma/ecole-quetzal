import type { Lesson } from '@/lib/content/schema'

export const SIXIEME_FRANCAIS_LE_RECIT_D_AVENTURES: Lesson = {
  slug: 'le-recit-d-aventures',
  title: {
    fr: 'Lire un récit d’aventures et sentir monter le suspense',
    es: 'Leer un relato de aventuras y sentir crecer el suspenso',
  },
  summary: {
    fr: 'Tu vas suivre Amina jusqu’à une grotte, repérer les étapes et les personnages d’une aventure, dire qui raconte l’histoire et voir comment l’auteur fait monter le suspense.',
    es: 'Vas a seguir a Amina hasta una cueva, reconocer las etapas y los personajes de una aventura, decir quién cuenta la historia y ver cómo el autor hace crecer el suspenso.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais reconnaître les étapes d’un récit d’aventures : le départ, les obstacles, l’aide, le retour.',
      es: 'Sé reconocer las etapas de un relato de aventuras: la partida, los obstáculos, la ayuda y el regreso.',
    },
    {
      fr: 'Je sais dire qui aide le héros et qui le gêne : les adjuvants et les opposants.',
      es: 'Sé decir quién ayuda al héroe y quién lo estorba: los ayudantes y los oponentes.',
    },
    {
      fr: 'Je sais distinguer l’auteur et le narrateur, et dire par les yeux de qui je vois l’histoire.',
      es: 'Sé distinguir al autor del narrador y decir a través de los ojos de quién veo la historia.',
    },
    {
      fr: 'Je sais expliquer comment un auteur fait monter le suspense.',
      es: 'Sé explicar cómo un autor hace crecer el suspenso.',
    },
    {
      fr: 'Je sais citer des romans d’aventures célèbres et leurs auteurs.',
      es: 'Sé nombrar novelas de aventuras famosas y a sus autores.',
    },
  ],
  programme: ['francais-cycle3-2025'],
  sections: [
    {
      id: 'le-depart',
      title: {
        fr: 'Partir : le héros quitte son monde',
        es: 'Partir: el héroe deja su mundo',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Tu as peut-être déjà quitté ta maison pour un voyage : un bus de nuit, un bateau, un village inconnu. Tout est nouveau, et tu ne sais pas ce qui va arriver.\n\nUn **récit d’aventures** commence souvent ainsi. Un héros ou une héroïne quitte son monde habituel pour aller chercher quelque chose. Cette recherche s’appelle une **quête**.\n\nLis le début d’une histoire écrite pour ce cours. C’est Amina, douze ans, qui raconte.',
            es: 'Quizás ya saliste de tu casa para un viaje: un bus de noche, un barco, un pueblo desconocido. Todo es nuevo y no sabes qué va a pasar.\n\nUn **relato de aventuras** (*récit d’aventures*) suele empezar así. Un héroe o una heroína deja su mundo de siempre para ir a buscar algo. Esa búsqueda se llama en francés *quête*.\n\nLee el comienzo de una historia escrita para este curso. Quien cuenta es Amina, de doce años. El texto está en francés; las palabras difíciles tienen su explicación.',
          },
        },
        {
          kind: 'reading',
          language: 'fr',
          title: 'L’île aux Pélicans (1) : la carte',
          credit: {
            fr: 'Texte écrit pour ce cours.',
            es: 'Texto escrito para este curso.',
          },
          paragraphs: [
            'Le matin de mes douze ans, grand-père Ousmane a posé sur la table une vieille carte pliée en quatre. Une croix rouge marquait une grotte sur l’île aux Pélicans, en face de notre village.',
            '« Mon père a caché quelque chose là-bas, il y a très longtemps, a-t-il dit. Moi, je n’ai jamais osé y aller. »',
            'Mon cousin Tomás a tout de suite voulu venir. Nous avons chargé la pirogue : une gourde, une lampe, une corde et la carte. Grand-père nous a regardés partir depuis la plage. La mer était calme. Le ciel aussi. Pour le moment.',
          ],
          glossary: [
            {
              word: 'pliée en quatre',
              meaning: {
                fr: 'pliée deux fois, en quatre morceaux',
                es: 'doblada en cuatro',
              },
            },
            {
              word: 'je n’ai jamais osé',
              meaning: {
                fr: 'je n’ai jamais eu le courage',
                es: 'nunca me atreví',
              },
            },
            {
              word: 'la pirogue',
              meaning: {
                fr: 'un bateau long et étroit qu’on fait avancer à la rame',
                es: 'la piragua, una canoa larga y estrecha que avanza a remo',
              },
            },
            {
              word: 'une gourde',
              meaning: {
                fr: 'une bouteille qu’on emporte pour boire en route',
                es: 'una cantimplora',
              },
            },
          ],
        },
        {
          kind: 'list',
          items: [
            {
              fr: '**Un héros** ou une héroïne qui quitte son monde.',
              es: '**Un héroe** o una heroína que deja su mundo.',
            },
            {
              fr: '**Une quête** : ce qu’il part chercher.',
              es: '**Una búsqueda** (*quête*): lo que sale a buscar.',
            },
            {
              fr: '**Des obstacles** qui l’arrêtent ou le mettent en danger.',
              es: '**Obstáculos** que lo detienen o lo ponen en peligro.',
            },
            {
              fr: '**Des alliés et des ennemis** sur son chemin.',
              es: '**Aliados y enemigos** en su camino.',
            },
            {
              fr: '**Du suspense** : le lecteur a peur pour lui.',
              es: '**Suspenso**: el lector teme por él.',
            },
            {
              fr: '**Un retour** : il revient, et il a changé.',
              es: '**Un regreso**: vuelve, y ya no es el mismo.',
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-annonce',
            kind: 'choice',
            prompt: {
              fr: 'La première partie finit par « La mer était calme. Le ciel aussi. Pour le moment. » Que font comprendre les mots « Pour le moment » ?',
              es: 'La primera parte termina con « La mer était calme. Le ciel aussi. Pour le moment. » (El mar estaba tranquilo. El cielo también. Por ahora.) ¿Qué dan a entender las palabras « Pour le moment »?',
            },
            options: [
              {
                id: 'a',
                text: {
                  fr: 'Le calme ne va pas durer.',
                  es: 'La calma no va a durar.',
                },
              },
              {
                id: 'b',
                text: {
                  fr: 'La mer restera calme toute la journée.',
                  es: 'El mar seguirá tranquilo todo el día.',
                },
              },
              {
                id: 'c',
                text: {
                  fr: 'Il est midi.',
                  es: 'Es mediodía.',
                },
              },
            ],
            answer: 'a',
            hint: {
              fr: 'Si tout devait rester calme, la narratrice aurait-elle besoin d’ajouter ces mots ?',
              es: 'Si todo fuera a seguir tranquilo, ¿necesitaría la narradora añadir esas palabras?',
            },
            explanation: {
              fr: '« Pour le moment » veut dire « pas pour longtemps ». La narratrice sait déjà que la suite sera dangereuse, et le lecteur commence à s’inquiéter.',
              es: '« Pour le moment » quiere decir « no por mucho tiempo ». La narradora ya sabe que lo que sigue será peligroso, y el lector empieza a preocuparse.',
            },
          },
        },
      ],
    },
    {
      id: 'les-obstacles',
      title: {
        fr: 'Des obstacles, des alliés, des ennemis',
        es: 'Obstáculos, aliados y enemigos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dans un récit d’aventures, le héros n’atteint pas son but du premier coup. Il rencontre des **obstacles** : une tempête, un pont qui casse, une forêt sans chemin, un ennemi. Les événements qui l’arrêtent ou le mettent en danger s’appellent des **péripéties**.',
            es: 'En un relato de aventuras, el héroe no alcanza su meta a la primera. Encuentra **obstáculos**: una tormenta, un puente que se rompe, un bosque sin camino, un enemigo. Los sucesos que lo detienen o lo ponen en peligro se llaman *péripéties* (**peripecias**).',
          },
        },
        {
          kind: 'reading',
          language: 'fr',
          title: 'L’île aux Pélicans (2) : la grotte',
          credit: {
            fr: 'Texte écrit pour ce cours.',
            es: 'Texto escrito para este curso.',
          },
          paragraphs: [
            'Une heure de rame plus tard, en suivant la carte, nous sommes arrivés au pied d’une falaise noire. Une fente s’ouvrait dans la roche, à peine plus large que mes épaules. Nous nous sommes glissés à l’intérieur.',
            'Au fond, il faisait froid. Sous une pierre plate, ma main a touché du métal. Une boîte. Je l’ai sortie doucement, comme si elle allait se briser.',
            'C’est à ce moment-là que Tomás a crié : « Amina ! L’eau monte ! »',
            'La marée remplissait l’entrée de la grotte. Les vagues cognaient contre la roche. Ma lampe a clignoté, une fois, deux fois. Puis elle s’est éteinte.',
            'Dans le noir, j’ai serré la boîte contre moi. J’entendais l’eau. Elle avançait. Elle touchait déjà mes chevilles. Tomás ne disait plus rien.',
            'Soudain, une lumière jaune a glissé sur les parois.',
          ],
          glossary: [
            {
              word: 'la rame',
              meaning: {
                fr: 'le long bâton plat qui fait avancer un bateau',
                es: 'el remo',
              },
            },
            {
              word: 'une falaise',
              meaning: {
                fr: 'une haute paroi de roche au bord de la mer',
                es: 'un acantilado',
              },
            },
            {
              word: 'une fente',
              meaning: {
                fr: 'une ouverture longue et étroite',
                es: 'una grieta',
              },
            },
            {
              word: 'la marée',
              meaning: {
                fr: 'la mer qui monte ou qui descend selon l’heure',
                es: 'la marea: el mar que sube o baja según la hora',
              },
            },
            {
              word: 'cognaient',
              meaning: {
                fr: 'frappaient fort',
                es: 'golpeaban con fuerza',
              },
            },
            {
              word: 'les chevilles',
              meaning: {
                fr: 'l’endroit où la jambe rejoint le pied',
                es: 'los tobillos',
              },
            },
            {
              word: 'les parois',
              meaning: {
                fr: 'les murs de roche de la grotte',
                es: 'las paredes de roca de la cueva',
              },
            },
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Certains personnages aident le héros : ce sont les **adjuvants**, ses alliés. D’autres le gênent ou le menacent : ce sont les **opposants**. Un opposant n’est pas toujours une personne. Dans cette grotte, c’est la mer qui menace Amina.',
            es: 'Algunos personajes ayudan al héroe: son los *adjuvants* (**ayudantes**), sus aliados. Otros lo estorban o lo amenazan: son los *opposants* (**oponentes**). Un oponente no siempre es una persona. En esta cueva, es el mar el que amenaza a Amina.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Qui aide, qui gêne ?',
            es: '¿Quién ayuda y quién estorba?',
          },
          headers: [
            { fr: 'Rôle', es: 'Papel' },
            { fr: 'Ce qu’il fait', es: 'Lo que hace' },
            { fr: 'Dans l’histoire d’Amina', es: 'En la historia de Amina' },
          ],
          rows: [
            [
              { fr: 'Héroïne', es: 'Heroína' },
              {
                fr: 'Elle part et elle agit.',
                es: 'Sale de viaje y actúa.',
              },
              'Amina',
            ],
            [
              { fr: 'Objet de la quête', es: 'Objeto de la búsqueda' },
              {
                fr: 'Ce que le héros cherche.',
                es: 'Lo que el héroe busca.',
              },
              {
                fr: 'Ce que l’arrière-grand-père a caché',
                es: 'Lo que escondió el bisabuelo',
              },
            ],
            [
              { fr: 'Adjuvants', es: 'Ayudantes' },
              {
                fr: 'Ils aident le héros.',
                es: 'Ayudan al héroe.',
              },
              {
                fr: 'Tomás, la carte, la lampe',
                es: 'Tomás, el mapa, la linterna',
              },
            ],
            [
              { fr: 'Opposants', es: 'Oponentes' },
              {
                fr: 'Ils gênent ou menacent le héros.',
                es: 'Estorban o amenazan al héroe.',
              },
              {
                fr: 'La marée, les vagues, le noir',
                es: 'La marea, las olas, la oscuridad',
              },
            ],
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-opposant',
            kind: 'choice',
            prompt: {
              fr: 'Dans la grotte, quel est le principal opposant d’Amina ?',
              es: 'En la cueva, ¿cuál es el principal oponente de Amina?',
            },
            options: [
              { id: 'a', text: { fr: 'Tomás', es: 'Tomás' } },
              { id: 'b', text: { fr: 'La marée', es: 'La marea' } },
              { id: 'c', text: { fr: 'La boîte', es: 'La caja' } },
              {
                id: 'd',
                text: { fr: 'Grand-père Ousmane', es: 'El abuelo Ousmane' },
              },
            ],
            answer: 'b',
            hint: {
              fr: 'Cherche ce qui met Amina en danger.',
              es: 'Busca lo que pone a Amina en peligro.',
            },
            explanation: {
              fr: 'La marée remplit la grotte et menace de noyer les enfants : c’est l’opposant. Tomás aide Amina, il la prévient du danger.',
              es: 'La marea llena la cueva y amenaza con ahogar a los niños: es el oponente. Tomás ayuda a Amina, le avisa del peligro.',
            },
          },
        },
      ],
    },
    {
      id: 'le-suspense',
      title: {
        fr: 'Faire monter le suspense',
        es: 'Hacer crecer el suspenso',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le **suspense** est l’attente inquiète du lecteur. Il veut savoir ce qui va arriver, et il a peur pour le héros. Dans la scène de la grotte, l’auteur emploie cinq procédés pour le faire monter.',
            es: 'El **suspenso** es la espera inquieta del lector. Quiere saber qué va a pasar y teme por el héroe. En la escena de la cueva, el autor usa cinco recursos para hacerlo crecer.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Cinq procédés dans la scène de la grotte',
            es: 'Cinco recursos en la escena de la cueva',
          },
          steps: [
            {
              text: {
                fr: '**Une annonce.** « Pour le moment », à la fin de la première partie : le lecteur sait déjà que le calme ne va pas durer.',
                es: '**Un anuncio.** « Pour le moment » (por ahora), al final de la primera parte: el lector ya sabe que la calma no va a durar.',
              },
            },
            {
              text: {
                fr: '**Des phrases courtes.** « J’entendais l’eau. Elle avançait. Elle touchait déjà mes chevilles. » Le rythme s’accélère, comme un cœur qui bat plus vite.',
                es: '**Frases cortas.** « J’entendais l’eau. Elle avançait. Elle touchait déjà mes chevilles. » (Oía el agua. Avanzaba. Ya me tocaba los tobillos.) El ritmo se acelera, como un corazón que late más rápido.',
              },
            },
            {
              text: {
                fr: '**Une révélation retardée.** Amina trouve la boîte, mais personne ne l’ouvre. Le lecteur doit attendre la dernière partie pour savoir ce qu’elle contient.',
                es: '**Una revelación que se retrasa.** Amina encuentra la caja, pero nadie la abre. El lector tiene que esperar a la última parte para saber qué contiene.',
              },
            },
            {
              text: {
                fr: '**Le lecteur dans le noir.** La lampe s’éteint. Amina ne voit plus rien, et le lecteur non plus.',
                es: '**El lector a oscuras.** La linterna se apaga. Amina ya no ve nada, y el lector tampoco.',
              },
            },
            {
              text: {
                fr: '**Une fin de chapitre au pire moment.** « Soudain, une lumière jaune a glissé sur les parois. » Qui est là ? Il faut lire la suite pour le savoir.',
                es: '**Un final de capítulo en el peor momento.** « Soudain, une lumière jaune a glissé sur les parois. » (De pronto, una luz amarilla se deslizó por las paredes.) ¿Quién está ahí? Hay que leer lo que sigue para saberlo.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Des mots qui font sursauter',
            es: 'Palabras que sobresaltan',
          },
          body: {
            fr: '**Soudain**, **tout à coup**, **c’est à ce moment-là que** : ces mots annoncent un événement brusque. Ils marquent l’instant où la situation change.',
            es: '*Soudain*, *tout à coup* (de pronto, de repente), *c’est à ce moment-là que* (fue en ese momento cuando): estas palabras anuncian un suceso brusco. Marcan el instante en que la situación cambia.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Quand tu écris une aventure',
            es: 'Cuando escribes una aventura',
          },
          body: {
            fr: 'Mettre « soudain » dans chaque phrase use le mot, et le lecteur n’y croit plus. Le suspense vient surtout de l’attente : ce que le lecteur ne sait pas encore.',
            es: 'Poner *soudain* (de pronto) en cada frase gasta la palabra, y el lector deja de creerla. El suspenso nace sobre todo de la espera: lo que el lector todavía no sabe.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-une-boite',
            kind: 'choice',
            prompt: {
              fr: 'Pourquoi l’auteur écrit-il « Une boîte. », une phrase de deux mots seulement ?',
              es: '¿Por qué el autor escribe « Une boîte. » (Una caja.), una frase de solo dos palabras?',
            },
            options: [
              {
                id: 'a',
                text: {
                  fr: 'Pour que le lecteur s’arrête sur la découverte, comme Amina.',
                  es: 'Para que el lector se detenga en el hallazgo, como Amina.',
                },
              },
              {
                id: 'b',
                text: {
                  fr: 'Parce qu’il a oublié le verbe.',
                  es: 'Porque se le olvidó el verbo.',
                },
              },
              {
                id: 'c',
                text: {
                  fr: 'Pour décrire la boîte en détail.',
                  es: 'Para describir la caja en detalle.',
                },
              },
            ],
            answer: 'a',
            hint: {
              fr: 'Lis la phrase à voix haute : que fait ta voix après ces deux mots ?',
              es: 'Lee la frase en voz alta: ¿qué hace tu voz después de esas dos palabras?',
            },
            explanation: {
              fr: 'La phrase est courte exprès. Elle crée une pause : le lecteur découvre la boîte en même temps qu’Amina et se demande ce qu’elle contient.',
              es: 'La frase es corta a propósito. Crea una pausa: el lector descubre la caja al mismo tiempo que Amina y se pregunta qué contiene.',
            },
          },
        },
      ],
    },
    {
      id: 'le-retour',
      title: {
        fr: 'Revenir changé',
        es: 'Volver cambiado',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'À la fin, le héros revient au point de départ. Il rapporte souvent un objet ou un secret. Surtout, il n’est plus tout à fait le même. Lis la fin de l’histoire.',
            es: 'Al final, el héroe vuelve al punto de partida. A menudo trae consigo un objeto o un secreto. Sobre todo, ya no es del todo el mismo. Lee el final de la historia.',
          },
        },
        {
          kind: 'reading',
          language: 'fr',
          title: 'L’île aux Pélicans (3) : le retour',
          credit: {
            fr: 'Texte écrit pour ce cours.',
            es: 'Texto escrito para este curso.',
          },
          paragraphs: [
            'C’était Kemal, le vieux pêcheur, debout sur les rochers avec sa lanterne. Il avait vu notre pirogue vide sur la plage. Il nous a lancé sa corde, et nous sommes sortis juste avant que l’eau remplisse la grotte.',
            'Le soir, grand-père a ouvert la boîte. Dedans, il y avait une lettre et une photo de son père, jeune et souriant, devant ce même rivage. Grand-père a lu la lettre deux fois sans rien dire. Puis il a pleuré un peu, et il a ri.',
            'Il a posé la photo sur le buffet, à côté de la carte. Elle y est encore.',
            'Moi, depuis ce jour, je ne regarde plus l’île aux Pélicans de la même façon.',
          ],
          glossary: [
            {
              word: 'une lanterne',
              meaning: {
                fr: 'une lampe qu’on porte à la main',
                es: 'un farol',
              },
            },
            {
              word: 'le rivage',
              meaning: {
                fr: 'le bord de la mer',
                es: 'la orilla del mar',
              },
            },
            {
              word: 'le buffet',
              meaning: {
                fr: 'un meuble où l’on range la vaisselle',
                es: 'el aparador',
              },
            },
          ],
        },
        {
          kind: 'steps',
          title: {
            fr: 'Les étapes de l’aventure d’Amina',
            es: 'Las etapas de la aventura de Amina',
          },
          steps: [
            {
              text: {
                fr: '**La situation de départ.** Le jour de ses douze ans, Amina reçoit une vieille carte.',
                es: '**La situación inicial.** El día que cumple doce años, Amina recibe un mapa viejo.',
              },
            },
            {
              text: {
                fr: '**Le départ.** Elle part en pirogue avec Tomás pour trouver ce que son arrière-grand-père a caché.',
                es: '**La partida.** Sale en piragua con Tomás para encontrar lo que escondió su bisabuelo.',
              },
            },
            {
              text: {
                fr: '**Les obstacles.** La falaise, la fente étroite, puis la marée et le noir.',
                es: '**Los obstáculos.** El acantilado, la grieta estrecha, luego la marea y la oscuridad.',
              },
            },
            {
              text: {
                fr: '**L’aide.** Kemal arrive avec sa lanterne et lance sa corde.',
                es: '**La ayuda.** Kemal llega con su farol y les lanza su cuerda.',
              },
            },
            {
              text: {
                fr: '**Le retour.** La boîte révèle une lettre et une photo. Amina ne regarde plus l’île de la même façon.',
                es: '**El regreso.** La caja revela una carta y una foto. Amina ya no mira la isla de la misma manera.',
              },
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-retour',
            kind: 'choice',
            prompt: {
              fr: 'Quelle phrase montre qu’Amina a changé à la fin ?',
              es: '¿Qué frase muestra que Amina cambió al final?',
            },
            options: [
              {
                id: 'a',
                text: 'Il a posé la photo sur le buffet, à côté de la carte.',
              },
              {
                id: 'b',
                text: 'Moi, depuis ce jour, je ne regarde plus l’île aux Pélicans de la même façon.',
              },
              {
                id: 'c',
                text: 'Le soir, grand-père a ouvert la boîte.',
              },
            ],
            answer: 'b',
            hint: {
              fr: 'Cherche la phrase où Amina parle d’elle-même.',
              es: 'Busca la frase en la que Amina habla de sí misma.',
            },
            explanation: {
              fr: 'Amina dit qu’elle ne voit plus l’île comme avant. L’aventure l’a transformée. Les deux autres phrases parlent de grand-père.',
              es: 'Amina dice que ya no ve la isla como antes. La aventura la transformó. Las otras dos frases hablan del abuelo.',
            },
          },
        },
      ],
    },
    {
      id: 'qui-raconte',
      title: {
        fr: 'Qui raconte ? Le narrateur et le point de vue',
        es: '¿Quién cuenta? El narrador y el punto de vista',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Ce texte a un **auteur** : la personne qui l’a écrit. Mais la voix qui raconte, c’est Amina : « Le matin de mes douze ans… ». Cette voix s’appelle le **narrateur**, ici la narratrice.\n\nQuand le narrateur dit « je », c’est un personnage de l’histoire. Le lecteur voit tout à travers ses yeux : c’est son **point de vue**. Il ne sait que ce qu’elle sait.',
            es: 'Este texto tiene un **autor**: la persona que lo escribió. Pero la voz que cuenta es la de Amina: « Le matin de mes douze ans… » (La mañana de mis doce años…). Esa voz se llama el **narrador** (*narrateur*), aquí la narradora.\n\nCuando el narrador dice « je » (yo), es un personaje de la historia. El lector lo ve todo a través de sus ojos: es su **punto de vista** (*point de vue*). Solo sabe lo que ella sabe.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Deux façons de raconter le même moment',
            es: 'Dos maneras de contar el mismo momento',
          },
          headers: [
            {
              fr: 'Narratrice personnage (« je »)',
              es: 'Narradora personaje (« je », yo)',
            },
            {
              fr: 'Narrateur extérieur (« il », « elle »)',
              es: 'Narrador externo (« il », « elle », él, ella)',
            },
          ],
          rows: [
            [
              'Dans le noir, j’ai serré la boîte contre moi.',
              'Dans le noir, Amina a serré la boîte contre elle.',
            ],
            [
              'Soudain, une lumière jaune a glissé sur les parois.',
              'Au même moment, dehors, Kemal sautait de sa barque, une lanterne à la main.',
            ],
            [
              {
                fr: 'Le lecteur sait seulement ce qu’Amina voit, entend et pense.',
                es: 'El lector solo sabe lo que Amina ve, oye y piensa.',
              },
              {
                fr: 'Le narrateur peut tout savoir, même ce qui se passe ailleurs.',
                es: 'El narrador puede saberlo todo, incluso lo que pasa en otro lugar.',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Auteur ou narrateur ?',
            es: '¿Autor o narrador?',
          },
          body: {
            fr: 'Le narrateur n’est pas forcément l’auteur. Ici, l’auteur est un adulte qui a écrit ce texte pour le cours. La narratrice est Amina, une fille de douze ans qui n’existe que dans l’histoire.',
            es: 'El narrador no es necesariamente el autor. Aquí, el autor es un adulto que escribió este texto para el curso. La narradora es Amina, una niña de doce años que solo existe en la historia.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-point-de-vue',
            kind: 'choice',
            prompt: {
              fr: 'Pourquoi le lecteur ne sait-il pas tout de suite qui tient la lumière dans la grotte ?',
              es: '¿Por qué el lector no sabe enseguida quién sostiene la luz en la cueva?',
            },
            options: [
              {
                id: 'a',
                text: {
                  fr: 'Parce qu’Amina raconte, et qu’elle ne le sait pas encore.',
                  es: 'Porque Amina cuenta la historia y todavía no lo sabe.',
                },
              },
              {
                id: 'b',
                text: {
                  fr: 'Parce que l’auteur a oublié de le dire.',
                  es: 'Porque al autor se le olvidó decirlo.',
                },
              },
              {
                id: 'c',
                text: {
                  fr: 'Parce que Kemal veut faire une farce.',
                  es: 'Porque Kemal quiere hacer una broma.',
                },
              },
            ],
            answer: 'a',
            hint: {
              fr: 'Qui dit « je » ? Que voit cette personne à ce moment-là ?',
              es: '¿Quién dice « je » (yo)? ¿Qué ve esa persona en ese momento?',
            },
            explanation: {
              fr: 'L’histoire est racontée du point de vue d’Amina. Dans le noir, elle voit une lumière sans savoir d’où elle vient. Le lecteur l’apprend en même temps qu’elle, dans la partie suivante.',
              es: 'La historia se cuenta desde el punto de vista de Amina. En la oscuridad, ve una luz sin saber de dónde viene. El lector lo descubre al mismo tiempo que ella, en la parte siguiente.',
            },
          },
        },
      ],
    },
    {
      id: 'grands-romans',
      title: {
        fr: 'Trois grands romans d’aventures',
        es: 'Tres grandes novelas de aventuras',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Certains romans d’aventures sont lus depuis plus de cent ans, dans de nombreuses langues. Tu peux les emprunter dans une bibliothèque. Tu y retrouveras un départ, une quête, des obstacles et un retour.',
            es: 'Algunas novelas de aventuras se leen desde hace más de cien años, en muchos idiomas. Puedes pedirlas prestadas en una biblioteca. Encontrarás en ellas una partida, una búsqueda, obstáculos y un regreso.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: '« Robinson Crusoé », de Daniel Defoe (1719) : un marin fait naufrage et survit seul pendant des années sur une île.',
              es: '« Robinson Crusoe », de Daniel Defoe (1719): un marinero naufraga y sobrevive solo durante años en una isla.',
            },
            {
              fr: '« Voyage au centre de la Terre », de Jules Verne (1864) : un savant, son neveu et un guide descendent dans un volcan éteint d’Islande.',
              es: '« Viaje al centro de la Tierra », de Jules Verne (1864): un científico, su sobrino y un guía bajan por un volcán apagado de Islandia.',
            },
            {
              fr: '« L’Île au trésor », de Robert Louis Stevenson (1883) : un jeune garçon part en bateau chercher le trésor caché d’un pirate. Avant de devenir un livre, le roman avait paru par épisodes dans un journal pour la jeunesse, en 1881 et 1882.',
              es: '« La isla del tesoro », de Robert Louis Stevenson (1883): un muchacho sale en barco a buscar el tesoro escondido de un pirata. Antes de salir como libro, la novela se publicó por entregas en una revista juvenil, en 1881 y 1882.',
            },
          ],
        },
        {
          kind: 'visual',
          title: {
            fr: 'Trois romans sur une frise',
            es: 'Tres novelas en una línea de tiempo',
          },
          visual: {
            kind: 'timeline',
            start: 1700,
            end: 1900,
            events: [
              {
                year: 1719,
                label: { fr: 'Robinson Crusoé', es: 'Robinson Crusoe' },
              },
              {
                year: 1864,
                label: {
                  fr: 'Voyage au centre de la Terre',
                  es: 'Viaje al centro de la Tierra',
                },
              },
              {
                year: 1883,
                label: { fr: 'L’Île au trésor', es: 'La isla del tesoro' },
              },
            ],
          },
          caption: {
            fr: 'Defoe était anglais, Stevenson écossais, Verne français.',
            es: 'Defoe era inglés, Stevenson escocés y Verne francés.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Les mots de l’aventure',
            es: 'Las palabras de la aventura',
          },
          lab: {
            id: 'vocab-cards',
            language: 'fr',
            cards: [
              {
                word: 'la carte',
                translation: {
                  fr: 'le dessin d’un lieu, vu d’en haut',
                  es: 'el mapa',
                },
                picture: '🗺️',
              },
              {
                word: 'la boussole',
                translation: {
                  fr: 'l’objet dont l’aiguille montre le nord',
                  es: 'la brújula',
                },
                picture: '🧭',
              },
              {
                word: 'la pirogue',
                translation: {
                  fr: 'un bateau long et étroit, à rames',
                  es: 'la piragua',
                },
                picture: '🛶',
              },
              {
                word: 'l’île',
                translation: {
                  fr: 'une terre entourée d’eau',
                  es: 'la isla',
                },
                picture: '🏝️',
              },
              {
                word: 'la tempête',
                translation: {
                  fr: 'un vent très violent, avec de la pluie',
                  es: 'la tormenta',
                },
                picture: '⛈️',
              },
              {
                word: 'la marée',
                translation: {
                  fr: 'la mer qui monte ou qui descend',
                  es: 'la marea',
                },
                picture: '🌊',
              },
              {
                word: 'la lampe de poche',
                translation: {
                  fr: 'une petite lampe qu’on tient à la main',
                  es: 'la linterna',
                },
                picture: '🔦',
              },
              {
                word: 'la corde',
                translation: {
                  fr: 'des fils tressés, solides, pour tirer ou attacher',
                  es: 'la cuerda',
                },
                picture: '🪢',
              },
              {
                word: 'le volcan',
                translation: {
                  fr: 'une montagne qui peut cracher du feu',
                  es: 'el volcán',
                },
                picture: '🌋',
              },
            ],
          },
          caption: {
            fr: 'Écoute chaque mot, retourne la carte, puis essaie de t’en souvenir sans regarder.',
            es: 'Escucha cada palabra, voltea la tarjeta y luego intenta recordarla sin mirar.',
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Dans un **récit d’aventures**, un héros quitte son monde pour une quête, affronte des obstacles, reçoit de l’aide, puis revient changé.',
      es: 'En un **relato de aventuras**, un héroe deja su mundo para una búsqueda, enfrenta obstáculos, recibe ayuda y vuelve cambiado.',
    },
    {
      fr: 'Les **adjuvants** aident le héros ; les **opposants** le gênent. Un opposant peut être une personne ou une force de la nature.',
      es: 'Los **ayudantes** (*adjuvants*) ayudan al héroe; los **oponentes** (*opposants*) lo estorban. Un oponente puede ser una persona o una fuerza de la naturaleza.',
    },
    {
      fr: 'L’auteur écrit le livre ; le **narrateur** est la voix qui raconte. Quand il dit « je », c’est un personnage, et le lecteur ne sait que ce qu’il sait.',
      es: 'El autor escribe el libro; el **narrador** es la voz que cuenta. Cuando dice « je » (yo), es un personaje, y el lector solo sabe lo que él sabe.',
    },
    {
      fr: 'Le **suspense** monte avec des phrases courtes, des révélations retardées et des chapitres coupés au moment le plus dangereux.',
      es: 'El **suspenso** crece con frases cortas, revelaciones que se retrasan y capítulos cortados en el momento más peligroso.',
    },
  ],
  terms: [
    {
      term: { fr: 'quête', es: 'quête (búsqueda)' },
      definition: {
        fr: 'Ce que le héros part chercher, et le voyage pour le trouver.',
        es: 'Lo que el héroe sale a buscar, y el viaje para encontrarlo.',
      },
    },
    {
      term: { fr: 'péripétie', es: 'péripétie (peripecia)' },
      definition: {
        fr: 'Un événement qui arrête le héros ou le met en danger.',
        es: 'Un suceso que detiene al héroe o lo pone en peligro.',
      },
    },
    {
      term: { fr: 'adjuvant', es: 'adjuvant (ayudante)' },
      definition: {
        fr: 'Un personnage ou un objet qui aide le héros.',
        es: 'Un personaje o un objeto que ayuda al héroe.',
      },
    },
    {
      term: { fr: 'opposant', es: 'opposant (oponente)' },
      definition: {
        fr: 'Ce qui gêne le héros : un ennemi, une tempête, la marée.',
        es: 'Lo que estorba al héroe: un enemigo, una tormenta, la marea.',
      },
    },
    {
      term: { fr: 'auteur', es: 'auteur (autor)' },
      definition: {
        fr: 'La personne réelle qui a écrit le texte.',
        es: 'La persona real que escribió el texto.',
      },
    },
    {
      term: { fr: 'narrateur', es: 'narrateur (narrador)' },
      definition: {
        fr: 'La voix qui raconte l’histoire. Elle peut être un personnage qui dit « je ».',
        es: 'La voz que cuenta la historia. Puede ser un personaje que dice « je » (yo).',
      },
    },
    {
      term: { fr: 'point de vue', es: 'point de vue (punto de vista)' },
      definition: {
        fr: 'Les yeux à travers lesquels le lecteur voit l’histoire.',
        es: 'Los ojos a través de los cuales el lector ve la historia.',
      },
    },
    {
      term: { fr: 'suspense', es: 'suspense (suspenso)' },
      definition: {
        fr: 'L’attente inquiète du lecteur, qui veut savoir la suite.',
        es: 'La espera inquieta del lector, que quiere saber qué sigue.',
      },
    },
  ],
  practice: [
    {
      id: 'mission-amina',
      kind: 'choice',
      prompt: {
        fr: 'Que va chercher Amina sur l’île aux Pélicans ?',
        es: '¿Qué va a buscar Amina en la isla de los Pelícanos?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Ce que le père de son grand-père a caché',
            es: 'Lo que escondió el padre de su abuelo',
          },
        },
        {
          id: 'b',
          text: { fr: 'Un coffre plein d’or', es: 'Un cofre lleno de oro' },
        },
        {
          id: 'c',
          text: {
            fr: 'Son cousin Tomás, perdu en mer',
            es: 'A su primo Tomás, perdido en el mar',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Un pélican blessé',
            es: 'Un pelícano herido',
          },
        },
      ],
      answer: 'a',
      hint: {
        fr: 'Relis ce que dit grand-père Ousmane dans la première partie.',
        es: 'Relee lo que dice el abuelo Ousmane en la primera parte.',
      },
      explanation: {
        fr: 'Grand-père dit : « Mon père a caché quelque chose là-bas ». Le père de son grand-père, c’est l’arrière-grand-père d’Amina. Le texte ne parle jamais d’or.',
        es: 'El abuelo dice: « Mon père a caché quelque chose là-bas » (Mi padre escondió algo allá). El padre de su abuelo es el bisabuelo de Amina. El texto nunca habla de oro.',
      },
    },
    {
      id: 'roles',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque élément de l’histoire à son rôle.',
        es: 'Une cada elemento de la historia con su papel.',
      },
      pairs: [
        {
          id: 'amina',
          left: 'Amina',
          right: {
            fr: 'l’héroïne et la narratrice',
            es: 'la heroína y narradora',
          },
        },
        {
          id: 'kemal',
          left: 'Kemal',
          right: {
            fr: 'un adjuvant qui la sauve',
            es: 'un ayudante que la salva',
          },
        },
        {
          id: 'maree',
          left: { fr: 'la marée', es: 'la marea' },
          right: { fr: 'un opposant', es: 'un oponente' },
        },
        {
          id: 'boite',
          left: { fr: 'la boîte cachée', es: 'la caja escondida' },
          right: {
            fr: 'l’objet de la quête',
            es: 'el objeto de la búsqueda',
          },
        },
      ],
      hint: {
        fr: 'Demande-toi qui raconte, qui aide, qui menace et ce qu’on cherche.',
        es: 'Pregúntate quién cuenta, quién ayuda, qué amenaza y qué se busca.',
      },
      explanation: {
        fr: 'Amina part et raconte : c’est l’héroïne et la narratrice. Kemal la tire de la grotte : c’est un adjuvant. La marée la menace : c’est un opposant. La boîte est ce qu’elle cherche.',
        es: 'Amina sale de viaje y cuenta: es la heroína y narradora. Kemal la saca de la cueva: es un ayudante. La marea la amenaza: es un oponente. La caja es lo que busca.',
      },
    },
    {
      id: 'allies-ennemis',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque élément : aide-t-il Amina ou la gêne-t-il ?',
        es: 'Clasifica cada elemento: ¿ayuda a Amina o la estorba?',
      },
      categories: [
        {
          id: 'adjuvant',
          label: { fr: 'Adjuvants', es: 'Ayudantes' },
        },
        {
          id: 'opposant',
          label: { fr: 'Opposants', es: 'Oponentes' },
        },
      ],
      items: [
        { id: 'tomas', text: 'Tomás', category: 'adjuvant' },
        { id: 'kemal', text: 'Kemal', category: 'adjuvant' },
        {
          id: 'carte',
          text: { fr: 'la carte', es: 'el mapa' },
          category: 'adjuvant',
        },
        {
          id: 'corde',
          text: { fr: 'la corde de Kemal', es: 'la cuerda de Kemal' },
          category: 'adjuvant',
        },
        {
          id: 'maree',
          text: { fr: 'la marée', es: 'la marea' },
          category: 'opposant',
        },
        {
          id: 'vagues',
          text: { fr: 'les vagues', es: 'las olas' },
          category: 'opposant',
        },
        {
          id: 'noir',
          text: { fr: 'le noir', es: 'la oscuridad' },
          category: 'opposant',
        },
      ],
      hint: {
        fr: 'Un adjuvant peut être un objet. Un opposant peut être une force de la nature.',
        es: 'Un ayudante puede ser un objeto. Un oponente puede ser una fuerza de la naturaleza.',
      },
      explanation: {
        fr: 'Tomás, Kemal, la carte et la corde rapprochent Amina de son but ou la sauvent. La marée, les vagues et le noir la mettent en danger.',
        es: 'Tomás, Kemal, el mapa y la cuerda acercan a Amina a su meta o la salvan. La marea, las olas y la oscuridad la ponen en peligro.',
      },
    },
    {
      id: 'etapes-histoire',
      kind: 'order',
      prompt: {
        fr: 'Remets les événements de l’histoire dans l’ordre.',
        es: 'Ordena los sucesos de la historia.',
      },
      items: [
        {
          id: 'carte',
          text: {
            fr: 'Grand-père montre une vieille carte à Amina.',
            es: 'El abuelo le muestra a Amina un mapa viejo.',
          },
        },
        {
          id: 'pirogue',
          text: {
            fr: 'Amina et Tomás traversent la mer en pirogue.',
            es: 'Amina y Tomás cruzan el mar en piragua.',
          },
        },
        {
          id: 'boite',
          text: {
            fr: 'Amina trouve une boîte au fond de la grotte.',
            es: 'Amina encuentra una caja al fondo de la cueva.',
          },
        },
        {
          id: 'maree',
          text: {
            fr: 'La marée entre dans la grotte et la lampe s’éteint.',
            es: 'La marea entra en la cueva y la linterna se apaga.',
          },
        },
        {
          id: 'corde',
          text: {
            fr: 'Kemal lance sa corde aux enfants.',
            es: 'Kemal les lanza su cuerda a los niños.',
          },
        },
        {
          id: 'photo',
          text: {
            fr: 'Grand-père ouvre la boîte et trouve une lettre et une photo.',
            es: 'El abuelo abre la caja y encuentra una carta y una foto.',
          },
        },
      ],
      hint: {
        fr: 'Suis les trois parties : la carte, la grotte, le retour.',
        es: 'Sigue las tres partes: el mapa, la cueva, el regreso.',
      },
      explanation: {
        fr: 'Situation de départ (la carte), départ (la pirogue), obstacles (la grotte, la marée), aide (la corde de Kemal), retour (la boîte ouverte au village).',
        es: 'Situación inicial (el mapa), partida (la piragua), obstáculos (la cueva, la marea), ayuda (la cuerda de Kemal), regreso (la caja abierta en el pueblo).',
      },
    },
    {
      id: 'narratrice',
      kind: 'choice',
      prompt: {
        fr: 'Qui raconte l’histoire de l’île aux Pélicans ?',
        es: '¿Quién cuenta la historia de la isla de los Pelícanos?',
      },
      options: [
        { id: 'a', text: 'Amina' },
        { id: 'b', text: 'Tomás' },
        {
          id: 'c',
          text: { fr: 'Grand-père Ousmane', es: 'El abuelo Ousmane' },
        },
        {
          id: 'd',
          text: {
            fr: 'Un narrateur qui n’est pas dans l’histoire',
            es: 'Un narrador que no está en la historia',
          },
        },
      ],
      answer: 'a',
      hint: {
        fr: 'Cherche qui dit « je » et « mes douze ans ».',
        es: 'Busca quién dice « je » (yo) y « mes douze ans » (mis doce años).',
      },
      explanation: {
        fr: 'La voix qui raconte a douze ans et Tomás crie son prénom dans la grotte : c’est Amina. Elle est à la fois personnage et narratrice.',
        es: 'La voz que cuenta tiene doce años, y Tomás grita su nombre en la cueva: es Amina. Es a la vez personaje y narradora.',
      },
    },
    {
      id: 'indices-je',
      kind: 'multi',
      prompt: {
        fr: 'Quels passages montrent que la narratrice est un personnage de l’histoire ?',
        es: '¿Qué pasajes muestran que la narradora es un personaje de la historia?',
      },
      options: [
        { id: 'a', text: 'Le matin de mes douze ans' },
        { id: 'b', text: 'Je l’ai sortie doucement' },
        { id: 'c', text: 'Ma lampe a clignoté' },
        { id: 'd', text: 'Les vagues cognaient contre la roche.' },
        { id: 'e', text: 'La mer était calme.' },
      ],
      answers: ['a', 'b', 'c'],
      hint: {
        fr: 'Repère les mots « je », « mes », « ma ».',
        es: 'Busca las palabras « je » (yo), « mes » (mis), « ma » (mi).',
      },
      explanation: {
        fr: '« Mes », « je » et « ma » montrent que celle qui raconte vit l’aventure. Les deux autres phrases pourraient être écrites par n’importe quel narrateur.',
        es: '« Mes », « je » y « ma » muestran que quien cuenta vive la aventura. Las otras dos frases podría escribirlas cualquier narrador.',
      },
    },
    {
      id: 'phrases-courtes',
      kind: 'truefalse',
      prompt: {
        fr: 'Dans « J’entendais l’eau. Elle avançait. Elle touchait déjà mes chevilles. », les phrases courtes accélèrent le rythme et font monter la peur.',
        es: 'En « J’entendais l’eau. Elle avançait. Elle touchait déjà mes chevilles. », las frases cortas aceleran el ritmo y hacen crecer el miedo.',
      },
      answer: true,
      hint: {
        fr: 'Lis le passage à voix haute et écoute ta respiration.',
        es: 'Lee el pasaje en voz alta y escucha tu respiración.',
      },
      explanation: {
        fr: 'Vrai. Chaque point oblige à s’arrêter, comme un souffle court. L’eau avance phrase après phrase, et le danger se rapproche.',
        es: 'Verdadero. Cada punto obliga a detenerse, como una respiración corta. El agua avanza frase tras frase y el peligro se acerca.',
      },
    },
    {
      id: 'mot-soudain',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Dans la deuxième partie, recopie le mot qui annonce l’arrivée brusque de la lumière.',
        es: 'En la segunda parte, copia la palabra que anuncia la llegada brusca de la luz.',
      },
      answers: ['soudain', 'soudain,'],
      hint: {
        fr: 'Relis la dernière phrase de la deuxième partie.',
        es: 'Relee la última frase de la segunda parte.',
      },
      explanation: {
        fr: '« Soudain » annonce un événement brusque, comme « tout à coup ». Il est placé juste avant la fin de la partie.',
        es: '« Soudain » (de pronto) anuncia un suceso brusco, como « tout à coup ». Está justo antes del final de la parte.',
      },
    },
    {
      id: 'fin-chapitre',
      kind: 'choice',
      prompt: {
        fr: 'Pourquoi la deuxième partie s’arrête-t-elle sur « Soudain, une lumière jaune a glissé sur les parois » ?',
        es: '¿Por qué la segunda parte termina en « Soudain, une lumière jaune a glissé sur les parois »?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Pour que le lecteur se demande qui arrive et veuille lire la suite.',
            es: 'Para que el lector se pregunte quién llega y quiera leer lo que sigue.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Parce que l’histoire est terminée.',
            es: 'Porque la historia terminó.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Pour décrire la couleur des parois.',
            es: 'Para describir el color de las paredes.',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Parce que la lumière n’a pas d’importance.',
            es: 'Porque la luz no tiene importancia.',
          },
        },
      ],
      answer: 'a',
      hint: {
        fr: 'À ce moment-là, que sais-tu de la lumière ? Que ne sais-tu pas ?',
        es: 'En ese momento, ¿qué sabes de la luz? ¿Qué no sabes?',
      },
      explanation: {
        fr: 'La partie est coupée au moment le plus dangereux, avec une question sans réponse : qui tient cette lumière ? C’est une fin à suspense.',
        es: 'La parte se corta en el momento más peligroso, con una pregunta sin respuesta: ¿quién sostiene esa luz? Es un final de suspenso.',
      },
    },
    {
      id: 'procedes-suspense',
      kind: 'cloze',
      prompt: {
        fr: 'Complète ce résumé des procédés du suspense.',
        es: 'Completa este resumen de los recursos del suspenso.',
      },
      text: {
        fr: 'Pour faire monter le suspense, l’auteur écrit des phrases {1}. Il retarde le moment où le lecteur {2}. Il coupe le chapitre au moment le plus {3}.',
        es: 'Para hacer crecer el suspenso, el autor escribe frases {1}. Retrasa el momento en que el lector {2}. Corta el capítulo en el momento más {3}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'longues', es: 'largas' },
            { fr: 'courtes', es: 'cortas' },
            { fr: 'drôles', es: 'graciosas' },
          ],
          answer: 1,
        },
        {
          id: '2',
          options: [
            { fr: 'découvre la vérité', es: 'descubre la verdad' },
            { fr: 'ferme le livre', es: 'cierra el libro' },
            { fr: 'connaît déjà la fin', es: 'ya conoce el final' },
          ],
          answer: 0,
        },
        {
          id: '3',
          options: [
            { fr: 'calme', es: 'tranquilo' },
            { fr: 'ennuyeux', es: 'aburrido' },
            { fr: 'dangereux', es: 'peligroso' },
          ],
          answer: 2,
        },
      ],
      hint: {
        fr: 'Pense à la grotte : le rythme des phrases, la boîte fermée, la lumière.',
        es: 'Piensa en la cueva: el ritmo de las frases, la caja cerrada, la luz.',
      },
      explanation: {
        fr: 'Phrases courtes, révélation retardée, chapitre coupé au pire moment : ce sont trois outils du suspense. Tu les as vus dans la scène de la grotte.',
        es: 'Frases cortas, una revelación que se retrasa, un capítulo cortado en el peor momento: son tres herramientas del suspenso. Las viste en la escena de la cueva.',
      },
    },
    {
      id: 'ile-au-tresor',
      kind: 'choice',
      prompt: {
        fr: 'Dans « L’Île au trésor », un jeune garçon trouve la carte d’une île où un pirate a caché son trésor. Il part en bateau pour le chercher. Quelle étape du récit d’aventures reconnais-tu ?',
        es: 'En « La isla del tesoro », un muchacho encuentra el mapa de una isla donde un pirata escondió su tesoro. Sale en barco a buscarlo. ¿Qué etapa del relato de aventuras reconoces?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Le départ pour une quête',
            es: 'La partida para una búsqueda',
          },
        },
        {
          id: 'b',
          text: { fr: 'Le retour du héros', es: 'El regreso del héroe' },
        },
        {
          id: 'c',
          text: {
            fr: 'La morale de la fable',
            es: 'La moraleja de la fábula',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'L’aide d’un adjuvant',
            es: 'La ayuda de un ayudante',
          },
        },
      ],
      answer: 'a',
      hint: {
        fr: 'Compare avec le début de l’histoire d’Amina : une carte, un bateau…',
        es: 'Compara con el comienzo de la historia de Amina: un mapa, un barco…',
      },
      explanation: {
        fr: 'Le garçon quitte son monde avec une carte pour trouver un trésor : c’est le départ et la quête, comme Amina avec la carte de grand-père.',
        es: 'El muchacho deja su mundo con un mapa para encontrar un tesoro: es la partida y la búsqueda, como Amina con el mapa del abuelo.',
      },
    },
    {
      id: 'ecrire-suspense',
      kind: 'choice',
      prompt: {
        fr: 'Ravi est seul dans la maison. Il entend un bruit au grenier. Quelle suite garde le mieux le suspense ?',
        es: 'Ravi está solo en la casa. Oye un ruido en el desván. ¿Qué continuación mantiene mejor el suspenso?',
      },
      options: [
        {
          id: 'a',
          text: 'Des pas glissent au-dessus de sa tête. Ils s’arrêtent. Puis plus rien.',
        },
        {
          id: 'b',
          text: 'C’est son chat qui joue avec une balle. Ravi retourne lire tranquillement.',
        },
        {
          id: 'c',
          text: 'Il y a un bruit, mais ce n’est rien du tout, et Ravi le sait.',
        },
      ],
      answer: 'a',
      hint: {
        fr: 'Quelle suite te laisse avec une question sans réponse ?',
        es: '¿Qué continuación te deja con una pregunta sin respuesta?',
      },
      explanation: {
        fr: 'La première suite emploie des phrases courtes et ne dit pas qui marche au grenier. Les deux autres donnent la réponse tout de suite : le suspense disparaît.',
        es: 'La primera continuación usa frases cortas y no dice quién camina en el desván. Las otras dos dan la respuesta enseguida: el suspenso desaparece.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-elements',
      kind: 'multi',
      prompt: {
        fr: 'Quels éléments trouve-t-on dans un récit d’aventures ?',
        es: '¿Qué elementos se encuentran en un relato de aventuras?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Un héros qui part loin de chez lui',
            es: 'Un héroe que se va lejos de su casa',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Des obstacles et des dangers',
            es: 'Obstáculos y peligros',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Des personnages qui aident le héros',
            es: 'Personajes que ayudan al héroe',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Une morale en vers à la fin',
            es: 'Una moraleja en verso al final',
          },
        },
        {
          id: 'e',
          text: {
            fr: 'Des rimes à chaque ligne',
            es: 'Rimas en cada línea',
          },
        },
      ],
      answers: ['a', 'b', 'c'],
      explanation: {
        fr: 'Un départ, des obstacles et des adjuvants font partie de l’aventure. La morale en vers et les rimes appartiennent à la fable et à la poésie.',
        es: 'Una partida, obstáculos y ayudantes forman parte de la aventura. La moraleja en verso y las rimas pertenecen a la fábula y a la poesía.',
      },
    },
    {
      id: 'quiz-etapes',
      kind: 'order',
      prompt: {
        fr: 'Range les étapes d’un récit d’aventures dans l’ordre.',
        es: 'Ordena las etapas de un relato de aventuras.',
      },
      items: [
        {
          id: 'situation',
          text: { fr: 'La situation de départ', es: 'La situación inicial' },
        },
        {
          id: 'depart',
          text: {
            fr: 'Le départ pour une quête',
            es: 'La partida para una búsqueda',
          },
        },
        {
          id: 'obstacles',
          text: {
            fr: 'Les obstacles et les dangers',
            es: 'Los obstáculos y los peligros',
          },
        },
        {
          id: 'aide',
          text: {
            fr: 'L’aide qui permet de s’en sortir',
            es: 'La ayuda que permite salir adelante',
          },
        },
        {
          id: 'retour',
          text: {
            fr: 'Le retour du héros, changé',
            es: 'El regreso del héroe, cambiado',
          },
        },
      ],
      explanation: {
        fr: 'Le héros vit d’abord dans son monde, puis il part, affronte des obstacles, reçoit de l’aide et revient transformé.',
        es: 'El héroe vive primero en su mundo, luego parte, enfrenta obstáculos, recibe ayuda y vuelve transformado.',
      },
    },
    {
      id: 'quiz-narrateur',
      kind: 'choice',
      prompt: {
        fr: 'Dans un récit écrit à la première personne, le narrateur…',
        es: 'En un relato escrito en primera persona, el narrador…',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'est un personnage de l’histoire et dit « je ».',
            es: 'es un personaje de la historia y dice « je » (yo).',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'est toujours l’auteur du livre.',
            es: 'siempre es el autor del libro.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'connaît les pensées de tous les personnages.',
            es: 'conoce los pensamientos de todos los personajes.',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'n’apparaît jamais dans l’histoire.',
            es: 'nunca aparece en la historia.',
          },
        },
      ],
      answer: 'a',
      explanation: {
        fr: 'Le narrateur qui dit « je » vit l’histoire. Il ne connaît que ses propres pensées. Ce n’est pas forcément l’auteur : Amina n’a pas écrit ce texte.',
        es: 'El narrador que dice « je » (yo) vive la historia. Solo conoce sus propios pensamientos. No es necesariamente el autor: Amina no escribió este texto.',
      },
    },
    {
      id: 'quiz-auteur',
      kind: 'truefalse',
      prompt: {
        fr: 'Le narrateur et l’auteur sont toujours la même personne.',
        es: 'El narrador y el autor siempre son la misma persona.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. L’auteur est la personne réelle qui écrit. Le narrateur est la voix qui raconte : souvent un personnage inventé, comme Amina.',
        es: 'Falso. El autor es la persona real que escribe. El narrador es la voz que cuenta: a menudo un personaje inventado, como Amina.',
      },
    },
    {
      id: 'quiz-point-de-vue',
      kind: 'choice',
      prompt: {
        fr: 'Lis : « Tomás tremblait de froid. Il pensait à sa mère, qui l’attendait au village. Amina, elle, ne pensait qu’à la boîte. » Qui raconte ici ?',
        es: 'Lee: « Tomás tremblait de froid. Il pensait à sa mère, qui l’attendait au village. Amina, elle, ne pensait qu’à la boîte. » (Tomás temblaba de frío. Pensaba en su madre, que lo esperaba en el pueblo. Amina, en cambio, solo pensaba en la caja.) ¿Quién cuenta aquí?',
      },
      options: [
        { id: 'a', text: 'Tomás' },
        { id: 'b', text: 'Amina' },
        {
          id: 'c',
          text: {
            fr: 'Un narrateur extérieur, qui connaît les pensées des deux enfants',
            es: 'Un narrador externo, que conoce los pensamientos de los dos niños',
          },
        },
        {
          id: 'd',
          text: { fr: 'La mère de Tomás', es: 'La madre de Tomás' },
        },
      ],
      answer: 'c',
      explanation: {
        fr: 'Personne ne dit « je » : on parle de Tomás et d’Amina avec « il » et « elle ». Le narrateur sait ce que pensent les deux enfants, donc il est extérieur à l’histoire.',
        es: 'Nadie dice « je » (yo): se habla de Tomás y de Amina con « il » y « elle ». El narrador sabe lo que piensan los dos niños, así que está fuera de la historia.',
      },
    },
    {
      id: 'quiz-suspense',
      kind: 'multi',
      prompt: {
        fr: 'Quels procédés font monter le suspense ?',
        es: '¿Qué recursos hacen crecer el suspenso?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Écrire des phrases courtes au moment du danger',
            es: 'Escribir frases cortas en el momento del peligro',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Couper le chapitre au moment le plus dangereux',
            es: 'Cortar el capítulo en el momento más peligroso',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Retarder le moment où l’on découvre un secret',
            es: 'Retrasar el momento en que se descubre un secreto',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Dire dès le début que tout finira bien',
            es: 'Decir desde el principio que todo terminará bien',
          },
        },
        {
          id: 'e',
          text: {
            fr: 'Donner la fin de l’histoire dans le titre',
            es: 'Dar el final de la historia en el título',
          },
        },
      ],
      answers: ['a', 'b', 'c'],
      explanation: {
        fr: 'Le suspense vit de ce que le lecteur ne sait pas encore. Annoncer la fin trop tôt le supprime.',
        es: 'El suspenso vive de lo que el lector todavía no sabe. Anunciar el final demasiado pronto lo elimina.',
      },
    },
    {
      id: 'quiz-romans',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque roman d’aventures à son auteur.',
        es: 'Une cada novela de aventuras con su autor.',
      },
      pairs: [
        {
          id: 'robinson',
          left: { fr: '« Robinson Crusoé »', es: '« Robinson Crusoe »' },
          right: 'Daniel Defoe',
        },
        {
          id: 'voyage',
          left: {
            fr: '« Voyage au centre de la Terre »',
            es: '« Viaje al centro de la Tierra »',
          },
          right: 'Jules Verne',
        },
        {
          id: 'tresor',
          left: { fr: '« L’Île au trésor »', es: '« La isla del tesoro »' },
          right: 'Robert Louis Stevenson',
        },
      ],
      explanation: {
        fr: 'Daniel Defoe a publié « Robinson Crusoé » en 1719, Jules Verne « Voyage au centre de la Terre » en 1864, et Robert Louis Stevenson « L’Île au trésor » en 1883.',
        es: 'Daniel Defoe publicó « Robinson Crusoe » en 1719, Jules Verne « Viaje al centro de la Tierra » en 1864 y Robert Louis Stevenson « La isla del tesoro » en 1883.',
      },
    },
  ],
  flashcards: [
    {
      id: 'recit-aventures',
      front: {
        fr: 'Que trouve-t-on dans un récit d’aventures ?',
        es: '¿Qué se encuentra en un relato de aventuras?',
      },
      back: {
        fr: 'Un héros qui part pour une quête, des obstacles, des alliés et des ennemis, du suspense, puis un retour.',
        es: 'Un héroe que parte para una búsqueda, obstáculos, aliados y enemigos, suspenso y un regreso.',
      },
    },
    {
      id: 'adjuvant',
      front: {
        fr: 'Qu’est-ce qu’un adjuvant ?',
        es: '¿Qué es un adjuvant (ayudante)?',
      },
      back: {
        fr: 'Un personnage ou un objet qui aide le héros.',
        es: 'Un personaje o un objeto que ayuda al héroe.',
      },
    },
    {
      id: 'opposant',
      front: {
        fr: 'Qu’est-ce qu’un opposant ?',
        es: '¿Qué es un opposant (oponente)?',
      },
      back: {
        fr: 'Ce qui gêne ou menace le héros : un ennemi, une tempête, la marée.',
        es: 'Lo que estorba o amenaza al héroe: un enemigo, una tormenta, la marea.',
      },
    },
    {
      id: 'narrateur',
      front: {
        fr: 'Le narrateur est-il toujours l’auteur ?',
        es: '¿El narrador es siempre el autor?',
      },
      back: {
        fr: 'Non. L’auteur écrit le livre ; le narrateur est la voix qui raconte, parfois un personnage qui dit « je ».',
        es: 'No. El autor escribe el libro; el narrador es la voz que cuenta, a veces un personaje que dice « je » (yo).',
      },
    },
    {
      id: 'suspense',
      front: {
        fr: 'Cite deux façons de faire monter le suspense.',
        es: 'Nombra dos maneras de hacer crecer el suspenso.',
      },
      back: {
        fr: 'Des phrases courtes ; une fin de chapitre au moment le plus dangereux.',
        es: 'Frases cortas; un final de capítulo en el momento más peligroso.',
      },
    },
    {
      id: 'romans',
      front: {
        fr: 'Qui a écrit « L’Île au trésor » ?',
        es: '¿Quién escribió « La isla del tesoro »?',
      },
      back: {
        fr: 'Robert Louis Stevenson, en 1883.',
        es: 'Robert Louis Stevenson, en 1883.',
      },
    },
  ],
}
