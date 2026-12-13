import type { Lesson } from '@/lib/content/schema'

export const CM2_FRANCAIS_SENS_DES_MOTS: Lesson = {
  slug: 'sens-des-mots',
  title: {
    fr: 'Choisir le mot juste : synonymes, sens et registres',
    es: 'Elegir la palabra justa: sinónimos, sentidos y registros',
  },
  summary: {
    fr: 'Plusieurs mots peuvent dire presque la même chose, et un même mot peut avoir plusieurs sens. Tu vas choisir celui qui convient à ta phrase et à la personne à qui tu parles.',
    es: 'Varias palabras francesas pueden decir casi lo mismo, y una misma palabra puede tener varios sentidos. Vas a elegir la que conviene a tu frase y a la persona con quien hablas.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais trouver un synonyme ou un antonyme de la même classe qu’un mot donné.',
      es: 'Sé encontrar un sinónimo o un antónimo de la misma clase que una palabra dada.',
    },
    {
      fr: 'Je sais retrouver, grâce au contexte, le sens d’un mot qui en a plusieurs.',
      es: 'Sé encontrar, gracias al contexto, el sentido de una palabra que tiene varios.',
    },
    {
      fr: 'Je sais distinguer le sens propre et le sens figuré.',
      es: 'Sé distinguir el sentido propio y el sentido figurado.',
    },
    {
      fr: 'Je sais reconnaître les registres familier, courant et soutenu.',
      es: 'Sé reconocer los registros familiar, corriente y culto.',
    },
    {
      fr: 'Je sais lire un article de dictionnaire.',
      es: 'Sé leer un artículo de diccionario.',
    },
  ],
  programme: ['francais-cycle3-2025'],
  sections: [
    {
      id: 'synonymes',
      title: {
        fr: 'Dire presque la même chose : les synonymes',
        es: 'Decir casi lo mismo: los sinónimos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Nour a écrit : « Le chien regarde le chat. Le chat regarde l’oiseau. L’oiseau regarde le ver. » Trois fois *regarde*. Elle cherche d’autres verbes : le chien *surveille* le chat, le chat *guette* l’oiseau, l’oiseau *observe* le ver.\n\nCes verbes ont un sens proche de *regarder* : ce sont des **synonymes**. Un synonyme est de la **même classe** que le mot qu’il remplace : un verbe pour un verbe, un nom pour un nom, un adjectif pour un adjectif.\n\nDeux synonymes disent rarement tout à fait la même chose. *Guetter*, c’est regarder en attendant le bon moment pour agir.',
            es: 'Nour escribió en francés: « Le chien regarde le chat. Le chat regarde l’oiseau. L’oiseau regarde le ver. » Tres veces *regarde* (mira). Busca otros verbos: el perro *surveille* (vigila) al gato, el gato *guette* (acecha) al pájaro, el pájaro *observe* (observa) al gusano.\n\nEsos verbos tienen un sentido cercano al de *regarder*: son *synonymes* (**sinónimos**). Un sinónimo es de la **misma clase** que la palabra que reemplaza: un verbo por un verbo, un sustantivo por un sustantivo, un adjetivo por un adjetivo.\n\nDos sinónimos rara vez dicen exactamente lo mismo. *Guetter* es mirar esperando el buen momento para actuar.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Des mots plus précis',
            es: 'Palabras más precisas',
          },
          lab: {
            id: 'vocab-cards',
            language: 'fr',
            cards: [
              {
                word: 'bondir',
                translation: { fr: 'sauter d’un coup', es: 'saltar de golpe' },
                picture: '🐸',
              },
              {
                word: 'dévorer',
                translation: {
                  fr: 'manger vite, avec grand appétit',
                  es: 'devorar, comer con mucha hambre',
                },
                picture: '🦁',
              },
              {
                word: 'murmurer',
                translation: { fr: 'parler tout bas', es: 'susurrar' },
                picture: '🤫',
              },
              {
                word: 'hurler',
                translation: { fr: 'crier très fort', es: 'gritar muy fuerte' },
                picture: '📣',
              },
              {
                word: 'une averse',
                translation: {
                  fr: 'une pluie soudaine et courte',
                  es: 'un aguacero',
                },
                picture: '🌧️',
              },
              {
                word: 'un sentier',
                translation: {
                  fr: 'un petit chemin étroit',
                  es: 'un sendero',
                },
                picture: '🥾',
              },
              {
                word: 'minuscule',
                translation: { fr: 'très petit', es: 'diminuto' },
                picture: '🐜',
              },
              {
                word: 'immense',
                translation: { fr: 'très grand', es: 'inmenso' },
                picture: '🐘',
              },
              {
                word: 'glacial',
                translation: { fr: 'très froid', es: 'helado, muy frío' },
                picture: '🧊',
              },
              {
                word: 'brûlant',
                translation: { fr: 'très chaud', es: 'ardiente, muy caliente' },
                picture: '🔥',
              },
              {
                word: 'un vacarme',
                translation: { fr: 'un grand bruit', es: 'un estruendo' },
                picture: '🥁',
              },
              {
                word: 'épuisé',
                translation: { fr: 'très fatigué', es: 'agotado' },
                picture: '😴',
              },
            ],
          },
          caption: {
            fr: 'Chaque carte donne un mot précis et les mots simples qu’il peut remplacer.',
            es: 'Cada tarjeta da una palabra precisa y las palabras sencillas que puede reemplazar.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Un synonyme ne va pas partout',
            es: 'Un sinónimo no sirve en todas partes',
          },
          body: {
            fr: '*Dur* se remplace par *difficile* dans « un exercice dur », mais pas dans « un pain dur ». Essaie toujours le synonyme dans ta phrase avant de le garder.',
            es: '*Dur* se reemplaza por *difficile* en « un exercice dur », pero no en « un pain dur » (un pan duro). Prueba siempre el sinónimo en tu frase antes de quedarte con él.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-synonyme-classe',
            kind: 'choice',
            prompt: {
              fr: '« Le chat bondit sur la table. » Par quel mot peux-tu remplacer « bondit » ?',
              es: '« Le chat bondit sur la table. » ¿Con qué palabra puedes reemplazar « bondit »?',
            },
            options: [
              { id: 'saute', text: 'saute' },
              { id: 'saut', text: 'un saut' },
              { id: 'tombe', text: 'tombe' },
              { id: 'dort', text: 'dort' },
            ],
            answer: 'saute',
            hint: {
              fr: '« Bondit » est un verbe conjugué. Cherche un verbe de sens proche.',
              es: '« Bondit » es un verbo conjugado. Busca un verbo de sentido cercano.',
            },
            explanation: {
              fr: '« Saute » est un verbe, comme « bondit », et son sens est proche. « Un saut » est un nom : il ne peut pas prendre la place du verbe.',
              es: '« Saute » es un verbo, como « bondit », y su sentido es cercano. « Un saut » es un sustantivo: no puede ocupar el lugar del verbo.',
            },
          },
        },
      ],
    },
    {
      id: 'antonymes',
      title: {
        fr: 'Dire le contraire : les antonymes',
        es: 'Decir lo contrario: los antónimos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: '*Monter* et *descendre*, *allumer* et *éteindre*, *plein* et *vide* : deux mots de sens contraire sont des **antonymes**. Comme les synonymes, ils sont de la même classe.\n\nParfois, un préfixe fabrique l’antonyme : *heureux* et *malheureux*, *visible* et *invisible*, *faire* et *défaire*. Parfois, c’est un tout autre mot : *jour* et *nuit*, *commencer* et *finir*.',
            es: '*Monter* y *descendre* (subir y bajar), *allumer* y *éteindre* (encender y apagar), *plein* y *vide* (lleno y vacío): dos palabras de sentido contrario son *antonymes* (**antónimos**). Como los sinónimos, son de la misma clase.\n\nA veces un prefijo fabrica el antónimo: *heureux* y *malheureux*, *visible* e *invisible*, *faire* y *défaire*. A veces es una palabra totalmente distinta: *jour* y *nuit*, *commencer* y *finir*.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Un synonyme et un antonyme pour chaque mot, toujours de la même classe.',
            es: 'Un sinónimo y un antónimo para cada palabra, siempre de la misma clase.',
          },
          headers: [
            { fr: 'Mot', es: 'Palabra' },
            { fr: 'Synonyme', es: 'Sinónimo' },
            { fr: 'Antonyme', es: 'Antónimo' },
          ],
          rows: [
            ['calme', 'tranquille', 'agité'],
            ['fragile', 'délicat', 'solide'],
            ['commencer', 'débuter', 'finir'],
            ['monter', 'grimper', 'descendre'],
            ['la joie', 'la gaieté', 'la tristesse'],
            ['souvent', 'fréquemment', 'rarement'],
          ],
        },
        {
          kind: 'callout',
          tone: 'exemple',
          title: {
            fr: 'Un mot, deux antonymes',
            es: 'Una palabra, dos antónimos',
          },
          body: {
            fr: 'L’antonyme dépend du sens du mot dans la phrase. Un sac *léger* s’oppose à un sac *lourd*. Un repas *léger* s’oppose à un repas *copieux*.',
            es: 'El antónimo depende del sentido de la palabra en la frase. Un *sac léger* (un bolso liviano) se opone a un *sac lourd* (un bolso pesado). Un *repas léger* (una comida liviana) se opone a un *repas copieux* (una comida abundante).',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-antonyme-utile',
            kind: 'choice',
            prompt: {
              fr: 'Quel est l’antonyme de l’adjectif « utile » ?',
              es: '¿Cuál es el antónimo del adjetivo « utile »?',
            },
            options: [
              { id: 'inutile', text: 'inutile' },
              { id: 'utilite', text: 'l’utilité' },
              { id: 'pratique', text: 'pratique' },
              { id: 'utiliser', text: 'utiliser' },
            ],
            answer: 'inutile',
            hint: {
              fr: 'Cherche un adjectif, et pense aux préfixes qui donnent le sens contraire.',
              es: 'Busca un adjetivo y piensa en los prefijos que dan el sentido contrario.',
            },
            explanation: {
              fr: '« Inutile » est un adjectif de sens contraire. « Pratique » est un synonyme ; « l’utilité » est un nom et « utiliser » un verbe de la même famille.',
              es: '« Inutile » es un adjetivo de sentido contrario. « Pratique » es un sinónimo; « l’utilité » es un sustantivo y « utiliser » un verbo de la misma familia.',
            },
          },
        },
      ],
    },
    {
      id: 'plusieurs-sens',
      title: {
        fr: 'Un mot, plusieurs sens : le contexte décide',
        es: 'Una palabra, varios sentidos: el contexto decide',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: '« Passe-moi la carte. » Laquelle ? La carte du pays, la carte du restaurant, une carte à jouer ? Le mot *carte* a plusieurs sens : on parle de **polysémie**.\n\nLes mots qui l’entourent, le **contexte**, indiquent le bon sens. « Cherche sur la carte où coule ce fleuve » : ici, plus de doute.',
            es: '« Passe-moi la carte. » ¿Cuál? ¿El mapa del país, el menú del restaurante, una carta de la baraja? La palabra *carte* tiene varios sentidos: se habla de *polysémie* (**polisemia**).\n\nLas palabras que la rodean, el *contexte* (**contexto**), indican el sentido correcto. « Cherche sur la carte où coule ce fleuve »: aquí ya no hay duda, es el mapa.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Trouver le sens de « pièce » dans une phrase',
            es: 'Encontrar el sentido de « pièce » en una frase',
          },
          steps: [
            {
              text: {
                fr: 'La phrase : « Les comédiens saluent à la fin de la **pièce**. »',
                es: 'La frase: « Les comédiens saluent à la fin de la **pièce**. »',
              },
            },
            {
              text: {
                fr: 'Je connais plusieurs sens de *pièce* : une salle de la maison, un morceau de puzzle, une pièce de monnaie, une pièce de théâtre.',
                es: 'Conozco varios sentidos de *pièce*: un cuarto de la casa, una pieza de rompecabezas, una moneda, una obra de teatro.',
              },
            },
            {
              text: {
                fr: 'Je relève les indices autour du mot : *comédiens*, *saluent*, *à la fin*.',
                es: 'Busco las pistas alrededor de la palabra: *comédiens* (actores), *saluent* (saludan), *à la fin* (al final).',
              },
            },
            {
              text: {
                fr: 'J’essaie de remplacer : « à la fin du spectacle ». La phrase garde son sens : il s’agit de la **pièce de théâtre**.',
                es: 'Pruebo a reemplazar: « à la fin du spectacle ». La frase conserva su sentido: se trata de la **obra de teatro**.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Polysémie ou homonymes ?',
            es: '¿Polisemia u homónimos?',
          },
          body: {
            fr: '*Carte* est un seul mot qui a plusieurs sens. *Mer*, *mère* et *maire* sont trois mots différents qui se prononcent de la même façon : ce sont des **homonymes**. Le dictionnaire leur donne trois articles séparés.',
            es: '*Carte* es una sola palabra con varios sentidos. *Mer* (mar), *mère* (madre) y *maire* (alcalde) son tres palabras distintas que se pronuncian igual: son *homonymes* (**homónimos**). El diccionario les da tres artículos separados.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-vol',
            kind: 'choice',
            prompt: {
              fr: '« Le vol de Paris à Dakar dure environ six heures. » Que désigne le mot « vol » ?',
              es: '« Le vol de Paris à Dakar dure environ six heures. » ¿Qué designa la palabra « vol »?',
            },
            options: [
              {
                id: 'avion',
                text: { fr: 'un trajet en avion', es: 'un viaje en avión' },
              },
              {
                id: 'voleur',
                text: {
                  fr: 'le fait de prendre ce qui appartient à un autre',
                  es: 'el hecho de tomar lo que es de otro',
                },
              },
              {
                id: 'ailes',
                text: {
                  fr: 'un battement d’ailes',
                  es: 'un aleteo',
                },
              },
            ],
            answer: 'avion',
            hint: {
              fr: 'Quels mots de la phrase parlent d’un voyage ?',
              es: '¿Qué palabras de la frase hablan de un viaje?',
            },
            explanation: {
              fr: '« De Paris à Dakar » et « dure six heures » décrivent un trajet. Le contexte écarte le vol du voleur.',
              es: '« De Paris à Dakar » y « dure six heures » describen un trayecto. El contexto descarta el robo del ladrón.',
            },
          },
        },
      ],
    },
    {
      id: 'propre-et-figure',
      title: {
        fr: 'Reconnaître le sens propre et le sens figuré',
        es: 'Reconocer el sentido propio y el sentido figurado',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: '« Ce matin, Tomás dévore un livre. » Il ne le mange pas. Au **sens propre**, *dévorer* veut dire manger avec avidité : le lion dévore sa proie. Au **sens figuré**, le mot devient une image : Tomás lit vite et avec appétit, comme on mange quand on a très faim.',
            es: '« Ce matin, Tomás dévore un livre. » No se lo come. En *sens propre* (**sentido propio**), *dévorer* quiere decir comer con ansia: el león devora a su presa. En *sens figuré* (**sentido figurado**), la palabra se vuelve una imagen: Tomás lee rápido y con ganas, como se come cuando hay mucha hambre.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Le même mot au sens propre, puis au sens figuré.',
            es: 'La misma palabra en sentido propio y luego en sentido figurado.',
          },
          headers: [
            { fr: 'Sens propre', es: 'Sens propre (sentido propio)' },
            { fr: 'Sens figuré', es: 'Sens figuré (sentido figurado)' },
          ],
          rows: [
            ['Le chat **tombe** du mur.', 'La nuit **tombe**.'],
            [
              'Le feu **brûle** dans la cheminée.',
              'Je **brûle** d’impatience.',
            ],
            ['Le ballon **éclate**.', 'Elle **éclate** de rire.'],
            [
              'J’ai mal au **pied**.',
              'Nous campons au **pied** de la montagne.',
            ],
            [
              'Une **montagne** couverte de neige.',
              'Une **montagne** de vaisselle.',
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Chaque langue a ses images',
            es: 'Cada idioma tiene sus imágenes',
          },
          body: {
            fr: 'Les expressions imagées s’emploient au sens figuré. *Il pleut des cordes* : il pleut très fort. *Avoir un chat dans la gorge* : avoir la voix enrouée. *Donner sa langue au chat* : renoncer à deviner.\n\nCes images changent d’une langue à l’autre. En espagnol, quand il pleut très fort, on dit « llueve a cántaros » : il pleut à pleines cruches.',
            es: 'Las expresiones con imágenes se usan en sentido figurado. *Il pleut des cordes* (llueven cuerdas): llueve muy fuerte. *Avoir un chat dans la gorge* (tener un gato en la garganta): estar ronco. *Donner sa langue au chat* (dar la lengua al gato): rendirse ante una adivinanza.\n\nEsas imágenes cambian de un idioma a otro. En español, cuando llueve muy fuerte, se dice « llueve a cántaros ».',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-coeur-or',
            kind: 'truefalse',
            prompt: {
              fr: 'Dans « Samia a un cœur d’or », le mot « or » est employé au sens propre.',
              es: 'En « Samia a un cœur d’or », la palabra « or » (oro) se usa en sentido propio.',
            },
            answer: false,
            hint: {
              fr: 'Le cœur de Samia est-il vraiment en métal ?',
              es: '¿El corazón de Samia es de metal de verdad?',
            },
            explanation: {
              fr: 'Son cœur n’est pas en métal. « Un cœur d’or » est une image : Samia est très généreuse. C’est le sens figuré.',
              es: 'Su corazón no es de metal. « Un cœur d’or » es una imagen: Samia es muy generosa. Es el sentido figurado.',
            },
          },
        },
      ],
    },
    {
      id: 'registres',
      title: {
        fr: 'Choisir son registre : familier, courant, soutenu',
        es: 'Elegir el registro: familiar, corriente, culto',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: '« Elle est trop belle, ta bagnole ! » « Ta voiture est très belle. » « Votre automobile est splendide. » Les trois phrases disent la même chose, mais pas à la même personne.\n\nLa première se dit entre copains, la deuxième à peu près partout, la troisième dans un livre ou un discours. Ce choix s’appelle le **registre de langue**.',
            es: '« Elle est trop belle, ta bagnole ! » « Ta voiture est très belle. » « Votre automobile est splendide. » Las tres frases dicen lo mismo (tu carro es muy lindo), pero no a la misma persona.\n\nLa primera se dice entre amigos, la segunda casi en todas partes, la tercera en un libro o un discurso. Esa elección se llama *registre de langue* (**registro de lengua**).',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Trois registres pour dire la même chose.',
            es: 'Tres registros para decir lo mismo.',
          },
          headers: [
            { fr: 'Familier', es: 'Familier (familiar)' },
            { fr: 'Courant', es: 'Courant (corriente)' },
            { fr: 'Soutenu', es: 'Soutenu (culto)' },
          ],
          rows: [
            ['un bouquin', 'un livre', 'un ouvrage'],
            ['une bagnole', 'une voiture', 'une automobile'],
            ['une godasse', 'une chaussure', 'un soulier'],
            ['bosser', 'travailler', 'œuvrer'],
            ['la trouille', 'la peur', 'l’effroi'],
            ['se grouiller', 'se dépêcher', 'se hâter'],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Chaque registre a sa place',
            es: 'Cada registro tiene su lugar',
          },
          body: {
            fr: 'Le registre familier convient avec les amis et la famille. Le registre courant convient à l’école, dans un magasin et dans la plupart des textes. Le registre soutenu se rencontre dans les romans, les poèmes, les lettres officielles.\n\nDans un texte, garde le même registre du début à la fin.',
            es: 'El registro familiar va bien con los amigos y la familia. El registro corriente va bien en la escuela, en una tienda y en la mayoría de los textos. El registro culto aparece en las novelas, los poemas, las cartas oficiales.\n\nEn un texto, conserva el mismo registro de principio a fin.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-registres-ordre',
            kind: 'order',
            layout: 'ligne',
            prompt: {
              fr: 'Range ces trois mots du plus familier au plus soutenu.',
              es: 'Ordena estas tres palabras de la más familiar a la más culta.',
            },
            items: [
              { id: 'boulot', text: 'le boulot' },
              { id: 'travail', text: 'le travail' },
              { id: 'labeur', text: 'le labeur' },
            ],
            hint: {
              fr: 'Lequel dirais-tu à un copain ? Lequel lirais-tu plutôt dans un roman ancien ?',
              es: '¿Cuál le dirías a un amigo? ¿Cuál leerías más bien en una novela antigua?',
            },
            explanation: {
              fr: '« Le boulot » est familier, « le travail » courant, « le labeur » soutenu.',
              es: '« Le boulot » es familiar, « le travail » corriente, « le labeur » culto.',
            },
          },
        },
      ],
    },
    {
      id: 'dictionnaire',
      title: {
        fr: 'Lire un article de dictionnaire',
        es: 'Leer un artículo de diccionario',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le contexte ne suffit pas toujours. Le dictionnaire range les mots par ordre alphabétique et consacre à chacun un **article**. Tu y lis la classe du mot, puis ses sens numérotés, chacun avec un exemple.\n\nDes abréviations reviennent partout : *n. m.* (nom masculin), *n. f.* (nom féminin), *v.* (verbe), *adj.* (adjectif), *adv.* (adverbe), *fam.* (familier), *fig.* (sens figuré), *syn.* (synonyme), *contr.* (contraire).',
            es: 'El contexto no siempre basta. El diccionario ordena las palabras alfabéticamente y dedica a cada una un *article* (**artículo**). Ahí lees la clase de la palabra y luego sus sentidos numerados, cada uno con un ejemplo.\n\nHay abreviaturas que se repiten en todo diccionario francés: *n. m.* (sustantivo masculino), *n. f.* (sustantivo femenino), *v.* (verbo), *adj.* (adjetivo), *adv.* (adverbio), *fam.* (familiar), *fig.* (sentido figurado), *syn.* (sinónimo), *contr.* (contrario).',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'L’article « glace », ligne par ligne.',
            es: 'El artículo « glace », línea por línea.',
          },
          headers: [
            { fr: 'Dans l’article', es: 'En el artículo' },
            { fr: 'Ce que cela t’apprend', es: 'Lo que te enseña' },
          ],
          rows: [
            [
              'glace',
              {
                fr: 'l’entrée : le mot, avec son orthographe',
                es: 'la entrada: la palabra, con su ortografía',
              },
            ],
            [
              'n. f.',
              {
                fr: 'la classe et le genre : nom féminin',
                es: 'la clase y el género: sustantivo femenino',
              },
            ],
            [
              '1. Eau gelée, devenue solide. *La glace du lac a fondu.*',
              {
                fr: 'le premier sens, suivi d’un exemple',
                es: 'el primer sentido (hielo), seguido de un ejemplo',
              },
            ],
            [
              '2. Crème sucrée et glacée. *Une glace à la mangue.*',
              { fr: 'un deuxième sens', es: 'un segundo sentido (helado)' },
            ],
            [
              '3. Miroir. *Il se regarde dans la glace.*',
              { fr: 'un troisième sens', es: 'un tercer sentido (espejo)' },
            ],
            [
              '4. Vitre d’une voiture. *Baisse la glace, il fait chaud.*',
              {
                fr: 'un quatrième sens',
                es: 'un cuarto sentido (ventanilla)',
              },
            ],
            [
              'fig. *Rester de glace* : ne montrer aucune émotion.',
              {
                fr: 'un sens figuré, signalé par « fig. »',
                es: 'un sentido figurado, señalado con « fig. »',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'Chercher un mot',
            es: 'Buscar una palabra',
          },
          body: {
            fr: 'Cherche le mot sous sa forme de base : un verbe à l’infinitif (*nous allions* se cherche à *aller*), un nom au singulier (*chevaux* à *cheval*), un adjectif au masculin singulier (*belles* à *beau*).\n\nLis ensuite tous les sens, pas seulement le premier. Garde celui qui convient à ta phrase, puis vérifie en le mettant à la place du mot.',
            es: 'Busca la palabra en su forma de base: un verbo en infinitivo (*nous allions* se busca en *aller*), un sustantivo en singular (*chevaux* en *cheval*), un adjetivo en masculino singular (*belles* en *beau*).\n\nLuego lee todos los sentidos, no solo el primero. Quédate con el que conviene a tu frase y compruébalo poniéndolo en lugar de la palabra.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-glace',
            kind: 'choice',
            prompt: {
              fr: '« Baisse la glace, on étouffe dans cette voiture. » Quel sens de l’article convient ?',
              es: '« Baisse la glace, on étouffe dans cette voiture. » ¿Qué sentido del artículo conviene?',
            },
            options: [
              {
                id: 'sens-1',
                text: {
                  fr: 'sens 1 : eau gelée',
                  es: 'sentido 1: agua helada',
                },
              },
              {
                id: 'sens-2',
                text: {
                  fr: 'sens 2 : crème glacée',
                  es: 'sentido 2: helado',
                },
              },
              {
                id: 'sens-3',
                text: { fr: 'sens 3 : miroir', es: 'sentido 3: espejo' },
              },
              {
                id: 'sens-4',
                text: {
                  fr: 'sens 4 : vitre d’une voiture',
                  es: 'sentido 4: ventanilla de un carro',
                },
              },
            ],
            answer: 'sens-4',
            hint: {
              fr: 'Où se trouve la personne qui parle ? Que peut-on baisser à cet endroit ?',
              es: '¿Dónde está la persona que habla? ¿Qué se puede bajar en ese lugar?',
            },
            explanation: {
              fr: 'On est dans une voiture et il fait trop chaud : la glace que l’on baisse est la vitre.',
              es: 'Están en un carro y hace demasiado calor: la « glace » que se baja es la ventanilla.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Deux **synonymes** ont un sens proche, deux **antonymes** un sens contraire. Ils sont toujours de la même classe.',
      es: 'Dos **sinónimos** tienen un sentido cercano, dos **antónimos** un sentido contrario. Siempre son de la misma clase.',
    },
    {
      fr: 'Un mot peut avoir plusieurs sens : c’est la **polysémie**. Le **contexte** indique le bon.',
      es: 'Una palabra puede tener varios sentidos: es la **polisemia**. El **contexto** indica el correcto.',
    },
    {
      fr: 'Au **sens propre**, le mot dit la chose elle-même ; au **sens figuré**, il devient une image : *dévorer un livre*.',
      es: 'En **sentido propio**, la palabra dice la cosa misma; en **sentido figurado**, se vuelve una imagen: *dévorer un livre*.',
    },
    {
      fr: 'Le **registre** (familier, courant, soutenu) se choisit selon la personne à qui l’on parle ou écrit.',
      es: 'El **registro** (familiar, corriente, culto) se elige según la persona a quien se habla o se escribe.',
    },
    {
      fr: 'Dans le dictionnaire, je cherche la forme de base du mot et je lis tous les sens avant de choisir.',
      es: 'En el diccionario busco la forma de base de la palabra y leo todos los sentidos antes de elegir.',
    },
  ],
  terms: [
    {
      term: { fr: 'synonyme', es: 'synonyme (sinónimo)' },
      definition: {
        fr: 'Un mot de sens proche et de la même classe : calme, tranquille.',
        es: 'Una palabra de sentido cercano y de la misma clase: calme, tranquille.',
      },
    },
    {
      term: { fr: 'antonyme', es: 'antonyme (antónimo)' },
      definition: {
        fr: 'Un mot de sens contraire et de la même classe : monter, descendre.',
        es: 'Una palabra de sentido contrario y de la misma clase: monter, descendre.',
      },
    },
    {
      term: { fr: 'polysémie', es: 'polysémie (polisemia)' },
      definition: {
        fr: 'Le fait, pour un mot, d’avoir plusieurs sens.',
        es: 'El hecho de que una palabra tenga varios sentidos.',
      },
    },
    {
      term: { fr: 'contexte', es: 'contexte (contexto)' },
      definition: {
        fr: 'Les mots et les phrases qui entourent un mot et aident à le comprendre.',
        es: 'Las palabras y las frases que rodean una palabra y ayudan a entenderla.',
      },
    },
    {
      term: { fr: 'sens figuré', es: 'sens figuré (sentido figurado)' },
      definition: {
        fr: 'Un sens en image, différent du sens propre : « dévorer un livre ».',
        es: 'Un sentido en imagen, distinto del sentido propio: « dévorer un livre ».',
      },
    },
    {
      term: {
        fr: 'registre de langue',
        es: 'registre de langue (registro de lengua)',
      },
      definition: {
        fr: 'La façon de parler ou d’écrire selon la situation : familier, courant ou soutenu.',
        es: 'La manera de hablar o de escribir según la situación: familiar, corriente o culto.',
      },
    },
    {
      term: { fr: 'homonymes', es: 'homonymes (homónimos)' },
      definition: {
        fr: 'Des mots différents qui se prononcent de la même façon : mer, mère, maire.',
        es: 'Palabras distintas que se pronuncian igual: mer, mère, maire.',
      },
    },
  ],
  practice: [
    {
      id: 'synonymes-content',
      kind: 'multi',
      prompt: {
        fr: 'Quels mots sont des synonymes de l’adjectif « content » ?',
        es: '¿Qué palabras son sinónimos del adjetivo « content » (contento)?',
      },
      options: [
        { id: 'joyeux', text: 'joyeux' },
        { id: 'triste', text: 'triste' },
        { id: 'ravi', text: 'ravi' },
        { id: 'contentement', text: 'le contentement' },
        { id: 'heureux', text: 'heureux' },
      ],
      answers: ['joyeux', 'ravi', 'heureux'],
      hint: {
        fr: 'Garde les adjectifs de sens proche. Écarte le contraire et le nom.',
        es: 'Quédate con los adjetivos de sentido cercano. Descarta el contrario y el sustantivo.',
      },
      explanation: {
        fr: '« Joyeux », « ravi » et « heureux » sont des adjectifs de sens proche. « Triste » est un antonyme. « Le contentement » est un nom de la même famille.',
        es: '« Joyeux », « ravi » y « heureux » son adjetivos de sentido cercano. « Triste » es un antónimo. « Le contentement » es un sustantivo de la misma familia.',
      },
    },
    {
      id: 'antonyme-allumer',
      kind: 'choice',
      prompt: {
        fr: 'Quel est l’antonyme du verbe « allumer » ?',
        es: '¿Cuál es el antónimo del verbo « allumer » (encender)?',
      },
      options: [
        { id: 'eteindre', text: 'éteindre' },
        { id: 'eclairer', text: 'éclairer' },
        { id: 'lumiere', text: 'la lumière' },
        { id: 'rallumer', text: 'rallumer' },
      ],
      answer: 'eteindre',
      hint: {
        fr: 'Que fais-tu à la lampe avant de dormir ?',
        es: '¿Qué le haces a la lámpara antes de dormir?',
      },
      explanation: {
        fr: '« Éteindre » est le verbe de sens contraire. « Éclairer » a un sens proche et « rallumer » veut dire allumer de nouveau.',
        es: '« Éteindre » (apagar) es el verbo de sentido contrario. « Éclairer » tiene un sentido cercano y « rallumer » quiere decir encender de nuevo.',
      },
    },
    {
      id: 'classe-rapidement',
      kind: 'choice',
      prompt: {
        fr: '« Elle range rapidement ses affaires. » Par quel mot peux-tu remplacer « rapidement » ?',
        es: '« Elle range rapidement ses affaires. » ¿Con qué palabra puedes reemplazar « rapidement »?',
      },
      options: [
        { id: 'vite', text: 'vite' },
        { id: 'rapide', text: 'rapide' },
        { id: 'vitesse', text: 'la vitesse' },
        { id: 'lentement', text: 'lentement' },
      ],
      answer: 'vite',
      hint: {
        fr: '« Rapidement » est un adverbe : il dit comment elle range. Cherche un autre adverbe.',
        es: '« Rapidement » es un adverbio: dice cómo ordena. Busca otro adverbio.',
      },
      explanation: {
        fr: '« Vite » est un adverbe de sens proche. « Rapide » est un adjectif, « la vitesse » un nom, et « lentement » dit le contraire.',
        es: '« Vite » es un adverbio de sentido cercano. « Rapide » es un adjetivo, « la vitesse » un sustantivo, y « lentement » dice lo contrario.',
      },
    },
    {
      id: 'antonyme-obeir',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris l’antonyme du verbe « obéir » à l’aide d’un préfixe.',
        es: 'Escribe el antónimo del verbo « obéir » (obedecer) con ayuda de un prefijo.',
      },
      answers: ['désobéir'],
      hint: {
        fr: 'Le préfixe dé- prend une autre forme devant une voyelle.',
        es: 'El prefijo dé- toma otra forma delante de una vocal.',
      },
      explanation: {
        fr: 'Devant la voyelle o, on écrit dés- : désobéir.',
        es: 'Delante de la vocal o se escribe dés-: désobéir.',
      },
    },
    {
      id: 'contexte-lit',
      kind: 'choice',
      prompt: {
        fr: '« Après trois jours de pluie, le fleuve sort de son lit. » Que désigne le mot « lit » ?',
        es: '« Après trois jours de pluie, le fleuve sort de son lit. » ¿Qué designa la palabra « lit »?',
      },
      options: [
        {
          id: 'creux',
          text: {
            fr: 'le creux où coule le fleuve',
            es: 'el cauce por donde corre el río',
          },
        },
        {
          id: 'meuble',
          text: {
            fr: 'le meuble où l’on dort',
            es: 'el mueble donde se duerme',
          },
        },
        {
          id: 'source',
          text: {
            fr: 'l’endroit où naît le fleuve',
            es: 'el lugar donde nace el río',
          },
        },
      ],
      answer: 'creux',
      hint: {
        fr: 'Que fait un fleuve quand il a trop plu ?',
        es: '¿Qué hace un río cuando ha llovido demasiado?',
      },
      explanation: {
        fr: 'Après de fortes pluies, le fleuve déborde : il quitte le creux où il coule d’habitude. C’est le lit du fleuve.',
        es: 'Después de lluvias fuertes, el río se desborda: sale del cauce por donde corre normalmente. Es « le lit du fleuve ».',
      },
    },
    {
      id: 'propre-ou-figure',
      kind: 'classify',
      prompt: {
        fr: 'Dans chaque phrase, le mot important est-il au sens propre ou au sens figuré ?',
        es: 'En cada frase, ¿la palabra importante está en sentido propio o en sentido figurado?',
      },
      categories: [
        { id: 'propre', label: { fr: 'Sens propre', es: 'Sentido propio' } },
        { id: 'figure', label: { fr: 'Sens figuré', es: 'Sentido figurado' } },
      ],
      items: [
        {
          id: 'lion',
          text: 'Le lion dévore une gazelle.',
          category: 'propre',
        },
        {
          id: 'bd',
          text: 'Noé dévore sa bande dessinée.',
          category: 'figure',
        },
        { id: 'cordes', text: 'Il pleut des cordes.', category: 'figure' },
        {
          id: 'puits',
          text: 'La corde du puits est usée.',
          category: 'propre',
        },
        {
          id: 'tete',
          text: 'Elle a la tête dans les nuages.',
          category: 'figure',
        },
        {
          id: 'avion',
          text: 'L’avion traverse les nuages.',
          category: 'propre',
        },
      ],
      hint: {
        fr: 'Demande-toi si la chose se passe vraiment comme le dit la phrase.',
        es: 'Pregúntate si la cosa pasa de verdad como lo dice la frase.',
      },
      explanation: {
        fr: 'Le lion mange vraiment, la corde existe, l’avion passe vraiment dans les nuages : sens propre. Noé lit, il pleut de l’eau, elle rêve : ce sont des images.',
        es: 'El león come de verdad, la cuerda existe, el avión pasa de verdad por las nubes: sentido propio. Noé lee, llueve agua, ella sueña despierta: son imágenes.',
      },
    },
    {
      id: 'expressions-imagees',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque expression à ce qu’elle veut dire.',
        es: 'Une cada expresión con lo que quiere decir.',
      },
      pairs: [
        {
          id: 'gorge',
          left: 'avoir un chat dans la gorge',
          right: { fr: 'avoir la voix enrouée', es: 'estar ronco' },
        },
        {
          id: 'pommes',
          left: 'tomber dans les pommes',
          right: { fr: 's’évanouir', es: 'desmayarse' },
        },
        {
          id: 'langue',
          left: 'donner sa langue au chat',
          right: {
            fr: 'renoncer à deviner',
            es: 'rendirse ante una adivinanza',
          },
        },
        {
          id: 'nuages',
          left: 'avoir la tête dans les nuages',
          right: { fr: 'être distrait', es: 'estar distraído' },
        },
      ],
      hint: {
        fr: 'Imagine la scène au sens propre, puis cherche ce qu’elle peut vouloir dire en image.',
        es: 'Imagina la escena en sentido propio y luego busca lo que puede querer decir como imagen.',
      },
      explanation: {
        fr: 'Aucune ne se comprend mot à mot : ce sont des expressions au sens figuré.',
        es: 'Ninguna se entiende palabra por palabra: son expresiones en sentido figurado.',
      },
    },
    {
      id: 'registres-ordre',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: 'Range ces verbes du plus familier au plus soutenu.',
        es: 'Ordena estos verbos del más familiar al más culto.',
      },
      items: [
        { id: 'grouiller', text: 'se grouiller' },
        { id: 'depecher', text: 'se dépêcher' },
        { id: 'hater', text: 'se hâter' },
      ],
      hint: {
        fr: 'Lequel entends-tu dans la cour, lequel dans un vieux conte ?',
        es: '¿Cuál oyes entre amigos y cuál en un cuento antiguo?',
      },
      explanation: {
        fr: '« Se grouiller » est familier, « se dépêcher » courant, « se hâter » soutenu.',
        es: '« Se grouiller » es familiar, « se dépêcher » corriente, « se hâter » culto.',
      },
    },
    {
      id: 'registre-lettre',
      kind: 'cloze',
      prompt: {
        fr: 'Complète cette lettre à la directrice d’une bibliothèque avec les mots du bon registre.',
        es: 'Completa esta carta a la directora de una biblioteca con las palabras del registro adecuado.',
      },
      text: 'Madame la Directrice, notre classe souhaite {1} à la bibliothèque du quartier. Nous avons lu tous les {2} de notre étagère et nous aimerions en {3} d’autres.',
      gaps: [
        {
          id: '1',
          options: ['se pointer', 'se rendre', 'débarquer'],
          answer: 1,
        },
        { id: '2', options: ['bouquins', 'livres'], answer: 1 },
        { id: '3', options: ['emprunter', 'piquer', 'choper'], answer: 0 },
      ],
      hint: {
        fr: 'On écrit à une adulte que l’on ne connaît pas : écarte les mots familiers.',
        es: 'Se le escribe a una adulta desconocida: descarta las palabras familiares.',
      },
      explanation: {
        fr: '« Se rendre », « livres » et « emprunter » sont du registre courant. Les autres mots sont familiers : ils ne conviennent pas dans une lettre à une directrice.',
        es: '« Se rendre », « livres » y « emprunter » son del registro corriente. Las otras palabras son familiares: no convienen en una carta a una directora.',
      },
    },
    {
      id: 'abreviation-adj',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Dans un article de dictionnaire, que veut dire l’abréviation « adj. » ? Écris le mot entier.',
        es: 'En un artículo de diccionario, ¿qué quiere decir la abreviatura « adj. »? Escribe la palabra entera.',
      },
      answers: ['adjectif', 'un adjectif', 'adjetivo', 'un adjetivo'],
      hint: {
        fr: 'C’est une classe de mots, comme « grand » ou « rouge ».',
        es: 'Es una clase de palabras, como « grand » o « rouge ».',
      },
      explanation: {
        fr: '« adj. » est l’abréviation d’« adjectif ». Elle suit le mot et donne sa classe.',
        es: '« adj. » es la abreviatura de « adjectif » (adjetivo). Va después de la palabra y da su clase.',
      },
    },
    {
      id: 'recrire-registre',
      kind: 'choice',
      prompt: {
        fr: 'Yuna a écrit à sa grand-mère : « J’ai trop aimé le bouquin que tu m’as filé. » Quelle phrase dit la même chose au registre courant ?',
        es: 'Yuna le escribió a su abuela: « J’ai trop aimé le bouquin que tu m’as filé. » ¿Qué frase dice lo mismo en registro corriente?',
      },
      options: [
        {
          id: 'courant',
          text: 'J’ai beaucoup aimé le livre que tu m’as donné.',
        },
        {
          id: 'familier',
          text: 'J’ai trop aimé le livre que tu m’as filé.',
        },
        {
          id: 'soutenu',
          text: 'J’ai fort apprécié l’ouvrage que vous m’offrîtes.',
        },
        {
          id: 'autre',
          text: 'Je n’ai pas aimé le bouquin.',
        },
      ],
      answer: 'courant',
      hint: {
        fr: 'Repère les trois mots familiers de la phrase de Yuna et remplace-les tous.',
        es: 'Localiza las tres palabras familiares de la frase de Yuna y reemplázalas todas.',
      },
      explanation: {
        fr: '« Trop » pour « beaucoup », « bouquin » et « filé » sont familiers. La première phrase les remplace tous les trois sans changer le sens ni passer au « vous ».',
        es: '« Trop » en lugar de « beaucoup », « bouquin » y « filé » son familiares. La primera frase reemplaza las tres sin cambiar el sentido ni pasar al « vous ».',
      },
    },
    {
      id: 'dictionnaire-niche',
      kind: 'choice',
      prompt: {
        fr: 'Idriss lit : « Le quetzal niche dans un tronc mort. » Le dictionnaire propose deux articles. Lequel convient ?',
        es: 'Idriss lee: « Le quetzal niche dans un tronc mort. » El diccionario propone dos artículos. ¿Cuál conviene?',
      },
      options: [
        {
          id: 'verbe',
          text: {
            fr: 'nicher, v. : faire son nid',
            es: 'nicher, v. : faire son nid (hacer su nido)',
          },
        },
        {
          id: 'nom',
          text: {
            fr: 'niche, n. f. : petit abri pour un chien',
            es: 'niche, n. f. : petit abri pour un chien (casita de perro)',
          },
        },
        {
          id: 'deux',
          text: { fr: 'les deux', es: 'los dos' },
        },
      ],
      answer: 'verbe',
      hint: {
        fr: 'Après le sujet « le quetzal », quelle classe de mot attends-tu ?',
        es: 'Después del sujeto « le quetzal », ¿qué clase de palabra esperas?',
      },
      explanation: {
        fr: 'Après le sujet, on attend un verbe : « niche » est ici le verbe « nicher », conjugué. Le quetzal fait son nid dans un tronc.',
        es: 'Después del sujeto se espera un verbo: « niche » es aquí el verbo « nicher », conjugado. El quetzal hace su nido en un tronco.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-synonyme-debuter',
      kind: 'choice',
      prompt: {
        fr: 'Quel mot est un synonyme du verbe « débuter » ?',
        es: '¿Qué palabra es un sinónimo del verbo « débuter »?',
      },
      options: [
        { id: 'commencer', text: 'commencer' },
        { id: 'debut', text: 'le début' },
        { id: 'finir', text: 'finir' },
        { id: 'debutant', text: 'débutant' },
      ],
      answer: 'commencer',
      explanation: {
        fr: '« Commencer » est un verbe de sens proche. « Le début » et « débutant » sont de la même famille mais d’une autre classe ; « finir » est l’antonyme.',
        es: '« Commencer » es un verbo de sentido cercano. « Le début » y « débutant » son de la misma familia pero de otra clase; « finir » es el antónimo.',
      },
    },
    {
      id: 'quiz-impatient',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris l’antonyme de l’adjectif « patient » à l’aide d’un préfixe.',
        es: 'Escribe el antónimo del adjetivo « patient » con ayuda de un prefijo.',
      },
      answers: ['impatient'],
      explanation: {
        fr: 'Devant un p, le préfixe in- s’écrit im- : impatient.',
        es: 'Delante de una p, el prefijo in- se escribe im-: impatient.',
      },
    },
    {
      id: 'quiz-souris',
      kind: 'choice',
      prompt: {
        fr: '« La souris ne répond plus : je ne peux plus cliquer. » De quelle souris s’agit-il ?',
        es: '« La souris ne répond plus : je ne peux plus cliquer. » ¿De qué « souris » se trata?',
      },
      options: [
        {
          id: 'appareil',
          text: {
            fr: 'le petit appareil qui commande l’ordinateur',
            es: 'el aparato pequeño que maneja la computadora',
          },
        },
        {
          id: 'rongeur',
          text: { fr: 'le petit rongeur', es: 'el pequeño roedor' },
        },
        {
          id: 'jouet',
          text: { fr: 'un jouet pour chat', es: 'un juguete para gatos' },
        },
      ],
      answer: 'appareil',
      explanation: {
        fr: 'Le verbe « cliquer » donne le contexte : on parle de la souris de l’ordinateur.',
        es: 'El verbo « cliquer » (hacer clic) da el contexto: se habla del ratón de la computadora.',
      },
    },
    {
      id: 'quiz-tomber',
      kind: 'multi',
      prompt: {
        fr: 'Dans quelles phrases le verbe « tomber » est-il employé au sens figuré ?',
        es: '¿En qué frases el verbo « tomber » (caer) se usa en sentido figurado?',
      },
      options: [
        { id: 'nuit', text: 'La nuit tombe sur le village.' },
        { id: 'verre', text: 'Le verre tombe de la table.' },
        { id: 'sommeil', text: 'Je tombe de sommeil.' },
        { id: 'mangues', text: 'Les mangues mûres tombent de l’arbre.' },
      ],
      answers: ['nuit', 'sommeil'],
      explanation: {
        fr: 'Le verre et les mangues tombent vraiment : sens propre. La nuit ne tombe de nulle part, et « tomber de sommeil » veut dire avoir très sommeil : sens figuré.',
        es: 'El vaso y los mangos caen de verdad: sentido propio. La noche no cae de ningún lado, y « tomber de sommeil » quiere decir tener mucho sueño: sentido figurado.',
      },
    },
    {
      id: 'quiz-registre-phrase',
      kind: 'choice',
      prompt: {
        fr: '« Grouille-toi, on va louper le bus ! » À quel registre appartient cette phrase ?',
        es: '« Grouille-toi, on va louper le bus ! » ¿A qué registro pertenece esta frase?',
      },
      options: [
        { id: 'familier', text: { fr: 'familier', es: 'familiar' } },
        { id: 'courant', text: { fr: 'courant', es: 'corriente' } },
        { id: 'soutenu', text: { fr: 'soutenu', es: 'culto' } },
      ],
      answer: 'familier',
      explanation: {
        fr: '« Se grouiller » et « louper » sont familiers. Au registre courant : « Dépêche-toi, nous allons manquer le bus. »',
        es: '« Se grouiller » y « louper » son familiares. En registro corriente: « Dépêche-toi, nous allons manquer le bus. »',
      },
    },
    {
      id: 'quiz-fatigue',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis le mot qui convient à chaque registre.',
        es: 'Elige la palabra que conviene a cada registro.',
      },
      text: {
        fr: 'Registre familier : « Je suis {1}. » Registre courant : « Je suis fatigué. » Registre soutenu : « Je suis {2}. »',
        es: 'Registro familiar: « Je suis {1}. » Registro corriente: « Je suis fatigué. » Registro culto: « Je suis {2}. »',
      },
      gaps: [
        { id: '1', options: ['las', 'crevé', 'reposé'], answer: 1 },
        { id: '2', options: ['crevé', 'naze', 'las'], answer: 2 },
      ],
      explanation: {
        fr: '« Crevé » est familier, « las » soutenu. « Reposé » dit le contraire.',
        es: '« Crevé » es familiar, « las » culto. « Reposé » dice lo contrario.',
      },
    },
    {
      id: 'quiz-chevaux',
      kind: 'choice',
      prompt: {
        fr: 'Sous quelle forme trouves-tu « chevaux » dans le dictionnaire ?',
        es: '¿Con qué forma encuentras « chevaux » en el diccionario?',
      },
      options: [
        { id: 'cheval', text: 'cheval' },
        { id: 'chevaux', text: 'chevaux' },
        { id: 'chevals', text: 'chevals' },
        { id: 'chevalier', text: 'chevalier' },
      ],
      answer: 'cheval',
      explanation: {
        fr: 'Le dictionnaire donne les noms au singulier : « chevaux » se cherche à « cheval ».',
        es: 'El diccionario da los sustantivos en singular: « chevaux » se busca en « cheval ».',
      },
    },
    {
      id: 'quiz-mer-mere',
      kind: 'truefalse',
      prompt: {
        fr: '« Mer » et « mère » sont deux sens d’un même mot.',
        es: '« Mer » y « mère » son dos sentidos de una misma palabra.',
      },
      answer: false,
      explanation: {
        fr: 'Ce sont deux mots différents, écrits autrement, qui se prononcent de la même façon : des homonymes.',
        es: 'Son dos palabras distintas, escritas de otra manera, que se pronuncian igual: homónimos.',
      },
    },
  ],
  flashcards: [
    {
      id: 'synonyme',
      front: {
        fr: 'Qu’est-ce qu’un synonyme ?',
        es: '¿Qué es un sinónimo?',
      },
      back: {
        fr: 'Un mot de sens proche et de la même classe : calme, tranquille.',
        es: 'Una palabra de sentido cercano y de la misma clase: calme, tranquille.',
      },
    },
    {
      id: 'antonyme',
      front: {
        fr: 'Qu’est-ce qu’un antonyme ?',
        es: '¿Qué es un antónimo?',
      },
      back: {
        fr: 'Un mot de sens contraire et de la même classe : monter, descendre.',
        es: 'Una palabra de sentido contrario y de la misma clase: monter, descendre.',
      },
    },
    {
      id: 'contexte',
      front: {
        fr: 'Un mot a plusieurs sens. Comment trouver le bon ?',
        es: 'Una palabra tiene varios sentidos. ¿Cómo encontrar el correcto?',
      },
      back: {
        fr: 'Je regarde le contexte : les mots qui l’entourent.',
        es: 'Miro el contexto: las palabras que la rodean.',
      },
    },
    {
      id: 'sens-figure',
      front: {
        fr: 'Donne un exemple de sens figuré.',
        es: 'Da un ejemplo de sentido figurado.',
      },
      back: {
        fr: '« Dévorer un livre » : le lire vite et avec plaisir.',
        es: '« Dévorer un livre »: leerlo rápido y con gusto.',
      },
    },
    {
      id: 'trois-registres',
      front: {
        fr: 'Quels sont les trois registres de langue ?',
        es: '¿Cuáles son los tres registros de lengua?',
      },
      back: {
        fr: 'Familier, courant, soutenu : bouquin, livre, ouvrage.',
        es: 'Familiar, corriente, culto: bouquin, livre, ouvrage.',
      },
    },
    {
      id: 'verbe-dictionnaire',
      front: {
        fr: 'Sous quelle forme cherche-t-on un verbe dans le dictionnaire ?',
        es: '¿Con qué forma se busca un verbo en el diccionario?',
      },
      back: {
        fr: 'À l’infinitif : « nous allions » se cherche à « aller ».',
        es: 'En infinitivo: « nous allions » se busca en « aller ».',
      },
    },
    {
      id: 'homonymes',
      front: {
        fr: 'Mer, mère, maire : comment appelle-t-on ces mots ?',
        es: 'Mer, mère, maire: ¿cómo se llaman estas palabras?',
      },
      back: {
        fr: 'Des homonymes : ils se prononcent pareil, mais ce sont des mots différents.',
        es: 'Homónimos: se pronuncian igual, pero son palabras distintas.',
      },
    },
  ],
}
