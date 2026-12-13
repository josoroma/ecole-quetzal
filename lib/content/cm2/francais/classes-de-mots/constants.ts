import type { Lesson } from '@/lib/content/schema'

export const CM2_FRANCAIS_CLASSES_DE_MOTS: Lesson = {
  slug: 'classes-de-mots',
  title: {
    fr: 'Reconnaître les classes de mots',
    es: 'Reconocer las clases de palabras',
  },
  summary: {
    fr: 'Nom, verbe, adjectif, préposition : chaque mot appartient à une classe. Tu vas apprendre les tests qui permettent de la trouver sans deviner.',
    es: 'Sustantivo, verbo, adjetivo, preposición: cada palabra pertenece a una clase. Vas a aprender las pruebas que permiten encontrarla sin adivinar.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais reconnaître un nom, un déterminant et un adjectif.',
      es: 'Sé reconocer un sustantivo, un determinante y un adjetivo.',
    },
    {
      fr: 'Je sais trouver le verbe conjugué et le pronom qui remplace un groupe de mots.',
      es: 'Sé encontrar el verbo conjugado y el pronombre que reemplaza a un grupo de palabras.',
    },
    {
      fr: 'Je sais reconnaître un adverbe, une préposition et une conjonction.',
      es: 'Sé reconocer un adverbio, una preposición y una conjunción.',
    },
    {
      fr: 'Je sais vérifier la classe d’un mot avec un test : remplacer, supprimer ou déplacer.',
      es: 'Sé comprobar la clase de una palabra con una prueba: reemplazar, suprimir o desplazar.',
    },
  ],
  programme: ['francais-cycle3-2025'],
  sections: [
    {
      id: 'huit-classes',
      title: {
        fr: 'Chaque mot a sa classe',
        es: 'Cada palabra tiene su clase',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dans une équipe de football, chaque joueur a un poste : gardien, défenseur, attaquant. Dans une phrase, chaque mot a aussi sa catégorie. On l’appelle sa **classe**, ou sa nature.\n\nTu vas travailler avec huit classes. Cinq regroupent des mots qui changent de forme : le nom, le déterminant, l’adjectif, le verbe et le pronom. Trois regroupent des mots **invariables**, qui s’écrivent toujours de la même façon : l’adverbe, la préposition et la conjonction.',
            es: 'En un equipo de fútbol, cada jugador tiene un puesto: portero, defensa, delantero. En una oración, cada palabra tiene también su categoría. En francés se llama su *classe* (**clase de palabra**) o su *nature*.\n\nVas a trabajar con ocho clases. Cinco reúnen palabras que cambian de forma: el *nom* (sustantivo), el *déterminant* (determinante), el *adjectif* (adjetivo), el *verbe* (verbo) y el *pronom* (pronombre). Tres reúnen palabras **invariables**, que se escriben siempre igual: el *adverbe* (adverbio), la *préposition* (preposición) y la *conjonction* (conjunción).',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Une phrase, mot par mot',
            es: 'Una oración, palabra por palabra',
          },
          visual: {
            kind: 'sentence',
            parts: [
              { text: 'Mon', tag: 'determinant' },
              { text: 'petit', tag: 'adjectif' },
              { text: 'frère', tag: 'nom' },
              { text: 'range', tag: 'verbe' },
              { text: 'souvent', tag: 'adverbe' },
              { text: 'ses', tag: 'determinant' },
              { text: 'livres', tag: 'nom' },
              { text: 'dans', tag: 'preposition' },
              { text: 'une', tag: 'determinant' },
              { text: 'boîte.', tag: 'nom' },
            ],
          },
          caption: {
            fr: 'Mets la phrase au pluriel : « Mes petits frères rangent souvent leurs livres dans des boîtes. » Seuls « souvent » et « dans » n’ont pas changé.',
            es: 'Pon la oración en plural: « Mes petits frères rangent souvent leurs livres dans des boîtes. » Solo « souvent » y « dans » no cambiaron.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les huit classes de mots',
            es: 'Las ocho clases de palabras',
          },
          headers: [
            { fr: 'Classe', es: 'Clase' },
            { fr: 'Exemples', es: 'Ejemplos' },
            { fr: 'Ce que fait le mot', es: 'Lo que hace la palabra' },
          ],
          rows: [
            [
              { fr: 'nom', es: 'nom (sustantivo)' },
              'frère, rivière, Lina, courage',
              {
                fr: 'Il nomme une personne, un animal, une chose ou une idée.',
                es: 'Nombra a una persona, un animal, una cosa o una idea.',
              },
            ],
            [
              { fr: 'déterminant', es: 'déterminant (determinante)' },
              'le, une, ces, mon, quelques',
              {
                fr: 'Il se place devant le nom et annonce son genre et son nombre.',
                es: 'Va delante del sustantivo y anuncia su género y su número.',
              },
            ],
            [
              { fr: 'adjectif', es: 'adjectif (adjetivo)' },
              'petit, rouge, joyeux',
              {
                fr: 'Il dit comment est le nom.',
                es: 'Dice cómo es el sustantivo.',
              },
            ],
            [
              { fr: 'verbe', es: 'verbe (verbo)' },
              'range, finit, sera',
              {
                fr: 'Il dit ce que l’on fait ou ce que l’on est. Il se conjugue.',
                es: 'Dice lo que alguien hace o lo que es. Se conjuga.',
              },
            ],
            [
              { fr: 'pronom', es: 'pronom (pronombre)' },
              'il, elle, nous, le, lui',
              {
                fr: 'Il remplace un nom ou un groupe de mots.',
                es: 'Reemplaza a un sustantivo o a un grupo de palabras.',
              },
            ],
            [
              { fr: 'adverbe', es: 'adverbe (adverbio)' },
              'souvent, vite, très, ici',
              {
                fr: 'Il précise un verbe, un adjectif ou un autre adverbe.',
                es: 'Precisa un verbo, un adjetivo u otro adverbio.',
              },
            ],
            [
              { fr: 'préposition', es: 'préposition (preposición)' },
              'à, de, dans, sur, avec',
              {
                fr: 'Elle introduit un groupe de mots.',
                es: 'Introduce un grupo de palabras.',
              },
            ],
            [
              { fr: 'conjonction', es: 'conjonction (conjunción)' },
              'et, ou, mais, quand, parce que',
              {
                fr: 'Elle relie deux mots ou deux parties de phrase.',
                es: 'Une dos palabras o dos partes de la oración.',
              },
            ],
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-invariable',
            kind: 'choice',
            prompt: {
              fr: 'Lequel de ces mots s’écrit toujours de la même façon ?',
              es: '¿Cuál de estas palabras se escribe siempre igual?',
            },
            options: [
              { id: 'a', text: 'souvent' },
              { id: 'b', text: 'cheval' },
              { id: 'c', text: 'grand' },
              { id: 'd', text: 'chanter' },
            ],
            answer: 'a',
            hint: {
              fr: 'Essaie de mettre chaque mot au pluriel ou de le conjuguer.',
              es: 'Intenta poner cada palabra en plural o conjugarla.',
            },
            explanation: {
              fr: '« souvent » est un adverbe : il ne change jamais. Les trois autres changent : « chevaux », « grande », « nous chantons ».',
              es: '« souvent » es un adverbio: no cambia nunca. Las otras tres cambian: « chevaux », « grande », « nous chantons ».',
            },
          },
        },
      ],
    },
    {
      id: 'nom-determinant-adjectif',
      title: {
        fr: 'Le nom, son déterminant et son adjectif',
        es: 'El sustantivo, su determinante y su adjetivo',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Au marché, tu lis sur une ardoise : « des mangues mûres ». Ces trois mots appartiennent à trois classes différentes.\n\n« mangues » est un **nom** : il nomme ce que l’on vend. « des » est un **déterminant** : il se place devant le nom et indique qu’il y en a plusieurs. « mûres » est un **adjectif** : il dit comment sont les mangues.',
            es: 'En el mercado lees en una pizarra: « des mangues mûres ». Esas tres palabras pertenecen a tres clases distintas.\n\n« mangues » es un **sustantivo**: nombra lo que se vende. « des » es un **determinante**: va delante del sustantivo e indica que hay varios. « mûres » es un **adjetivo**: dice cómo son los mangos.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: '**Le nom** : tu peux placer « un », « une » ou « des » devant lui. « un marché », « une ardoise », « des mangues ».',
              es: '**El sustantivo**: puedes poner « un », « une » o « des » delante de él. « un marché », « une ardoise », « des mangues ».',
            },
            {
              fr: '**Le déterminant** : tu peux le remplacer par un autre déterminant. « des mangues », « les mangues », « ces mangues », « mes mangues ».',
              es: '**El determinante**: puedes reemplazarlo por otro determinante. « des mangues », « les mangues », « ces mangues », « mes mangues ».',
            },
            {
              fr: '**L’adjectif** : dans le groupe, tu peux le supprimer. « des mangues mûres » devient « des mangues ». Il s’accorde avec le nom : « une mangue mûre ».',
              es: '**El adjetivo**: dentro del grupo, puedes suprimirlo. « des mangues mûres » se vuelve « des mangues ». Concuerda con el sustantivo: « une mangue mûre ».',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Si tu parles espagnol',
            es: 'Comparado con el español',
          },
          body: {
            fr: 'Un nom n’a pas toujours le même genre dans les deux langues. « la mer » est féminin et « el mar » masculin. « le lait » est masculin et « la leche » féminin. En français, regarde le déterminant pour connaître le genre.',
            es: 'Un sustantivo no siempre tiene el mismo género en los dos idiomas. « la mer » es femenino y « el mar » masculino. « le lait » es masculino y « la leche » femenino. En francés, mira el determinante para saber el género.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Étiquette les noms, les déterminants et les adjectifs',
            es: 'Etiqueta los sustantivos, los determinantes y los adjetivos',
          },
          lab: {
            id: 'tagger',
            mode: 'classes',
            tags: ['determinant', 'nom', 'adjectif'],
            sentences: [
              {
                tokens: [
                  { text: 'La', tag: 'determinant' },
                  { text: 'jeune', tag: 'adjectif' },
                  { text: 'voisine', tag: 'nom' },
                  { text: 'arrose' },
                  { text: 'ses', tag: 'determinant' },
                  { text: 'tomates', tag: 'nom' },
                  { text: 'rouges.', tag: 'adjectif' },
                ],
              },
              {
                tokens: [
                  { text: 'Un', tag: 'determinant' },
                  { text: 'vent', tag: 'nom' },
                  { text: 'froid', tag: 'adjectif' },
                  { text: 'secoue' },
                  { text: 'les', tag: 'determinant' },
                  { text: 'grandes', tag: 'adjectif' },
                  { text: 'branches.', tag: 'nom' },
                ],
              },
              {
                tokens: [
                  { text: 'Cette', tag: 'determinant' },
                  { text: 'vieille', tag: 'adjectif' },
                  { text: 'barque', tag: 'nom' },
                  { text: 'traverse' },
                  { text: 'la', tag: 'determinant' },
                  { text: 'rivière', tag: 'nom' },
                  { text: 'calme.', tag: 'adjectif' },
                ],
              },
              {
                tokens: [
                  { text: 'Mes', tag: 'determinant' },
                  { text: 'cousins', tag: 'nom' },
                  { text: 'portent' },
                  { text: 'des', tag: 'determinant' },
                  { text: 'maillots', tag: 'nom' },
                  { text: 'verts.', tag: 'adjectif' },
                ],
              },
            ],
          },
          caption: {
            fr: 'Le verbe de chaque phrase n’est pas à étiqueter : il arrive dans la partie suivante.',
            es: 'El verbo de cada oración no se etiqueta: llega en la parte siguiente.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-adjectif',
            kind: 'choice',
            prompt: {
              fr: 'Dans « Ces enfants curieux observent une fourmi », quel mot est un adjectif ?',
              es: 'En « Ces enfants curieux observent une fourmi », ¿qué palabra es un adjetivo?',
            },
            options: [
              { id: 'a', text: 'Ces' },
              { id: 'b', text: 'curieux' },
              { id: 'c', text: 'observent' },
              { id: 'd', text: 'fourmi' },
            ],
            answer: 'b',
            hint: {
              fr: 'Quel mot peux-tu supprimer dans le groupe « Ces enfants curieux » ?',
              es: '¿Qué palabra puedes suprimir en el grupo « Ces enfants curieux »?',
            },
            explanation: {
              fr: '« curieux » dit comment sont les enfants et on peut le supprimer : « Ces enfants observent une fourmi. » C’est un adjectif.',
              es: '« curieux » dice cómo son los niños y se puede suprimir: « Ces enfants observent une fourmi. » Es un adjetivo.',
            },
          },
        },
      ],
    },
    {
      id: 'verbe-et-pronom',
      title: {
        fr: 'Le verbe se conjugue, le pronom remplace',
        es: 'El verbo se conjuga, el pronombre reemplaza',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: '« Aujourd’hui, Awa lave la tasse. Hier, Awa lavait la tasse. Demain, Awa lavera la tasse. » Un seul mot a changé avec le temps : « lave ». C’est le **verbe**. Il change aussi avec la personne : « je lave », « nous lavons ».\n\nPour ne pas répéter « Awa », tu peux écrire « Elle lave la tasse ». Le mot « elle » est un **pronom** : il remplace un nom ou tout un groupe de mots.',
            es: '« Aujourd’hui, Awa lave la tasse. Hier, Awa lavait la tasse. Demain, Awa lavera la tasse. » Una sola palabra cambió con el tiempo: « lave ». Es el **verbo**. También cambia con la persona: « je lave », « nous lavons ».\n\nPara no repetir « Awa », puedes escribir « Elle lave la tasse ». La palabra « elle » es un **pronombre**: reemplaza a un sustantivo o a todo un grupo de palabras.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Trouver le verbe de « Les voisins réparent leur toit. »',
            es: 'Encontrar el verbo de « Les voisins réparent leur toit. »',
          },
          steps: [
            {
              text: {
                fr: 'Ajoute « Hier » au début et relis la phrase : « Hier, les voisins réparaient leur toit. »',
                es: 'Agrega « Hier » al principio y vuelve a leer la oración: « Hier, les voisins réparaient leur toit. »',
              },
            },
            {
              text: {
                fr: 'Un seul mot a changé : « réparent » est devenu « réparaient ». C’est le **verbe conjugué**.',
                es: 'Una sola palabra cambió: « réparent » se volvió « réparaient ». Es el **verbo conjugado**.',
              },
            },
            {
              text: {
                fr: 'Vérifie avec « ne… pas » : « Les voisins ne réparent pas leur toit. » Les deux mots de la négation encadrent le verbe.',
                es: 'Comprueba con « ne… pas »: « Les voisins ne réparent pas leur toit. » Las dos palabras de la negación rodean al verbo.',
              },
              visual: {
                kind: 'sentence',
                parts: [
                  { text: 'Les voisins' },
                  { text: 'ne' },
                  { text: 'réparent', tag: 'verbe' },
                  { text: 'pas' },
                  { text: 'leur toit.' },
                ],
              },
            },
          ],
        },
        {
          kind: 'list',
          items: [
            {
              fr: '**Les pronoms sujets** disent qui fait l’action : je, tu, il, elle, on, nous, vous, ils, elles. « Ils réparent leur toit. »',
              es: '**Los pronombres sujeto** dicen quién hace la acción: je, tu, il, elle, on, nous, vous, ils, elles. « Ils réparent leur toit. »',
            },
            {
              fr: '**Les pronoms compléments** se placent devant le verbe : me, te, le, la, les, lui, leur. « Awa la lave. » « Je lui parle. »',
              es: '**Los pronombres complemento** van delante del verbo: me, te, le, la, les, lui, leur. « Awa la lave. » « Je lui parle. »',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: '« le », « la », « les » : deux classes possibles',
            es: '« le », « la », « les »: dos clases posibles',
          },
          body: {
            fr: 'Devant un nom, « le », « la », « les » sont des déterminants : « la tasse ». Devant un verbe, ce sont des pronoms : « Awa la lave ». Regarde le mot qui suit avant de répondre.',
            es: 'Delante de un sustantivo, « le », « la », « les » son determinantes: « la tasse ». Delante de un verbo, son pronombres: « Awa la lave ». Mira la palabra que sigue antes de responder.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Si tu parles espagnol',
            es: 'Comparado con el español',
          },
          body: {
            fr: 'En espagnol, on peut dire « Canta » sans pronom. En français, il faut écrire le sujet : « Il chante » ou « Elle chante ».\n\nUn point commun : en espagnol aussi, « la » est un déterminant dans « la taza » et un pronom dans « la lavo ».',
            es: 'En español se puede decir « Canta » sin pronombre. En francés hay que escribir el sujeto: « Il chante » o « Elle chante ».\n\nAlgo sí se parece: en español también « la » es un determinante en « la taza » y un pronombre en « la lavo ».',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Déterminant ou pronom ? Nom ou verbe ?',
            es: '¿Determinante o pronombre? ¿Sustantivo o verbo?',
          },
          lab: {
            id: 'tagger',
            mode: 'classes',
            tags: ['determinant', 'nom', 'verbe', 'pronom'],
            sentences: [
              {
                tokens: [
                  { text: 'Samir', tag: 'nom' },
                  { text: 'prend', tag: 'verbe' },
                  { text: 'la', tag: 'determinant' },
                  { text: 'balle', tag: 'nom' },
                  { text: 'et' },
                  { text: 'il', tag: 'pronom' },
                  { text: 'la', tag: 'pronom' },
                  { text: 'lance.', tag: 'verbe' },
                ],
              },
              {
                tokens: [
                  { text: 'Nous', tag: 'pronom' },
                  { text: 'cherchons', tag: 'verbe' },
                  { text: 'les', tag: 'determinant' },
                  { text: 'clés,', tag: 'nom' },
                  { text: 'mais' },
                  { text: 'tu', tag: 'pronom' },
                  { text: 'les', tag: 'pronom' },
                  { text: 'caches.', tag: 'verbe' },
                ],
              },
              {
                tokens: [
                  { text: 'Elle', tag: 'pronom' },
                  { text: 'écrit', tag: 'verbe' },
                  { text: 'une', tag: 'determinant' },
                  { text: 'lettre', tag: 'nom' },
                  { text: 'et' },
                  { text: 'je', tag: 'pronom' },
                  { text: 'lui', tag: 'pronom' },
                  { text: 'réponds.', tag: 'verbe' },
                ],
              },
              {
                tokens: [
                  { text: 'Le', tag: 'determinant' },
                  { text: 'chat', tag: 'nom' },
                  { text: 'voit', tag: 'verbe' },
                  { text: 'un', tag: 'determinant' },
                  { text: 'oiseau', tag: 'nom' },
                  { text: 'et' },
                  { text: 'il', tag: 'pronom' },
                  { text: 'le', tag: 'pronom' },
                  { text: 'guette.', tag: 'verbe' },
                ],
              },
            ],
          },
          caption: {
            fr: 'Un prénom comme « Samir » est un nom propre : il porte l’étiquette « nom ».',
            es: 'Un nombre de persona como « Samir » es un sustantivo propio: lleva la etiqueta « nom ».',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-la-pronom',
            kind: 'choice',
            prompt: {
              fr: 'Dans « Je la regarde », quelle est la classe du mot « la » ?',
              es: 'En « Je la regarde », ¿cuál es la clase de la palabra « la »?',
            },
            options: [
              {
                id: 'a',
                text: { fr: 'un déterminant', es: 'un determinante' },
              },
              { id: 'b', text: { fr: 'un pronom', es: 'un pronombre' } },
              { id: 'c', text: { fr: 'un nom', es: 'un sustantivo' } },
              {
                id: 'd',
                text: { fr: 'une préposition', es: 'una preposición' },
              },
            ],
            answer: 'b',
            hint: {
              fr: 'Quel mot suit « la » : un nom ou un verbe ?',
              es: '¿Qué palabra sigue a « la »: un sustantivo o un verbo?',
            },
            explanation: {
              fr: '« la » est placé devant le verbe « regarde » et remplace un groupe, par exemple « la lune ». C’est un pronom.',
              es: '« la » está delante del verbo « regarde » y reemplaza a un grupo, por ejemplo « la lune ». Es un pronombre.',
            },
          },
        },
      ],
    },
    {
      id: 'mots-invariables',
      title: {
        fr: 'Trois classes de mots qui ne changent pas',
        es: 'Tres clases de palabras que no cambian',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Compare « Le camion roule lentement vers la ville. » et « Les camions roulent lentement vers les villes. » Presque tout a changé, sauf « lentement » et « vers ». Ces deux mots sont invariables.',
            es: 'Compara « Le camion roule lentement vers la ville. » y « Les camions roulent lentement vers les villes. » Casi todo cambió, menos « lentement » y « vers ». Esas dos palabras son invariables.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: '**L’adverbe** précise un verbe, un adjectif ou un autre adverbe. Il dit comment, quand, où ou combien : « vite », « souvent », « ici », « très ». Beaucoup d’adverbes finissent par « -ment », comme « lentement » (en espagnol « -mente »).',
              es: '**El adverbio** precisa un verbo, un adjetivo u otro adverbio. Dice cómo, cuándo, dónde o cuánto: « vite », « souvent », « ici », « très ». Muchos adverbios terminan en « -ment », como « lentement » (en español « -mente »).',
            },
            {
              fr: '**La préposition** introduit un groupe de mots et reste devant lui : « dans une trousse », « avec un ami », « sans bruit ». Les plus courantes sont à, de, dans, sur, sous, avec, sans, pour, chez, vers, par, en.',
              es: '**La preposición** introduce un grupo de palabras y se queda delante de él: « dans une trousse », « avec un ami », « sans bruit ». Las más comunes son à, de, dans, sur, sous, avec, sans, pour, chez, vers, par, en.',
            },
            {
              fr: '**La conjonction** relie. « et », « ou », « mais », « car » relient deux mots ou deux phrases : ce sont des conjonctions de coordination. « quand », « parce que », « si », « que » accrochent une partie de phrase à une autre : ce sont des conjonctions de subordination.',
              es: '**La conjunción** une. « et », « ou », « mais », « car » unen dos palabras o dos oraciones: son conjunciones de coordinación. « quand », « parce que », « si », « que » enganchan una parte de la oración a otra: son conjunciones de subordinación.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'L’adverbe se supprime, la préposition reste',
            es: 'El adverbio se suprime, la preposición se queda',
          },
          body: {
            fr: 'Sans l’adverbe, la phrase reste correcte : « Le camion roule vers la ville. » Sans la préposition, elle ne l’est plus : « Le camion roule lentement la ville. »',
            es: 'Sin el adverbio, la oración sigue siendo correcta: « Le camion roule vers la ville. » Sin la preposición, deja de serlo: « Le camion roule lentement la ville. »',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Un même mot, deux classes',
            es: 'Una misma palabra, dos clases',
          },
          body: {
            fr: '« Un vent fort souffle. » Ici « fort » dit comment est le vent : c’est un adjectif, et il s’accorde (« des vents forts »).\n\n« Elle chante fort. » Ici « fort » précise le verbe : c’est un adverbe, et il ne change pas (« Elles chantent fort »). C’est l’emploi du mot dans la phrase qui donne sa classe.',
            es: '« Un vent fort souffle. » Aquí « fort » dice cómo es el viento: es un adjetivo y concuerda (« des vents forts »).\n\n« Elle chante fort. » Aquí « fort » precisa el verbo: es un adverbio y no cambia (« Elles chantent fort »). El uso de la palabra en la oración le da su clase.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Repère les mots invariables',
            es: 'Encuentra las palabras invariables',
          },
          lab: {
            id: 'tagger',
            mode: 'classes',
            tags: ['adverbe', 'preposition', 'conjonction'],
            sentences: [
              {
                tokens: [
                  { text: 'Lina' },
                  { text: 'court' },
                  { text: 'vite', tag: 'adverbe' },
                  { text: 'vers', tag: 'preposition' },
                  { text: 'la' },
                  { text: 'plage.' },
                ],
              },
              {
                tokens: [
                  { text: 'Il' },
                  { text: 'pleut' },
                  { text: 'souvent,', tag: 'adverbe' },
                  { text: 'mais', tag: 'conjonction' },
                  { text: 'nous' },
                  { text: 'sortons' },
                  { text: 'avec', tag: 'preposition' },
                  { text: 'un' },
                  { text: 'parapluie.' },
                ],
              },
              {
                tokens: [
                  { text: 'Mon' },
                  { text: 'chien' },
                  { text: 'aboie' },
                  { text: 'quand', tag: 'conjonction' },
                  { text: 'le' },
                  { text: 'facteur' },
                  { text: 'passe.' },
                ],
              },
              {
                tokens: [
                  { text: 'Elle' },
                  { text: 'parle' },
                  { text: 'très', tag: 'adverbe' },
                  { text: 'doucement', tag: 'adverbe' },
                  { text: 'pour', tag: 'preposition' },
                  { text: 'le' },
                  { text: 'bébé.' },
                ],
              },
              {
                tokens: [
                  { text: 'Nous' },
                  { text: 'restons' },
                  { text: 'ici', tag: 'adverbe' },
                  { text: 'parce que', tag: 'conjonction' },
                  { text: 'la' },
                  { text: 'rue' },
                  { text: 'est' },
                  { text: 'trop', tag: 'adverbe' },
                  { text: 'bruyante.' },
                ],
              },
              {
                tokens: [
                  { text: 'Tu' },
                  { text: 'ranges' },
                  { text: 'toujours', tag: 'adverbe' },
                  { text: 'tes' },
                  { text: 'crayons' },
                  { text: 'dans', tag: 'preposition' },
                  { text: 'ta' },
                  { text: 'trousse.' },
                ],
              },
            ],
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-preposition',
            kind: 'choice',
            prompt: {
              fr: 'Dans « Nous jouons dehors et nous rentrons sans bruit », quel mot est une préposition ?',
              es: 'En « Nous jouons dehors et nous rentrons sans bruit », ¿qué palabra es una preposición?',
            },
            options: [
              { id: 'a', text: 'dehors' },
              { id: 'b', text: 'et' },
              { id: 'c', text: 'sans' },
              { id: 'd', text: 'nous' },
            ],
            answer: 'c',
            hint: {
              fr: 'Cherche le mot qui introduit un groupe et qui ne peut pas être supprimé.',
              es: 'Busca la palabra que introduce un grupo y que no se puede suprimir.',
            },
            explanation: {
              fr: '« sans » introduit le groupe « sans bruit » : c’est une préposition. « dehors » est un adverbe, « et » une conjonction, « nous » un pronom.',
              es: '« sans » introduce el grupo « sans bruit »: es una preposición. « dehors » es un adverbio, « et » una conjunción y « nous » un pronombre.',
            },
          },
        },
      ],
    },
    {
      id: 'trois-tests',
      title: {
        fr: 'Trois tests pour vérifier une classe',
        es: 'Tres pruebas para comprobar una clase',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Quand tu hésites, fais un test sur la phrase au lieu de deviner. Il y en a trois, et chacun répond à une question différente : peut-on remplacer le mot, le supprimer, le déplacer ?',
            es: 'Cuando dudes, haz una prueba con la oración en lugar de adivinar. Hay tres, y cada una responde a una pregunta distinta: ¿se puede reemplazar la palabra, suprimirla, desplazarla?',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Tester « Le vieux pêcheur répare lentement son filet. »',
            es: 'Probar « Le vieux pêcheur répare lentement son filet. »',
          },
          steps: [
            {
              text: {
                fr: '**Remplacer.** « Le » peut devenir « ce » ou « un » : c’est un déterminant. « Le vieux pêcheur » peut devenir « Il » : un pronom remplace tout le groupe.',
                es: '**Reemplazar.** « Le » puede volverse « ce » o « un »: es un determinante. « Le vieux pêcheur » puede volverse « Il »: un pronombre reemplaza a todo el grupo.',
              },
              visual: {
                kind: 'sentence',
                parts: [
                  { text: 'Il', tag: 'pronom' },
                  { text: 'répare', tag: 'verbe' },
                  { text: 'lentement', tag: 'adverbe' },
                  { text: 'son', tag: 'determinant' },
                  { text: 'filet.', tag: 'nom' },
                ],
              },
            },
            {
              text: {
                fr: '**Supprimer.** Sans « vieux » et sans « lentement », la phrase tient encore : « Le pêcheur répare son filet. » L’adjectif et l’adverbe se suppriment. Le déterminant et le nom restent.',
                es: '**Suprimir.** Sin « vieux » y sin « lentement », la oración se sostiene: « Le pêcheur répare son filet. » El adjetivo y el adverbio se suprimen. El determinante y el sustantivo se quedan.',
              },
            },
            {
              text: {
                fr: '**Déplacer.** « lentement » peut changer de place : « Le vieux pêcheur répare son filet lentement. » L’adverbe est souvent mobile. Le déterminant reste toujours devant son nom.',
                es: '**Desplazar.** « lentement » puede cambiar de lugar: « Le vieux pêcheur répare son filet lentement. » El adverbio suele ser móvil. El determinante se queda siempre delante de su sustantivo.',
              },
            },
          ],
        },
        {
          kind: 'table',
          caption: {
            fr: 'Quel test pour quelle classe ?',
            es: '¿Qué prueba para qué clase?',
          },
          headers: [
            { fr: 'Classe', es: 'Clase' },
            { fr: 'Test', es: 'Prueba' },
            { fr: 'Exemple', es: 'Ejemplo' },
          ],
          rows: [
            [
              { fr: 'déterminant', es: 'determinante' },
              {
                fr: 'Le remplacer par un autre déterminant.',
                es: 'Reemplazarlo por otro determinante.',
              },
              'le filet → son filet',
            ],
            [
              { fr: 'nom', es: 'sustantivo' },
              {
                fr: 'Mettre « un », « une » ou « des » devant.',
                es: 'Poner « un », « une » o « des » delante.',
              },
              'un pêcheur, des filets',
            ],
            [
              { fr: 'adjectif', es: 'adjetivo' },
              {
                fr: 'Le supprimer dans le groupe du nom.',
                es: 'Suprimirlo dentro del grupo del sustantivo.',
              },
              'le vieux pêcheur → le pêcheur',
            ],
            [
              { fr: 'verbe', es: 'verbo' },
              {
                fr: 'Changer le temps de la phrase.',
                es: 'Cambiar el tiempo de la oración.',
              },
              'répare → réparera',
            ],
            [
              { fr: 'pronom', es: 'pronombre' },
              {
                fr: 'Retrouver le groupe qu’il remplace.',
                es: 'Encontrar el grupo al que reemplaza.',
              },
              'il → le vieux pêcheur',
            ],
            [
              { fr: 'adverbe', es: 'adverbio' },
              {
                fr: 'Le supprimer ou le déplacer.',
                es: 'Suprimirlo o desplazarlo.',
              },
              'répare lentement → répare',
            ],
            [
              { fr: 'préposition', es: 'preposición' },
              {
                fr: 'Vérifier qu’elle introduit un groupe et ne se supprime pas.',
                es: 'Comprobar que introduce un grupo y no se suprime.',
              },
              'sur le quai',
            ],
            [
              { fr: 'conjonction', es: 'conjunción' },
              {
                fr: 'Vérifier qu’elle relie deux mots ou deux parties.',
                es: 'Comprobar que une dos palabras o dos partes.',
              },
              'le filet et la barque',
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: { fr: 'Classe et fonction', es: 'Clase y función' },
          body: {
            fr: 'La **classe** d’un mot dit ce qu’il est : « pêcheur » est un nom dans toutes les phrases. Sa **fonction** dit le rôle qu’il joue dans une phrase précise.\n\nDans « Le pêcheur chante », « pêcheur » fait partie du sujet. Dans « Je salue le pêcheur », il fait partie du complément.',
            es: 'La **clase** de una palabra dice lo que es: « pêcheur » es un sustantivo en todas las oraciones. Su **función** (*fonction*) dice el papel que cumple en una oración precisa.\n\nEn « Le pêcheur chante », « pêcheur » forma parte del sujeto. En « Je salue le pêcheur », forma parte del complemento.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Six classes dans la même phrase',
            es: 'Seis clases en la misma oración',
          },
          lab: {
            id: 'tagger',
            mode: 'classes',
            tags: [
              'nom',
              'adjectif',
              'verbe',
              'pronom',
              'adverbe',
              'preposition',
            ],
            sentences: [
              {
                tokens: [
                  { text: 'Elle', tag: 'pronom' },
                  { text: 'porte', tag: 'verbe' },
                  { text: 'souvent', tag: 'adverbe' },
                  { text: 'un' },
                  { text: 'chapeau', tag: 'nom' },
                  { text: 'jaune', tag: 'adjectif' },
                  { text: 'sur', tag: 'preposition' },
                  { text: 'la' },
                  { text: 'tête.', tag: 'nom' },
                ],
              },
              {
                tokens: [
                  { text: 'Les' },
                  { text: 'enfants', tag: 'nom' },
                  { text: 'jouent', tag: 'verbe' },
                  { text: 'dehors', tag: 'adverbe' },
                  { text: 'avec', tag: 'preposition' },
                  { text: 'un' },
                  { text: 'ballon', tag: 'nom' },
                  { text: 'neuf.', tag: 'adjectif' },
                ],
              },
              {
                tokens: [
                  { text: 'Nous', tag: 'pronom' },
                  { text: 'mangeons', tag: 'verbe' },
                  { text: 'lentement', tag: 'adverbe' },
                  { text: 'des' },
                  { text: 'mangues', tag: 'nom' },
                  { text: 'sucrées', tag: 'adjectif' },
                  { text: 'sous', tag: 'preposition' },
                  { text: 'un' },
                  { text: 'arbre.', tag: 'nom' },
                ],
              },
              {
                tokens: [
                  { text: 'Tu', tag: 'pronom' },
                  { text: 'lui', tag: 'pronom' },
                  { text: 'prêtes', tag: 'verbe' },
                  { text: 'parfois', tag: 'adverbe' },
                  { text: 'tes' },
                  { text: 'vieux', tag: 'adjectif' },
                  { text: 'patins.', tag: 'nom' },
                ],
              },
            ],
          },
          caption: {
            fr: 'Si tu hésites sur un mot, fais un des trois tests avant de choisir.',
            es: 'Si dudas con una palabra, haz una de las tres pruebas antes de elegir.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-supprimer-determinant',
            kind: 'truefalse',
            prompt: {
              fr: 'Dans « Le singe grimpe », on peut supprimer « Le » et garder une phrase correcte.',
              es: 'En « Le singe grimpe », se puede suprimir « Le » y conservar una oración correcta.',
            },
            answer: false,
            hint: {
              fr: 'Lis la phrase à voix haute sans ce mot.',
              es: 'Lee la oración en voz alta sin esa palabra.',
            },
            explanation: {
              fr: 'Faux. « Singe grimpe » n’est pas une phrase correcte : le nom a besoin de son déterminant.',
              es: 'Falso. « Singe grimpe » no es una oración correcta: el sustantivo necesita su determinante.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Les mots **variables** changent de forme : nom, déterminant, adjectif, verbe, pronom. Les mots **invariables** ne changent pas : adverbe, préposition, conjonction.',
      es: 'Las palabras **variables** cambian de forma: sustantivo, determinante, adjetivo, verbo, pronombre. Las palabras **invariables** no cambian: adverbio, preposición, conjunción.',
    },
    {
      fr: 'Le **verbe** est le mot qui change quand on change le temps de la phrase.',
      es: 'El **verbo** es la palabra que cambia cuando se cambia el tiempo de la oración.',
    },
    {
      fr: 'Le **pronom** remplace un nom ou un groupe de mots. « le », « la », « les » sont des pronoms devant un verbe et des déterminants devant un nom.',
      es: 'El **pronombre** reemplaza a un sustantivo o a un grupo de palabras. « le », « la », « les » son pronombres delante de un verbo y determinantes delante de un sustantivo.',
    },
    {
      fr: 'Pour trouver une classe, on fait un test : **remplacer**, **supprimer** ou **déplacer**.',
      es: 'Para encontrar una clase se hace una prueba: **reemplazar**, **suprimir** o **desplazar**.',
    },
    {
      fr: 'La **classe** dit ce qu’est le mot. La **fonction** dit son rôle dans la phrase.',
      es: 'La **clase** dice lo que es la palabra. La **función** dice su papel en la oración.',
    },
  ],
  terms: [
    {
      term: {
        fr: 'classe de mots',
        es: 'classe de mots (clase de palabras)',
      },
      definition: {
        fr: 'La catégorie d’un mot : nom, verbe, adjectif… On dit aussi sa nature.',
        es: 'La categoría de una palabra: sustantivo, verbo, adjetivo… También se llama su *nature*.',
      },
    },
    {
      term: { fr: 'déterminant', es: 'déterminant (determinante)' },
      definition: {
        fr: 'Petit mot placé devant le nom, qui annonce son genre et son nombre : le, une, ces, mon.',
        es: 'Palabra corta que va delante del sustantivo y anuncia su género y su número: le, une, ces, mon.',
      },
    },
    {
      term: { fr: 'adjectif', es: 'adjectif (adjetivo)' },
      definition: {
        fr: 'Mot qui dit comment est le nom et qui s’accorde avec lui.',
        es: 'Palabra que dice cómo es el sustantivo y concuerda con él.',
      },
    },
    {
      term: { fr: 'pronom', es: 'pronom (pronombre)' },
      definition: {
        fr: 'Mot qui remplace un nom ou un groupe de mots : il, elle, la, lui.',
        es: 'Palabra que reemplaza a un sustantivo o a un grupo de palabras: il, elle, la, lui.',
      },
    },
    {
      term: { fr: 'adverbe', es: 'adverbe (adverbio)' },
      definition: {
        fr: 'Mot invariable qui précise un verbe, un adjectif ou un autre adverbe : vite, très, souvent.',
        es: 'Palabra invariable que precisa un verbo, un adjetivo u otro adverbio: vite, très, souvent.',
      },
    },
    {
      term: { fr: 'préposition', es: 'préposition (preposición)' },
      definition: {
        fr: 'Mot invariable qui introduit un groupe de mots : à, de, dans, avec.',
        es: 'Palabra invariable que introduce un grupo de palabras: à, de, dans, avec.',
      },
    },
    {
      term: { fr: 'conjonction', es: 'conjonction (conjunción)' },
      definition: {
        fr: 'Mot invariable qui relie deux mots ou deux parties de phrase : et, mais, quand, parce que.',
        es: 'Palabra invariable que une dos palabras o dos partes de la oración: et, mais, quand, parce que.',
      },
    },
    {
      term: { fr: 'mot invariable', es: 'mot invariable (palabra invariable)' },
      definition: {
        fr: 'Mot qui s’écrit toujours de la même façon, au singulier comme au pluriel.',
        es: 'Palabra que se escribe siempre igual, en singular y en plural.',
      },
    },
  ],
  practice: [
    {
      id: 'trier-nom-verbe-adjectif',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque mot dans sa classe.',
        es: 'Coloca cada palabra en su clase.',
      },
      categories: [
        { id: 'nom', label: { fr: 'Nom', es: 'Sustantivo' } },
        { id: 'verbe', label: { fr: 'Verbe', es: 'Verbo' } },
        { id: 'adjectif', label: { fr: 'Adjectif', es: 'Adjetivo' } },
      ],
      items: [
        { id: 'm1', text: 'rivière', category: 'nom' },
        { id: 'm2', text: 'chantons', category: 'verbe' },
        { id: 'm3', text: 'fragile', category: 'adjectif' },
        { id: 'm4', text: 'montagne', category: 'nom' },
        { id: 'm5', text: 'finissait', category: 'verbe' },
        { id: 'm6', text: 'joyeux', category: 'adjectif' },
        { id: 'm7', text: 'cahier', category: 'nom' },
        { id: 'm8', text: 'gentille', category: 'adjectif' },
      ],
      hint: {
        fr: 'Devant un nom, tu peux mettre « un » ou « une ». Un verbe change avec le temps.',
        es: 'Delante de un sustantivo puedes poner « un » o « une ». Un verbo cambia con el tiempo.',
      },
      explanation: {
        fr: '« une rivière », « une montagne », « un cahier » sont des noms. « chantons » et « finissait » sont conjugués : ce sont des verbes. « fragile », « joyeux » et « gentille » disent comment est quelqu’un ou quelque chose.',
        es: '« une rivière », « une montagne », « un cahier » son sustantivos. « chantons » y « finissait » están conjugados: son verbos. « fragile », « joyeux » y « gentille » dicen cómo es alguien o algo.',
      },
    },
    {
      id: 'classe-de-ces',
      kind: 'choice',
      prompt: {
        fr: 'Dans « Ces oiseaux chantent tôt », quelle est la classe du mot « Ces » ?',
        es: 'En « Ces oiseaux chantent tôt », ¿cuál es la clase de la palabra « Ces »?',
      },
      options: [
        { id: 'a', text: { fr: 'un déterminant', es: 'un determinante' } },
        { id: 'b', text: { fr: 'un pronom', es: 'un pronombre' } },
        { id: 'c', text: { fr: 'un adjectif', es: 'un adjetivo' } },
        { id: 'd', text: { fr: 'un adverbe', es: 'un adverbio' } },
      ],
      answer: 'a',
      hint: {
        fr: 'Essaie de le remplacer par « les » ou « des ».',
        es: 'Intenta reemplazarla por « les » o « des ».',
      },
      explanation: {
        fr: '« Ces » se place devant le nom « oiseaux » et peut être remplacé par « les » : c’est un déterminant.',
        es: '« Ces » va delante del sustantivo « oiseaux » y se puede reemplazar por « les »: es un determinante.',
      },
    },
    {
      id: 'cocher-determinants',
      kind: 'multi',
      prompt: {
        fr: 'Coche tous les déterminants.',
        es: 'Marca todos los determinantes.',
      },
      options: [
        { id: 'a', text: 'mon' },
        { id: 'b', text: 'il' },
        { id: 'c', text: 'quelques' },
        { id: 'd', text: 'cette' },
        { id: 'e', text: 'vite' },
        { id: 'f', text: 'des' },
      ],
      answers: ['a', 'c', 'd', 'f'],
      hint: {
        fr: 'Un déterminant se place devant un nom. Essaie chaque mot devant « ami », « amie » ou « amis ».',
        es: 'Un determinante va delante de un sustantivo. Prueba cada palabra delante de « ami », « amie » o « amis ».',
      },
      explanation: {
        fr: '« mon ami », « quelques amis », « cette amie », « des amis » : ces quatre mots annoncent un nom. « il » est un pronom et « vite » un adverbe.',
        es: '« mon ami », « quelques amis », « cette amie », « des amis »: esas cuatro palabras anuncian un sustantivo. « il » es un pronombre y « vite » un adverbio.',
      },
    },
    {
      id: 'vrai-faux-les',
      kind: 'truefalse',
      prompt: {
        fr: 'Dans « Je les range », le mot « les » est un déterminant.',
        es: 'En « Je les range », la palabra « les » es un determinante.',
      },
      answer: false,
      hint: {
        fr: 'Regarde le mot qui suit « les » : est-ce un nom ?',
        es: 'Mira la palabra que sigue a « les »: ¿es un sustantivo?',
      },
      explanation: {
        fr: 'Faux. « les » est placé devant le verbe « range » et remplace un groupe, par exemple « mes livres ». C’est un pronom.',
        es: 'Falso. « les » está delante del verbo « range » y reemplaza a un grupo, por ejemplo « mes livres ». Es un pronombre.',
      },
    },
    {
      id: 'adverbe-ou-preposition',
      kind: 'cloze',
      prompt: {
        fr: 'La phrase étudiée est « Elle marche lentement vers la gare. » Complète avec la bonne classe.',
        es: 'La oración estudiada es « Elle marche lentement vers la gare. » Completa con la clase correcta.',
      },
      text: {
        fr: '« lentement » est {1}. « vers » est {2}.',
        es: '« lentement » es {1}. « vers » es {2}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'un adverbe', es: 'un adverbio' },
            { fr: 'un adjectif', es: 'un adjetivo' },
            { fr: 'une préposition', es: 'una preposición' },
          ],
          answer: 0,
        },
        {
          id: '2',
          options: [
            { fr: 'une conjonction', es: 'una conjunción' },
            { fr: 'une préposition', es: 'una preposición' },
            { fr: 'un adverbe', es: 'un adverbio' },
          ],
          answer: 1,
        },
      ],
      hint: {
        fr: 'Lequel des deux mots peux-tu supprimer sans casser la phrase ?',
        es: '¿Cuál de las dos palabras puedes suprimir sin romper la oración?',
      },
      explanation: {
        fr: '« Elle marche vers la gare » reste correct : « lentement » est un adverbe. « vers » introduit le groupe « vers la gare » et ne se supprime pas : c’est une préposition.',
        es: '« Elle marche vers la gare » sigue siendo correcto: « lentement » es un adverbio. « vers » introduce el grupo « vers la gare » y no se suprime: es una preposición.',
      },
    },
    {
      id: 'relier-mot-classe',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque mot à sa classe.',
        es: 'Une cada palabra con su clase.',
      },
      pairs: [
        { id: 'p1', left: 'nous', right: { fr: 'pronom', es: 'pronombre' } },
        {
          id: 'p2',
          left: 'sous',
          right: { fr: 'préposition', es: 'preposición' },
        },
        {
          id: 'p3',
          left: 'mais',
          right: { fr: 'conjonction', es: 'conjunción' },
        },
        { id: 'p4', left: 'hier', right: { fr: 'adverbe', es: 'adverbio' } },
        {
          id: 'p5',
          left: 'mon',
          right: { fr: 'déterminant', es: 'determinante' },
        },
      ],
      hint: {
        fr: 'Demande-toi ce que fait chaque mot : remplacer, introduire un groupe, relier, dire quand, annoncer un nom.',
        es: 'Pregúntate qué hace cada palabra: reemplazar, introducir un grupo, unir, decir cuándo, anunciar un sustantivo.',
      },
      explanation: {
        fr: '« nous » remplace des personnes, « sous » introduit un groupe (« sous la table »), « mais » relie, « hier » dit quand, « mon » annonce un nom.',
        es: '« nous » reemplaza a personas, « sous » introduce un grupo (« sous la table »), « mais » une, « hier » dice cuándo y « mon » anuncia un sustantivo.',
      },
    },
    {
      id: 'ecrire-le-verbe',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris le verbe conjugué de cette phrase : « Demain, les pêcheurs partiront tôt. »',
        es: 'Escribe el verbo conjugado de esta oración: « Demain, les pêcheurs partiront tôt. »',
      },
      answers: ['partiront'],
      hint: {
        fr: 'Remplace « Demain » par « Hier » : quel mot dois-tu changer ?',
        es: 'Reemplaza « Demain » por « Hier »: ¿qué palabra tienes que cambiar?',
      },
      explanation: {
        fr: 'Avec « Hier », on écrirait « les pêcheurs partaient tôt ». Le mot qui change, « partiront », est le verbe.',
        es: 'Con « Hier » se escribiría « les pêcheurs partaient tôt ». La palabra que cambia, « partiront », es el verbo.',
      },
    },
    {
      id: 'supprimer-deux-mots',
      kind: 'choice',
      prompt: {
        fr: 'Dans « Le petit singe grimpe vite », quels mots peux-tu supprimer en gardant une phrase correcte ?',
        es: 'En « Le petit singe grimpe vite », ¿qué palabras puedes suprimir conservando una oración correcta?',
      },
      options: [
        { id: 'a', text: { fr: 'petit et vite', es: 'petit y vite' } },
        { id: 'b', text: { fr: 'Le et singe', es: 'Le y singe' } },
        { id: 'c', text: { fr: 'singe et grimpe', es: 'singe y grimpe' } },
        { id: 'd', text: { fr: 'Le et vite', es: 'Le y vite' } },
      ],
      answer: 'a',
      hint: {
        fr: 'Relis la phrase à voix haute sans les deux mots proposés.',
        es: 'Vuelve a leer la oración en voz alta sin las dos palabras propuestas.',
      },
      explanation: {
        fr: '« Le singe grimpe. » reste une phrase correcte. « petit » est un adjectif et « vite » un adverbe : ces deux classes se suppriment souvent.',
        es: '« Le singe grimpe. » sigue siendo una oración correcta. « petit » es un adjetivo y « vite » un adverbio: esas dos clases se suprimen a menudo.',
      },
    },
    {
      id: 'ordre-des-classes',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: 'Forme une phrase en plaçant les mots dans cet ordre : déterminant, adjectif, nom, verbe, adverbe.',
        es: 'Forma una oración colocando las palabras en este orden: determinante, adjetivo, sustantivo, verbo, adverbio.',
      },
      items: [
        { id: 'w1', text: 'Ce' },
        { id: 'w2', text: 'jeune' },
        { id: 'w3', text: 'chien' },
        { id: 'w4', text: 'aboie' },
        { id: 'w5', text: 'fort.' },
      ],
      hint: {
        fr: 'Cherche d’abord le verbe, puis le nom de celui qui fait l’action.',
        es: 'Busca primero el verbo y luego el sustantivo de quien hace la acción.',
      },
      explanation: {
        fr: '« Ce jeune chien aboie fort. » « Ce » est le déterminant, « jeune » l’adjectif, « chien » le nom, « aboie » le verbe et « fort » l’adverbe.',
        es: '« Ce jeune chien aboie fort. » « Ce » es el determinante, « jeune » el adjetivo, « chien » el sustantivo, « aboie » el verbo y « fort » el adverbio.',
      },
    },
    {
      id: 'fort-adverbe',
      kind: 'choice',
      prompt: {
        fr: 'Dans quelle phrase le mot « fort » est-il un adverbe ?',
        es: '¿En qué oración la palabra « fort » es un adverbio?',
      },
      options: [
        { id: 'a', text: 'Ce lutteur est fort.' },
        { id: 'b', text: 'Un vent fort souffle.' },
        { id: 'c', text: 'Elle chante fort.' },
      ],
      answer: 'c',
      hint: {
        fr: 'Mets chaque phrase au pluriel. Dans laquelle « fort » ne change-t-il pas ?',
        es: 'Pon cada oración en plural. ¿En cuál « fort » no cambia?',
      },
      explanation: {
        fr: '« Elles chantent fort » : le mot ne change pas et précise le verbe, c’est un adverbe. Dans les deux autres phrases, il s’accorde : « Ces lutteurs sont forts », « Des vents forts soufflent ».',
        es: '« Elles chantent fort »: la palabra no cambia y precisa el verbo, es un adverbio. En las otras dos oraciones concuerda: « Ces lutteurs sont forts », « Des vents forts soufflent ».',
      },
    },
    {
      id: 'probleme-remplacer',
      kind: 'choice',
      prompt: {
        fr: 'Malik écrit : « Les chatons dorment paisiblement dans leur panier. » Il veut remplacer « Les chatons » par un seul mot. Lequel, et de quelle classe ?',
        es: 'Malik escribe: « Les chatons dorment paisiblement dans leur panier. » Quiere reemplazar « Les chatons » por una sola palabra. ¿Cuál, y de qué clase?',
      },
      options: [
        {
          id: 'a',
          text: { fr: '« Ils », un pronom', es: '« Ils », un pronombre' },
        },
        {
          id: 'b',
          text: {
            fr: '« Ils », un déterminant',
            es: '« Ils », un determinante',
          },
        },
        {
          id: 'c',
          text: { fr: '« Les », un pronom', es: '« Les », un pronombre' },
        },
        {
          id: 'd',
          text: { fr: '« Eux », un nom', es: '« Eux », un sustantivo' },
        },
      ],
      answer: 'a',
      hint: {
        fr: 'Relis la phrase avec chaque mot proposé à la place de « Les chatons ».',
        es: 'Vuelve a leer la oración con cada palabra propuesta en lugar de « Les chatons ».',
      },
      explanation: {
        fr: '« Ils dorment paisiblement dans leur panier. » « Ils » remplace le groupe « Les chatons » : c’est un pronom sujet.',
        es: '« Ils dorment paisiblement dans leur panier. » « Ils » reemplaza al grupo « Les chatons »: es un pronombre sujeto.',
      },
    },
    {
      id: 'probleme-compter-noms',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Dans « Yuki lit un long roman et elle prend des notes », combien y a-t-il de noms ?',
        es: 'En « Yuki lit un long roman et elle prend des notes », ¿cuántos sustantivos hay?',
      },
      answers: ['3'],
      hint: {
        fr: 'Un prénom est un nom propre : compte-le aussi.',
        es: 'Un nombre de persona es un sustantivo propio: cuéntalo también.',
      },
      explanation: {
        fr: 'Il y a trois noms : « Yuki » (nom propre), « roman » et « notes ». « elle » est un pronom et « long » un adjectif.',
        es: 'Hay tres sustantivos: « Yuki » (sustantivo propio), « roman » y « notes ». « elle » es un pronombre y « long » un adjetivo.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-rapidement',
      kind: 'choice',
      prompt: {
        fr: 'Dans « Le train roule rapidement », quelle est la classe de « rapidement » ?',
        es: 'En « Le train roule rapidement », ¿cuál es la clase de « rapidement »?',
      },
      options: [
        { id: 'a', text: { fr: 'un adverbe', es: 'un adverbio' } },
        { id: 'b', text: { fr: 'un adjectif', es: 'un adjetivo' } },
        { id: 'c', text: { fr: 'un verbe', es: 'un verbo' } },
        { id: 'd', text: { fr: 'une préposition', es: 'una preposición' } },
      ],
      answer: 'a',
      explanation: {
        fr: '« rapidement » précise le verbe « roule », ne change jamais et peut être supprimé : c’est un adverbe.',
        es: '« rapidement » precisa el verbo « roule », no cambia nunca y se puede suprimir: es un adverbio.',
      },
    },
    {
      id: 'quiz-variable-invariable',
      kind: 'classify',
      prompt: {
        fr: 'Ces mots changent-ils de forme ?',
        es: '¿Estas palabras cambian de forma?',
      },
      categories: [
        { id: 'variable', label: { fr: 'Variable', es: 'Variable' } },
        { id: 'invariable', label: { fr: 'Invariable', es: 'Invariable' } },
      ],
      items: [
        { id: 'v1', text: 'avec', category: 'invariable' },
        { id: 'v2', text: 'cheval', category: 'variable' },
        { id: 'v3', text: 'toujours', category: 'invariable' },
        { id: 'v4', text: 'petit', category: 'variable' },
        { id: 'v5', text: 'mais', category: 'invariable' },
        { id: 'v6', text: 'danser', category: 'variable' },
        { id: 'v7', text: 'mon', category: 'variable' },
        { id: 'v8', text: 'très', category: 'invariable' },
      ],
      explanation: {
        fr: '« cheval », « petit », « danser » et « mon » changent de forme : « chevaux », « petite », « dansons », « mes ». « avec », « toujours », « mais » et « très » s’écrivent toujours de la même façon.',
        es: '« cheval », « petit », « danser » y « mon » cambian de forma: « chevaux », « petite », « dansons », « mes ». « avec », « toujours », « mais » y « très » se escriben siempre igual.',
      },
    },
    {
      id: 'quiz-la-pronom',
      kind: 'truefalse',
      prompt: {
        fr: 'Dans « Tu la connais », le mot « la » est un pronom.',
        es: 'En « Tu la connais », la palabra « la » es un pronombre.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai. « la » est placé devant le verbe « connais » et remplace un groupe comme « cette chanson ».',
        es: 'Verdadero. « la » está delante del verbo « connais » y reemplaza a un grupo como « cette chanson ».',
      },
    },
    {
      id: 'quiz-adjectifs',
      kind: 'multi',
      prompt: {
        fr: 'Dans « Le grand héron gris pêche patiemment dans la mare », quels mots sont des adjectifs ?',
        es: 'En « Le grand héron gris pêche patiemment dans la mare », ¿qué palabras son adjetivos?',
      },
      options: [
        { id: 'a', text: 'grand' },
        { id: 'b', text: 'héron' },
        { id: 'c', text: 'gris' },
        { id: 'd', text: 'patiemment' },
        { id: 'e', text: 'mare' },
      ],
      answers: ['a', 'c'],
      explanation: {
        fr: '« grand » et « gris » disent comment est le héron et peuvent être supprimés. « patiemment » précise le verbe : c’est un adverbe.',
        es: '« grand » y « gris » dicen cómo es la garza y se pueden suprimir. « patiemment » precisa el verbo: es un adverbio.',
      },
    },
    {
      id: 'quiz-preposition',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris la préposition de cette phrase : « Nour dessine avec un crayon bleu. »',
        es: 'Escribe la preposición de esta oración: « Nour dessine avec un crayon bleu. »',
      },
      answers: ['avec'],
      explanation: {
        fr: '« avec » introduit le groupe « avec un crayon bleu » et ne change jamais : c’est une préposition.',
        es: '« avec » introduce el grupo « avec un crayon bleu » y no cambia nunca: es una preposición.',
      },
    },
    {
      id: 'quiz-trois-classes',
      kind: 'cloze',
      prompt: {
        fr: 'La phrase étudiée est « Il mange une pomme et il la trouve acide. » Donne la classe de chaque mot.',
        es: 'La oración estudiada es « Il mange une pomme et il la trouve acide. » Da la clase de cada palabra.',
      },
      text: {
        fr: '« une » est {1}. « la » est {2}. « et » est {3}.',
        es: '« une » es {1}. « la » es {2}. « et » es {3}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'un pronom', es: 'un pronombre' },
            { fr: 'un déterminant', es: 'un determinante' },
            { fr: 'une conjonction', es: 'una conjunción' },
          ],
          answer: 1,
        },
        {
          id: '2',
          options: [
            { fr: 'un déterminant', es: 'un determinante' },
            { fr: 'une conjonction', es: 'una conjunción' },
            { fr: 'un pronom', es: 'un pronombre' },
          ],
          answer: 2,
        },
        {
          id: '3',
          options: [
            { fr: 'une conjonction', es: 'una conjunción' },
            { fr: 'un pronom', es: 'un pronombre' },
            { fr: 'un déterminant', es: 'un determinante' },
          ],
          answer: 0,
        },
      ],
      explanation: {
        fr: '« une » annonce le nom « pomme » : déterminant. « la » est devant le verbe « trouve » et remplace « la pomme » : pronom. « et » relie les deux parties de la phrase : conjonction.',
        es: '« une » anuncia el sustantivo « pomme »: determinante. « la » está delante del verbo « trouve » y reemplaza a « la pomme »: pronombre. « et » une las dos partes de la oración: conjunción.',
      },
    },
    {
      id: 'quiz-test-adjectif',
      kind: 'choice',
      prompt: {
        fr: 'Quel test montre que « bleu » est un adjectif dans « Elle porte un foulard bleu » ?',
        es: '¿Qué prueba muestra que « bleu » es un adjetivo en « Elle porte un foulard bleu »?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'On peut le supprimer : « Elle porte un foulard. »',
            es: 'Se puede suprimir: « Elle porte un foulard. »',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Il change quand on met la phrase au futur.',
            es: 'Cambia cuando la oración se pone en futuro.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'On peut le remplacer par « il ».',
            es: 'Se puede reemplazar por « il ».',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Il relie deux parties de la phrase.',
            es: 'Une dos partes de la oración.',
          },
        },
      ],
      answer: 'a',
      explanation: {
        fr: 'Dans le groupe « un foulard bleu », on peut supprimer « bleu » : c’est le test de l’adjectif. Changer au futur trouve le verbe, et relier est le rôle de la conjonction.',
        es: 'En el grupo « un foulard bleu » se puede suprimir « bleu »: es la prueba del adjetivo. Cambiar al futuro encuentra el verbo, y unir es el papel de la conjunción.',
      },
    },
    {
      id: 'quiz-verbe',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris le verbe conjugué de cette phrase : « Chaque matin, ma tante ouvre sa boutique. »',
        es: 'Escribe el verbo conjugado de esta oración: « Chaque matin, ma tante ouvre sa boutique. »',
      },
      answers: ['ouvre'],
      explanation: {
        fr: 'Au futur, on dirait « ma tante ouvrira sa boutique ». Le mot qui change, « ouvre », est le verbe.',
        es: 'En futuro se diría « ma tante ouvrira sa boutique ». La palabra que cambia, « ouvre », es el verbo.',
      },
    },
  ],
  flashcards: [
    {
      id: 'mots-invariables',
      front: {
        fr: 'Quelles classes de mots ne changent jamais de forme ?',
        es: '¿Qué clases de palabras no cambian nunca de forma?',
      },
      back: {
        fr: 'L’adverbe, la préposition et la conjonction.',
        es: 'El adverbio, la preposición y la conjunción.',
      },
    },
    {
      id: 'trouver-le-verbe',
      front: {
        fr: 'Comment trouver le verbe conjugué d’une phrase ?',
        es: '¿Cómo se encuentra el verbo conjugado de una oración?',
      },
      back: {
        fr: 'On change le temps de la phrase : le mot qui change est le verbe.',
        es: 'Se cambia el tiempo de la oración: la palabra que cambia es el verbo.',
      },
    },
    {
      id: 'role-du-pronom',
      front: {
        fr: 'À quoi sert un pronom ?',
        es: '¿Para qué sirve un pronombre?',
      },
      back: {
        fr: 'Il remplace un nom ou un groupe de mots : « Les enfants » devient « ils ».',
        es: 'Reemplaza a un sustantivo o a un grupo de palabras: « Les enfants » se vuelve « ils ».',
      },
    },
    {
      id: 'le-la-les',
      front: {
        fr: '« le », « la », « les » : déterminant ou pronom ?',
        es: '« le », « la », « les »: ¿determinante o pronombre?',
      },
      back: {
        fr: 'Déterminant devant un nom, pronom devant un verbe.',
        es: 'Determinante delante de un sustantivo, pronombre delante de un verbo.',
      },
    },
    {
      id: 'reconnaitre-adjectif',
      front: {
        fr: 'Comment reconnaître un adjectif ?',
        es: '¿Cómo se reconoce un adjetivo?',
      },
      back: {
        fr: 'Il dit comment est le nom, s’accorde avec lui, et on peut le supprimer dans le groupe.',
        es: 'Dice cómo es el sustantivo, concuerda con él y se puede suprimir dentro del grupo.',
      },
    },
    {
      id: 'cinq-prepositions',
      front: {
        fr: 'Cite cinq prépositions.',
        es: 'Nombra cinco preposiciones del francés.',
      },
      back: {
        fr: 'Par exemple : à, de, dans, sur, avec. Il y a aussi sous, sans, pour, chez, vers.',
        es: 'Por ejemplo: à, de, dans, sur, avec. También están sous, sans, pour, chez, vers.',
      },
    },
    {
      id: 'role-conjonction',
      front: {
        fr: 'À quoi sert une conjonction ?',
        es: '¿Para qué sirve una conjunción?',
      },
      back: {
        fr: 'Elle relie deux mots ou deux parties de phrase : et, ou, mais, car, quand, parce que.',
        es: 'Une dos palabras o dos partes de la oración: et, ou, mais, car, quand, parce que.',
      },
    },
  ],
}
