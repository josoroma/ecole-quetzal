import type { Lesson } from '@/lib/content/schema'

export const CM2_FRANCAIS_TYPES_ET_FORMES_DE_PHRASES: Lesson = {
  slug: 'types-et-formes-de-phrases',
  title: {
    fr: 'Informer, questionner, ordonner : reconnaître les types et les formes de phrases',
    es: 'Informar, preguntar, ordenar: reconocer los tipos y las formas de oración',
  },
  summary: {
    fr: 'Une phrase peut donner une information, poser une question ou demander d’agir. Tu vas reconnaître son type, poser une question de trois façons, mettre une phrase à la forme négative et compter ses verbes pour savoir si elle est simple ou complexe.',
    es: 'Una oración puede dar una información, hacer una pregunta o pedir que alguien actúe. Vas a reconocer su tipo, hacer una pregunta de tres maneras, poner una oración en forma negativa y contar sus verbos para saber si es simple o compuesta.',
  },
  minutes: 50,
  objectives: [
    {
      fr: 'Je sais reconnaître une phrase déclarative, interrogative ou impérative.',
      es: 'Sé reconocer una oración declarativa, interrogativa o imperativa.',
    },
    {
      fr: 'Je sais poser une question de trois façons, avec « est-ce que » ou en inversant le sujet.',
      es: 'Sé hacer una pregunta de tres maneras, con « est-ce que » o invirtiendo el sujeto.',
    },
    {
      fr: 'Je sais mettre une phrase à la forme négative et reconnaître la forme exclamative.',
      es: 'Sé poner una oración en forma negativa y reconocer la forma exclamativa.',
    },
    {
      fr: 'Je sais dire si une phrase est simple ou complexe en comptant ses verbes conjugués.',
      es: 'Sé decir si una oración es simple o compuesta contando sus verbos conjugados.',
    },
  ],
  programme: ['francais-cycle3-2025'],
  sections: [
    {
      id: 'trois-types-de-phrases',
      title: {
        fr: 'Trois types de phrases pour trois intentions',
        es: 'Tres tipos de oración para tres intenciones',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Inès et Malik attendent le bus sous la pluie. Écoute leur conversation : leurs phrases ne servent pas toutes à la même chose.',
            es: 'Inès y Malik esperan el bus bajo la lluvia. Escucha su conversación: sus oraciones no sirven todas para lo mismo.',
          },
        },
        {
          kind: 'reading',
          language: 'fr',
          title: 'À l’arrêt de bus',
          paragraphs: [
            'Inès et Malik attendent le bus devant l’école. Il pleut depuis le matin.',
            '— Le bus a dix minutes de retard, dit Inès.',
            '— Est-ce que tu as ton ticket ? demande Malik.',
            '— Oui, il est dans ma poche. Et toi, as-tu le tien ?',
            '— Non, je ne l’ai pas pris. Quelle tête en l’air je suis !',
            '— Ne t’inquiète pas. Prends ce ticket, j’en ai deux.',
            '— Merci. Regarde, voilà le bus !',
            '— Monte vite. Le chauffeur n’attend jamais personne.',
          ],
          glossary: [
            {
              word: 'le tien',
              meaning: { fr: 'ton ticket à toi', es: 'el tuyo, tu boleto' },
            },
            {
              word: 'une tête en l’air',
              meaning: {
                fr: 'quelqu’un qui oublie souvent les choses',
                es: 'alguien que olvida las cosas a menudo, un despistado',
              },
            },
            {
              word: 'Ne t’inquiète pas',
              meaning: { fr: 'ne te fais pas de souci', es: 'no te preocupes' },
            },
            {
              word: 'le chauffeur',
              meaning: {
                fr: 'la personne qui conduit le bus',
                es: 'la persona que maneja el bus, el chofer',
              },
            },
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Certaines phrases du dialogue donnent une information. D’autres posent une question ou demandent à quelqu’un d’agir. Chaque intention correspond à un **type de phrase**. Toute phrase appartient à l’un des trois types.',
            es: 'Algunas oraciones del diálogo dan una información. Otras hacen una pregunta o piden a alguien que actúe. Cada intención corresponde a un *type de phrase* (**tipo de oración**). Toda oración pertenece a uno de los tres tipos.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les trois types de phrases',
            es: 'Los tres tipos de oración',
          },
          headers: [
            { fr: 'Type', es: 'Tipo' },
            { fr: 'Elle sert à', es: 'Sirve para' },
            { fr: 'Elle finit par', es: 'Termina con' },
            { fr: 'Exemple', es: 'Ejemplo' },
          ],
          rows: [
            [
              { fr: 'déclarative', es: 'declarativa (*déclarative*)' },
              { fr: 'donner une information', es: 'dar una información' },
              { fr: 'un point (.)', es: 'un punto (.)' },
              'Le bus a dix minutes de retard.',
            ],
            [
              { fr: 'interrogative', es: 'interrogativa (*interrogative*)' },
              { fr: 'poser une question', es: 'hacer una pregunta' },
              {
                fr: 'un point d’interrogation (?)',
                es: 'un signo de interrogación (?)',
              },
              'Est-ce que tu as ton ticket ?',
            ],
            [
              { fr: 'impérative', es: 'imperativa (*impérative*)' },
              {
                fr: 'donner un ordre, un conseil, une consigne',
                es: 'dar una orden, un consejo, una instrucción',
              },
              {
                fr: 'un point (.) ou un point d’exclamation (!)',
                es: 'un punto (.) o un signo de exclamación (!)',
              },
              'Prends ce ticket.',
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'La phrase impérative n’a pas de sujet écrit',
            es: 'La oración imperativa no tiene sujeto escrito',
          },
          body: {
            fr: 'Dans « Prends ce ticket », personne n’est nommé : le verbe arrive en premier. On l’appelle aussi phrase **injonctive**. Son verbe est à l’impératif, un mode que tu apprendras à conjuguer en sixième. Pour l’instant, reconnais-la : pas de sujet devant le verbe, et quelqu’un à qui l’on parle.',
            es: 'En « Prends ce ticket » no se nombra a nadie: el verbo va primero. También se llama oración *injonctive* (**exhortativa**). Su verbo está en imperativo, un modo que aprenderás a conjugar en *sixième* (primer año del *collège*). Por ahora, reconócela: no hay sujeto delante del verbo y hay alguien a quien se le habla.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-imperative',
            kind: 'choice',
            prompt: {
              fr: 'Dans le dialogue, quelle phrase est impérative ?',
              es: 'En el diálogo, ¿qué oración es imperativa?',
            },
            options: [
              { id: 'a', text: 'Monte vite.' },
              { id: 'b', text: 'Le bus a dix minutes de retard.' },
              { id: 'c', text: 'Est-ce que tu as ton ticket ?' },
              { id: 'd', text: 'Quelle tête en l’air je suis !' },
            ],
            answer: 'a',
            hint: {
              fr: 'Cherche la phrase qui demande à quelqu’un de faire quelque chose.',
              es: 'Busca la oración que le pide a alguien que haga algo.',
            },
            explanation: {
              fr: '« Monte vite » demande à Malik d’agir : le verbe vient en premier et aucun sujet n’est écrit. « Quelle tête en l’air je suis ! » finit par un point d’exclamation, mais elle ne donne aucun ordre.',
              es: '« Monte vite » le pide a Malik que actúe: el verbo va primero y no hay sujeto escrito. « Quelle tête en l’air je suis ! » termina con un signo de exclamación, pero no da ninguna orden.',
            },
          },
        },
      ],
    },
    {
      id: 'poser-une-question',
      title: {
        fr: 'Poser une question de trois façons',
        es: 'Hacer una pregunta de tres maneras',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Tu veux savoir si ton amie vient au match. Tu peux le lui demander de trois façons. Les trois questions ont le même sens, mais elles ne s’emploient pas dans les mêmes situations.',
            es: 'Quieres saber si tu amiga viene al partido. Puedes preguntárselo de tres maneras. Las tres preguntas tienen el mismo sentido, pero no se usan en las mismas situaciones.',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              fr: '**Avec l’intonation** : « Tu viens au match ? » Les mots gardent l’ordre de la phrase déclarative et ta voix monte à la fin. On l’emploie surtout à l’oral, avec des proches.',
              es: '**Con la entonación**: « Tu viens au match ? » Las palabras conservan el orden de la oración declarativa y tu voz sube al final. Se usa sobre todo al hablar, con gente cercana.',
            },
            {
              fr: '**Avec « est-ce que »** : « Est-ce que tu viens au match ? » On place « est-ce que » au début de la phrase déclarative. Cette question convient à l’oral comme à l’écrit.',
              es: '**Con « est-ce que »**: « Est-ce que tu viens au match ? » Se coloca « est-ce que » al principio de la oración declarativa. Esta pregunta sirve tanto al hablar como al escribir.',
            },
            {
              fr: '**Avec l’inversion du sujet** : « Viens-tu au match ? » Le pronom sujet passe après le verbe et s’y attache par un trait d’union. C’est la question la plus soignée, surtout à l’écrit.',
              es: '**Con la inversión del sujeto**: « Viens-tu au match ? » El pronombre sujeto pasa después del verbo y se une a él con un guion. Es la pregunta más cuidada, sobre todo al escribir.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'Le -t- entre deux voyelles',
            es: 'La -t- entre dos vocales',
          },
          body: {
            fr: 'Quand le verbe finit par une voyelle et que le pronom commence par une voyelle (il, elle, on), on ajoute un **-t-** entre deux traits d’union : « Joue-t-il ? », « Va-t-elle ? », « A-t-on fini ? ». Ce t n’a pas de sens : il évite que deux voyelles se suivent.',
            es: 'Cuando el verbo termina en vocal y el pronombre empieza con vocal (il, elle, on), se agrega una **-t-** entre dos guiones: « Joue-t-il ? », « Va-t-elle ? », « A-t-on fini ? ». Esa t no tiene significado: evita que dos vocales vayan seguidas.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Transformer « Elle aime le football. » en question',
            es: 'Transformar « Elle aime le football. » en pregunta',
          },
          steps: [
            {
              text: {
                fr: 'Avec l’intonation : « Elle aime le football ? »',
                es: 'Con la entonación: « Elle aime le football ? »',
              },
            },
            {
              text: {
                fr: 'Avec « est-ce que » : « Est-ce qu’elle aime le football ? » Devant « elle », « que » devient « qu’ ».',
                es: 'Con « est-ce que »: « Est-ce qu’elle aime le football ? » Delante de « elle », « que » se vuelve « qu’ ».',
              },
            },
            {
              text: {
                fr: 'Avec l’inversion : « elle » passe après le verbe. « aime » finit par e et « elle » commence par e : il faut le -t-. « **Aime-t-elle** le football ? »',
                es: 'Con la inversión: « elle » pasa después del verbo. « aime » termina en e y « elle » empieza con e: hace falta la -t-. « **Aime-t-elle** le football ? »',
              },
              visual: {
                kind: 'sentence',
                parts: [
                  { text: 'Aime', tag: 'verbe' },
                  { text: '-t-' },
                  { text: 'elle', tag: 'sujet' },
                  { text: 'le football ?' },
                ],
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Quand le sujet est un nom',
            es: 'Cuando el sujeto es un sustantivo',
          },
          body: {
            fr: 'Si le sujet est un nom, il reste devant le verbe. On ajoute après le verbe le pronom qui le reprend : « Ton frère vient-il au match ? », « Les filles jouent-elles ce soir ? »',
            es: 'Si el sujeto es un sustantivo, se queda delante del verbo. Después del verbo se agrega el pronombre que lo retoma: « Ton frère vient-il au match ? », « Les filles jouent-elles ce soir ? »',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Trouve le sujet et le verbe dans chaque question',
            es: 'Encuentra el sujeto y el verbo en cada pregunta',
          },
          lab: {
            id: 'tagger',
            mode: 'fonctions',
            tags: ['sujet', 'verbe'],
            sentences: [
              {
                tokens: [
                  { text: 'Est-ce que' },
                  { text: 'tu', tag: 'sujet' },
                  { text: 'aimes', tag: 'verbe' },
                  { text: 'les mangues ?' },
                ],
              },
              {
                tokens: [
                  { text: 'Aimes', tag: 'verbe' },
                  { text: '-tu', tag: 'sujet' },
                  { text: 'les mangues ?' },
                ],
              },
              {
                tokens: [
                  { text: 'Où' },
                  { text: 'habite', tag: 'verbe' },
                  { text: '-t-' },
                  { text: 'elle ?', tag: 'sujet' },
                ],
              },
              {
                tokens: [
                  { text: 'Quand' },
                  { text: 'partons', tag: 'verbe' },
                  { text: '-nous ?', tag: 'sujet' },
                ],
              },
              {
                tokens: [
                  { text: 'Va', tag: 'verbe' },
                  { text: '-t-' },
                  { text: 'il', tag: 'sujet' },
                  { text: 'à l’école à pied ?' },
                ],
              },
              {
                tokens: [
                  { text: 'À quelle heure' },
                  { text: 'mange', tag: 'verbe' },
                  { text: '-t-' },
                  { text: 'on ?', tag: 'sujet' },
                ],
              },
            ],
          },
          caption: {
            fr: 'Laisse sans étiquette le -t-, « est-ce que » et les mots qui posent la question, comme « où » ou « quand ».',
            es: 'Deja sin etiqueta la -t-, « est-ce que » y las palabras que hacen la pregunta, como « où » o « quand ».',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-inversion',
            kind: 'choice',
            prompt: {
              fr: 'Quelle question est bien écrite ?',
              es: '¿Qué pregunta está bien escrita?',
            },
            options: [
              { id: 'a', text: 'Parle-t-il espagnol ?' },
              { id: 'b', text: 'Parle-il espagnol ?' },
              { id: 'c', text: 'Parle t’il espagnol ?' },
              { id: 'd', text: 'Parle-t-il espagnol.' },
            ],
            answer: 'a',
            hint: {
              fr: 'Regarde la dernière lettre du verbe, la première du pronom, puis le signe final.',
              es: 'Mira la última letra del verbo, la primera del pronombre y luego el signo final.',
            },
            explanation: {
              fr: '« Parle » finit par e et « il » commence par i : il faut le -t-, entre deux traits d’union, jamais avec une apostrophe. Une question finit par un point d’interrogation.',
              es: '« Parle » termina en e e « il » empieza con i: hace falta la -t-, entre dos guiones, nunca con apóstrofo. Una pregunta termina con un signo de interrogación.',
            },
          },
        },
      ],
    },
    {
      id: 'forme-negative',
      title: {
        fr: 'Dire non : la forme négative',
        es: 'Decir que no: la forma negativa',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: '« Le magasin est ouvert le dimanche. » Cette phrase est à la **forme affirmative**. Pour dire le contraire, on la met à la **forme négative** : « Le magasin n’est pas ouvert le dimanche. »\n\nLa négation est faite de deux mots qui encadrent le verbe conjugué : « ne » avant, « pas » après. Pour être plus précis, on remplace « pas » par « plus », « jamais », « rien » ou « personne ».',
            es: '« Le magasin est ouvert le dimanche. » (La tienda abre el domingo.) Esta oración está en *forme affirmative* (**forma afirmativa**). Para decir lo contrario, se pone en *forme négative* (**forma negativa**): « Le magasin n’est pas ouvert le dimanche. »\n\nEn español basta con « no ». La negación francesa tiene dos palabras que rodean al verbo conjugado: « ne » antes, « pas » después. Para ser más preciso, se reemplaza « pas » por « plus » (ya no), « jamais » (nunca), « rien » (nada) o « personne » (nadie).',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Mettre « Les enfants ont fini leurs devoirs. » à la forme négative',
            es: 'Poner « Les enfants ont fini leurs devoirs. » en forma negativa',
          },
          steps: [
            {
              text: {
                fr: 'Trouve le verbe conjugué : « ont fini ». Il est au passé composé, avec l’auxiliaire « ont » et le participe passé « fini ».',
                es: 'Encuentra el verbo conjugado: « ont fini ». Está en *passé composé*, con el auxiliar « ont » y el participio « fini ».',
              },
            },
            {
              text: {
                fr: 'Place « ne » devant l’auxiliaire et « pas » juste après lui. Le participe passé reste après « pas ».',
                es: 'Coloca « ne » delante del auxiliar y « pas » justo después de él. El participio queda después de « pas ».',
              },
            },
            {
              text: {
                fr: '« ont » commence par une voyelle : « ne » devient « n’ ». Résultat : « Les enfants **n’ont pas fini** leurs devoirs. »',
                es: '« ont » empieza con vocal: « ne » se vuelve « n’ ». Resultado: « Les enfants **n’ont pas fini** leurs devoirs. »',
              },
              visual: {
                kind: 'sentence',
                parts: [
                  { text: 'Les enfants' },
                  { text: 'n’', tag: 'adverbe' },
                  { text: 'ont', tag: 'verbe' },
                  { text: 'pas', tag: 'adverbe' },
                  { text: 'fini', tag: 'verbe' },
                  { text: 'leurs devoirs.' },
                ],
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Le « ne » qu’on n’entend pas',
            es: 'El « ne » que no se oye',
          },
          body: {
            fr: 'À l’oral, beaucoup de gens oublient le « ne » : « J’ai pas faim. » À l’écrit, les deux mots sont obligatoires : « Je n’ai pas faim. »\n\nAvec « on », la liaison cache le n’ : « On n’a pas fini » se prononce comme « On a pas fini ». Remplace « on » par « il » : « Il n’a pas fini ». Le n’ doit s’écrire.',
            es: 'Al hablar, mucha gente olvida el « ne »: « J’ai pas faim. » Al escribir, las dos palabras son obligatorias: « Je n’ai pas faim. »\n\nCon « on », el enlace esconde la n’: « On n’a pas fini » se pronuncia igual que « On a pas fini ». Reemplaza « on » por « il »: « Il n’a pas fini ». La n’ se tiene que escribir.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Étiquette le verbe et les deux mots de la négation',
            es: 'Etiqueta el verbo y las dos palabras de la negación',
          },
          lab: {
            id: 'tagger',
            mode: 'classes',
            tags: ['verbe', 'adverbe'],
            sentences: [
              {
                tokens: [
                  { text: 'Il' },
                  { text: 'ne', tag: 'adverbe' },
                  { text: 'pleut', tag: 'verbe' },
                  { text: 'plus.', tag: 'adverbe' },
                ],
              },
              {
                tokens: [
                  { text: 'Nour' },
                  { text: 'ne', tag: 'adverbe' },
                  { text: 'mange', tag: 'verbe' },
                  { text: 'jamais', tag: 'adverbe' },
                  { text: 'de' },
                  { text: 'piment.' },
                ],
              },
              {
                tokens: [
                  { text: 'Mon' },
                  { text: 'chat' },
                  { text: 'ne', tag: 'adverbe' },
                  { text: 'sort', tag: 'verbe' },
                  { text: 'pas', tag: 'adverbe' },
                  { text: 'sous' },
                  { text: 'la' },
                  { text: 'pluie.' },
                ],
              },
              {
                tokens: [
                  { text: 'Nous' },
                  { text: 'n’', tag: 'adverbe' },
                  { text: 'avons', tag: 'verbe' },
                  { text: 'plus', tag: 'adverbe' },
                  { text: 'de' },
                  { text: 'pain.' },
                ],
              },
              {
                tokens: [
                  { text: 'Les' },
                  { text: 'enfants' },
                  { text: 'n’', tag: 'adverbe' },
                  { text: 'ont', tag: 'verbe' },
                  { text: 'pas', tag: 'adverbe' },
                  { text: 'fini', tag: 'verbe' },
                  { text: 'leurs' },
                  { text: 'devoirs.' },
                ],
              },
            ],
          },
          caption: {
            fr: 'Les deux mots de la négation sont des adverbes. Au passé composé, ils encadrent l’auxiliaire, et le participe passé est aussi une partie du verbe.',
            es: 'Las dos palabras de la negación son adverbios. En *passé composé* rodean al auxiliar, y el participio también es una parte del verbo.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-negation',
            kind: 'input',
            mode: 'text',
            prompt: {
              fr: 'Mets cette phrase à la forme négative avec « jamais » : « Sami regarde la télévision le soir. »',
              es: 'Pon esta oración en forma negativa con « jamais »: « Sami regarde la télévision le soir. »',
            },
            answers: ['Sami ne regarde jamais la télévision le soir.'],
            hint: {
              fr: 'Trouve le verbe conjugué, puis encadre-le.',
              es: 'Encuentra el verbo conjugado y luego rodéalo.',
            },
            explanation: {
              fr: 'Le verbe conjugué est « regarde ». « ne » se place avant et « jamais » après : « Sami ne regarde jamais la télévision le soir. »',
              es: 'El verbo conjugado es « regarde ». « ne » va antes y « jamais » después: « Sami ne regarde jamais la télévision le soir. »',
            },
          },
        },
      ],
    },
    {
      id: 'forme-exclamative',
      title: {
        fr: 'Montrer un sentiment : la forme exclamative',
        es: 'Mostrar un sentimiento: la forma exclamativa',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Quand le bus apparaît enfin, Malik ne dit pas « Voilà le bus. » d’une voix calme. Il s’écrie : « Voilà le bus ! » Sa phrase montre qu’il est soulagé.\n\nUne phrase qui exprime un sentiment, comme la joie, la surprise, la colère ou l’admiration, est à la **forme exclamative**. À l’écrit, elle finit par un **point d’exclamation**. Elle commence souvent par « Quel », « Quelle », « Comme » ou « Que » : « Quelle belle journée ! », « Comme il fait chaud ! »',
            es: 'Cuando por fin aparece el bus, Malik no dice « Voilà le bus. » con voz tranquila. Exclama: « Voilà le bus ! » Su oración muestra que está aliviado.\n\nUna oración que expresa un sentimiento, como la alegría, la sorpresa, el enojo o la admiración, está en *forme exclamative* (**forma exclamativa**). Al escribir, termina con un **signo de exclamación**. A menudo empieza con « Quel », « Quelle », « Comme » o « Que »: « Quelle belle journée ! », « Comme il fait chaud ! »',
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
            fr: 'En espagnol, on ouvre la question avec ¿ et l’exclamation avec ¡. En français, le signe n’apparaît qu’à la fin, après une espace : « Quelle chance ! », « Tu viens ? »',
            es: 'En español, la pregunta se abre con ¿ y la exclamación con ¡. En francés, el signo solo aparece al final, después de un espacio: « Quelle chance ! », « Tu viens ? »',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: '« Quel » ne suffit pas',
            es: '« Quel » no basta',
          },
          body: {
            fr: '« Quel » commence des exclamations, mais aussi des questions. Regarde le sens et le signe final : « Quelle heure est-il ? » demande quelque chose, « Quelle chaleur ! » montre un sentiment.',
            es: '« Quel » empieza exclamaciones, pero también preguntas. Mira el sentido y el signo final: « Quelle heure est-il ? » pregunta algo, « Quelle chaleur ! » muestra un sentimiento.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Un type, et des formes',
            es: 'Un tipo y varias formas',
          },
          body: {
            fr: 'Une phrase a toujours un seul type. Elle est aussi affirmative ou négative, et elle peut en plus être exclamative. « Ne cours pas dans l’escalier ! » est impérative, négative et exclamative.',
            es: 'Una oración siempre tiene un solo tipo. Además es afirmativa o negativa, y también puede ser exclamativa. « Ne cours pas dans l’escalier ! » es imperativa, negativa y exclamativa.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Chaque phrase a un type et des formes',
            es: 'Cada oración tiene un tipo y unas formas',
          },
          headers: [
            { fr: 'Phrase', es: 'Oración' },
            { fr: 'Type', es: 'Tipo' },
            { fr: 'Affirmative ou négative', es: 'Afirmativa o negativa' },
            { fr: 'Exclamative', es: 'Exclamativa' },
          ],
          rows: [
            [
              'Il pleut depuis ce matin.',
              { fr: 'déclarative', es: 'declarativa' },
              { fr: 'affirmative', es: 'afirmativa' },
              { fr: 'non', es: 'no' },
            ],
            [
              'Comme il pleut !',
              { fr: 'déclarative', es: 'declarativa' },
              { fr: 'affirmative', es: 'afirmativa' },
              { fr: 'oui', es: 'sí' },
            ],
            [
              'Ne cours pas dans l’escalier !',
              { fr: 'impérative', es: 'imperativa' },
              { fr: 'négative', es: 'negativa' },
              { fr: 'oui', es: 'sí' },
            ],
            [
              'As-tu fermé la fenêtre ?',
              { fr: 'interrogative', es: 'interrogativa' },
              { fr: 'affirmative', es: 'afirmativa' },
              { fr: 'non', es: 'no' },
            ],
            [
              'Je n’ai jamais vu autant de pluie !',
              { fr: 'déclarative', es: 'declarativa' },
              { fr: 'négative', es: 'negativa' },
              { fr: 'oui', es: 'sí' },
            ],
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-exclamative',
            kind: 'choice',
            prompt: {
              fr: 'Quelle phrase est à la forme exclamative ?',
              es: '¿Qué oración está en forma exclamativa?',
            },
            options: [
              { id: 'a', text: 'Quel beau but !' },
              { id: 'b', text: 'Quel est ton prénom ?' },
              { id: 'c', text: 'Lance le ballon.' },
              { id: 'd', text: 'Le match commence à trois heures.' },
            ],
            answer: 'a',
            hint: {
              fr: 'Quelle phrase montre un sentiment ? Regarde aussi le signe final.',
              es: '¿Qué oración muestra un sentimiento? Mira también el signo final.',
            },
            explanation: {
              fr: '« Quel beau but ! » exprime l’admiration et finit par un point d’exclamation. « Quel est ton prénom ? » commence aussi par « Quel », mais c’est une question.',
              es: '« Quel beau but ! » expresa admiración y termina con un signo de exclamación. « Quel est ton prénom ? » también empieza con « Quel », pero es una pregunta.',
            },
          },
        },
      ],
    },
    {
      id: 'phrase-simple-ou-complexe',
      title: {
        fr: 'Compter les verbes : phrase simple ou complexe',
        es: 'Contar los verbos: oración simple o compuesta',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: '« Le soleil brille. » Cette phrase n’a qu’un verbe conjugué : c’est une **phrase simple**.\n\n« Le soleil brille et les enfants jouent dehors. » Celle-ci a deux verbes conjugués, « brille » et « jouent » : c’est une **phrase complexe**. Pour savoir si une phrase est simple ou complexe, compte ses verbes conjugués. Un seul : elle est simple. Deux ou plus : elle est complexe.',
            es: '« Le soleil brille. » Esta oración tiene un solo verbo conjugado: es una *phrase simple* (**oración simple**).\n\n« Le soleil brille et les enfants jouent dehors. » Esta tiene dos verbos conjugados, « brille » y « jouent »: es una *phrase complexe* (**oración compuesta**). Para saber si una oración es simple o compuesta, cuenta sus verbos conjugados. Uno solo: es simple. Dos o más: es compuesta.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Ce qui ne compte pas',
            es: 'Lo que no cuenta',
          },
          body: {
            fr: 'Un infinitif n’est pas conjugué. « Ma sœur aime danser » n’a qu’un verbe conjugué, « aime » : la phrase est simple.\n\nUn temps composé compte pour un seul verbe. Dans « Nous avons mangé », « avons mangé » est un seul verbe au passé composé.',
            es: 'Un infinitivo no está conjugado. « Ma sœur aime danser » tiene un solo verbo conjugado, « aime »: la oración es simple.\n\nUn tiempo compuesto cuenta como un solo verbo. En « Nous avons mangé », « avons mangé » es un solo verbo en *passé composé*.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Compte les verbes conjugués',
            es: 'Cuenta los verbos conjugados',
          },
          lab: {
            id: 'tagger',
            mode: 'classes',
            tags: ['verbe', 'conjonction'],
            sentences: [
              {
                tokens: [
                  { text: 'Il' },
                  { text: 'pleut', tag: 'verbe' },
                  { text: 'et', tag: 'conjonction' },
                  { text: 'nous' },
                  { text: 'restons', tag: 'verbe' },
                  { text: 'à la maison.' },
                ],
              },
              {
                tokens: [
                  { text: 'Lina' },
                  { text: 'court', tag: 'verbe' },
                  { text: 'vite,' },
                  { text: 'mais', tag: 'conjonction' },
                  { text: 'elle' },
                  { text: 'rate', tag: 'verbe' },
                  { text: 'le bus.' },
                ],
              },
              {
                tokens: [
                  { text: 'Le soleil' },
                  { text: 'brille', tag: 'verbe' },
                  { text: ',' },
                  { text: 'les enfants' },
                  { text: 'jouent', tag: 'verbe' },
                  { text: 'dehors.' },
                ],
              },
              {
                tokens: [
                  { text: 'Quand', tag: 'conjonction' },
                  { text: 'la cloche' },
                  { text: 'sonne', tag: 'verbe' },
                  { text: ',' },
                  { text: 'les élèves' },
                  { text: 'sortent.', tag: 'verbe' },
                ],
              },
              {
                tokens: [
                  { text: 'Chaque matin,' },
                  { text: 'mon grand-père' },
                  { text: 'arrose', tag: 'verbe' },
                  { text: 'les fleurs du jardin.' },
                ],
              },
              {
                tokens: [
                  { text: 'Le chat' },
                  { text: 'dort', tag: 'verbe' },
                  { text: 'parce qu’', tag: 'conjonction' },
                  { text: 'il' },
                  { text: 'est', tag: 'verbe' },
                  { text: 'fatigué.' },
                ],
              },
            ],
          },
          caption: {
            fr: 'Un seul verbe : la phrase est simple. Repère aussi les mots qui relient les deux parties d’une phrase complexe.',
            es: 'Un solo verbo: la oración es simple. Encuentra también las palabras que unen las dos partes de una oración compuesta.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'La suite en sixième',
            es: 'Lo que sigue en *sixième*',
          },
          body: {
            fr: 'Les parties d’une phrase complexe peuvent être séparées par une virgule ou reliées par un mot comme « et », « mais », « quand » ou « parce que ». En sixième, tu apprendras le nom de chaque partie, la proposition, et les trois façons de les relier.',
            es: 'Las partes de una oración compuesta pueden estar separadas por una coma o unidas por una palabra como « et », « mais », « quand » o « parce que ». En *sixième* (primer año del *collège*) aprenderás el nombre de cada parte, la *proposition* (proposición), y las tres maneras de unirlas.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-simple',
            kind: 'choice',
            prompt: {
              fr: '« Mon frère veut apprendre à nager. » Cette phrase est-elle simple ou complexe ?',
              es: '« Mon frère veut apprendre à nager. » ¿Esta oración es simple o compuesta?',
            },
            options: [
              {
                id: 'a',
                text: {
                  fr: 'Simple : un seul verbe conjugué.',
                  es: 'Simple: un solo verbo conjugado.',
                },
              },
              {
                id: 'b',
                text: {
                  fr: 'Complexe : trois verbes.',
                  es: 'Compuesta: tres verbos.',
                },
              },
              {
                id: 'c',
                text: {
                  fr: 'Complexe : deux verbes conjugués.',
                  es: 'Compuesta: dos verbos conjugados.',
                },
              },
            ],
            answer: 'a',
            hint: {
              fr: 'Quels verbes changent si tu remplaces « Mon frère » par « Mes frères » ?',
              es: '¿Qué verbos cambian si reemplazas « Mon frère » por « Mes frères »?',
            },
            explanation: {
              fr: 'Seul « veut » change : « Mes frères veulent ». « apprendre » et « nager » sont à l’infinitif et ne comptent pas. La phrase est simple.',
              es: 'Solo cambia « veut »: « Mes frères veulent ». « apprendre » y « nager » están en infinitivo y no cuentan. La oración es simple.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Une phrase **déclarative** informe, une phrase **interrogative** pose une question, une phrase **impérative** demande d’agir.',
      es: 'Una oración **declarativa** informa, una oración **interrogativa** hace una pregunta, una oración **imperativa** pide que alguien actúe.',
    },
    {
      fr: 'On pose une question avec l’intonation, avec « est-ce que » ou en inversant le sujet : « Viens-tu ? », « Va-t-il ? ».',
      es: 'Una pregunta se hace con la entonación, con « est-ce que » o invirtiendo el sujeto: « Viens-tu ? », « Va-t-il ? ».',
    },
    {
      fr: 'À la **forme négative**, « ne » et « pas » (ou plus, jamais, rien, personne) encadrent le verbe conjugué. Au passé composé, ils encadrent l’auxiliaire.',
      es: 'En la **forma negativa**, « ne » y « pas » (o plus, jamais, rien, personne) rodean al verbo conjugado. En *passé composé*, rodean al auxiliar.',
    },
    {
      fr: 'La **forme exclamative** exprime un sentiment et finit par un point d’exclamation.',
      es: 'La **forma exclamativa** expresa un sentimiento y termina con un signo de exclamación.',
    },
    {
      fr: 'Une phrase **simple** a un seul verbe conjugué. Une phrase **complexe** en a deux ou plus.',
      es: 'Una oración **simple** tiene un solo verbo conjugado. Una oración **compuesta** tiene dos o más.',
    },
  ],
  terms: [
    {
      term: {
        fr: 'phrase déclarative',
        es: 'phrase déclarative (oración declarativa)',
      },
      definition: {
        fr: 'Une phrase qui donne une information. Elle finit par un point.',
        es: 'Una oración que da una información. Termina con un punto.',
      },
    },
    {
      term: {
        fr: 'phrase interrogative',
        es: 'phrase interrogative (oración interrogativa)',
      },
      definition: {
        fr: 'Une phrase qui pose une question. Elle finit par un point d’interrogation.',
        es: 'Una oración que hace una pregunta. Termina con un signo de interrogación.',
      },
    },
    {
      term: {
        fr: 'phrase impérative',
        es: 'phrase impérative (oración imperativa)',
      },
      definition: {
        fr: 'Une phrase qui demande d’agir : un ordre, un conseil, une consigne. On dit aussi phrase injonctive.',
        es: 'Una oración que pide actuar: una orden, un consejo, una instrucción. También se llama *phrase injonctive*.',
      },
    },
    {
      term: { fr: 'forme négative', es: 'forme négative (forma negativa)' },
      definition: {
        fr: 'La forme d’une phrase qui dit non, avec « ne … pas », « ne … jamais » ou « ne … plus ».',
        es: 'La forma de una oración que dice que no, con « ne … pas », « ne … jamais » o « ne … plus ».',
      },
    },
    {
      term: {
        fr: 'forme exclamative',
        es: 'forme exclamative (forma exclamativa)',
      },
      definition: {
        fr: 'La forme d’une phrase qui montre un sentiment. Elle finit par un point d’exclamation.',
        es: 'La forma de una oración que muestra un sentimiento. Termina con un signo de exclamación.',
      },
    },
    {
      term: {
        fr: 'inversion du sujet',
        es: 'inversion du sujet (inversión del sujeto)',
      },
      definition: {
        fr: 'Le pronom sujet placé après le verbe, avec un trait d’union : « Viens-tu ? »',
        es: 'El pronombre sujeto colocado después del verbo, con un guion: « Viens-tu ? »',
      },
    },
    {
      term: { fr: 'verbe conjugué', es: 'verbe conjugué (verbo conjugado)' },
      definition: {
        fr: 'Un verbe qui change quand on change le sujet ou le temps. Un infinitif n’est pas conjugué.',
        es: 'Un verbo que cambia cuando se cambia el sujeto o el tiempo. Un infinitivo no está conjugado.',
      },
    },
    {
      term: {
        fr: 'phrase complexe',
        es: 'phrase complexe (oración compuesta)',
      },
      definition: {
        fr: 'Une phrase qui contient au moins deux verbes conjugués.',
        es: 'Una oración que contiene al menos dos verbos conjugados.',
      },
    },
  ],
  practice: [
    {
      id: 'ranger-par-type',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque phrase selon son type.',
        es: 'Clasifica cada oración según su tipo.',
      },
      categories: [
        {
          id: 'declarative',
          label: { fr: 'Déclarative', es: 'Declarativa' },
        },
        {
          id: 'interrogative',
          label: { fr: 'Interrogative', es: 'Interrogativa' },
        },
        { id: 'imperative', label: { fr: 'Impérative', es: 'Imperativa' } },
      ],
      items: [
        {
          id: 'riviere',
          text: 'La rivière déborde après l’orage.',
          category: 'declarative',
        },
        {
          id: 'fenetre',
          text: 'Ferme la fenêtre, s’il te plaît.',
          category: 'imperative',
        },
        {
          id: 'ciel',
          text: 'Pourquoi le ciel est-il bleu ?',
          category: 'interrogative',
        },
        {
          id: 'demain',
          text: 'Nous partons demain matin.',
          category: 'declarative',
        },
        { id: 'bonnet', text: 'Mets ton bonnet.', category: 'imperative' },
        {
          id: 'faim',
          text: 'Est-ce que tu as faim ?',
          category: 'interrogative',
        },
        {
          id: 'chaussures',
          text: 'Range tes chaussures.',
          category: 'imperative',
        },
        {
          id: 'gare',
          text: 'Où se trouve la gare ?',
          category: 'interrogative',
        },
      ],
      hint: {
        fr: 'Demande-toi à quoi sert la phrase : informer, questionner ou faire agir ?',
        es: 'Pregúntate para qué sirve la oración: ¿informar, preguntar o hacer actuar?',
      },
      explanation: {
        fr: 'Les déclaratives informent et finissent par un point. Les interrogatives posent une question et finissent par un point d’interrogation. Les impératives demandent d’agir : le verbe vient en premier, sans sujet écrit.',
        es: 'Las declarativas informan y terminan con un punto. Las interrogativas hacen una pregunta y terminan con un signo de interrogación. Las imperativas piden actuar: el verbo va primero, sin sujeto escrito.',
      },
    },
    {
      id: 'choisir-la-ponctuation',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis le signe qui termine chaque phrase.',
        es: 'Elige el signo que termina cada oración.',
      },
      text: 'Quel âge as-tu {1} Quelle surprise {2} Je m’appelle Yuki {3}',
      gaps: [
        { id: '1', options: ['.', '?', '!'], answer: 1 },
        { id: '2', options: ['.', '?', '!'], answer: 2 },
        { id: '3', options: ['.', '?', '!'], answer: 0 },
      ],
      hint: {
        fr: 'Une phrase pose une question, une autre montre un sentiment, la dernière donne une information.',
        es: 'Una oración hace una pregunta, otra muestra un sentimiento y la última da una información.',
      },
      explanation: {
        fr: '« Quel âge as-tu ? » est une question. « Quelle surprise ! » montre un sentiment. « Je m’appelle Yuki. » donne une information.',
        es: '« Quel âge as-tu ? » es una pregunta. « Quelle surprise ! » muestra un sentimiento. « Je m’appelle Yuki. » da una información.',
      },
    },
    {
      id: 'question-est-ce-que',
      kind: 'choice',
      prompt: {
        fr: 'Comment poser la question « Tu aimes la pluie ? » avec « est-ce que » ?',
        es: '¿Cómo se hace la pregunta « Tu aimes la pluie ? » con « est-ce que »?',
      },
      options: [
        { id: 'a', text: 'Est-ce que tu aimes la pluie ?' },
        { id: 'b', text: 'Est-ce que aimes-tu la pluie ?' },
        { id: 'c', text: 'Tu aimes est-ce que la pluie ?' },
        { id: 'd', text: 'Est-ce que tu aimes la pluie.' },
      ],
      answer: 'a',
      hint: {
        fr: 'Avec « est-ce que », la suite garde l’ordre de la phrase déclarative.',
        es: 'Con « est-ce que », el resto conserva el orden de la oración declarativa.',
      },
      explanation: {
        fr: '« Est-ce que » se place au début, puis la phrase garde son ordre : sujet, verbe. On ne mélange pas « est-ce que » et l’inversion. La question finit par un point d’interrogation.',
        es: '« Est-ce que » va al principio y luego la oración conserva su orden: sujeto, verbo. No se mezcla « est-ce que » con la inversión. La pregunta termina con un signo de interrogación.',
      },
    },
    {
      id: 'inverser-vous',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Pose la même question en inversant le sujet : « Vous parlez portugais ? »',
        es: 'Haz la misma pregunta invirtiendo el sujeto: « Vous parlez portugais ? »',
      },
      answers: ['Parlez-vous portugais ?'],
      hint: {
        fr: 'Le pronom passe après le verbe. Qu’est-ce qui les relie ?',
        es: 'El pronombre pasa después del verbo. ¿Qué los une?',
      },
      explanation: {
        fr: '« vous » passe après le verbe et s’y attache par un trait d’union : « Parlez-vous portugais ? ». Pas de -t- : « vous » commence par une consonne.',
        es: '« vous » pasa después del verbo y se une a él con un guion: « Parlez-vous portugais ? ». No hay -t-: « vous » empieza con consonante.',
      },
    },
    {
      id: 'besoin-du-t',
      kind: 'multi',
      prompt: {
        fr: 'On inverse le sujet. Dans quels cas faut-il ajouter -t- entre le verbe et le pronom ?',
        es: 'Se invierte el sujeto. ¿En qué casos hay que agregar -t- entre el verbo y el pronombre?',
      },
      options: [
        { id: 'a', text: 'aime + elle' },
        { id: 'b', text: 'finit + il' },
        { id: 'c', text: 'joue + on' },
        { id: 'd', text: 'prend + elle' },
        { id: 'e', text: 'va + il' },
        { id: 'f', text: 'viens + tu' },
      ],
      answers: ['a', 'c', 'e'],
      hint: {
        fr: 'Regarde la dernière lettre du verbe et la première lettre du pronom.',
        es: 'Mira la última letra del verbo y la primera letra del pronombre.',
      },
      explanation: {
        fr: 'Le -t- s’ajoute entre une voyelle et une voyelle : aime-t-elle, joue-t-on, va-t-il. « finit-il » et « prend-elle » : le verbe finit déjà par une consonne. « viens-tu » : le pronom commence par une consonne.',
        es: 'La -t- se agrega entre vocal y vocal: aime-t-elle, joue-t-on, va-t-il. « finit-il » y « prend-elle »: el verbo ya termina en consonante. « viens-tu »: el pronombre empieza con consonante.',
      },
    },
    {
      id: 'ordonner-la-negation',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: 'Remets les mots dans l’ordre pour former une phrase négative.',
        es: 'Ordena las palabras para formar una oración negativa.',
      },
      items: [
        { id: 'a', text: 'Je' },
        { id: 'b', text: 'n’ai' },
        { id: 'c', text: 'jamais' },
        { id: 'd', text: 'vu' },
        { id: 'e', text: 'la mer.' },
      ],
      hint: {
        fr: 'Au passé composé, la négation encadre l’auxiliaire.',
        es: 'En *passé composé*, la negación rodea al auxiliar.',
      },
      explanation: {
        fr: '« Je n’ai jamais vu la mer. » « ne » et « jamais » encadrent l’auxiliaire « ai ». Le participe passé « vu » vient après.',
        es: '« Je n’ai jamais vu la mer. » (Nunca he visto el mar.) « ne » y « jamais » rodean al auxiliar « ai ». El participio « vu » va después.',
      },
    },
    {
      id: 'negation-on',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis la forme correcte.',
        es: 'Elige la forma correcta.',
      },
      text: '{1} pas encore fini nos dessins. Malika {2} jamais vu de neige.',
      gaps: [
        { id: '1', options: ['On a', 'On n’a', 'On n’ai'], answer: 1 },
        { id: '2', options: ['n’a', 'a', 'ne a'], answer: 0 },
      ],
      hint: {
        fr: 'Remplace « on » par « il » et écoute. Devant une voyelle, que devient « ne » ?',
        es: 'Reemplaza « on » por « il » y escucha. Delante de una vocal, ¿en qué se convierte « ne »?',
      },
      explanation: {
        fr: '« Il n’a pas fini », donc « On n’a pas encore fini » : le n’ ne s’entend pas, mais il s’écrit. « Malika n’a jamais vu de neige » : « ne » devient « n’ » devant « a ».',
        es: '« Il n’a pas fini », entonces « On n’a pas encore fini »: la n’ no se oye, pero se escribe. « Malika n’a jamais vu de neige »: « ne » se vuelve « n’ » delante de « a ».',
      },
    },
    {
      id: 'cocher-exclamatives',
      kind: 'multi',
      prompt: {
        fr: 'Coche les phrases à la forme exclamative.',
        es: 'Marca las oraciones en forma exclamativa.',
      },
      options: [
        { id: 'a', text: 'Comme ce gâteau sent bon !' },
        { id: 'b', text: 'Quelle heure est-il ?' },
        { id: 'c', text: 'Quel orage cette nuit !' },
        { id: 'd', text: 'Attends-moi devant la porte.' },
        { id: 'e', text: 'Que tu as grandi !' },
      ],
      answers: ['a', 'c', 'e'],
      hint: {
        fr: 'Cherche les phrases qui montrent un sentiment.',
        es: 'Busca las oraciones que muestran un sentimiento.',
      },
      explanation: {
        fr: 'Le gâteau qui sent bon, l’orage et l’enfant qui a grandi provoquent la surprise ou l’admiration : ces trois phrases finissent par un point d’exclamation. « Quelle heure est-il ? » est une question. « Attends-moi devant la porte. » donne une consigne calmement.',
        es: 'El pastel que huele bien, la tormenta y el niño que creció provocan sorpresa o admiración: esas tres oraciones terminan con un signo de exclamación. « Quelle heure est-il ? » es una pregunta. « Attends-moi devant la porte. » da una instrucción con calma.',
      },
    },
    {
      id: 'type-et-forme',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque phrase à son type et à sa forme.',
        es: 'Une cada oración con su tipo y su forma.',
      },
      pairs: [
        {
          id: 'touche',
          left: 'Ne touche pas le four !',
          right: {
            fr: 'impérative, négative et exclamative',
            es: 'imperativa, negativa y exclamativa',
          },
        },
        {
          id: 'chaud',
          left: 'Le four est chaud.',
          right: {
            fr: 'déclarative et affirmative',
            es: 'declarativa y afirmativa',
          },
        },
        {
          id: 'question',
          left: 'Le four est-il chaud ?',
          right: {
            fr: 'interrogative et affirmative',
            es: 'interrogativa y afirmativa',
          },
        },
        {
          id: 'pas-encore',
          left: 'Le four n’est pas encore chaud.',
          right: {
            fr: 'déclarative et négative',
            es: 'declarativa y negativa',
          },
        },
      ],
      hint: {
        fr: 'Pour chaque phrase, cherche d’abord son intention, puis la négation, puis le signe final.',
        es: 'En cada oración, busca primero su intención, luego la negación y luego el signo final.',
      },
      explanation: {
        fr: '« Ne touche pas le four ! » donne un ordre, avec « ne … pas » et un point d’exclamation. Les trois autres parlent du four : une information, une question, puis une information à la forme négative.',
        es: '« Ne touche pas le four ! » da una orden, con « ne … pas » y un signo de exclamación. Las otras tres hablan del horno: una información, una pregunta y luego una información en forma negativa.',
      },
    },
    {
      id: 'simple-ou-complexe',
      kind: 'classify',
      prompt: {
        fr: 'Compte les verbes conjugués, puis range chaque phrase.',
        es: 'Cuenta los verbos conjugados y luego clasifica cada oración.',
      },
      categories: [
        { id: 'simple', label: { fr: 'Phrase simple', es: 'Oración simple' } },
        {
          id: 'complexe',
          label: { fr: 'Phrase complexe', es: 'Oración compuesta' },
        },
      ],
      items: [
        {
          id: 'hirondelles',
          text: 'Les hirondelles reviennent au printemps.',
          category: 'simple',
        },
        {
          id: 'vent',
          text: 'Le vent souffle et les arbres plient.',
          category: 'complexe',
        },
        {
          id: 'guitare',
          text: 'Je voudrais apprendre à jouer de la guitare.',
          category: 'simple',
        },
        {
          id: 'jardin',
          text: 'Quand il fait beau, nous mangeons dans le jardin.',
          category: 'complexe',
        },
        {
          id: 'cahier',
          text: 'Tu as oublié ton cahier.',
          category: 'simple',
        },
        {
          id: 'parents',
          text: 'Mon père cuisine, ma mère répare le vélo.',
          category: 'complexe',
        },
      ],
      hint: {
        fr: 'Un infinitif ne compte pas. Un passé composé compte pour un seul verbe.',
        es: 'Un infinitivo no cuenta. Un *passé composé* cuenta como un solo verbo.',
      },
      explanation: {
        fr: 'Simples : « reviennent », « voudrais » (suivi de deux infinitifs), « as oublié ». Complexes : « souffle » et « plient », « fait » et « mangeons », « cuisine » et « répare ».',
        es: 'Simples: « reviennent », « voudrais » (seguido de dos infinitivos), « as oublié ». Compuestas: « souffle » y « plient », « fait » y « mangeons », « cuisine » y « répare ».',
      },
    },
    {
      id: 'train-de-kenji',
      kind: 'choice',
      prompt: {
        fr: 'Kenji écrit à sa cousine pour savoir quand son train arrive. Il veut une question soignée, avec l’inversion du sujet. Quelle phrase doit-il écrire ?',
        es: 'Kenji le escribe a su prima para saber cuándo llega su tren. Quiere una pregunta cuidada, con inversión del sujeto. ¿Qué oración debe escribir?',
      },
      options: [
        { id: 'a', text: 'À quelle heure ton train arrive-t-il ?' },
        { id: 'b', text: 'À quelle heure arrive-il ton train ?' },
        { id: 'c', text: 'À quelle heure ton train arrive ?' },
        { id: 'd', text: 'À quelle heure ton train arrive t’il ?' },
      ],
      answer: 'a',
      hint: {
        fr: 'Le sujet est un nom : il reste devant le verbe, et un pronom le reprend après.',
        es: 'El sujeto es un sustantivo: se queda delante del verbo y un pronombre lo retoma después.',
      },
      explanation: {
        fr: '« ton train » reste devant le verbe et « il » le reprend après. « arrive » finit par e et « il » commence par i : il faut le -t-, entre deux traits d’union. « À quelle heure ton train arrive ? » se dit à l’oral, mais sans inversion.',
        es: '« ton train » se queda delante del verbo e « il » lo retoma después. « arrive » termina en e e « il » empieza con i: hace falta la -t-, entre dos guiones. « À quelle heure ton train arrive ? » se dice al hablar, pero no tiene inversión.',
      },
    },
    {
      id: 'mot-pour-grand-mere',
      kind: 'choice',
      prompt: {
        fr: 'Amina écrit un mot à sa grand-mère. Elle veut lui faire penser à venir dimanche avec une phrase impérative et négative. Laquelle choisit-elle ?',
        es: 'Amina le escribe una nota a su abuela. Quiere recordarle que venga el domingo con una oración imperativa y negativa. ¿Cuál elige?',
      },
      options: [
        { id: 'a', text: 'N’oublie pas de venir dimanche.' },
        { id: 'b', text: 'Tu n’oublies pas de venir dimanche.' },
        { id: 'c', text: 'Viens dimanche.' },
        { id: 'd', text: 'Est-ce que tu viens dimanche ?' },
      ],
      answer: 'a',
      hint: {
        fr: 'Il faut deux choses : pas de sujet devant le verbe, et une négation.',
        es: 'Hacen falta dos cosas: ningún sujeto delante del verbo y una negación.',
      },
      explanation: {
        fr: '« N’oublie pas de venir dimanche. » n’a pas de sujet écrit et contient « ne … pas ». « Tu n’oublies pas… » a un sujet : elle est déclarative. « Viens dimanche. » est impérative mais affirmative. « Est-ce que tu viens dimanche ? » est une question.',
        es: '« N’oublie pas de venir dimanche. » no tiene sujeto escrito y contiene « ne … pas ». « Tu n’oublies pas… » tiene sujeto: es declarativa. « Viens dimanche. » es imperativa pero afirmativa. « Est-ce que tu viens dimanche ? » es una pregunta.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-type',
      kind: 'choice',
      prompt: {
        fr: '« Regarde ce magnifique arc-en-ciel. » De quel type est cette phrase ?',
        es: '« Regarde ce magnifique arc-en-ciel. » ¿De qué tipo es esta oración?',
      },
      options: [
        { id: 'a', text: { fr: 'impérative', es: 'imperativa' } },
        { id: 'b', text: { fr: 'déclarative', es: 'declarativa' } },
        { id: 'c', text: { fr: 'interrogative', es: 'interrogativa' } },
      ],
      answer: 'a',
      explanation: {
        fr: 'Elle demande à quelqu’un de regarder. Aucun sujet n’est écrit : le verbe « Regarde » vient en premier.',
        es: 'Le pide a alguien que mire. No hay sujeto escrito: el verbo « Regarde » va primero.',
      },
    },
    {
      id: 'quiz-trois-questions',
      kind: 'multi',
      prompt: {
        fr: 'Coche les questions bien écrites.',
        es: 'Marca las preguntas bien escritas.',
      },
      options: [
        { id: 'a', text: 'Tu as un frère ?' },
        { id: 'b', text: 'Est-ce que tu as un frère ?' },
        { id: 'c', text: 'As-tu un frère ?' },
        { id: 'd', text: 'As tu un frère ?' },
        { id: 'e', text: 'Est-ce que as-tu un frère ?' },
      ],
      answers: ['a', 'b', 'c'],
      explanation: {
        fr: 'Les trois façons de poser une question : l’intonation, « est-ce que », l’inversion. « As tu » oublie le trait d’union. « Est-ce que as-tu » mélange deux façons.',
        es: 'Las tres maneras de hacer una pregunta: la entonación, « est-ce que », la inversión. « As tu » olvida el guion. « Est-ce que as-tu » mezcla dos maneras.',
      },
    },
    {
      id: 'quiz-trait-ou-t',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis ce qui relie le verbe et le pronom.',
        es: 'Elige lo que une el verbo y el pronombre.',
      },
      text: 'Que dessine{1}elle ? Où vas{2}tu ?',
      gaps: [
        { id: '1', options: ['-t-', '-'], answer: 0 },
        { id: '2', options: ['-t-', '-'], answer: 1 },
      ],
      explanation: {
        fr: '« dessine » finit par e et « elle » commence par e : « dessine-t-elle ». « vas » finit par s : un trait d’union suffit, « vas-tu ».',
        es: '« dessine » termina en e y « elle » empieza con e: « dessine-t-elle ». « vas » termina en s: basta un guion, « vas-tu ».',
      },
    },
    {
      id: 'quiz-negative',
      kind: 'choice',
      prompt: {
        fr: '« Nous avons trouvé la sortie. » Quelle est la forme négative correcte ?',
        es: '« Nous avons trouvé la sortie. » ¿Cuál es la forma negativa correcta?',
      },
      options: [
        { id: 'a', text: 'Nous n’avons pas trouvé la sortie.' },
        { id: 'b', text: 'Nous avons pas trouvé la sortie.' },
        { id: 'c', text: 'Nous n’avons trouvé pas la sortie.' },
        { id: 'd', text: 'Nous ne avons pas trouvé la sortie.' },
      ],
      answer: 'a',
      explanation: {
        fr: '« ne » et « pas » encadrent l’auxiliaire « avons ». Devant la voyelle, « ne » devient « n’ ». À l’écrit, on ne supprime jamais le « ne ».',
        es: '« ne » y « pas » rodean al auxiliar « avons ». Delante de vocal, « ne » se vuelve « n’ ». Al escribir, nunca se suprime el « ne ».',
      },
    },
    {
      id: 'quiz-on-n-a',
      kind: 'truefalse',
      prompt: {
        fr: '« On n’a rien vu. » Cette phrase est bien écrite.',
        es: '« On n’a rien vu. » Esta oración está bien escrita.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai. La négation « ne … rien » encadre « a », et « ne » devient « n’ » devant la voyelle. Avec « il », on entend : « Il n’a rien vu ».',
        es: 'Verdadero. La negación « ne … rien » rodea a « a », y « ne » se vuelve « n’ » delante de vocal. Con « il » se oye: « Il n’a rien vu ».',
      },
    },
    {
      id: 'quiz-compter-verbes',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Combien de verbes conjugués compte cette phrase ? « Quand Ana rentre de l’école, elle boit un verre d’eau et commence ses devoirs. »',
        es: '¿Cuántos verbos conjugados tiene esta oración? « Quand Ana rentre de l’école, elle boit un verre d’eau et commence ses devoirs. »',
      },
      answers: ['3'],
      explanation: {
        fr: '« rentre », « boit » et « commence » sont conjugués : trois verbes. La phrase est complexe.',
        es: '« rentre », « boit » y « commence » están conjugados: tres verbos. La oración es compuesta.',
      },
    },
    {
      id: 'quiz-exclamative',
      kind: 'choice',
      prompt: {
        fr: 'Quelle phrase exprime un sentiment ?',
        es: '¿Qué oración expresa un sentimiento?',
      },
      options: [
        { id: 'a', text: 'Que la mer est belle ce soir !' },
        { id: 'b', text: 'Que fais-tu ce soir ?' },
        { id: 'c', text: 'La mer est calme ce soir.' },
        { id: 'd', text: 'Regarde la mer.' },
      ],
      answer: 'a',
      explanation: {
        fr: '« Que la mer est belle ce soir ! » montre l’admiration : forme exclamative. « Que fais-tu ce soir ? » commence aussi par « Que », mais c’est une question.',
        es: '« Que la mer est belle ce soir ! » muestra admiración: forma exclamativa. « Que fais-tu ce soir ? » también empieza con « Que », pero es una pregunta.',
      },
    },
    {
      id: 'quiz-simple',
      kind: 'truefalse',
      prompt: {
        fr: '« Ce matin, nous avons pris le bus pour aller au musée. » est une phrase complexe.',
        es: '« Ce matin, nous avons pris le bus pour aller au musée. » es una oración compuesta.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. « avons pris » est un seul verbe au passé composé, et « aller » est un infinitif. Un seul verbe conjugué : la phrase est simple.',
        es: 'Falso. « avons pris » es un solo verbo en *passé composé*, y « aller » es un infinitivo. Un solo verbo conjugado: la oración es simple.',
      },
    },
  ],
  flashcards: [
    {
      id: 'trois-types',
      front: {
        fr: 'Quels sont les trois types de phrases ?',
        es: '¿Cuáles son los tres tipos de oración?',
      },
      back: {
        fr: 'Déclarative, interrogative, impérative.',
        es: 'Declarativa, interrogativa, imperativa (*déclarative, interrogative, impérative*).',
      },
    },
    {
      id: 'trois-questions',
      front: {
        fr: 'Trois façons de demander à quelqu’un s’il vient ?',
        es: '¿Tres maneras de preguntarle a alguien si viene?',
      },
      back: '« Tu viens ? » « Est-ce que tu viens ? » « Viens-tu ? »',
    },
    {
      id: 'quand-le-t',
      front: {
        fr: 'Quand ajoute-t-on -t- dans une question ?',
        es: '¿Cuándo se agrega -t- en una pregunta?',
      },
      back: {
        fr: 'Entre un verbe qui finit par une voyelle et « il », « elle » ou « on » : « Va-t-il ? »',
        es: 'Entre un verbo que termina en vocal e « il », « elle » u « on »: « Va-t-il ? »',
      },
    },
    {
      id: 'place-negation',
      front: {
        fr: 'Où se placent « ne » et « pas » ?',
        es: '¿Dónde van « ne » y « pas »?',
      },
      back: {
        fr: 'Autour du verbe conjugué, ou autour de l’auxiliaire au passé composé : « Je n’ai pas vu ».',
        es: 'Alrededor del verbo conjugado, o del auxiliar en *passé composé*: « Je n’ai pas vu ».',
      },
    },
    {
      id: 'reconnaitre-exclamative',
      front: {
        fr: 'À quoi reconnaît-on une phrase exclamative ?',
        es: '¿Cómo se reconoce una oración exclamativa?',
      },
      back: {
        fr: 'Elle exprime un sentiment et finit par un point d’exclamation.',
        es: 'Expresa un sentimiento y termina con un signo de exclamación.',
      },
    },
    {
      id: 'simple-complexe',
      front: {
        fr: 'Comment savoir si une phrase est complexe ?',
        es: '¿Cómo se sabe si una oración es compuesta?',
      },
      back: {
        fr: 'Elle a au moins deux verbes conjugués.',
        es: 'Tiene al menos dos verbos conjugados.',
      },
    },
  ],
}
