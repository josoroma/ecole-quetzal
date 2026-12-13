import type { Lesson } from '@/lib/content/schema'

export const SIXIEME_FRANCAIS_LE_CONTE_ET_SES_MONSTRES: Lesson = {
  slug: 'le-conte-et-ses-monstres',
  title: {
    fr: 'Lire un conte et comprendre son monstre',
    es: 'Leer un cuento y entender a su monstruo',
  },
  summary: {
    fr: 'Tu vas lire un conte du Japon et un conte d’Europe, retrouver leurs cinq étapes et chercher ce que chaque monstre représente.',
    es: 'Vas a leer un cuento de Japón y un cuento de Europa, encontrar sus cinco etapas y buscar qué representa cada monstruo.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais retrouver les cinq étapes d’un conte.',
      es: 'Sé encontrar las cinco etapas de un cuento.',
    },
    {
      fr: 'Je sais dire quel rôle joue chaque personnage : héros, aide, adversaire.',
      es: 'Sé decir qué papel tiene cada personaje: héroe, ayudante, adversario.',
    },
    {
      fr: 'Je sais expliquer ce qu’un monstre représente dans un conte.',
      es: 'Sé explicar qué representa un monstruo en un cuento.',
    },
    {
      fr: 'Je sais donner mon avis sur un conte et le justifier avec le texte.',
      es: 'Sé dar mi opinión sobre un cuento y justificarla con el texto.',
    },
  ],
  programme: ['francais-cycle3-2025'],
  sections: [
    {
      id: 'momotaro',
      title: {
        fr: 'Un conte venu du Japon',
        es: 'Un cuento que viene de Japón',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Partout dans le monde, on raconte des contes le soir, à la maison ou sur la place du village. Beaucoup ont voyagé de bouche à oreille pendant des siècles avant d’être écrits. Celui-ci est l’un des plus connus du Japon. Lis-le une première fois en entier, puis écoute-le.',
            es: 'En todo el mundo se cuentan cuentos por la noche, en casa o en la plaza del pueblo. Muchos viajaron de boca en boca durante siglos antes de quedar escritos. Este es uno de los más conocidos de Japón. Léelo una primera vez entero y luego escúchalo.',
          },
        },
        {
          kind: 'reading',
          language: 'fr',
          title: 'Momotarō, l’enfant de la pêche',
          credit: {
            fr: 'Conte traditionnel du Japon, raconté pour ce cours.',
            es: 'Cuento tradicional de Japón, contado para este curso.',
          },
          paragraphs: [
            'Il était une fois, au Japon, un garçon nommé Momotarō. Il était né dans une pêche énorme que la rivière avait apportée à un vieil homme et à une vieille femme. Ces deux-là n’avaient jamais eu d’enfant. Ils l’avaient élevé comme leur fils, et il était devenu grand et fort.',
            'Un jour, des oni venus d’une île lointaine attaquèrent le village. Ils emportèrent le riz et les bijoux. Derrière eux, ils ne laissèrent que la peur.',
            'Momotarō déclara alors : « J’irai sur leur île et je rapporterai ce qu’ils ont volé. » La vieille femme lui prépara des boulettes de millet pour la route.',
            'En chemin, il rencontra un chien, puis un singe, puis un faisan. Chacun lui demanda une boulette. Momotarō partagea, et chacun décida de le suivre.',
            'Devant la forteresse des oni, les quatre compagnons trouvèrent la porte fermée. Le faisan vola par-dessus le mur. Le singe grimpa et ouvrit de l’intérieur. Le chien mordit les jambes des gardes, et Momotarō affronta le chef.',
            'Vaincu, le chef des oni tomba à genoux. Il promit de ne plus jamais attaquer les villages et rendit tout le trésor.',
            'Momotarō rentra chez lui avec ses trois amis. Les villageois retrouvèrent leurs biens. Depuis ce jour, le vieil homme, la vieille femme et leur fils vécurent en paix.',
          ],
          glossary: [
            {
              word: 'oni',
              meaning: {
                fr: 'au Japon, ogre ou démon des contes, souvent rouge ou bleu, avec des cornes',
                es: 'en Japón, ogro o demonio de los cuentos, a menudo rojo o azul, con cuernos',
              },
            },
            {
              word: 'millet',
              meaning: {
                fr: 'céréale aux petits grains ronds',
                es: 'mijo, un cereal de granos pequeños y redondos',
              },
            },
            {
              word: 'faisan',
              meaning: {
                fr: 'grand oiseau à longue queue',
                es: 'faisán, un ave grande de cola larga',
              },
            },
            {
              word: 'forteresse',
              meaning: {
                fr: 'lieu entouré de hauts murs pour se défendre',
                es: 'fortaleza',
              },
            },
            {
              word: 'affronta',
              meaning: {
                fr: 'combattit face à face',
                es: 'se enfrentó a',
              },
            },
            {
              word: 'vaincu',
              meaning: {
                fr: 'battu, qui a perdu le combat',
                es: 'vencido',
              },
            },
            {
              word: 'biens',
              meaning: {
                fr: 'ce que l’on possède',
                es: 'bienes, pertenencias',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Un nom qui raconte déjà l’histoire',
            es: 'Un nombre que ya cuenta la historia',
          },
          body: {
            fr: 'En japonais, *momo* veut dire « pêche ». Le trait sur le « o » de Momotarō indique un son long.',
            es: 'En japonés, *momo* quiere decir «durazno» (en francés, *pêche*). La raya sobre la «o» de Momotarō indica un sonido largo.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-compagnons',
            kind: 'multi',
            prompt: {
              fr: 'Quels animaux suivent Momotarō jusqu’à l’île des oni ?',
              es: '¿Qué animales siguen a Momotarō hasta la isla de los oni?',
            },
            options: [
              { id: 'chien', text: { fr: 'un chien', es: 'un perro' } },
              { id: 'chat', text: { fr: 'un chat', es: 'un gato' } },
              { id: 'singe', text: { fr: 'un singe', es: 'un mono' } },
              { id: 'cheval', text: { fr: 'un cheval', es: 'un caballo' } },
              { id: 'faisan', text: { fr: 'un faisan', es: 'un faisán' } },
            ],
            answers: ['chien', 'singe', 'faisan'],
            hint: {
              fr: 'Relis le paragraphe qui commence par « En chemin ».',
              es: 'Vuelve a leer el párrafo que empieza con « En chemin ».',
            },
            explanation: {
              fr: 'Le texte dit : « il rencontra un chien, puis un singe, puis un faisan ». Avec Momotarō, cela fait « quatre compagnons ».',
              es: 'El texto dice: « il rencontra un chien, puis un singe, puis un faisan ». Con Momotarō son « quatre compagnons ».',
            },
          },
        },
      ],
    },
    {
      id: 'cinq-etapes',
      title: {
        fr: 'Les cinq étapes du conte',
        es: 'Las cinco etapas del cuento',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un conte avance presque toujours de la même façon. Au début, tout est calme. Puis un événement dérange ce calme, le héros agit, et à la fin un nouveau calme s’installe. Ce chemin s’appelle le **schéma narratif**. Il compte cinq étapes.',
            es: 'Un cuento avanza casi siempre de la misma manera. Al principio todo está en calma. Luego un hecho rompe esa calma, el héroe actúa y al final llega una calma nueva. Ese camino se llama *schéma narratif* (**esquema narrativo**). Tiene cinco etapas.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Les cinq étapes dans « Momotarō »',
            es: 'Las cinco etapas en « Momotarō »',
          },
          steps: [
            {
              text: {
                fr: '**Situation initiale** (paragraphe 1). Momotarō vit avec le vieil homme et la vieille femme. Le conte dit qui, où, et comment on en est arrivé là.',
                es: '**Situation initiale**, la situación inicial (párrafo 1). Momotarō vive con el anciano y la anciana. El cuento dice quién, dónde y cómo se llegó hasta ahí.',
              },
            },
            {
              text: {
                fr: '**Élément déclencheur** (paragraphe 2). « Un jour », les oni attaquent le village. Sans cet événement, il n’y aurait pas d’histoire.',
                es: '**Élément déclencheur**, el hecho que lo desencadena todo (párrafo 2). « Un jour », los oni atacan el pueblo. Sin ese hecho no habría historia.',
              },
            },
            {
              text: {
                fr: '**Péripéties** (paragraphes 3 à 5). Momotarō part, partage ses boulettes, gagne trois compagnons, entre dans la forteresse et se bat.',
                es: '**Péripéties**, las peripecias (párrafos 3 a 5). Momotarō se va, comparte sus bolitas, gana tres compañeros, entra en la fortaleza y pelea.',
              },
            },
            {
              text: {
                fr: '**Dénouement** (paragraphe 6). Le chef des oni se rend et rend le trésor. Le problème est réglé.',
                es: '**Dénouement**, el desenlace (párrafo 6). El jefe de los oni se rinde y devuelve el tesoro. El problema queda resuelto.',
              },
            },
            {
              text: {
                fr: '**Situation finale** (paragraphe 7). Momotarō est rentré et le village vit en paix. Ce calme est différent de celui du début : personne n’a plus peur des oni.',
                es: '**Situation finale**, la situación final (párrafo 7). Momotarō volvió y el pueblo vive en paz. Esta calma es distinta de la del principio: ya nadie les teme a los oni.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Des mots qui signalent les étapes',
            es: 'Palabras que señalan las etapas',
          },
          body: {
            fr: '« Il était une fois » ouvre la situation initiale. « Un jour », « un matin » ou « soudain » annoncent souvent l’élément déclencheur. « Depuis ce jour » ou « enfin » annoncent la situation finale.\n\nRegarde aussi les verbes. Au début, ils décrivent ce qui dure ou ce qui s’est passé avant : « il était », « ils avaient élevé ». À partir de « Un jour », ils racontent des actions : « attaquèrent », « emportèrent ».',
            es: '« Il était une fois » (había una vez) abre la situación inicial. « Un jour », « un matin » o « soudain » suelen anunciar el hecho desencadenante. « Depuis ce jour » o « enfin » anuncian la situación final.\n\nFíjate también en los verbos. Al principio describen lo que dura o lo que pasó antes: « il était », « ils avaient élevé ». A partir de « Un jour » cuentan acciones: « attaquèrent », « emportèrent ».',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-ordre-etapes',
            kind: 'order',
            layout: 'liste',
            prompt: {
              fr: 'Remets les cinq étapes du schéma narratif dans l’ordre.',
              es: 'Ordena las cinco etapas del esquema narrativo.',
            },
            items: [
              { id: 'initiale', text: 'situation initiale' },
              { id: 'declencheur', text: 'élément déclencheur' },
              { id: 'peripeties', text: 'péripéties' },
              { id: 'denouement', text: 'dénouement' },
              { id: 'finale', text: 'situation finale' },
            ],
            hint: {
              fr: 'Le conte va d’un calme à un autre calme. Qu’est-ce qui se passe entre les deux ?',
              es: 'El cuento va de una calma a otra calma. ¿Qué pasa entre las dos?',
            },
            explanation: {
              fr: 'Le calme du début, l’événement qui le dérange, les actions du héros, le problème réglé, puis le nouveau calme.',
              es: 'La calma del principio, el hecho que la rompe, las acciones del héroe, el problema resuelto y luego la calma nueva.',
            },
          },
        },
      ],
    },
    {
      id: 'personnages',
      title: {
        fr: 'Le héros, ses aides et son adversaire',
        es: 'El héroe, sus ayudantes y su adversario',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dans un conte, chaque personnage a un rôle. Le **héros** part chercher ou accomplir quelque chose : c’est sa **quête**. Certains personnages l’aident, un autre lui barre la route. Pose trois questions au texte : que veut le héros, qui l’aide, qui s’oppose à lui ?',
            es: 'En un cuento, cada personaje tiene un papel. El **héroe** sale a buscar o a lograr algo: es su *quête* (**búsqueda**). Algunos personajes lo ayudan y otro le cierra el paso. Hazle tres preguntas al texto: ¿qué quiere el héroe?, ¿quién lo ayuda?, ¿quién se opone a él?',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les rôles dans « Momotarō »',
            es: 'Los papeles en « Momotarō »',
          },
          headers: [
            { fr: 'Rôle', es: 'Papel' },
            { fr: 'Qui ou quoi', es: 'Quién o qué' },
            { fr: 'Dans le conte', es: 'En el cuento' },
          ],
          rows: [
            [
              { fr: 'Le héros', es: 'El héroe (*le héros*)' },
              'Momotarō',
              {
                fr: 'Il part reprendre ce que les oni ont volé.',
                es: 'Sale a recuperar lo que robaron los oni.',
              },
            ],
            [
              { fr: 'Les aides', es: 'Los ayudantes (*les aides*)' },
              {
                fr: 'Le chien, le singe, le faisan',
                es: 'El perro, el mono, el faisán',
              },
              {
                fr: 'Chacun fait ce qu’il sait faire : mordre, grimper, voler.',
                es: 'Cada uno hace lo que sabe hacer: morder, trepar, volar.',
              },
            ],
            [
              { fr: 'L’adversaire', es: 'El adversario (*l’adversaire*)' },
              { fr: 'Le chef des oni', es: 'El jefe de los oni' },
              {
                fr: 'Il a pillé le village et garde le trésor.',
                es: 'Saqueó el pueblo y guarda el tesoro.',
              },
            ],
            [
              {
                fr: 'L’objet de la quête',
                es: 'Lo que se busca (*l’objet de la quête*)',
              },
              { fr: 'Le trésor volé', es: 'El tesoro robado' },
              {
                fr: 'Le rendre aux villageois ramène la paix.',
                es: 'Devolverlo a los aldeanos trae de nuevo la paz.',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Le héros ne gagne pas seul',
            es: 'El héroe no gana solo',
          },
          body: {
            fr: 'Momotarō est fort, mais la porte reste fermée sans le faisan et le singe. Il a gagné ses compagnons en partageant ses boulettes. Dans beaucoup de contes, le héros réussit parce qu’il s’est montré généreux avant le combat.',
            es: 'Momotarō es fuerte, pero la puerta sigue cerrada sin el faisán y el mono. Ganó a sus compañeros al compartir sus bolitas. En muchos cuentos, el héroe triunfa porque fue generoso antes del combate.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-roles',
            kind: 'match',
            prompt: {
              fr: 'Devant la forteresse, que fait chaque compagnon ?',
              es: 'Frente a la fortaleza, ¿qué hace cada compañero?',
            },
            pairs: [
              {
                id: 'faisan',
                left: { fr: 'le faisan', es: 'le faisan (el faisán)' },
                right: {
                  fr: 'Il vole par-dessus le mur.',
                  es: 'Vuela por encima del muro.',
                },
              },
              {
                id: 'singe',
                left: { fr: 'le singe', es: 'le singe (el mono)' },
                right: {
                  fr: 'Il ouvre la porte de l’intérieur.',
                  es: 'Abre la puerta desde adentro.',
                },
              },
              {
                id: 'chien',
                left: { fr: 'le chien', es: 'le chien (el perro)' },
                right: {
                  fr: 'Il mord les jambes des gardes.',
                  es: 'Muerde las piernas de los guardias.',
                },
              },
            ],
            hint: {
              fr: 'Relis le paragraphe qui commence par « Devant la forteresse ».',
              es: 'Vuelve a leer el párrafo que empieza con « Devant la forteresse ».',
            },
            explanation: {
              fr: '« Le faisan vola par-dessus le mur. Le singe grimpa et ouvrit de l’intérieur. Le chien mordit les jambes des gardes. » Chaque aide apporte ce que le héros n’a pas.',
              es: '« Le faisan vola par-dessus le mur. Le singe grimpa et ouvrit de l’intérieur. Le chien mordit les jambes des gardes. » Cada ayudante aporta lo que al héroe le falta.',
            },
          },
        },
      ],
    },
    {
      id: 'la-belle-et-la-bete',
      title: {
        fr: 'Un conte d’Europe : la Belle et la Bête',
        es: 'Un cuento de Europa: la Bella y la Bestia',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Les oni sont des monstres à combattre. Voici un autre monstre, celui d’un conte écrit en français au XVIIIe siècle, il y a plus de 250 ans. Il fait peur lui aussi. Lis bien comment il se conduit.',
            es: 'Los oni son monstruos contra los que hay que luchar. Este es otro monstruo, el de un cuento escrito en francés en el siglo XVIII, hace más de 250 años. También da miedo. Fíjate bien en cómo se comporta.',
          },
        },
        {
          kind: 'reading',
          language: 'fr',
          title: 'La Belle et la Bête',
          credit: {
            fr: 'D’après le conte de Jeanne-Marie Leprince de Beaumont (1756), raconté pour ce cours.',
            es: 'Según el cuento de Jeanne-Marie Leprince de Beaumont (1756), contado para este curso.',
          },
          paragraphs: [
            'Il était une fois un marchand qui avait trois filles. La plus jeune était si douce qu’on l’appelait la Belle. Avant un long voyage, il demanda à chacune ce qu’elle voulait. Les deux aînées réclamèrent des robes. La Belle ne voulut qu’une rose.',
            'Sur le chemin du retour, le marchand se perdit dans une forêt. Il trouva un château vide où un repas l’attendait. Au matin, il cueillit une rose dans le jardin. Aussitôt, une Bête effrayante surgit : « Tu me voles mes roses après avoir mangé à ma table ! Tu mourras, à moins qu’une de tes filles ne vienne ici à ta place. »',
            'La Belle refusa de laisser mourir son père et partit vivre au château. Elle tremblait. Pourtant, la Bête ne lui fit aucun mal. Chaque soir, le monstre venait lui parler avec respect, et la Belle découvrit peu à peu sa bonté.',
            'Un jour, la Belle apprit que son père était malade. La Bête la laissa partir : « Reviens dans huit jours, sinon je mourrai de chagrin. » Mais ses sœurs jalouses la retinrent plus longtemps.',
            'Une nuit, elle rêva que la Bête était étendue dans le jardin, presque morte. Elle revint en hâte et la trouva près du canal. « Ne mourez pas, dit-elle en pleurant. Je croyais n’avoir pour vous que de l’amitié, mais je ne peux pas vivre sans vous. »',
            'À ces mots, le château s’illumina. La Bête avait disparu : à sa place se tenait un prince. Une fée l’avait condamné à garder cette forme jusqu’au jour où une jeune fille accepterait de l’épouser malgré son apparence.',
            'La Belle épousa le prince, et ils vécurent heureux de longues années.',
          ],
          glossary: [
            {
              word: 'marchand',
              meaning: {
                fr: 'personne qui achète et vend des marchandises',
                es: 'comerciante',
              },
            },
            {
              word: 'aînées',
              meaning: {
                fr: 'les plus âgées des sœurs',
                es: 'las hermanas mayores',
              },
            },
            {
              word: 'réclamèrent',
              meaning: {
                fr: 'demandèrent en insistant',
                es: 'pidieron con insistencia',
              },
            },
            {
              word: 'cueillit',
              meaning: {
                fr: 'détacha la fleur de sa tige',
                es: 'cortó (una flor)',
              },
            },
            {
              word: 'surgit',
              meaning: {
                fr: 'apparut d’un seul coup',
                es: 'apareció de golpe',
              },
            },
            {
              word: 'bonté',
              meaning: { fr: 'qualité de celui qui est bon', es: 'bondad' },
            },
            {
              word: 'retinrent',
              meaning: {
                fr: 'empêchèrent de partir',
                es: 'retuvieron, no la dejaron irse',
              },
            },
            {
              word: 'en hâte',
              meaning: { fr: 'très vite', es: 'de prisa' },
            },
            {
              word: 'condamné',
              meaning: {
                fr: 'obligé de subir une punition',
                es: 'condenado',
              },
            },
            {
              word: 'apparence',
              meaning: {
                fr: 'ce que l’on voit de quelqu’un, son aspect',
                es: 'apariencia, aspecto',
              },
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'D’où viennent ces deux contes ?',
            es: '¿De dónde vienen estos dos cuentos?',
          },
          lab: { id: 'world-map', mode: 'explorer' },
          caption: {
            fr: 'Cherche l’Asie, où se trouve le Japon, puis l’Europe, où se trouve la France.',
            es: 'Busca Asia, donde está Japón, y luego Europa, donde está Francia.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Deux monstres, deux rôles',
            es: 'Dos monstruos, dos papeles',
          },
          headers: [
            { fr: 'Question', es: 'Pregunta' },
            { fr: 'Les oni', es: 'Los oni' },
            { fr: 'La Bête', es: 'La Bestia' },
          ],
          rows: [
            [
              { fr: 'À quoi ressemble-t-il ?', es: '¿Cómo es?' },
              {
                fr: 'Des ogres à cornes.',
                es: 'Ogros con cuernos.',
              },
              {
                fr: 'Une bête « effrayante ».',
                es: 'Una bestia « effrayante » (espantosa).',
              },
            ],
            [
              { fr: 'Que fait-il ?', es: '¿Qué hace?' },
              {
                fr: 'Ils pillent et laissent la peur.',
                es: 'Saquean y dejan miedo.',
              },
              {
                fr: 'Elle menace d’abord, puis se montre respectueuse et bonne.',
                es: 'Primero amenaza y luego se muestra respetuosa y buena.',
              },
            ],
            [
              {
                fr: 'Quel est son rôle ?',
                es: '¿Cuál es su papel?',
              },
              {
                fr: 'L’adversaire que le héros doit vaincre.',
                es: 'El adversario al que el héroe debe vencer.',
              },
              {
                fr: 'Un personnage que l’héroïne apprend à connaître.',
                es: 'Un personaje al que la heroína aprende a conocer.',
              },
            ],
            [
              { fr: 'Comment finit-il ?', es: '¿Cómo termina?' },
              {
                fr: 'Vaincus, ils rendent le trésor.',
                es: 'Vencidos, devuelven el tesoro.',
              },
              {
                fr: 'Aimée, elle redevient un prince.',
                es: 'Amada, vuelve a ser un príncipe.',
              },
            ],
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-belle',
            kind: 'choice',
            prompt: {
              fr: 'Pourquoi la Belle part-elle vivre au château ?',
              es: '¿Por qué la Bella se va a vivir al castillo?',
            },
            options: [
              {
                id: 'a',
                text: {
                  fr: 'Pour sauver la vie de son père.',
                  es: 'Para salvarle la vida a su padre.',
                },
              },
              {
                id: 'b',
                text: {
                  fr: 'Parce qu’elle aime déjà la Bête.',
                  es: 'Porque ya ama a la Bestia.',
                },
              },
              {
                id: 'c',
                text: {
                  fr: 'Parce que ses sœurs la chassent.',
                  es: 'Porque sus hermanas la echan.',
                },
              },
              {
                id: 'd',
                text: {
                  fr: 'Pour cueillir d’autres roses.',
                  es: 'Para cortar más rosas.',
                },
              },
            ],
            answer: 'a',
            hint: {
              fr: 'Que demande la Bête au marchand en échange de sa vie ?',
              es: '¿Qué le pide la Bestia al comerciante a cambio de su vida?',
            },
            explanation: {
              fr: 'La Bête a dit : « Tu mourras, à moins qu’une de tes filles ne vienne ici à ta place. » La Belle « refusa de laisser mourir son père ». Elle ne connaît pas encore la Bête.',
              es: 'La Bestia dijo: « Tu mourras, à moins qu’une de tes filles ne vienne ici à ta place. » La Bella « refusa de laisser mourir son père ». Todavía no conoce a la Bestia.',
            },
          },
        },
      ],
    },
    {
      id: 'ce-que-represente-le-monstre',
      title: {
        fr: 'Ce que le monstre représente',
        es: 'Lo que representa el monstruo',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Aucun oni n’a jamais existé. Pourtant, ce monstre parle de choses réelles. Les oni arrivent, prennent le riz et repartent : ils ressemblent aux dangers qu’un village redoute, comme une attaque ou la faim. On dit qu’un monstre **représente** une peur quand il lui donne un visage.\n\nLa Bête montre une autre peur, celle de ce qui ne nous ressemble pas. Le conte demande au lecteur de regarder ce qu’elle fait avant de la juger sur son aspect.',
            es: 'Ningún oni existió jamás. Aun así, ese monstruo habla de cosas reales. Los oni llegan, se llevan el arroz y se van: se parecen a los peligros que teme un pueblo, como un ataque o el hambre. Se dice que un monstruo **representa** un miedo cuando le pone un rostro.\n\nLa Bestia muestra otro miedo, el miedo a lo que no se parece a nosotros. El cuento le pide al lector que mire lo que ella hace antes de juzgarla por su aspecto.',
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'Donner son avis et le prouver',
            es: 'Dar tu opinión y demostrarla',
          },
          body: {
            fr: 'Un avis se construit en trois temps. Tu dis ce que tu penses : « Je pense que la Bête est bonne. » Tu donnes ta raison : « car elle traite la Belle avec respect ». Tu montres le passage : « Le texte dit qu’elle ne lui fit aucun mal. »\n\nDeux lecteurs peuvent avoir deux avis différents. Chacun doit pouvoir montrer la phrase qui le fait penser ainsi.',
            es: 'Una opinión se construye en tres tiempos. Dices lo que piensas: « Je pense que la Bête est bonne. » Das tu razón: « car elle traite la Belle avec respect ». Muestras el pasaje: « Le texte dit qu’elle ne lui fit aucun mal. »\n\nDos lectores pueden tener dos opiniones distintas. Cada uno debe poder mostrar la frase que lo hace pensar así.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'La Bête est-elle un monstre ?',
            es: '¿La Bestia es un monstruo?',
          },
          steps: [
            {
              text: {
                fr: 'Ce que le texte montre d’abord : la Bête est « effrayante » et elle menace le marchand de mort.',
                es: 'Lo que el texto muestra primero: la Bestia es « effrayante » y amenaza de muerte al comerciante.',
              },
            },
            {
              text: {
                fr: 'Ce qu’elle fait ensuite : elle ne fait « aucun mal » à la Belle, lui parle « avec respect » et la laisse partir chez son père.',
                es: 'Lo que hace después: no le hace « aucun mal » a la Bella, le habla « avec respect » y la deja ir a casa de su padre.',
              },
            },
            {
              text: {
                fr: 'Ce que j’en conclus : elle a l’aspect d’un monstre et la conduite d’un ami. Le conte oppose les deux.',
                es: 'Lo que concluyo: tiene el aspecto de un monstruo y la conducta de un amigo. El cuento opone las dos cosas.',
              },
            },
            {
              text: {
                fr: 'Mon avis, avec sa preuve : « Je pense que les sœurs sont plus cruelles que la Bête, car elles retiennent la Belle alors que la Bête peut en mourir. »',
                es: 'Mi opinión, con su prueba: « Je pense que les sœurs sont plus cruelles que la Bête, car elles retiennent la Belle alors que la Bête peut en mourir. » (Creo que las hermanas son más crueles que la Bestia, porque retienen a la Bella aunque la Bestia puede morir por eso.)',
              },
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-avis',
            kind: 'choice',
            prompt: {
              fr: 'Quelle phrase donne un avis et le justifie avec le texte ?',
              es: '¿Qué frase da una opinión y la justifica con el texto?',
            },
            options: [
              { id: 'a', text: '« La Belle est courageuse. »' },
              {
                id: 'b',
                text: '« La Belle est courageuse, car elle part au château à la place de son père. »',
              },
              { id: 'c', text: '« La Belle part vivre au château. »' },
              { id: 'd', text: '« J’aime bien ce conte. »' },
            ],
            answer: 'b',
            hint: {
              fr: 'Cherche la phrase qui contient à la fois un jugement et une raison tirée de l’histoire.',
              es: 'Busca la frase que tiene a la vez un juicio y una razón sacada de la historia.',
            },
            explanation: {
              fr: 'La phrase b dit ce que le lecteur pense (« courageuse ») et pourquoi, avec un fait du conte. Les phrases a et d donnent un avis sans preuve. La phrase c raconte un fait sans avis.',
              es: 'La frase b dice lo que piensa el lector (« courageuse », valiente) y por qué, con un hecho del cuento. Las frases a y d dan una opinión sin prueba. La frase c cuenta un hecho sin opinión.',
            },
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Lire le conte en entier',
            es: 'Leer el cuento entero',
          },
          body: {
            fr: 'Tu viens de lire deux contes en version courte. Le programme de français de 2025 demande de lire au moins six livres entiers pendant l’année de sixième. « La Belle et la Bête » peut être l’un d’eux.',
            es: 'Acabas de leer dos cuentos en versión corta. El programa de francés de 2025 pide leer al menos seis libros enteros durante el año de *sixième* (primer año de colegio). « La Belle et la Bête » puede ser uno de ellos.',
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Un conte suit cinq étapes : **situation initiale**, **élément déclencheur**, **péripéties**, **dénouement**, **situation finale**.',
      es: 'Un cuento sigue cinco etapas: *situation initiale*, *élément déclencheur*, *péripéties*, *dénouement*, *situation finale* (**situación inicial**, **hecho desencadenante**, **peripecias**, **desenlace**, **situación final**).',
    },
    {
      fr: 'Le **héros** poursuit une **quête**. Des **aides** le soutiennent, un **adversaire** s’oppose à lui.',
      es: 'El **héroe** persigue una **búsqueda** (*quête*). Unos **ayudantes** lo apoyan y un **adversario** se opone a él.',
    },
    {
      fr: 'Un monstre **représente** une peur : un danger qui menace le village, ou la peur de ce qui est différent.',
      es: 'Un monstruo **representa** un miedo: un peligro que amenaza al pueblo, o el miedo a lo que es diferente.',
    },
    {
      fr: 'Un avis se **justifie** : je dis ce que je pense, je donne ma raison, je montre la phrase du texte.',
      es: 'Una opinión se **justifica**: digo lo que pienso, doy mi razón y muestro la frase del texto.',
    },
  ],
  terms: [
    {
      term: { fr: 'conte', es: 'conte (cuento tradicional)' },
      definition: {
        fr: 'Récit imaginaire, souvent très ancien, où les choses merveilleuses paraissent normales.',
        es: 'Relato imaginario, a menudo muy antiguo, donde las cosas maravillosas parecen normales.',
      },
    },
    {
      term: {
        fr: 'schéma narratif',
        es: 'schéma narratif (esquema narrativo)',
      },
      definition: {
        fr: 'Le chemin en cinq étapes que suit un récit, du calme du début au calme de la fin.',
        es: 'El camino de cinco etapas que sigue un relato, de la calma del principio a la calma del final.',
      },
    },
    {
      term: {
        fr: 'élément déclencheur',
        es: 'élément déclencheur (hecho desencadenante)',
      },
      definition: {
        fr: 'L’événement qui dérange le calme du début et lance l’histoire.',
        es: 'El hecho que rompe la calma del principio y pone en marcha la historia.',
      },
    },
    {
      term: { fr: 'péripéties', es: 'péripéties (peripecias)' },
      definition: {
        fr: 'Les actions et les épreuves du héros entre le début et la fin.',
        es: 'Las acciones y las pruebas del héroe entre el principio y el final.',
      },
    },
    {
      term: { fr: 'dénouement', es: 'dénouement (desenlace)' },
      definition: {
        fr: 'Le moment où le problème de l’histoire est réglé.',
        es: 'El momento en que se resuelve el problema de la historia.',
      },
    },
    {
      term: { fr: 'quête', es: 'quête (búsqueda)' },
      definition: {
        fr: 'Ce que le héros part chercher ou accomplir.',
        es: 'Lo que el héroe sale a buscar o a lograr.',
      },
    },
    {
      term: { fr: 'adversaire', es: 'adversaire (adversario)' },
      definition: {
        fr: 'Le personnage qui s’oppose au héros.',
        es: 'El personaje que se opone al héroe.',
      },
    },
    {
      term: { fr: 'piller', es: 'piller (saquear)' },
      definition: {
        fr: 'Attaquer un lieu et emporter tout ce qu’on y trouve.',
        es: 'Atacar un lugar y llevarse todo lo que hay en él.',
      },
    },
  ],
  practice: [
    {
      id: 'formule-debut',
      kind: 'choice',
      prompt: {
        fr: 'Par quelle formule commencent les deux contes ?',
        es: '¿Con qué fórmula empiezan los dos cuentos?',
      },
      options: [
        { id: 'a', text: '« Il était une fois »' },
        { id: 'b', text: '« Un jour »' },
        { id: 'c', text: '« Depuis ce jour »' },
        { id: 'd', text: '« Aussitôt »' },
      ],
      answer: 'a',
      hint: {
        fr: 'Relis les quatre premiers mots de chaque texte.',
        es: 'Vuelve a leer las cuatro primeras palabras de cada texto.',
      },
      explanation: {
        fr: '« Il était une fois » ouvre les deux contes. La formule prévient le lecteur : l’histoire se passe dans un temps lointain, où le merveilleux est possible.',
        es: '« Il était une fois » (había una vez) abre los dos cuentos. La fórmula le avisa al lector: la historia ocurre en un tiempo lejano, donde lo maravilloso es posible.',
      },
    },
    {
      id: 'naissance-peche',
      kind: 'truefalse',
      prompt: {
        fr: 'Momotarō est né dans une pêche apportée par la rivière.',
        es: 'Momotarō nació dentro de un durazno que trajo el río.',
      },
      answer: true,
      hint: {
        fr: 'La réponse est dans le premier paragraphe.',
        es: 'La respuesta está en el primer párrafo.',
      },
      explanation: {
        fr: 'Vrai. Le texte dit : « Il était né dans une pêche énorme que la rivière avait apportée ». Dans un conte, personne ne s’en étonne.',
        es: 'Verdadero. El texto dice: « Il était né dans une pêche énorme que la rivière avait apportée ». En un cuento, nadie se sorprende de eso.',
      },
    },
    {
      id: 'passages-etapes',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque passage de « Momotarō » à son étape.',
        es: 'Une cada pasaje de « Momotarō » con su etapa.',
      },
      pairs: [
        {
          id: 'initiale',
          left: '« Il était né dans une pêche énorme. »',
          right: 'situation initiale',
        },
        {
          id: 'declencheur',
          left: '« Des oni attaquèrent le village. »',
          right: 'élément déclencheur',
        },
        {
          id: 'peripeties',
          left: '« Le singe grimpa et ouvrit de l’intérieur. »',
          right: 'péripéties',
        },
        {
          id: 'denouement',
          left: '« Il rendit tout le trésor. »',
          right: 'dénouement',
        },
        {
          id: 'finale',
          left: '« Ils vécurent en paix. »',
          right: 'situation finale',
        },
      ],
      hint: {
        fr: 'Demande-toi pour chaque passage : est-ce le calme, ce qui le dérange, une action, la solution ou le nouveau calme ?',
        es: 'Pregúntate para cada pasaje: ¿es la calma, lo que la rompe, una acción, la solución o la calma nueva?',
      },
      explanation: {
        fr: 'La naissance appartient au calme du début. L’attaque le dérange. Le singe agit pendant les péripéties. Le trésor rendu règle le problème. La paix est le nouveau calme.',
        es: 'El nacimiento pertenece a la calma del principio. El ataque la rompe. El mono actúa durante las peripecias. El tesoro devuelto resuelve el problema. La paz es la calma nueva.',
      },
    },
    {
      id: 'classer-roles',
      kind: 'classify',
      prompt: {
        fr: 'Quel rôle joue chaque personnage dans son conte ?',
        es: '¿Qué papel tiene cada personaje en su cuento?',
      },
      categories: [
        {
          id: 'heros',
          label: { fr: 'Héros ou héroïne', es: 'Héroe o heroína' },
        },
        { id: 'aide', label: { fr: 'Aide', es: 'Ayudante' } },
        { id: 'adversaire', label: { fr: 'Adversaire', es: 'Adversario' } },
      ],
      items: [
        { id: 'momotaro', text: 'Momotarō', category: 'heros' },
        { id: 'belle', text: 'la Belle', category: 'heros' },
        { id: 'chien', text: 'le chien', category: 'aide' },
        { id: 'faisan', text: 'le faisan', category: 'aide' },
        { id: 'chef', text: 'le chef des oni', category: 'adversaire' },
        {
          id: 'soeurs',
          text: 'les sœurs jalouses',
          category: 'adversaire',
        },
      ],
      hint: {
        fr: 'Le héros poursuit la quête. L’aide le soutient. L’adversaire l’empêche d’avancer.',
        es: 'El héroe persigue la búsqueda. El ayudante lo apoya. El adversario le impide avanzar.',
      },
      explanation: {
        fr: 'Momotarō et la Belle mènent chacun leur histoire. Le chien et le faisan soutiennent Momotarō. Le chef des oni garde le trésor, et les sœurs empêchent la Belle de tenir sa promesse.',
        es: 'Momotarō y la Bella llevan cada uno su historia. El perro y el faisán apoyan a Momotarō. El jefe de los oni guarda el tesoro, y las hermanas le impiden a la Bella cumplir su promesa.',
      },
    },
    {
      id: 'ordre-belle',
      kind: 'order',
      layout: 'liste',
      prompt: {
        fr: 'Remets ces événements de « La Belle et la Bête » dans l’ordre.',
        es: 'Ordena estos hechos de « La Belle et la Bête ».',
      },
      items: [
        {
          id: 'rose',
          text: {
            fr: 'Le marchand cueille une rose dans le jardin du château.',
            es: 'El comerciante corta una rosa en el jardín del castillo.',
          },
        },
        {
          id: 'depart',
          text: {
            fr: 'La Belle part vivre chez la Bête à la place de son père.',
            es: 'La Bella se va a vivir con la Bestia en lugar de su padre.',
          },
        },
        {
          id: 'visite',
          text: {
            fr: 'La Belle retourne voir son père malade.',
            es: 'La Bella vuelve para ver a su padre enfermo.',
          },
        },
        {
          id: 'canal',
          text: {
            fr: 'Elle retrouve la Bête mourante près du canal.',
            es: 'Encuentra a la Bestia moribunda cerca del canal.',
          },
        },
        {
          id: 'prince',
          text: {
            fr: 'La Bête redevient un prince.',
            es: 'La Bestia vuelve a ser un príncipe.',
          },
        },
      ],
      hint: {
        fr: 'Commence par l’événement qui met la famille en danger.',
        es: 'Empieza por el hecho que pone en peligro a la familia.',
      },
      explanation: {
        fr: 'La rose cueillie déclenche tout. La Belle part, revient chez son père, puis retourne au château, où ses paroles rendent au prince sa forme.',
        es: 'La rosa cortada lo desencadena todo. La Bella se va, vuelve a casa de su padre y luego regresa al castillo, donde sus palabras le devuelven al príncipe su forma.',
      },
    },
    {
      id: 'resume-etapes',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec le nom de chaque étape.',
        es: 'Completa en francés con el nombre de cada etapa.',
      },
      text: 'Au début du conte, la {1} présente les personnages et le lieu. L’{2} dérange ce calme. Après les péripéties, le {3} règle le problème.',
      gaps: [
        {
          id: '1',
          options: ['situation finale', 'situation initiale', 'quête'],
          answer: 1,
        },
        {
          id: '2',
          options: ['adversaire', 'aide', 'élément déclencheur'],
          answer: 2,
        },
        {
          id: '3',
          options: ['dénouement', 'héros', 'monstre'],
          answer: 0,
        },
      ],
      hint: {
        fr: 'Relis le nom des cinq étapes dans l’ordre avant de répondre.',
        es: 'Repasa el nombre de las cinco etapas en orden antes de responder.',
      },
      explanation: {
        fr: 'La situation initiale installe le calme, l’élément déclencheur le dérange, le dénouement règle le problème.',
        es: 'La *situation initiale* instala la calma, el *élément déclencheur* la rompe y el *dénouement* resuelve el problema.',
      },
    },
    {
      id: 'pourquoi-suivre',
      kind: 'choice',
      prompt: {
        fr: 'Pourquoi les trois animaux décident-ils de suivre Momotarō ?',
        es: '¿Por qué los tres animales deciden seguir a Momotarō?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Parce qu’il a partagé ses boulettes avec eux.',
            es: 'Porque compartió sus bolitas con ellos.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Parce qu’il les y oblige.',
            es: 'Porque los obliga.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Parce qu’ils veulent garder le trésor.',
            es: 'Porque quieren quedarse con el tesoro.',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Parce que les oni ont brûlé leur forêt.',
            es: 'Porque los oni quemaron su bosque.',
          },
        },
      ],
      answer: 'a',
      hint: {
        fr: 'Le texte ne donne pas la raison avec « parce que ». Regarde ce qui se passe juste avant.',
        es: 'El texto no da la razón con « parce que ». Mira lo que pasa justo antes.',
      },
      explanation: {
        fr: '« Momotarō partagea, et chacun décida de le suivre. » Le texte place les deux actions côte à côte : au lecteur de comprendre que le partage explique la décision.',
        es: '« Momotarō partagea, et chacun décida de le suivre. » El texto pone las dos acciones una al lado de la otra: el lector debe entender que compartir explica la decisión.',
      },
    },
    {
      id: 'qui-est-le-monstre',
      kind: 'choice',
      prompt: {
        fr: 'Dans « le monstre venait lui parler avec respect », qui est « le monstre » ?',
        es: 'En « le monstre venait lui parler avec respect », ¿quién es « le monstre »?',
      },
      options: [
        { id: 'a', text: 'la Bête' },
        { id: 'b', text: 'le marchand' },
        { id: 'c', text: 'le chef des oni' },
        { id: 'd', text: 'la Belle' },
      ],
      answer: 'a',
      hint: {
        fr: 'Relis la phrase qui précède : de qui parle-t-elle ?',
        es: 'Vuelve a leer la oración anterior: ¿de quién habla?',
      },
      explanation: {
        fr: 'La phrase d’avant dit : « la Bête ne lui fit aucun mal ». « Le monstre » est un autre nom pour le même personnage. Changer de mot évite de répéter « la Bête ».',
        es: 'La oración anterior dice: « la Bête ne lui fit aucun mal ». « Le monstre » es otro nombre para el mismo personaje. Cambiar de palabra evita repetir « la Bête ».',
      },
    },
    {
      id: 'oni-representent',
      kind: 'multi',
      prompt: {
        fr: 'Quelles peurs les oni peuvent-ils représenter pour les villageois ?',
        es: '¿Qué miedos pueden representar los oni para los aldeanos?',
      },
      options: [
        {
          id: 'attaque',
          text: {
            fr: 'la peur d’être attaqué',
            es: 'el miedo a ser atacados',
          },
        },
        {
          id: 'faim',
          text: {
            fr: 'la peur de manquer de nourriture',
            es: 'el miedo a quedarse sin comida',
          },
        },
        {
          id: 'jalousie',
          text: {
            fr: 'la jalousie entre sœurs',
            es: 'los celos entre hermanas',
          },
        },
        {
          id: 'mariage',
          text: {
            fr: 'la peur d’épouser quelqu’un de laid',
            es: 'el miedo a casarse con alguien feo',
          },
        },
      ],
      answers: ['attaque', 'faim'],
      hint: {
        fr: 'Regarde ce que les oni font au village et ce qu’ils emportent.',
        es: 'Mira lo que los oni le hacen al pueblo y lo que se llevan.',
      },
      explanation: {
        fr: 'Les oni « attaquèrent le village » et « emportèrent le riz ». Ils donnent un visage à deux dangers : l’attaque et la faim. La jalousie et le mariage appartiennent à l’autre conte.',
        es: 'Los oni « attaquèrent le village » y « emportèrent le riz ». Les ponen rostro a dos peligros: el ataque y el hambre. Los celos y el matrimonio pertenecen al otro cuento.',
      },
    },
    {
      id: 'mot-quete',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Quel mot français désigne ce que le héros part chercher ou accomplir ?',
        es: '¿Qué palabra francesa designa lo que el héroe sale a buscar o a lograr?',
      },
      answers: [
        'quête',
        'la quête',
        'une quête',
        'sa quête',
        'quete',
        'la quete',
      ],
      hint: {
        fr: 'Ce mot figure dans le tableau des rôles.',
        es: 'Esa palabra aparece en la tabla de los papeles.',
      },
      explanation: {
        fr: 'C’est la quête. Celle de Momotarō : reprendre le trésor volé.',
        es: 'Es la *quête* (búsqueda). La de Momotarō: recuperar el tesoro robado.',
      },
    },
    {
      id: 'preuve-bete',
      kind: 'choice',
      prompt: {
        fr: 'Linh écrit : « La Bête est bonne. » Quelle phrase du conte peut-elle citer pour le prouver ?',
        es: 'Linh escribe: « La Bête est bonne. » ¿Qué frase del cuento puede citar para demostrarlo?',
      },
      options: [
        { id: 'a', text: '« La Bête ne lui fit aucun mal. »' },
        { id: 'b', text: '« Une Bête effrayante surgit. »' },
        {
          id: 'c',
          text: '« Tu mourras, à moins qu’une de tes filles ne vienne ici à ta place. »',
        },
        { id: 'd', text: '« Le marchand se perdit dans une forêt. »' },
      ],
      answer: 'a',
      hint: {
        fr: 'Une preuve va dans le même sens que l’avis. Écarte les phrases qui disent le contraire ou qui parlent d’autre chose.',
        es: 'Una prueba va en el mismo sentido que la opinión. Descarta las frases que dicen lo contrario o que hablan de otra cosa.',
      },
      explanation: {
        fr: 'La phrase a montre un acte de bonté. Les phrases b et c prouveraient plutôt l’avis contraire, et la phrase d ne parle pas de la Bête.',
        es: 'La frase a muestra un acto de bondad. Las frases b y c demostrarían más bien la opinión contraria, y la frase d no habla de la Bestia.',
      },
    },
    {
      id: 'ogre-famine',
      kind: 'choice',
      prompt: {
        fr: 'Voici le début d’un autre conte : « Une famille de bûcherons vivait près d’un bois. Une année, la récolte fut si mauvaise qu’il ne resta plus de pain. Dans le bois habitait un ogre qui dévorait les enfants perdus. » Que peut représenter cet ogre ?',
        es: 'Este es el comienzo de otro cuento: « Une famille de bûcherons vivait près d’un bois. Une année, la récolte fut si mauvaise qu’il ne resta plus de pain. Dans le bois habitait un ogre qui dévorait les enfants perdus. » ¿Qué puede representar ese ogro?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Les dangers qui guettent des enfants quand la faim règne.',
            es: 'Los peligros que acechan a los niños cuando reina el hambre.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Le plaisir de se promener dans les bois.',
            es: 'El gusto de pasear por el bosque.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Un animal qui existe vraiment.',
            es: 'Un animal que existe de verdad.',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'La peur de ce qui est beau.',
            es: 'El miedo a lo que es bello.',
          },
        },
      ],
      answer: 'a',
      hint: {
        fr: 'Que mange l’ogre ? De quoi la famille manque-t-elle ? Rapproche les deux.',
        es: '¿Qué come el ogro? ¿Qué le falta a la familia? Relaciona las dos cosas.',
      },
      explanation: {
        fr: 'La famille n’a plus de pain et l’ogre dévore les enfants perdus. Le monstre donne un visage à la faim et au danger de se perdre loin de la maison.',
        es: 'La familia ya no tiene pan y el ogro devora a los niños perdidos. El monstruo les pone rostro al hambre y al peligro de perderse lejos de casa.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-declencheur',
      kind: 'choice',
      prompt: {
        fr: 'Dans « La Belle et la Bête », quel événement est l’élément déclencheur ?',
        es: 'En « La Belle et la Bête », ¿qué hecho es el *élément déclencheur*?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Le marchand cueille une rose et la Bête le menace.',
            es: 'El comerciante corta una rosa y la Bestia lo amenaza.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Le marchand a trois filles.',
            es: 'El comerciante tiene tres hijas.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'La Bête redevient un prince.',
            es: 'La Bestia vuelve a ser un príncipe.',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'La Belle épouse le prince.',
            es: 'La Bella se casa con el príncipe.',
          },
        },
      ],
      answer: 'a',
      explanation: {
        fr: 'La rose cueillie fait surgir la Bête et met la famille en danger : le calme du début est dérangé. Les trois filles appartiennent à la situation initiale, le prince et le mariage à la fin.',
        es: 'La rosa cortada hace aparecer a la Bestia y pone en peligro a la familia: la calma del principio se rompe. Las tres hijas pertenecen a la situación inicial; el príncipe y la boda, al final.',
      },
    },
    {
      id: 'quiz-ordre-momotaro',
      kind: 'order',
      layout: 'liste',
      prompt: {
        fr: 'Remets ces moments de « Momotarō » dans l’ordre du conte.',
        es: 'Ordena estos momentos de « Momotarō » según el cuento.',
      },
      items: [
        {
          id: 'enfance',
          text: {
            fr: 'Momotarō grandit auprès du vieil homme et de la vieille femme.',
            es: 'Momotarō crece junto al anciano y la anciana.',
          },
        },
        {
          id: 'attaque',
          text: {
            fr: 'Les oni attaquent le village.',
            es: 'Los oni atacan el pueblo.',
          },
        },
        {
          id: 'partage',
          text: {
            fr: 'Momotarō partage ses boulettes avec trois animaux.',
            es: 'Momotarō comparte sus bolitas con tres animales.',
          },
        },
        {
          id: 'tresor',
          text: {
            fr: 'Le chef des oni rend le trésor.',
            es: 'El jefe de los oni devuelve el tesoro.',
          },
        },
        {
          id: 'paix',
          text: {
            fr: 'Le village vit en paix.',
            es: 'El pueblo vive en paz.',
          },
        },
      ],
      explanation: {
        fr: 'Situation initiale, élément déclencheur, une péripétie, dénouement, situation finale : les cinq étapes dans l’ordre.',
        es: 'Situación inicial, hecho desencadenante, una peripecia, desenlace, situación final: las cinco etapas en orden.',
      },
    },
    {
      id: 'quiz-roles',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque mot à ce qu’il veut dire.',
        es: 'Une cada palabra con lo que significa.',
      },
      pairs: [
        {
          id: 'heros',
          left: 'le héros',
          right: {
            fr: 'Il poursuit une quête.',
            es: 'Persigue una búsqueda.',
          },
        },
        {
          id: 'aide',
          left: 'l’aide',
          right: {
            fr: 'Il soutient le héros.',
            es: 'Apoya al héroe.',
          },
        },
        {
          id: 'adversaire',
          left: 'l’adversaire',
          right: {
            fr: 'Il s’oppose au héros.',
            es: 'Se opone al héroe.',
          },
        },
        {
          id: 'quete',
          left: 'la quête',
          right: {
            fr: 'Ce que le héros part chercher.',
            es: 'Lo que el héroe sale a buscar.',
          },
        },
      ],
      explanation: {
        fr: 'Le héros mène la quête, l’aide le soutient, l’adversaire lui barre la route.',
        es: 'El héroe lleva adelante la búsqueda, el ayudante lo apoya y el adversario le cierra el paso.',
      },
    },
    {
      id: 'quiz-situation-finale',
      kind: 'truefalse',
      prompt: {
        fr: 'À la fin d’un conte, la situation est exactement la même qu’au début.',
        es: 'Al final de un cuento, la situación es exactamente igual que al principio.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. Le calme revient, mais quelque chose a changé : le village ne craint plus les oni, la Belle a épousé le prince.',
        es: 'Falso. La calma vuelve, pero algo cambió: el pueblo ya no les teme a los oni y la Bella se casó con el príncipe.',
      },
    },
    {
      id: 'quiz-bete-represente',
      kind: 'choice',
      prompt: {
        fr: 'Quelle peur la Bête représente-t-elle ?',
        es: '¿Qué miedo representa la Bestia?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'La peur de ce qui ne nous ressemble pas.',
            es: 'El miedo a lo que no se parece a nosotros.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'La peur de manquer de riz.',
            es: 'El miedo a quedarse sin arroz.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'La peur de voyager en mer.',
            es: 'El miedo a viajar por mar.',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'La peur de l’orage.',
            es: 'El miedo a la tormenta.',
          },
        },
      ],
      answer: 'a',
      explanation: {
        fr: 'La Bête effraie par son aspect, alors qu’elle se conduit avec respect et bonté. Le conte montre que l’apparence peut tromper.',
        es: 'La Bestia asusta por su aspecto, aunque se comporta con respeto y bondad. El cuento muestra que la apariencia puede engañar.',
      },
    },
    {
      id: 'quiz-oni-ou-bete',
      kind: 'classify',
      prompt: {
        fr: 'De quel monstre parle chaque phrase ?',
        es: '¿De qué monstruo habla cada frase?',
      },
      categories: [
        { id: 'oni', label: { fr: 'Les oni', es: 'Los oni' } },
        { id: 'bete', label: { fr: 'La Bête', es: 'La Bestia' } },
      ],
      items: [
        {
          id: 'pille',
          text: {
            fr: 'Ce monstre pille les villages.',
            es: 'Este monstruo saquea los pueblos.',
          },
          category: 'oni',
        },
        {
          id: 'chateau',
          text: {
            fr: 'Ce monstre vit dans un château.',
            es: 'Este monstruo vive en un castillo.',
          },
          category: 'bete',
        },
        {
          id: 'vaincu',
          text: {
            fr: 'Ce monstre est vaincu par le héros et ses compagnons.',
            es: 'Este monstruo es vencido por el héroe y sus compañeros.',
          },
          category: 'oni',
        },
        {
          id: 'respect',
          text: {
            fr: 'Ce monstre parle avec respect à l’héroïne.',
            es: 'Este monstruo le habla con respeto a la heroína.',
          },
          category: 'bete',
        },
        {
          id: 'tresor',
          text: {
            fr: 'Ce monstre rend un trésor.',
            es: 'Este monstruo devuelve un tesoro.',
          },
          category: 'oni',
        },
        {
          id: 'prince',
          text: {
            fr: 'Ce monstre redevient un prince.',
            es: 'Este monstruo vuelve a ser un príncipe.',
          },
          category: 'bete',
        },
      ],
      explanation: {
        fr: 'Les oni sont des adversaires : ils pillent, sont vaincus et rendent le trésor. La Bête vit seule dans son château, respecte la Belle et retrouve sa forme de prince.',
        es: 'Los oni son adversarios: saquean, son vencidos y devuelven el tesoro. La Bestia vive sola en su castillo, respeta a la Bella y recupera su forma de príncipe.',
      },
    },
    {
      id: 'quiz-avis-justifie',
      kind: 'choice',
      prompt: {
        fr: 'Quelle phrase est un avis justifié par le texte ?',
        es: '¿Qué frase es una opinión justificada con el texto?',
      },
      options: [
        {
          id: 'a',
          text: '« Momotarō est généreux, car il partage ses boulettes avec les animaux. »',
        },
        { id: 'b', text: '« Momotarō est généreux. »' },
        { id: 'c', text: '« Momotarō rencontre un chien. »' },
        { id: 'd', text: '« Les contes japonais sont les meilleurs. »' },
      ],
      answer: 'a',
      explanation: {
        fr: 'La phrase a donne un jugement, « généreux », et sa preuve, tirée du conte. La phrase b n’a pas de preuve, la phrase c n’a pas d’avis, et la phrase d ne s’appuie sur aucun passage.',
        es: 'La frase a da un juicio, « généreux » (generoso), y su prueba, sacada del cuento. La frase b no tiene prueba, la frase c no tiene opinión y la frase d no se apoya en ningún pasaje.',
      },
    },
    {
      id: 'quiz-mot-denouement',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Comment appelle-t-on l’étape où le problème du conte est réglé ?',
        es: '¿Cómo se llama en francés la etapa en que se resuelve el problema del cuento?',
      },
      answers: [
        'dénouement',
        'le dénouement',
        'un dénouement',
        'denouement',
        'le denouement',
      ],
      explanation: {
        fr: 'C’est le dénouement. Dans « Momotarō », le chef des oni se rend et rend le trésor.',
        es: 'Es el *dénouement* (desenlace). En « Momotarō », el jefe de los oni se rinde y devuelve el tesoro.',
      },
    },
  ],
  flashcards: [
    {
      id: 'cinq-etapes',
      front: {
        fr: 'Quelles sont les cinq étapes d’un conte ?',
        es: '¿Cuáles son las cinco etapas de un cuento? Dilas en francés.',
      },
      back: 'Situation initiale, élément déclencheur, péripéties, dénouement, situation finale.',
    },
    {
      id: 'element-declencheur',
      front: {
        fr: 'Qu’est-ce que l’élément déclencheur ?',
        es: '¿Qué es el « élément déclencheur »?',
      },
      back: {
        fr: 'L’événement qui dérange le calme du début et lance l’histoire.',
        es: 'El hecho que rompe la calma del principio y pone en marcha la historia.',
      },
    },
    {
      id: 'trois-roles',
      front: {
        fr: 'Quels sont les trois rôles principaux dans un conte ?',
        es: '¿Cuáles son los tres papeles principales en un cuento?',
      },
      back: {
        fr: 'Le héros, les aides, l’adversaire.',
        es: 'El héroe (le héros), los ayudantes (les aides) y el adversario (l’adversaire).',
      },
    },
    {
      id: 'oni',
      front: {
        fr: 'Que représentent les oni dans « Momotarō » ?',
        es: '¿Qué representan los oni en « Momotarō »?',
      },
      back: {
        fr: 'Les dangers qui menacent un village : l’attaque, le vol, la faim.',
        es: 'Los peligros que amenazan a un pueblo: el ataque, el robo, el hambre.',
      },
    },
    {
      id: 'bete',
      front: {
        fr: 'Que montre le personnage de la Bête ?',
        es: '¿Qué muestra el personaje de la Bestia?',
      },
      back: {
        fr: 'Que l’apparence peut tromper : on juge quelqu’un sur ses actes.',
        es: 'Que la apariencia puede engañar: a alguien se lo juzga por sus actos.',
      },
    },
    {
      id: 'justifier',
      front: {
        fr: 'Comment justifier un avis sur un texte ?',
        es: '¿Cómo se justifica una opinión sobre un texto?',
      },
      back: {
        fr: 'Je dis ce que je pense, je donne ma raison, je cite une phrase du texte.',
        es: 'Digo lo que pienso, doy mi razón y cito una frase del texto.',
      },
    },
  ],
}
