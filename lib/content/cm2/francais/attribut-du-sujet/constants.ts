import type { Lesson } from '@/lib/content/schema'

export const CM2_FRANCAIS_ATTRIBUT_DU_SUJET: Lesson = {
  slug: 'attribut-du-sujet',
  title: {
    fr: 'Reconnaître l’attribut du sujet et l’accorder',
    es: 'Reconocer el atributo del sujeto y hacerlo concordar',
  },
  summary: {
    fr: 'Après « être », « sembler » ou « devenir », un mot décrit le sujet. Tu vas le repérer, l’accorder et le distinguer d’un COD.',
    es: 'Después de « être », « sembler » o « devenir », una palabra describe al sujeto. Vas a encontrarla, hacerla concordar y distinguirla de un COD.',
  },
  minutes: 40,
  objectives: [
    {
      fr: 'Je sais reconnaître un verbe d’état.',
      es: 'Sé reconocer un verbo de estado.',
    },
    {
      fr: 'Je sais trouver l’attribut du sujet dans une phrase.',
      es: 'Sé encontrar el atributo del sujeto en una oración.',
    },
    {
      fr: 'Je sais accorder l’attribut avec le sujet.',
      es: 'Sé hacer concordar el atributo con el sujeto.',
    },
    {
      fr: 'Je sais distinguer un attribut du sujet d’un COD, et un adjectif épithète d’un adjectif attribut.',
      es: 'Sé distinguir un atributo del sujeto de un COD, y un adjetivo *épithète* de un adjetivo atributo.',
    },
  ],
  programme: ['francais-cycle3-2025'],
  sections: [
    {
      id: 'verbes-d-etat',
      title: {
        fr: 'Des verbes qui ne racontent pas une action',
        es: 'Verbos que no cuentan una acción',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: '« Le chien mange. Le chien court. Le chien est fatigué. » Dans les deux premières phrases, le chien fait quelque chose. Dans la troisième, il ne fait rien : le verbe « est » relie le sujet à une information sur lui.\n\nLes verbes qui jouent ce rôle sont les **verbes d’état** : être, paraître, sembler, devenir, rester, demeurer, avoir l’air. On les appelle aussi verbes attributifs.',
            es: '« Le chien mange. Le chien court. Le chien est fatigué. » En las dos primeras oraciones, el perro hace algo. En la tercera no hace nada: el verbo « est » une el sujeto con una información sobre él.\n\nLos verbos que cumplen ese papel son los *verbes d’état* (**verbos de estado**): être, paraître, sembler, devenir, rester, demeurer, avoir l’air. También se llaman *verbes attributifs*.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Le verbe d’état fait le lien',
            es: 'El verbo de estado hace el enlace',
          },
          visual: {
            kind: 'sentence',
            parts: [
              { text: 'Le chien', tag: 'sujet' },
              { text: 'est', tag: 'verbe' },
              { text: 'fatigué.', tag: 'attribut' },
            ],
          },
          caption: {
            fr: '« fatigué » parle du chien, pas d’une autre personne ni d’une autre chose.',
            es: '« fatigué » habla del perro, no de otra persona ni de otra cosa.',
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'Le test du verbe « être »',
            es: 'La prueba del verbo « être »',
          },
          body: {
            fr: 'Pour savoir si un verbe est un verbe d’état, remplace-le par « être ». Si la phrase garde presque le même sens, c’en est un : « La mer semble calme » devient « La mer est calme ».',
            es: 'Para saber si un verbo es un verbo de estado, reemplázalo por « être ». Si la oración conserva casi el mismo sentido, lo es: « La mer semble calme » se vuelve « La mer est calme ».',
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
            fr: 'En espagnol, « être » se dit « ser » ou « estar ». En français, un seul verbe fait les deux : « Il est médecin » (es médico), « Il est fatigué » (está cansado).',
            es: 'En español, « être » se dice « ser » o « estar ». En francés un solo verbo hace los dos: « Il est médecin » (es médico), « Il est fatigué » (está cansado).',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-verbes-etat',
            kind: 'multi',
            prompt: {
              fr: 'Coche les verbes d’état.',
              es: 'Marca los verbos de estado.',
            },
            options: [
              { id: 'a', text: 'sembler' },
              { id: 'b', text: 'regarder' },
              { id: 'c', text: 'devenir' },
              { id: 'd', text: 'manger' },
              { id: 'e', text: 'rester' },
              { id: 'f', text: 'porter' },
            ],
            answers: ['a', 'c', 'e'],
            hint: {
              fr: 'Essaie chaque verbe dans « Le ciel … gris » et remplace-le par « est ».',
              es: 'Prueba cada verbo en « Le ciel … gris » y reemplázalo por « est ».',
            },
            explanation: {
              fr: '« Le ciel semble gris », « devient gris », « reste gris » : on peut dire « Le ciel est gris ». « regarder », « manger » et « porter » racontent une action.',
              es: '« Le ciel semble gris », « devient gris », « reste gris »: se puede decir « Le ciel est gris ». « regarder », « manger » y « porter » cuentan una acción.',
            },
          },
        },
      ],
    },
    {
      id: 'trouver-l-attribut',
      title: {
        fr: 'L’attribut du sujet : ce que l’on dit du sujet',
        es: 'El atributo del sujeto: lo que se dice del sujeto',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le mot ou le groupe qui suit un verbe d’état et qui dit ce qu’est le sujet, ou comment il est, s’appelle l’**attribut du sujet**. « Ce fruit est mûr. » « Leila deviendra vétérinaire. » « Mon voisin est un bon musicien. »\n\nL’attribut peut être un adjectif, un nom ou un groupe nominal. Il désigne toujours la même personne ou la même chose que le sujet : Leila et la vétérinaire sont une seule personne.',
            es: 'La palabra o el grupo que sigue a un verbo de estado y que dice qué es el sujeto, o cómo es, se llama *attribut du sujet* (**atributo del sujeto**). « Ce fruit est mûr. » « Leila deviendra vétérinaire. » « Mon voisin est un bon musicien. »\n\nEl atributo puede ser un adjetivo, un sustantivo o un grupo nominal. Siempre designa a la misma persona o a la misma cosa que el sujeto: Leila y la veterinaria son una sola persona.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'On ne peut pas le **supprimer** : « Ce fruit est » n’est pas une phrase.',
              es: 'No se puede **suprimir**: « Ce fruit est » no es una oración.',
            },
            {
              fr: 'On ne peut pas le **déplacer** : « Mûr ce fruit est » n’est pas correct.',
              es: 'No se puede **desplazar**: « Mûr ce fruit est » no es correcto.',
            },
            {
              fr: 'On peut **remplacer le verbe par « être »** sans changer le sens : « Ce fruit paraît mûr », « Ce fruit est mûr ».',
              es: 'Se puede **reemplazar el verbo por « être »** sin cambiar el sentido: « Ce fruit paraît mûr », « Ce fruit est mûr ».',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Après « être », pas toujours un attribut',
            es: 'Después de « être », no siempre hay un atributo',
          },
          body: {
            fr: '« Les clés sont sur la table. » Ici, le groupe « sur la table » indique un lieu : il répond à « où ? ». Ce n’est pas un attribut. L’attribut dit ce qu’est le sujet ou comment il est.',
            es: '« Les clés sont sur la table. » Aquí el grupo « sur la table » indica un lugar: responde a « où ? » (¿dónde?). No es un atributo. El atributo dice qué es el sujeto o cómo es.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Sujet, verbe d’état, attribut',
            es: 'Sujeto, verbo de estado, atributo',
          },
          lab: {
            id: 'tagger',
            mode: 'fonctions',
            tags: ['sujet', 'verbe', 'attribut'],
            sentences: [
              {
                tokens: [
                  { text: 'Ce fruit', tag: 'sujet' },
                  { text: 'est', tag: 'verbe' },
                  { text: 'mûr.', tag: 'attribut' },
                ],
              },
              {
                tokens: [
                  { text: 'Leila', tag: 'sujet' },
                  { text: 'deviendra', tag: 'verbe' },
                  { text: 'vétérinaire.', tag: 'attribut' },
                ],
              },
              {
                tokens: [
                  { text: 'Après la course,' },
                  { text: 'les coureurs', tag: 'sujet' },
                  { text: 'semblent', tag: 'verbe' },
                  { text: 'épuisés.', tag: 'attribut' },
                ],
              },
              {
                tokens: [
                  { text: 'Mon voisin', tag: 'sujet' },
                  { text: 'est', tag: 'verbe' },
                  { text: 'un bon musicien.', tag: 'attribut' },
                ],
              },
              {
                tokens: [
                  { text: 'La rivière', tag: 'sujet' },
                  { text: 'paraît', tag: 'verbe' },
                  { text: 'profonde.', tag: 'attribut' },
                ],
              },
              {
                tokens: [
                  { text: 'Malgré le bruit,' },
                  { text: 'le bébé', tag: 'sujet' },
                  { text: 'reste', tag: 'verbe' },
                  { text: 'calme.', tag: 'attribut' },
                ],
              },
            ],
          },
          caption: {
            fr: 'Dans chaque phrase, essaie de remplacer le verbe par « est » ou « sont ».',
            es: 'En cada oración, intenta reemplazar el verbo por « est » o « sont ».',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-attribut',
            kind: 'choice',
            prompt: {
              fr: 'Dans « Ces mangues paraissent délicieuses », quel est l’attribut du sujet ?',
              es: 'En « Ces mangues paraissent délicieuses », ¿cuál es el atributo del sujeto?',
            },
            options: [
              { id: 'a', text: 'Ces mangues' },
              { id: 'b', text: 'paraissent' },
              { id: 'c', text: 'délicieuses' },
            ],
            answer: 'c',
            hint: {
              fr: 'Quel mot dit comment sont les mangues ?',
              es: '¿Qué palabra dice cómo son los mangos?',
            },
            explanation: {
              fr: '« paraissent » est un verbe d’état. « délicieuses » dit comment sont les mangues : c’est l’attribut du sujet « Ces mangues ».',
              es: '« paraissent » es un verbo de estado. « délicieuses » dice cómo son los mangos: es el atributo del sujeto « Ces mangues ».',
            },
          },
        },
      ],
    },
    {
      id: 'accorder-l-attribut',
      title: {
        fr: 'L’attribut s’accorde avec le sujet',
        es: 'El atributo concuerda con el sujeto',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un verbe sépare l’attribut du sujet, mais l’accord passe quand même. L’adjectif attribut prend le genre et le nombre du sujet, comme s’il était juste à côté de lui.',
            es: 'Un verbo separa el atributo del sujeto, pero la concordancia pasa igual. El adjetivo atributo toma el género y el número del sujeto, como si estuviera justo a su lado.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'L’attribut suit le sujet',
            es: 'El atributo sigue al sujeto',
          },
          headers: [
            { fr: 'Le sujet est', es: 'El sujeto es' },
            { fr: 'Phrase', es: 'Oración' },
          ],
          rows: [
            [
              { fr: 'masculin singulier', es: 'masculino singular' },
              'Le chemin est étroit.',
            ],
            [
              { fr: 'féminin singulier', es: 'femenino singular' },
              'La rue est étroite.',
            ],
            [
              { fr: 'masculin pluriel', es: 'masculino plural' },
              'Les chemins sont étroits.',
            ],
            [
              { fr: 'féminin pluriel', es: 'femenino plural' },
              'Les rues sont étroites.',
            ],
          ],
        },
        {
          kind: 'steps',
          title: {
            fr: 'Accorder « content » dans « Les joueuses semblent … »',
            es: 'Hacer concordar « content » en « Les joueuses semblent … »',
          },
          steps: [
            {
              text: {
                fr: 'Trouve le sujet : « Ce sont les joueuses qui semblent… » Le sujet est « Les joueuses ».',
                es: 'Encuentra el sujeto: « Ce sont les joueuses qui semblent… » El sujeto es « Les joueuses ».',
              },
            },
            {
              text: {
                fr: 'Donne son genre et son nombre : « joueuses » est féminin pluriel.',
                es: 'Da su género y su número: « joueuses » es femenino plural.',
              },
            },
            {
              text: {
                fr: 'Écris l’adjectif au féminin pluriel : « Les joueuses semblent **contentes**. »',
                es: 'Escribe el adjetivo en femenino plural: « Les joueuses semblent **contentes**. »',
              },
              visual: {
                kind: 'sentence',
                parts: [
                  { text: 'Les joueuses', tag: 'sujet' },
                  { text: 'semblent', tag: 'verbe' },
                  { text: 'contentes.', tag: 'attribut' },
                ],
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Un garçon et une fille ensemble',
            es: 'Un chico y una chica juntos',
          },
          body: {
            fr: 'Quand le sujet réunit un masculin et un féminin, l’attribut se met au masculin pluriel : « Tom et Léa sont contents. »',
            es: 'Cuando el sujeto reúne un masculino y un femenino, el atributo va en masculino plural: « Tom et Léa sont contents. »',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Des lettres que l’on n’entend pas',
            es: 'Letras que no se oyen',
          },
          body: {
            fr: 'En espagnol, on entend l’accord : « cansado », « cansada », « cansados », « cansadas ». En français, « fatigué », « fatiguée », « fatigués » et « fatiguées » se prononcent pareil.\n\nL’oreille ne t’aide pas. Cherche le sujet avant d’écrire la fin de l’adjectif.',
            es: 'En español la concordancia se oye: « cansado », « cansada », « cansados », « cansadas ». En francés, « fatigué », « fatiguée », « fatigués » y « fatiguées » se pronuncian igual.\n\nEl oído no te ayuda. Busca el sujeto antes de escribir el final del adjetivo.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Accorde l’adjectif avec le nom',
            es: 'Haz concordar el adjetivo con el sustantivo',
          },
          lab: {
            id: 'agreement',
            phrases: [
              {
                ms: ['le', 'garçon', 'inquiet'],
                fs: ['la', 'fille', 'inquiète'],
                mp: ['les', 'garçons', 'inquiets'],
                fp: ['les', 'filles', 'inquiètes'],
              },
              {
                ms: ['mon', 'frère', 'heureux'],
                fs: ['ma', 'sœur', 'heureuse'],
                mp: ['mes', 'frères', 'heureux'],
                fp: ['mes', 'sœurs', 'heureuses'],
              },
              {
                ms: ['ce', 'joueur', 'fatigué'],
                fs: ['cette', 'joueuse', 'fatiguée'],
                mp: ['ces', 'joueurs', 'fatigués'],
                fp: ['ces', 'joueuses', 'fatiguées'],
              },
              {
                ms: ['un', 'voisin', 'gentil'],
                fs: ['une', 'voisine', 'gentille'],
                mp: ['des', 'voisins', 'gentils'],
                fp: ['des', 'voisines', 'gentilles'],
              },
            ],
          },
          caption: {
            fr: 'L’adjectif prend les mêmes marques à côté du nom et après un verbe d’état : « la fille inquiète », « La fille est inquiète. »',
            es: 'El adjetivo toma las mismas marcas al lado del sustantivo y después de un verbo de estado: « la fille inquiète », « La fille est inquiète. »',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-accord',
            kind: 'cloze',
            prompt: {
              fr: 'Choisis la bonne forme de l’adjectif.',
              es: 'Elige la forma correcta del adjetivo.',
            },
            text: 'Les tortues sont {1}. Mon frère et ma sœur restent {2}.',
            gaps: [
              {
                id: '1',
                options: ['lent', 'lente', 'lents', 'lentes'],
                answer: 3,
              },
              {
                id: '2',
                options: ['silencieux', 'silencieuse', 'silencieuses'],
                answer: 0,
              },
            ],
            hint: {
              fr: 'Pour chaque phrase, trouve le sujet, puis son genre et son nombre.',
              es: 'En cada oración, encuentra el sujeto y luego su género y su número.',
            },
            explanation: {
              fr: '« Les tortues » est féminin pluriel : « lentes ». « Mon frère et ma sœur » réunit un masculin et un féminin : masculin pluriel, « silencieux ».',
              es: '« Les tortues » es femenino plural: « lentes ». « Mon frère et ma sœur » reúne un masculino y un femenino: masculino plural, « silencieux ».',
            },
          },
        },
      ],
    },
    {
      id: 'attribut-ou-cod',
      title: {
        fr: 'Attribut du sujet ou COD ?',
        es: '¿Atributo del sujeto o COD?',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: '« Nadia est une cuisinière. » « Nadia appelle une cuisinière. » Les deux phrases se ressemblent. Dans la première, Nadia et la cuisinière sont la même personne : « une cuisinière » est attribut du sujet.\n\nDans la seconde, il y a deux personnes différentes. Le verbe « appelle » raconte une action : « une cuisinière » est un COD.',
            es: '« Nadia est une cuisinière. » « Nadia appelle une cuisinière. » Las dos oraciones se parecen. En la primera, Nadia y la cocinera son la misma persona: « une cuisinière » es atributo del sujeto.\n\nEn la segunda hay dos personas distintas. El verbo « appelle » cuenta una acción: « une cuisinière » es un COD.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Comparer deux phrases presque pareilles',
            es: 'Comparar dos oraciones casi iguales',
          },
          steps: [
            {
              text: {
                fr: '« Le jardinier devient un artiste. » Remplace le verbe par « est » : « Le jardinier est un artiste. » Le sens reste proche. « un artiste » est **attribut du sujet**.',
                es: '« Le jardinier devient un artiste. » Reemplaza el verbo por « est »: « Le jardinier est un artiste. » El sentido sigue cercano. « un artiste » es **atributo del sujeto**.',
              },
              visual: {
                kind: 'sentence',
                parts: [
                  { text: 'Le jardinier', tag: 'sujet' },
                  { text: 'devient', tag: 'verbe' },
                  { text: 'un artiste.', tag: 'attribut' },
                ],
              },
            },
            {
              text: {
                fr: '« Le jardinier rencontre un artiste. » Avec « est », le sens change : il y avait deux personnes, il n’en reste qu’une. « un artiste » est **COD**.',
                es: '« Le jardinier rencontre un artiste. » Con « est », el sentido cambia: había dos personas y queda una sola. « un artiste » es **COD**.',
              },
              visual: {
                kind: 'sentence',
                parts: [
                  { text: 'Le jardinier', tag: 'sujet' },
                  { text: 'rencontre', tag: 'verbe' },
                  { text: 'un artiste.', tag: 'cod' },
                ],
              },
            },
            {
              text: {
                fr: 'L’accord le confirme. « Les jardinières deviennent des artistes » : l’attribut suit le sujet. « Les jardinières rencontrent un artiste » : le COD ne change pas.',
                es: 'La concordancia lo confirma. « Les jardinières deviennent des artistes »: el atributo sigue al sujeto. « Les jardinières rencontrent un artiste »: el COD no cambia.',
              },
            },
          ],
        },
        {
          kind: 'table',
          caption: {
            fr: 'Trois repères pour décider',
            es: 'Tres pistas para decidir',
          },
          headers: [
            { fr: 'Repère', es: 'Pista' },
            { fr: 'Attribut du sujet', es: 'Atributo del sujeto' },
            'COD',
          ],
          rows: [
            [
              { fr: 'Le verbe', es: 'El verbo' },
              {
                fr: 'verbe d’état, remplaçable par « être »',
                es: 'verbo de estado, se puede reemplazar por « être »',
              },
              { fr: 'verbe d’action', es: 'verbo de acción' },
            ],
            [
              {
                fr: 'Le sujet et le complément',
                es: 'El sujeto y el complemento',
              },
              {
                fr: 'la même personne ou la même chose',
                es: 'la misma persona o la misma cosa',
              },
              {
                fr: 'deux personnes ou deux choses',
                es: 'dos personas o dos cosas',
              },
            ],
            [
              {
                fr: 'L’accord avec le sujet',
                es: 'La concordancia con el sujeto',
              },
              { fr: 'oui', es: 'sí' },
              { fr: 'non', es: 'no' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Épithète ou attribut ?',
            es: '¿Épithète o atributo?',
          },
          body: {
            fr: 'Dans « un chemin étroit », l’adjectif est placé à côté du nom, à l’intérieur du groupe nominal : il est **épithète**. Dans « Le chemin est étroit », un verbe d’état le sépare du nom : il est **attribut du sujet**.\n\nDans les deux cas, il s’accorde avec le nom.',
            es: 'En « un chemin étroit », el adjetivo está al lado del sustantivo, dentro del grupo nominal: es *épithète*. En « Le chemin est étroit », un verbo de estado lo separa del sustantivo: es **atributo del sujeto**.\n\nEn los dos casos concuerda con el sustantivo.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Attribut ou COD ?',
            es: '¿Atributo o COD?',
          },
          lab: {
            id: 'tagger',
            mode: 'fonctions',
            tags: ['sujet', 'verbe', 'attribut', 'cod'],
            sentences: [
              {
                tokens: [
                  { text: 'Nadia', tag: 'sujet' },
                  { text: 'est', tag: 'verbe' },
                  { text: 'une cuisinière.', tag: 'attribut' },
                ],
              },
              {
                tokens: [
                  { text: 'Nadia', tag: 'sujet' },
                  { text: 'appelle', tag: 'verbe' },
                  { text: 'une cuisinière.', tag: 'cod' },
                ],
              },
              {
                tokens: [
                  { text: 'Ces enfants', tag: 'sujet' },
                  { text: 'deviennent', tag: 'verbe' },
                  { text: 'de bons nageurs.', tag: 'attribut' },
                ],
              },
              {
                tokens: [
                  { text: 'Ces enfants', tag: 'sujet' },
                  { text: 'applaudissent', tag: 'verbe' },
                  { text: 'les nageurs.', tag: 'cod' },
                ],
              },
              {
                tokens: [
                  { text: 'Le ciel', tag: 'sujet' },
                  { text: 'reste', tag: 'verbe' },
                  { text: 'gris.', tag: 'attribut' },
                ],
              },
              {
                tokens: [
                  { text: 'Le peintre', tag: 'sujet' },
                  { text: 'choisit', tag: 'verbe' },
                  { text: 'le gris.', tag: 'cod' },
                ],
              },
            ],
          },
          caption: {
            fr: 'Les phrases vont par deux. Dans chaque paire, un seul verbe peut être remplacé par « être ».',
            es: 'Las oraciones van de dos en dos. En cada par, un solo verbo se puede reemplazar por « être ».',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-attribut-ou-cod',
            kind: 'choice',
            prompt: {
              fr: 'Dans « Le vent pousse les nuages », quelle est la fonction de « les nuages » ?',
              es: 'En « Le vent pousse les nuages », ¿cuál es la función de « les nuages »?',
            },
            options: [
              {
                id: 'a',
                text: { fr: 'attribut du sujet', es: 'atributo del sujeto' },
              },
              { id: 'b', text: 'COD' },
              { id: 'c', text: { fr: 'sujet', es: 'sujeto' } },
            ],
            answer: 'b',
            hint: {
              fr: 'Remplace « pousse » par « est ». La phrase garde-t-elle son sens ?',
              es: 'Reemplaza « pousse » por « est ». ¿La oración conserva su sentido?',
            },
            explanation: {
              fr: '« Le vent est les nuages » n’a pas de sens. Le vent et les nuages sont deux choses différentes, et « pousse » raconte une action : « les nuages » est un COD.',
              es: '« Le vent est les nuages » no tiene sentido. El viento y las nubes son dos cosas distintas y « pousse » cuenta una acción: « les nuages » es un COD.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Les **verbes d’état** (être, paraître, sembler, devenir, rester) relient le sujet à une information sur lui.',
      es: 'Los **verbos de estado** (être, paraître, sembler, devenir, rester) unen el sujeto con una información sobre él.',
    },
    {
      fr: 'L’**attribut du sujet** suit un verbe d’état et dit ce qu’est le sujet ou comment il est.',
      es: 'El **atributo del sujeto** sigue a un verbo de estado y dice qué es el sujeto o cómo es.',
    },
    {
      fr: 'L’attribut **s’accorde** en genre et en nombre avec le sujet : « Les rues sont étroites. »',
      es: 'El atributo **concuerda** en género y número con el sujeto: « Les rues sont étroites. »',
    },
    {
      fr: 'Pour distinguer un attribut d’un COD, on remplace le verbe par « être » : si le sens reste, c’est un attribut.',
      es: 'Para distinguir un atributo de un COD, se reemplaza el verbo por « être »: si el sentido se conserva, es un atributo.',
    },
  ],
  terms: [
    {
      term: { fr: 'verbe d’état', es: 'verbe d’état (verbo de estado)' },
      definition: {
        fr: 'Verbe qui ne raconte pas une action et qui relie le sujet à son attribut : être, sembler, devenir.',
        es: 'Verbo que no cuenta una acción y que une el sujeto con su atributo: être, sembler, devenir.',
      },
    },
    {
      term: {
        fr: 'attribut du sujet',
        es: 'attribut du sujet (atributo del sujeto)',
      },
      definition: {
        fr: 'Mot ou groupe placé après un verbe d’état, qui dit ce qu’est le sujet ou comment il est.',
        es: 'Palabra o grupo colocado después de un verbo de estado, que dice qué es el sujeto o cómo es.',
      },
    },
    {
      term: { fr: 'accord', es: 'accord (concordancia)' },
      definition: {
        fr: 'Le fait qu’un mot prenne le genre et le nombre d’un autre mot.',
        es: 'El hecho de que una palabra tome el género y el número de otra palabra.',
      },
    },
    {
      term: { fr: 'épithète', es: 'épithète' },
      definition: {
        fr: 'Adjectif placé à côté du nom, dans le groupe nominal : « un chemin étroit ».',
        es: 'Adjetivo colocado al lado del sustantivo, dentro del grupo nominal: « un chemin étroit ».',
      },
    },
    {
      term: {
        fr: 'COD',
        es: 'COD (objeto directo)',
      },
      definition: {
        fr: 'Complément d’un verbe d’action, sans préposition. Il désigne autre chose que le sujet.',
        es: 'Complemento de un verbo de acción, sin preposición. Designa algo distinto del sujeto.',
      },
    },
  ],
  practice: [
    {
      id: 'trier-etat-action',
      kind: 'classify',
      prompt: {
        fr: 'Verbe d’état ou verbe d’action ?',
        es: '¿Verbo de estado o verbo de acción?',
      },
      categories: [
        { id: 'etat', label: { fr: 'Verbe d’état', es: 'Verbo de estado' } },
        {
          id: 'action',
          label: { fr: 'Verbe d’action', es: 'Verbo de acción' },
        },
      ],
      items: [
        { id: 'v1', text: 'sembler', category: 'etat' },
        { id: 'v2', text: 'courir', category: 'action' },
        { id: 'v3', text: 'devenir', category: 'etat' },
        { id: 'v4', text: 'paraître', category: 'etat' },
        { id: 'v5', text: 'écrire', category: 'action' },
        { id: 'v6', text: 'rester', category: 'etat' },
        { id: 'v7', text: 'attraper', category: 'action' },
        { id: 'v8', text: 'être', category: 'etat' },
      ],
      hint: {
        fr: 'Essaie chaque verbe dans « Elle … calme ». Si la phrase marche, c’est un verbe d’état.',
        es: 'Prueba cada verbo en « Elle … calme ». Si la oración funciona, es un verbo de estado.',
      },
      explanation: {
        fr: '« Elle semble calme », « devient calme », « paraît calme », « reste calme », « est calme » : cinq verbes d’état. « courir », « écrire » et « attraper » racontent une action.',
        es: '« Elle semble calme », « devient calme », « paraît calme », « reste calme », « est calme »: cinco verbos de estado. « courir », « écrire » y « attraper » cuentan una acción.',
      },
    },
    {
      id: 'trouver-attribut',
      kind: 'choice',
      prompt: {
        fr: 'Quel est l’attribut du sujet dans « Mes cousins sont très bavards » ?',
        es: '¿Cuál es el atributo del sujeto en « Mes cousins sont très bavards »?',
      },
      options: [
        { id: 'a', text: 'Mes cousins' },
        { id: 'b', text: 'sont' },
        { id: 'c', text: 'très bavards' },
      ],
      answer: 'c',
      hint: {
        fr: 'Cherche le groupe qui dit comment sont les cousins.',
        es: 'Busca el grupo que dice cómo son los primos.',
      },
      explanation: {
        fr: '« sont » est le verbe « être ». « très bavards » dit comment sont les cousins : c’est l’attribut du sujet.',
        es: '« sont » es el verbo « être ». « très bavards » dice cómo son los primos: es el atributo del sujeto.',
      },
    },
    {
      id: 'vrai-faux-lieu',
      kind: 'truefalse',
      prompt: {
        fr: 'Dans « Les clés sont dans le tiroir », le groupe « dans le tiroir » est un attribut du sujet.',
        es: 'En « Les clés sont dans le tiroir », el grupo « dans le tiroir » es un atributo del sujeto.',
      },
      answer: false,
      hint: {
        fr: 'À quelle question ce groupe répond-il ?',
        es: '¿A qué pregunta responde ese grupo?',
      },
      explanation: {
        fr: 'Faux. « dans le tiroir » répond à « où ? » : il indique un lieu. Un attribut dit ce qu’est le sujet ou comment il est.',
        es: 'Falso. « dans le tiroir » responde a « où ? »: indica un lugar. Un atributo dice qué es el sujeto o cómo es.',
      },
    },
    {
      id: 'accorder-trois',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis la bonne forme de chaque attribut.',
        es: 'Elige la forma correcta de cada atributo.',
      },
      text: 'La soupe est {1}. Les chemins deviennent {2}. Mes sœurs semblent {3}.',
      gaps: [
        { id: '1', options: ['chaud', 'chaude', 'chaudes'], answer: 1 },
        { id: '2', options: ['boueux', 'boueuse', 'boueuses'], answer: 0 },
        { id: '3', options: ['ravi', 'ravis', 'ravies'], answer: 2 },
      ],
      hint: {
        fr: 'Donne le genre et le nombre de chaque sujet avant de choisir.',
        es: 'Da el género y el número de cada sujeto antes de elegir.',
      },
      explanation: {
        fr: '« La soupe » est féminin singulier : « chaude ». « Les chemins » est masculin pluriel : « boueux ». « Mes sœurs » est féminin pluriel : « ravies ».',
        es: '« La soupe » es femenino singular: « chaude ». « Les chemins » es masculino plural: « boueux ». « Mes sœurs » es femenino plural: « ravies ».',
      },
    },
    {
      id: 'ecrire-heureuses',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Accorde l’adjectif « heureux » pour compléter : « Les deux chanteuses paraissent … »',
        es: 'Haz concordar el adjetivo « heureux » para completar: « Les deux chanteuses paraissent … »',
      },
      answers: ['heureuses'],
      hint: {
        fr: 'Le sujet est « Les deux chanteuses » : quel genre, quel nombre ?',
        es: 'El sujeto es « Les deux chanteuses »: ¿qué género, qué número?',
      },
      explanation: {
        fr: '« Les deux chanteuses » est féminin pluriel. « heureux » devient « heureuse » au féminin, puis « heureuses » au pluriel.',
        es: '« Les deux chanteuses » es femenino plural. « heureux » se vuelve « heureuse » en femenino y luego « heureuses » en plural.',
      },
    },
    {
      id: 'trier-attribut-cod',
      kind: 'classify',
      prompt: {
        fr: 'Le groupe entre crochets est-il un attribut du sujet ou un COD ?',
        es: 'El grupo entre corchetes, ¿es un atributo del sujeto o un COD?',
      },
      categories: [
        {
          id: 'attribut',
          label: { fr: 'Attribut du sujet', es: 'Atributo del sujeto' },
        },
        { id: 'cod', label: 'COD' },
      ],
      items: [
        { id: 'a1', text: 'Ce garçon est [mon voisin].', category: 'attribut' },
        { id: 'a2', text: 'Ce garçon salue [mon voisin].', category: 'cod' },
        {
          id: 'a3',
          text: 'La chenille devient [un papillon].',
          category: 'attribut',
        },
        {
          id: 'a4',
          text: 'La mésange attrape [un papillon].',
          category: 'cod',
        },
        {
          id: 'a5',
          text: 'Ton dessin semble [terminé].',
          category: 'attribut',
        },
        { id: 'a6', text: 'Tu ranges [ton dessin].', category: 'cod' },
      ],
      hint: {
        fr: 'Remplace le verbe par « est ». La phrase veut-elle encore dire presque la même chose ?',
        es: 'Reemplaza el verbo por « est ». ¿La oración sigue diciendo casi lo mismo?',
      },
      explanation: {
        fr: 'Après « est », « devient » et « semble », le groupe parle du sujet : attribut. Après « salue », « attrape » et « ranges », il désigne autre chose que le sujet : COD.',
        es: 'Después de « est », « devient » y « semble », el grupo habla del sujeto: atributo. Después de « salue », « attrape » y « ranges », designa algo distinto del sujeto: COD.',
      },
    },
    {
      id: 'relier-sujet-attribut',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque sujet à la suite qui s’accorde avec lui.',
        es: 'Une cada sujeto con la continuación que concuerda con él.',
      },
      pairs: [
        { id: 'r1', left: 'Le lac', right: 'est profond.' },
        { id: 'r2', left: 'La rivière', right: 'est profonde.' },
        { id: 'r3', left: 'Les lacs', right: 'sont profonds.' },
        { id: 'r4', left: 'Les rivières', right: 'sont profondes.' },
      ],
      hint: {
        fr: 'Regarde le verbe pour le nombre, puis la fin de l’adjectif pour le genre.',
        es: 'Mira el verbo para el número y luego el final del adjetivo para el género.',
      },
      explanation: {
        fr: '« lac » est masculin, « rivière » est féminin. Le « e » marque le féminin, le « s » marque le pluriel.',
        es: '« lac » es masculino, « rivière » es femenino. La « e » marca el femenino y la « s » marca el plural.',
      },
    },
    {
      id: 'ordre-attribut',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: 'Remets les groupes en ordre. La phrase commence par le complément de temps.',
        es: 'Ordena los grupos. La oración empieza por el complemento de tiempo.',
      },
      items: [
        { id: 'o1', text: 'Après l’orage,' },
        { id: 'o2', text: 'les rues' },
        { id: 'o3', text: 'paraissent' },
        { id: 'o4', text: 'désertes.' },
      ],
      hint: {
        fr: 'Après le complément de temps viennent le sujet, le verbe d’état, puis l’attribut.',
        es: 'Después del complemento de tiempo vienen el sujeto, el verbo de estado y luego el atributo.',
      },
      explanation: {
        fr: '« Après l’orage, les rues paraissent désertes. » L’attribut « désertes » s’accorde avec le sujet « les rues », féminin pluriel.',
        es: '« Après l’orage, les rues paraissent désertes. » El atributo « désertes » concuerda con el sujeto « les rues », femenino plural.',
      },
    },
    {
      id: 'epithete-ou-attribut',
      kind: 'choice',
      prompt: {
        fr: 'Dans quelle phrase l’adjectif « rouge » est-il attribut du sujet ?',
        es: '¿En qué oración el adjetivo « rouge » es atributo del sujeto?',
      },
      options: [
        { id: 'a', text: 'Elle porte un foulard rouge.' },
        { id: 'b', text: 'Son foulard est rouge.' },
        { id: 'c', text: 'Le foulard rouge flotte au vent.' },
      ],
      answer: 'b',
      hint: {
        fr: 'Cherche la phrase où un verbe d’état sépare l’adjectif du nom.',
        es: 'Busca la oración donde un verbo de estado separa el adjetivo del sustantivo.',
      },
      explanation: {
        fr: 'Dans « Son foulard est rouge », le verbe « est » sépare « rouge » de « foulard » : attribut du sujet. Dans les deux autres phrases, « rouge » est à côté du nom : épithète.',
        es: 'En « Son foulard est rouge », el verbo « est » separa « rouge » de « foulard »: atributo del sujeto. En las otras dos oraciones, « rouge » está al lado del sustantivo: *épithète*.',
      },
    },
    {
      id: 'compter-attributs',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Dans « Le caméléon devient vert et il observe une mouche », combien y a-t-il d’attributs du sujet ?',
        es: 'En « Le caméléon devient vert et il observe une mouche », ¿cuántos atributos del sujeto hay?',
      },
      answers: ['1'],
      hint: {
        fr: 'Il y a deux verbes. Lequel est un verbe d’état ?',
        es: 'Hay dos verbos. ¿Cuál es un verbo de estado?',
      },
      explanation: {
        fr: 'Un seul : « vert », après le verbe d’état « devient ». « une mouche » suit le verbe d’action « observe » : c’est un COD.',
        es: 'Uno solo: « vert », después del verbo de estado « devient ». « une mouche » sigue al verbo de acción « observe »: es un COD.',
      },
    },
    {
      id: 'probleme-corriger',
      kind: 'choice',
      prompt: {
        fr: 'Sami écrit : « Mes tantes semblent fatigué. » Comment corriger le dernier mot ?',
        es: 'Sami escribe: « Mes tantes semblent fatigué. » ¿Cómo se corrige la última palabra?',
      },
      options: [
        { id: 'a', text: 'fatigués' },
        { id: 'b', text: 'fatiguée' },
        { id: 'c', text: 'fatiguées' },
        {
          id: 'd',
          text: {
            fr: 'Il n’y a rien à corriger.',
            es: 'No hay nada que corregir.',
          },
        },
      ],
      answer: 'c',
      hint: {
        fr: 'Quel est le sujet de « semblent » ? Donne son genre et son nombre.',
        es: '¿Cuál es el sujeto de « semblent »? Da su género y su número.',
      },
      explanation: {
        fr: 'Le sujet « Mes tantes » est féminin pluriel. L’attribut prend un « e » et un « s » : « fatiguées ».',
        es: 'El sujeto « Mes tantes » es femenino plural. El atributo lleva una « e » y una « s »: « fatiguées ».',
      },
    },
    {
      id: 'probleme-pluriel',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Mets cette phrase au pluriel et écris-la en entier : « La tortue est lente. »',
        es: 'Pon esta oración en plural y escríbela entera: « La tortue est lente. »',
      },
      answers: ['Les tortues sont lentes'],
      hint: {
        fr: 'Quatre mots changent : le déterminant, le nom, le verbe et l’attribut.',
        es: 'Cambian cuatro palabras: el determinante, el sustantivo, el verbo y el atributo.',
      },
      explanation: {
        fr: '« Les tortues sont lentes. » Le sujet passe au pluriel, le verbe s’accorde avec lui, et l’attribut aussi : féminin pluriel.',
        es: '« Les tortues sont lentes. » El sujeto pasa al plural, el verbo concuerda con él y el atributo también: femenino plural.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-verbe-etat',
      kind: 'choice',
      prompt: {
        fr: 'Lequel de ces verbes est un verbe d’état ?',
        es: '¿Cuál de estos verbos es un verbo de estado?',
      },
      options: [
        { id: 'a', text: 'devenir' },
        { id: 'b', text: 'donner' },
        { id: 'c', text: 'dessiner' },
        { id: 'd', text: 'descendre' },
      ],
      answer: 'a',
      explanation: {
        fr: '« Il devient grand » peut se dire « Il est grand ». Les trois autres verbes racontent une action.',
        es: '« Il devient grand » se puede decir « Il est grand ». Los otros tres verbos cuentan una acción.',
      },
    },
    {
      id: 'quiz-attribut',
      kind: 'choice',
      prompt: {
        fr: 'Quel est l’attribut du sujet dans « Au lever du jour, la plage semblait immense » ?',
        es: '¿Cuál es el atributo del sujeto en « Au lever du jour, la plage semblait immense »?',
      },
      options: [
        { id: 'a', text: 'Au lever du jour' },
        { id: 'b', text: 'la plage' },
        { id: 'c', text: 'semblait' },
        { id: 'd', text: 'immense' },
      ],
      answer: 'd',
      explanation: {
        fr: '« semblait » est un verbe d’état. « immense » dit comment était la plage : c’est l’attribut du sujet « la plage ».',
        es: '« semblait » es un verbo de estado. « immense » dice cómo era la playa: es el atributo del sujeto « la plage ».',
      },
    },
    {
      id: 'quiz-accord',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis la bonne forme de chaque attribut.',
        es: 'Elige la forma correcta de cada atributo.',
      },
      text: 'Ma voisine est {1}. Ses chiens restent {2}.',
      gaps: [
        { id: '1', options: ['gentil', 'gentille', 'gentils'], answer: 1 },
        { id: '2', options: ['calme', 'calmes'], answer: 1 },
      ],
      explanation: {
        fr: '« Ma voisine » est féminin singulier : « gentille ». « Ses chiens » est masculin pluriel : « calmes ».',
        es: '« Ma voisine » es femenino singular: « gentille ». « Ses chiens » es masculino plural: « calmes ».',
      },
    },
    {
      id: 'quiz-vrai-faux-cod',
      kind: 'truefalse',
      prompt: {
        fr: 'Dans « Le boulanger prépare une tarte », le groupe « une tarte » est un attribut du sujet.',
        es: 'En « Le boulanger prépare une tarte », el grupo « une tarte » es un atributo del sujeto.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. « prépare » raconte une action, et le boulanger et la tarte sont deux choses différentes : « une tarte » est un COD.',
        es: 'Falso. « prépare » cuenta una acción, y el panadero y la tarta son dos cosas distintas: « une tarte » es un COD.',
      },
    },
    {
      id: 'quiz-trier',
      kind: 'classify',
      prompt: {
        fr: 'Le groupe entre crochets est-il un attribut du sujet ou un COD ?',
        es: 'El grupo entre corchetes, ¿es un atributo del sujeto o un COD?',
      },
      categories: [
        {
          id: 'attribut',
          label: { fr: 'Attribut du sujet', es: 'Atributo del sujeto' },
        },
        { id: 'cod', label: 'COD' },
      ],
      items: [
        { id: 't1', text: 'Hugo est [un gardien].', category: 'attribut' },
        { id: 't2', text: 'Hugo remplace [un gardien].', category: 'cod' },
        {
          id: 't3',
          text: 'Les feuilles deviennent [jaunes].',
          category: 'attribut',
        },
        { id: 't4', text: 'Le vent emporte [les feuilles].', category: 'cod' },
      ],
      explanation: {
        fr: '« est » et « deviennent » sont des verbes d’état : le groupe qui suit est un attribut. « remplace » et « emporte » racontent une action : le groupe qui suit est un COD.',
        es: '« est » y « deviennent » son verbos de estado: el grupo que sigue es un atributo. « remplace » y « emporte » cuentan una acción: el grupo que sigue es un COD.',
      },
    },
    {
      id: 'quiz-ecrire-accord',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Accorde l’adjectif « inquiet » pour compléter : « Les mères semblent … »',
        es: 'Haz concordar el adjetivo « inquiet » para completar: « Les mères semblent … »',
      },
      answers: ['inquiètes'],
      explanation: {
        fr: '« Les mères » est féminin pluriel. « inquiet » devient « inquiète » au féminin, puis « inquiètes » au pluriel.',
        es: '« Les mères » es femenino plural. « inquiet » se vuelve « inquiète » en femenino y luego « inquiètes » en plural.',
      },
    },
    {
      id: 'quiz-pourquoi-es',
      kind: 'choice',
      prompt: {
        fr: 'Pourquoi écrit-on « Les routes sont glissantes » avec « -es » ?',
        es: '¿Por qué se escribe « Les routes sont glissantes » con « -es »?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'L’attribut s’accorde avec le sujet « Les routes », féminin pluriel.',
            es: 'El atributo concuerda con el sujeto « Les routes », femenino plural.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'L’attribut s’accorde avec le verbe « sont ».',
            es: 'El atributo concuerda con el verbo « sont ».',
          },
        },
        {
          id: 'c',
          text: {
            fr: '« glissantes » est un COD.',
            es: '« glissantes » es un COD.',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Tous les adjectifs prennent « -es » après « sont ».',
            es: 'Todos los adjetivos llevan « -es » después de « sont ».',
          },
        },
      ],
      answer: 'a',
      explanation: {
        fr: 'L’attribut prend le genre et le nombre du sujet. « routes » est féminin pluriel, donc « glissantes ». Avec « Les chemins », on écrirait « glissants ».',
        es: 'El atributo toma el género y el número del sujeto. « routes » es femenino plural, entonces « glissantes ». Con « Les chemins » se escribiría « glissants ».',
      },
    },
    {
      id: 'quiz-epithete',
      kind: 'choice',
      prompt: {
        fr: 'Dans « Une pluie fine tombe », l’adjectif « fine » est :',
        es: 'En « Une pluie fine tombe », el adjetivo « fine » es:',
      },
      options: [
        { id: 'a', text: 'épithète' },
        {
          id: 'b',
          text: { fr: 'attribut du sujet', es: 'atributo del sujeto' },
        },
        { id: 'c', text: 'COD' },
      ],
      answer: 'a',
      explanation: {
        fr: '« fine » est placé à côté du nom « pluie », dans le groupe nominal, et « tombe » n’est pas un verbe d’état : l’adjectif est épithète.',
        es: '« fine » está al lado del sustantivo « pluie », dentro del grupo nominal, y « tombe » no es un verbo de estado: el adjetivo es *épithète*.',
      },
    },
  ],
  flashcards: [
    {
      id: 'cinq-verbes-etat',
      front: {
        fr: 'Cite cinq verbes d’état.',
        es: 'Nombra cinco verbos de estado del francés.',
      },
      back: {
        fr: 'être, paraître, sembler, devenir, rester. Il y a aussi demeurer et avoir l’air.',
        es: 'être, paraître, sembler, devenir, rester. También están demeurer y avoir l’air.',
      },
    },
    {
      id: 'definition-attribut',
      front: {
        fr: 'Qu’est-ce que l’attribut du sujet ?',
        es: '¿Qué es el atributo del sujeto?',
      },
      back: {
        fr: 'Le mot ou le groupe placé après un verbe d’état, qui dit ce qu’est le sujet ou comment il est.',
        es: 'La palabra o el grupo colocado después de un verbo de estado, que dice qué es el sujeto o cómo es.',
      },
    },
    {
      id: 'accord-attribut',
      front: {
        fr: 'Avec quoi l’attribut s’accorde-t-il ?',
        es: '¿Con qué concuerda el atributo?',
      },
      back: {
        fr: 'Avec le sujet, en genre et en nombre.',
        es: 'Con el sujeto, en género y en número.',
      },
    },
    {
      id: 'attribut-ou-cod',
      front: {
        fr: 'Comment distinguer un attribut du sujet d’un COD ?',
        es: '¿Cómo se distingue un atributo del sujeto de un COD?',
      },
      back: {
        fr: 'On remplace le verbe par « être ». Si le sens reste, c’est un attribut : il désigne la même chose que le sujet.',
        es: 'Se reemplaza el verbo por « être ». Si el sentido se conserva, es un atributo: designa lo mismo que el sujeto.',
      },
    },
    {
      id: 'filles-contentes',
      front: {
        fr: '« Les filles sont (content). » Comment écris-tu l’adjectif ?',
        es: '« Les filles sont (content). » ¿Cómo escribes el adjetivo?',
      },
      back: {
        fr: '« contentes » : féminin pluriel, comme le sujet.',
        es: '« contentes »: femenino plural, como el sujeto.',
      },
    },
    {
      id: 'epithete-attribut',
      front: {
        fr: 'Quelle différence entre un adjectif épithète et un adjectif attribut ?',
        es: '¿Qué diferencia hay entre un adjetivo *épithète* y un adjetivo atributo?',
      },
      back: {
        fr: 'L’épithète est à côté du nom : « un ciel gris ». L’attribut vient après un verbe d’état : « Le ciel est gris. »',
        es: 'El *épithète* está al lado del sustantivo: « un ciel gris ». El atributo viene después de un verbo de estado: « Le ciel est gris. »',
      },
    },
  ],
}
