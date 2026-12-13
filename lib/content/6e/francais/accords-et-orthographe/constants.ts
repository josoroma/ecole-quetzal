import type { Lesson } from '@/lib/content/schema'

export const SIXIEME_FRANCAIS_ACCORDS_ET_ORTHOGRAPHE: Lesson = {
  slug: 'accords-et-orthographe',
  title: {
    fr: 'Réussir les accords et les homophones',
    es: 'Acertar las concordancias y los homófonos',
  },
  summary: {
    fr: 'Pour bien accorder, il faut savoir quel mot commande les autres. Tu vas trouver le sujet caché, accorder le groupe nominal et le participe passé, puis choisir le bon homophone.',
    es: 'Para concordar bien, hay que saber qué palabra manda sobre las demás. Vas a encontrar el sujeto escondido, concordar el grupo nominal y el participio pasado, y elegir el homófono correcto.',
  },
  minutes: 55,
  objectives: [
    {
      fr: 'Je sais accorder le verbe avec son sujet, même quand le sujet est loin du verbe, placé après lui ou remplacé par un pronom.',
      es: 'Sé concordar el verbo con su sujeto, aunque el sujeto esté lejos del verbo, después de él o reemplazado por un pronombre.',
    },
    {
      fr: 'Je sais accorder le déterminant, le nom et l’adjectif dans un groupe nominal.',
      es: 'Sé concordar el determinante, el sustantivo y el adjetivo en un grupo nominal.',
    },
    {
      fr: 'Je sais accorder le participe passé avec être, et avec avoir quand le COD est un pronom placé avant le verbe.',
      es: 'Sé concordar el participio pasado con être, y con avoir cuando el COD es un pronombre colocado antes del verbo.',
    },
    {
      fr: 'Je sais choisir entre a et à, et et est, son et sont, on et ont, ou et où, ces et ses, leur et leurs.',
      es: 'Sé elegir entre a y à, et y est, son y sont, on y ont, ou y où, ces y ses, leur y leurs.',
    },
  ],
  programme: ['francais-cycle3-2025'],
  sections: [
    {
      id: 'trouver-le-sujet',
      title: {
        fr: 'Trouver le sujet qui commande le verbe',
        es: 'Encontrar el sujeto que manda sobre el verbo',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: '*Les feuilles de ce vieux manguier tombent en mars.* Juste avant le verbe, il y a « manguier », au singulier. Pourtant « tombent » est au pluriel. Le verbe s’accorde avec le **noyau du sujet**, « feuilles », et le mot le plus proche ne compte pas.\n\nLe sujet peut aussi être placé **après le verbe** : *Au bord du fleuve vivent des hérons.* Il peut être un **pronom** : *Ils arrivent.* Dans tous les cas, c’est le sujet qui commande l’accord.',
            es: '*Les feuilles de ce vieux manguier tombent en mars* (Las hojas de este viejo árbol de mango caen en marzo). Justo antes del verbo está « manguier », en singular. Sin embargo, « tombent » está en plural. El verbo concuerda con el *noyau du sujet* (**núcleo del sujeto**), « feuilles », y la palabra más cercana no cuenta.\n\nEl sujeto también puede ir **después del verbo**: *Au bord du fleuve vivent des hérons.* Puede ser un **pronombre**: *Ils arrivent.* En todos los casos, el sujeto es el que manda la concordancia.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Accorder un verbe dont le sujet est placé après lui',
            es: 'Concordar un verbo cuyo sujeto va después de él',
          },
          steps: [
            {
              text: {
                fr: '*Au bord du fleuve (vivre) des hérons.* Repère d’abord le verbe à conjuguer : « vivre ».',
                es: '*Au bord du fleuve (vivre) des hérons.* Localiza primero el verbo que hay que conjugar: « vivre ».',
              },
            },
            {
              text: {
                fr: 'Pose la question « Qui est-ce qui vit ? ». La réponse est « des hérons ». Le sujet est placé après le verbe.',
                es: 'Haz la pregunta « Qui est-ce qui vit ? » (¿Quién vive?). La respuesta es « des hérons ». El sujeto va después del verbo.',
              },
            },
            {
              text: {
                fr: '« Des hérons » peut être remplacé par « ils ». Le verbe s’écrit donc comme avec « ils » : *vivent*.',
                es: '« Des hérons » puede reemplazarse por « ils ». El verbo se escribe entonces como con « ils »: *vivent*.',
              },
              visual: {
                kind: 'sentence',
                parts: [
                  { text: 'Au bord du fleuve', tag: 'cc-lieu' },
                  { text: 'vivent', tag: 'verbe' },
                  { text: 'des hérons.', tag: 'sujet' },
                ],
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Le pronom devant le verbe n’est pas toujours le sujet',
            es: 'El pronombre delante del verbo no siempre es el sujeto',
          },
          body: {
            fr: 'Entre le sujet et le verbe, on trouve souvent un pronom complément : *le, la, les, nous, vous, leur*.\n\n*Ma grand-mère nous attend.* Qui est-ce qui attend ? Ma grand-mère : le verbe reste au singulier. *Le guide les conduit.* « Les » est COD : on écrit *conduit*, sans -ent.',
            es: 'Entre el sujeto y el verbo suele haber un pronombre complemento: *le, la, les, nous, vous, leur*.\n\n*Ma grand-mère nous attend* (Mi abuela nos espera). ¿Quién espera? La abuela: el verbo se queda en singular. *Le guide les conduit* (El guía los lleva). « Les » es COD: se escribe *conduit*, sin -ent.',
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'L’oreille ne suffit pas',
            es: 'El oído no basta',
          },
          body: {
            fr: 'En espagnol, on entend presque toujours le pluriel du verbe : *canta*, *cantan*. En français, *il chante* et *ils chantent* se prononcent pareil. Cherche toujours le sujet avant d’écrire la terminaison.',
            es: 'En español casi siempre se oye el plural del verbo: *canta*, *cantan*. En francés, *il chante* e *ils chantent* se pronuncian igual. Busca siempre el sujeto antes de escribir la terminación.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Sujet, verbe ou COD ?',
            es: '¿Sujeto, verbo o COD?',
          },
          lab: {
            id: 'tagger',
            mode: 'fonctions',
            tags: ['sujet', 'verbe', 'cod'],
            sentences: [
              {
                tokens: [
                  { text: 'Au bord du fleuve' },
                  { text: 'vivent', tag: 'verbe' },
                  { text: 'des hérons blancs.', tag: 'sujet' },
                ],
              },
              {
                tokens: [
                  { text: 'Les feuilles de ce vieux manguier', tag: 'sujet' },
                  { text: 'tombent', tag: 'verbe' },
                  { text: 'en mars.' },
                ],
              },
              {
                tokens: [
                  { text: 'Ma grand-mère', tag: 'sujet' },
                  { text: 'nous', tag: 'cod' },
                  { text: 'attend', tag: 'verbe' },
                  { text: 'à la gare.' },
                ],
              },
              {
                tokens: [
                  { text: 'Le guide', tag: 'sujet' },
                  { text: 'les', tag: 'cod' },
                  { text: 'conduit', tag: 'verbe' },
                  { text: 'jusqu’au sommet.' },
                ],
              },
              {
                tokens: [
                  { text: 'Mes cousins', tag: 'sujet' },
                  { text: 'les', tag: 'cod' },
                  { text: 'invitent', tag: 'verbe' },
                  { text: 'souvent.' },
                ],
              },
              {
                tokens: [
                  { text: 'Les élèves de la classe de Yuki', tag: 'sujet' },
                  { text: 'préparent', tag: 'verbe' },
                  { text: 'une exposition.', tag: 'cod' },
                ],
              },
            ],
          },
          caption: {
            fr: 'Commence par le verbe, puis demande « qui est-ce qui ? ». Le groupe qui répond est le sujet, même s’il est loin ou placé après le verbe.',
            es: 'Empieza por el verbo y luego pregunta « qui est-ce qui ? » (¿quién?). El grupo que responde es el sujeto, aunque esté lejos o después del verbo.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-sujet',
            kind: 'choice',
            prompt: {
              fr: 'Le sac des joueurs … dans le vestiaire. Quelle forme du verbe « être » faut-il écrire ?',
              es: 'Le sac des joueurs … dans le vestiaire. ¿Qué forma del verbo « être » hay que escribir?',
            },
            options: [
              { id: 'est', text: 'est' },
              { id: 'sont', text: 'sont' },
            ],
            answer: 'est',
            hint: {
              fr: 'Qu’est-ce qui est dans le vestiaire : le sac ou les joueurs ?',
              es: '¿Qué está en el vestuario: la bolsa o los jugadores?',
            },
            explanation: {
              fr: 'Le noyau du sujet est « sac », au singulier : *Le sac des joueurs est dans le vestiaire.* « Des joueurs » complète le nom « sac ».',
              es: 'El núcleo del sujeto es « sac », en singular: *Le sac des joueurs est dans le vestiaire.* « Des joueurs » completa el sustantivo « sac ».',
            },
          },
        },
      ],
    },
    {
      id: 'accords-dans-le-groupe-nominal',
      title: {
        fr: 'Accorder tout le groupe nominal',
        es: 'Concordar todo el grupo nominal',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dans un groupe nominal, le **nom** donne son genre et son nombre au déterminant et aux adjectifs : *une rivière profonde*, *des rochers glissants*.\n\nÀ l’oral, le pluriel s’entend rarement. *La feuille sèche* et *les feuilles sèches* ne diffèrent que par le déterminant. Quand le déterminant est au pluriel, mets les marques du pluriel au nom et à l’adjectif.',
            es: 'En un grupo nominal, el **sustantivo** le da su género y su número al determinante y a los adjetivos: *une rivière profonde*, *des rochers glissants*.\n\nEn la lengua oral, el plural casi no se oye. *La feuille sèche* y *les feuilles sèches* solo se diferencian por el determinante. Cuando el determinante está en plural, pon las marcas del plural en el sustantivo y en el adjetivo.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: '**Féminin** : on ajoute souvent un e (*grand*, *grande*). Certaines fins changent : *attentif*, *attentive* ; *nerveux*, *nerveuse* ; *cruel*, *cruelle* ; *brésilien*, *brésilienne*.',
              es: '**Femenino**: a menudo se añade una e (*grand*, *grande*). Algunas terminaciones cambian: *attentif*, *attentive*; *nerveux*, *nerveuse*; *cruel*, *cruelle*; *brésilien*, *brésilienne*.',
            },
            {
              fr: '**Pluriel** : on ajoute souvent un s (*noir*, *noirs*). Les mots en -eau prennent un x (*nouveaux*). Beaucoup de mots en -al font -aux (*matinal*, *matinaux*).',
              es: '**Plural**: a menudo se añade una s (*noir*, *noirs*). Las palabras en -eau llevan x (*nouveaux*). Muchas palabras en -al hacen -aux (*matinal*, *matinaux*).',
            },
            {
              fr: 'Un mot qui finit déjà par -s ou -x ne change pas au pluriel : *un repas copieux*, *des repas copieux*.',
              es: 'Una palabra que ya termina en -s o -x no cambia en plural: *un repas copieux*, *des repas copieux*.',
            },
            {
              fr: 'Un adjectif qui qualifie un nom masculin et un nom féminin se met au masculin pluriel : *une jupe et un pull bleus*.',
              es: 'Un adjetivo que califica a un sustantivo masculino y a uno femenino va en masculino plural: *une jupe et un pull bleus*.',
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Change le genre et le nombre',
            es: 'Cambia el género y el número',
          },
          lab: {
            id: 'agreement',
            phrases: [
              {
                ms: ['un', 'voyageur', 'attentif'],
                fs: ['une', 'voyageuse', 'attentive'],
                mp: ['des', 'voyageurs', 'attentifs'],
                fp: ['des', 'voyageuses', 'attentives'],
              },
              {
                ms: ['ce', 'chanteur', 'nerveux'],
                fs: ['cette', 'chanteuse', 'nerveuse'],
                mp: ['ces', 'chanteurs', 'nerveux'],
                fp: ['ces', 'chanteuses', 'nerveuses'],
              },
              {
                ms: ['le', 'roi', 'cruel'],
                fs: ['la', 'reine', 'cruelle'],
                mp: ['les', 'rois', 'cruels'],
                fp: ['les', 'reines', 'cruelles'],
              },
              {
                ms: ['mon', 'cousin', 'brésilien'],
                fs: ['ma', 'cousine', 'brésilienne'],
                mp: ['mes', 'cousins', 'brésiliens'],
                fp: ['mes', 'cousines', 'brésiliennes'],
              },
              {
                ms: ['un', 'boulanger', 'matinal'],
                fs: ['une', 'boulangère', 'matinale'],
                mp: ['des', 'boulangers', 'matinaux'],
                fp: ['des', 'boulangères', 'matinales'],
              },
            ],
          },
          caption: {
            fr: 'Regarde quelles lettres changent à chaque fois. Le déterminant, le nom et l’adjectif bougent ensemble.',
            es: 'Mira qué letras cambian cada vez. El determinante, el sustantivo y el adjetivo se mueven juntos.',
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Le genre ne suit pas toujours l’espagnol',
            es: 'El género no siempre sigue al español',
          },
          body: {
            fr: 'Beaucoup de noms changent de genre d’une langue à l’autre : *la mer* (el mar), *le lait* (la leche), *la dent* (el diente), *le nez* (la nariz), *la couleur* (el color).\n\nVérifie le genre du nom français avant d’accorder l’adjectif : *une dent cassée*, *un nez rouge*.',
            es: 'Muchos sustantivos cambian de género de un idioma al otro: *la mer* (el mar), *le lait* (la leche), *la dent* (el diente), *le nez* (la nariz), *la couleur* (el color).\n\nRevisa el género del sustantivo francés antes de concordar el adjetivo: *une dent cassée* (un diente roto), *un nez rouge* (una nariz roja).',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Le complément du nom garde sa forme',
            es: 'El complemento del nombre conserva su forma',
          },
          body: {
            fr: 'Dans *des pots de confiture*, « confiture » ne prend pas de s. C’est un complément du nom : il ne s’accorde pas avec « pots ».',
            es: 'En *des pots de confiture* (unos frascos de mermelada), « confiture » no lleva s. Es un complemento del nombre: no concuerda con « pots ».',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-gn',
            kind: 'choice',
            prompt: {
              fr: 'Quel groupe nominal est bien accordé ?',
              es: '¿Qué grupo nominal está bien concordado?',
            },
            options: [
              { id: 'journals-locals', text: 'des journals locals' },
              { id: 'journaux-locals', text: 'des journaux locals' },
              { id: 'journaux-locaux', text: 'des journaux locaux' },
              { id: 'journals-locaux', text: 'des journals locaux' },
            ],
            answer: 'journaux-locaux',
            hint: {
              fr: 'Le nom et l’adjectif finissent tous les deux par -al.',
              es: 'El sustantivo y el adjetivo terminan los dos en -al.',
            },
            explanation: {
              fr: '« Journal » et « local » font tous les deux leur pluriel en -aux : *des journaux locaux*. Le nom et l’adjectif portent la marque du pluriel.',
              es: '« Journal » y « local » hacen los dos su plural en -aux: *des journaux locaux*. El sustantivo y el adjetivo llevan la marca del plural.',
            },
          },
        },
      ],
    },
    {
      id: 'participe-passe',
      title: {
        fr: 'Accorder le participe passé avec être et avec avoir',
        es: 'Concordar el participio pasado con être y con avoir',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Au passé composé et au plus-que-parfait, le verbe s’écrit en deux mots : l’auxiliaire et le **participe passé**. Selon l’auxiliaire, le participe s’accorde ou ne s’accorde pas.\n\nAvec **être**, il s’accorde avec le sujet, comme un adjectif : *Ma tante est venue. Les oiseaux sont revenus.*\n\nAvec **avoir**, il ne s’accorde jamais avec le sujet : *Elles ont chanté.* Il s’accorde avec le **COD placé avant le verbe**. En 6e, tu travailles le cas où ce COD est un pronom : *le*, *la*, *l’*, *les*.',
            es: 'En passé composé y en plus-que-parfait, el verbo se escribe en dos palabras: el auxiliar y el *participe passé* (**participio pasado**). Según el auxiliar, el participio concuerda o no concuerda.\n\nCon **être**, concuerda con el sujeto, como un adjetivo: *Ma tante est venue. Les oiseaux sont revenus.*\n\nCon **avoir**, nunca concuerda con el sujeto: *Elles ont chanté.* Concuerda con el **COD colocado antes del verbo**. En la *sixième*, trabajas el caso en que ese COD es un pronombre: *le*, *la*, *l’*, *les*.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Ce qui commande l’accord du participe passé',
            es: 'Lo que manda la concordancia del participio pasado',
          },
          headers: [
            { fr: 'Auxiliaire', es: 'Auxiliar' },
            {
              fr: 'Le participe s’accorde avec…',
              es: 'El participio concuerda con…',
            },
            { fr: 'Exemple', es: 'Ejemplo' },
          ],
          rows: [
            [
              'être',
              { fr: 'le sujet', es: 'el sujeto' },
              'Les filles sont parties.',
            ],
            [
              {
                fr: 'avoir, COD après le verbe',
                es: 'avoir, COD después del verbo',
              },
              { fr: 'rien : pas d’accord', es: 'nada: no hay concordancia' },
              'J’ai lu ta lettre.',
            ],
            [
              {
                fr: 'avoir, COD avant le verbe',
                es: 'avoir, COD antes del verbo',
              },
              { fr: 'le COD', es: 'el COD' },
              'Ta lettre ? Je l’ai lue.',
            ],
          ],
        },
        {
          kind: 'steps',
          title: {
            fr: 'Accorder « pris » dans « Ces photos ? Je les ai (prendre). »',
            es: 'Concordar « pris » en « Ces photos ? Je les ai (prendre). »',
          },
          steps: [
            {
              text: {
                fr: 'L’auxiliaire est **avoir** : le sujet « je » ne compte pas pour l’accord.',
                es: 'El auxiliar es **avoir**: el sujeto « je » no cuenta para la concordancia.',
              },
            },
            {
              text: {
                fr: 'Cherche le COD : j’ai pris quoi ? « Les ». Il est placé **avant** le verbe.',
                es: 'Busca el COD: ¿qué tomé? « Les ». Va **antes** del verbo.',
              },
            },
            {
              text: {
                fr: '« Les » remplace « ces photos » : féminin pluriel.',
                es: '« Les » reemplaza a « ces photos »: femenino plural.',
              },
            },
            {
              text: {
                fr: 'Le participe s’accorde avec ce COD : *Je les ai prises.* Ici, l’accord s’entend même à l’oral.',
                es: 'El participio concuerda con ese COD: *Je les ai prises.* Aquí la concordancia incluso se oye.',
              },
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Des verbes avec être au passé composé',
            es: 'Verbos con être en passé composé',
          },
          lab: {
            id: 'conjugator',
            verbs: ['arriver', 'partir', 'venir', 'tomber', 'aller', 'rester'],
            tenses: ['passe-compose'],
          },
          caption: {
            fr: 'Observe le participe passé à chaque personne : il change avec le sujet, comme un adjectif.',
            es: 'Observa el participio pasado en cada persona: cambia con el sujeto, como un adjetivo.',
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Ce que l’espagnol ne fait pas',
            es: 'Lo que el español no hace',
          },
          body: {
            fr: 'En espagnol, avec « haber », le participe ne change jamais : *las he visto*. En français, *je les ai vues* prend la marque du féminin pluriel.\n\nAutre différence : l’espagnol dit *ha llegado*, le français dit *elle est arrivée*, avec être et un accord.',
            es: 'En español, con «haber», el participio nunca cambia: *las he visto*. En francés, *je les ai vues* lleva la marca del femenino plural.\n\nOtra diferencia: el español dice *ha llegado*, el francés dice *elle est arrivée*, con être y con concordancia.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-participe',
            kind: 'choice',
            prompt: {
              fr: 'Les gâteaux ? Mon frère les a … Quelle forme faut-il écrire ?',
              es: 'Les gâteaux ? Mon frère les a … ¿Qué forma hay que escribir?',
            },
            options: [
              { id: 'mange', text: 'mangé' },
              { id: 'manges', text: 'mangés' },
              { id: 'mangees', text: 'mangées' },
            ],
            answer: 'manges',
            hint: {
              fr: 'Quel est le COD, où est-il placé, et que remplace-t-il ?',
              es: '¿Cuál es el COD, dónde está y qué reemplaza?',
            },
            explanation: {
              fr: 'Le COD « les » est placé avant le verbe. Il remplace « les gâteaux », masculin pluriel : *Mon frère les a mangés.*',
              es: 'El COD « les » va antes del verbo. Reemplaza a « les gâteaux », masculino plural: *Mon frère les a mangés.*',
            },
          },
        },
      ],
    },
    {
      id: 'homophones-et-verbes',
      title: {
        fr: 'Distinguer un verbe de son homophone',
        es: 'Distinguir un verbo de su homófono',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Certains mots se prononcent pareil et s’écrivent différemment : ce sont des **homophones**. Dans les paires *a* et *à*, *est* et *et*, *sont* et *son*, *ont* et *on*, un des deux mots est une forme du verbe avoir ou du verbe être.\n\nPour choisir, remplace le mot par le même verbe à l’imparfait. Si la phrase garde son sens, c’est le verbe.',
            es: 'Algunas palabras se pronuncian igual y se escriben distinto: son *homophones* (**homófonos**). En los pares *a* y *à*, *est* y *et*, *sont* y *son*, *ont* y *on*, una de las dos palabras es una forma del verbo avoir o del verbo être.\n\nPara elegir, reemplaza la palabra por el mismo verbo en imparfait. Si la oración conserva su sentido, es el verbo.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Quatre paires et leur test',
            es: 'Cuatro pares y su prueba',
          },
          headers: [
            { fr: 'Mot', es: 'Palabra' },
            { fr: 'Classe', es: 'Clase' },
            { fr: 'Test', es: 'Prueba' },
            { fr: 'Exemple', es: 'Ejemplo' },
          ],
          rows: [
            [
              'a',
              { fr: 'verbe avoir', es: 'verbo avoir' },
              'avait',
              'Léo a un chien.',
            ],
            [
              'à',
              { fr: 'préposition', es: 'preposición' },
              {
                fr: '« avait » ne va pas',
                es: '« avait » no funciona',
              },
              'Il va à la plage.',
            ],
            [
              'est',
              { fr: 'verbe être', es: 'verbo être' },
              'était',
              'Le ciel est gris.',
            ],
            [
              'et',
              { fr: 'conjonction', es: 'conjunción' },
              'et puis',
              'du riz et des haricots',
            ],
            [
              'sont',
              { fr: 'verbe être', es: 'verbo être' },
              'étaient',
              'Ils sont prêts.',
            ],
            [
              'son',
              { fr: 'déterminant', es: 'determinante' },
              'mon',
              'Son vélo est neuf.',
            ],
            [
              'ont',
              { fr: 'verbe avoir', es: 'verbo avoir' },
              'avaient',
              'Elles ont froid.',
            ],
            ['on', { fr: 'pronom', es: 'pronombre' }, 'il', 'On part demain.'],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Deux faux amis venus de l’espagnol',
            es: 'Dos falsos amigos que vienen del español',
          },
          body: {
            fr: 'En espagnol, *a* est une préposition : *voy a la playa*. En français, la préposition prend un accent : *je vais à la plage*. Sans accent, *a* est le verbe avoir.\n\nL’espagnol *son* veut dire « ils sont » : en français, cela s’écrit *sont*. Le français *son* est un déterminant : *son vélo* (su bicicleta).',
            es: 'En español, *a* es una preposición: *voy a la playa*. En francés, la preposición lleva acento: *je vais à la plage*. Sin acento, *a* es el verbo avoir.\n\nEl *son* español significa «ellos son»: en francés se escribe *sont*. El *son* francés es un determinante: *son vélo* (su bicicleta).',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Donne sa classe à chaque petit mot',
            es: 'Dale su clase a cada palabrita',
          },
          lab: {
            id: 'tagger',
            mode: 'classes',
            tags: [
              'verbe',
              'determinant',
              'pronom',
              'conjonction',
              'preposition',
            ],
            sentences: [
              {
                tokens: [
                  { text: 'On', tag: 'pronom' },
                  { text: 'a', tag: 'verbe' },
                  { text: 'faim' },
                  { text: 'et', tag: 'conjonction' },
                  { text: 'Léa' },
                  { text: 'est', tag: 'verbe' },
                  { text: 'contente.' },
                ],
              },
              {
                tokens: [
                  { text: 'Son', tag: 'determinant' },
                  { text: 'frère' },
                  { text: 'a', tag: 'verbe' },
                  { text: 'un', tag: 'determinant' },
                  { text: 'vélo' },
                  { text: 'et', tag: 'conjonction' },
                  { text: 'un', tag: 'determinant' },
                  { text: 'casque.' },
                ],
              },
              {
                tokens: [
                  { text: 'Leurs', tag: 'determinant' },
                  { text: 'amis' },
                  { text: 'sont', tag: 'verbe' },
                  { text: 'à', tag: 'preposition' },
                  { text: 'la', tag: 'determinant' },
                  { text: 'plage.' },
                ],
              },
              {
                tokens: [
                  { text: 'Ses', tag: 'determinant' },
                  { text: 'sœurs' },
                  { text: 'leur', tag: 'pronom' },
                  { text: 'parlent', tag: 'verbe' },
                  { text: 'souvent.' },
                ],
              },
              {
                tokens: [
                  { text: 'On', tag: 'pronom' },
                  { text: 'les', tag: 'pronom' },
                  { text: 'attend', tag: 'verbe' },
                  { text: 'à', tag: 'preposition' },
                  { text: 'la', tag: 'determinant' },
                  { text: 'gare.' },
                ],
              },
            ],
          },
          caption: {
            fr: 'Les noms, les adjectifs et les adverbes ne reçoivent pas d’étiquette. Pour les autres mots, fais le test de l’imparfait avant de choisir.',
            es: 'Los sustantivos, los adjetivos y los adverbios no reciben etiqueta. Para las demás palabras, haz la prueba del imparfait antes de elegir.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-homophone',
            kind: 'cloze',
            prompt: {
              fr: 'Choisis le bon mot dans chaque trou.',
              es: 'Elige la palabra correcta en cada espacio.',
            },
            text: 'Mes cousins {1} partis avec Omar et {2} chien. {3} les attend {4} midi.',
            gaps: [
              { id: '1', options: ['son', 'sont'], answer: 1 },
              { id: '2', options: ['son', 'sont'], answer: 0 },
              { id: '3', options: ['Ont', 'On'], answer: 1 },
              { id: '4', options: ['a', 'à'], answer: 1 },
            ],
            hint: {
              fr: 'Remplace chaque mot par son test : étaient, mon, il, avait.',
              es: 'Reemplaza cada palabra por su prueba: étaient, mon, il, avait.',
            },
            explanation: {
              fr: '*Mes cousins étaient partis* : verbe, donc *sont*. *Omar et mon chien* : déterminant, donc *son* (le chien d’Omar). *Il les attend* : pronom, donc *On*. « Avait midi » ne veut rien dire : préposition, donc *à*.',
              es: '*Mes cousins étaient partis*: verbo, entonces *sont*. *Omar et mon chien*: determinante, entonces *son* (el perro de Omar). *Il les attend*: pronombre, entonces *On*. « Avait midi » no tiene sentido: preposición, entonces *à*.',
            },
          },
        },
      ],
    },
    {
      id: 'ou-ces-leur',
      title: {
        fr: 'Choisir entre ou et où, ces et ses, leur et leurs',
        es: 'Elegir entre ou y où, ces y ses, leur y leurs',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dans ces trois paires, aucun mot n’est un verbe. Pour choisir, regarde le sens de la phrase et le mot qui suit.',
            es: 'En estos tres pares, ninguna palabra es un verbo. Para elegir, mira el sentido de la oración y la palabra que sigue.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: '**ou** propose un choix : on peut dire « ou bien » (*du thé ou du lait*). **où** parle d’un lieu ou d’un moment (*la ville où je suis né*, *Où vas-tu ?*).',
              es: '**ou** propone una elección: se puede decir « ou bien » (o bien): *du thé ou du lait*. **où** habla de un lugar o de un momento (donde o dónde): *la ville où je suis né*, *Où vas-tu ?*',
            },
            {
              fr: '**ces** montre : on peut ajouter « -là » (*ces arbres-là*). **ses** dit à qui sont les choses : c’est le pluriel de *son* et *sa* (*Lina range ses livres*, les siens).',
              es: '**ces** señala (estos, esos): se puede añadir « -là » (*ces arbres-là*). **ses** dice de quién son las cosas (sus, de él o de ella): es el plural de *son* y *sa* (*Lina range ses livres*, los suyos).',
            },
            {
              fr: '**leur** devant un verbe est un pronom. Il veut dire « à eux » et ne prend jamais de s (*je leur parle*). Devant un nom, **leur** est un déterminant : il prend un s si le nom est au pluriel (*leur maison*, *leurs enfants*).',
              es: '**leur** delante de un verbo es un pronombre. Significa «a ellos» y nunca lleva s (*je leur parle*). Delante de un sustantivo, **leur** es un determinante: lleva s si el sustantivo está en plural (*leur maison*, *leurs enfants*).',
            },
          ],
        },
        {
          kind: 'steps',
          title: {
            fr: 'Choisir entre leur et leurs',
            es: 'Elegir entre leur y leurs',
          },
          steps: [
            {
              text: {
                fr: '*Les enfants ont perdu … ballon.* Le mot est devant le nom « ballon » : c’est un déterminant. Il y a un seul ballon pour tous : *leur ballon*.',
                es: '*Les enfants ont perdu … ballon.* La palabra va delante del sustantivo « ballon »: es un determinante. Hay una sola pelota para todos: *leur ballon*.',
              },
            },
            {
              text: {
                fr: '*Je … prête le mien.* Le mot est devant le verbe « prête » : c’est un pronom qui veut dire « à eux ». Il s’écrit sans s : *je leur prête le mien*.',
                es: '*Je … prête le mien.* La palabra va delante del verbo « prête »: es un pronombre que significa «a ellos». Se escribe sin s: *je leur prête le mien*.',
              },
            },
            {
              text: {
                fr: 'Si chaque enfant avait perdu un ballon, on écrirait *leurs ballons*, avec un s aux deux mots.',
                es: 'Si cada niño hubiera perdido una pelota, se escribiría *leurs ballons*, con s en las dos palabras.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Un seul « su » en espagnol, plusieurs mots en français',
            es: 'Un solo «su» en español, varias palabras en francés',
          },
          body: {
            fr: 'En espagnol, *su* et *sus* servent pour tout : *su libro* peut vouloir dire « son livre » ou « leur livre ». Le français choisit selon le nombre de propriétaires : un seul, *son livre* ; plusieurs, *leur livre*.\n\nLe pronom *leur* (*je leur parle*) correspond à l’espagnol *les* (*les hablo*).',
            es: 'En español, *su* y *sus* sirven para todo: *su libro* puede significar «son livre» o «leur livre». El francés elige según el número de dueños: uno solo, *son livre*; varios, *leur livre*.\n\nEl pronombre *leur* (*je leur parle*) corresponde al español *les* (*les hablo*).',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-ou',
            kind: 'choice',
            prompt: {
              fr: '« Tu préfères la mer … la montagne ? Dis-moi … tu veux aller. » Quels mots faut-il écrire ?',
              es: '« Tu préfères la mer … la montagne ? Dis-moi … tu veux aller. » ¿Qué palabras hay que escribir?',
            },
            options: [
              { id: 'ou-ou-accent', text: 'ou … où' },
              { id: 'ou-accent-ou', text: 'où … ou' },
              { id: 'ou-ou', text: 'ou … ou' },
              { id: 'ou-accent-ou-accent', text: 'où … où' },
            ],
            answer: 'ou-ou-accent',
            hint: {
              fr: 'Dans chaque trou, essaie « ou bien ». Si cela ne va pas, le mot parle d’un lieu.',
              es: 'En cada espacio, prueba « ou bien ». Si no funciona, la palabra habla de un lugar.',
            },
            explanation: {
              fr: '*La mer ou bien la montagne* : c’est un choix, donc *ou*. *Dis-moi où tu veux aller* : c’est un lieu, donc *où*.',
              es: '*La mer ou bien la montagne*: es una elección, entonces *ou*. *Dis-moi où tu veux aller*: es un lugar, entonces *où*.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Le verbe s’accorde avec le **noyau du sujet**, même quand le sujet est loin, placé après le verbe ou caché derrière un pronom.',
      es: 'El verbo concuerda con el **núcleo del sujeto**, aunque el sujeto esté lejos, después del verbo o escondido detrás de un pronombre.',
    },
    {
      fr: 'Dans le groupe nominal, le nom donne son genre et son nombre au déterminant et aux adjectifs.',
      es: 'En el grupo nominal, el sustantivo le da su género y su número al determinante y a los adjetivos.',
    },
    {
      fr: 'Avec **être**, le participe passé s’accorde avec le sujet. Avec **avoir**, il s’accorde seulement avec le COD placé avant le verbe : *je les ai prises*.',
      es: 'Con **être**, el participio pasado concuerda con el sujeto. Con **avoir**, solo concuerda con el COD colocado antes del verbo: *je les ai prises*.',
    },
    {
      fr: 'Pour *a*, *est*, *sont*, *ont*, fais le test de l’imparfait : *avait*, *était*, *étaient*, *avaient*.',
      es: 'Para *a*, *est*, *sont*, *ont*, haz la prueba del imparfait: *avait*, *était*, *étaient*, *avaient*.',
    },
    {
      fr: '*Leur* devant un verbe ne prend jamais de s. Devant un nom pluriel, on écrit *leurs*.',
      es: '*Leur* delante de un verbo nunca lleva s. Delante de un sustantivo plural, se escribe *leurs*.',
    },
  ],
  terms: [
    {
      term: { fr: 'noyau du sujet', es: 'noyau du sujet (núcleo del sujeto)' },
      definition: {
        fr: 'Le nom principal du groupe sujet, celui qui commande l’accord du verbe.',
        es: 'El sustantivo principal del grupo sujeto, el que manda la concordancia del verbo.',
      },
    },
    {
      term: { fr: 'sujet inversé', es: 'sujet inversé (sujeto pospuesto)' },
      definition: {
        fr: 'Un sujet placé après le verbe : *Au loin brillent les étoiles.*',
        es: 'Un sujeto colocado después del verbo: *Au loin brillent les étoiles.*',
      },
    },
    {
      term: {
        fr: 'participe passé',
        es: 'participe passé (participio pasado)',
      },
      definition: {
        fr: 'La forme du verbe qui suit l’auxiliaire dans un temps composé : *chanté*, *fini*, *pris*.',
        es: 'La forma del verbo que sigue al auxiliar en un tiempo compuesto: *chanté*, *fini*, *pris*.',
      },
    },
    {
      term: { fr: 'COD', es: 'COD (objeto directo)' },
      definition: {
        fr: 'Le complément d’objet direct : il répond à « qui ? » ou « quoi ? » après le verbe, sans préposition.',
        es: 'El complemento de objeto directo: responde a «¿quién?» o «¿qué?» después del verbo, sin preposición.',
      },
    },
    {
      term: { fr: 'homophones', es: 'homophones (homófonos)' },
      definition: {
        fr: 'Des mots qui se prononcent pareil mais s’écrivent différemment et n’ont pas le même sens : *a* et *à*.',
        es: 'Palabras que se pronuncian igual pero se escriben distinto y no tienen el mismo sentido: *a* y *à*.',
      },
    },
  ],
  practice: [
    {
      id: 'sujet-loin',
      kind: 'choice',
      prompt: {
        fr: 'Les enfants du village voisin … au football tous les soirs. Quelle forme de « jouer » faut-il écrire ?',
        es: 'Les enfants du village voisin … au football tous les soirs. ¿Qué forma de « jouer » hay que escribir?',
      },
      options: [
        { id: 'joue', text: 'joue' },
        { id: 'jouent', text: 'jouent' },
        { id: 'joues', text: 'joues' },
      ],
      answer: 'jouent',
      hint: {
        fr: 'Qui est-ce qui joue : le village ou les enfants ?',
        es: '¿Quién juega: el pueblo o los niños?',
      },
      explanation: {
        fr: 'Le noyau du sujet est « enfants », au pluriel. « Du village voisin » complète ce nom : *Les enfants du village voisin jouent.*',
        es: 'El núcleo del sujeto es « enfants », en plural. « Du village voisin » completa ese sustantivo: *Les enfants du village voisin jouent.*',
      },
    },
    {
      id: 'sujet-inverse',
      kind: 'cloze',
      prompt: {
        fr: 'Accorde chaque verbe avec son sujet.',
        es: 'Haz concordar cada verbo con su sujeto.',
      },
      text: 'Sur la place {1} les musiciens. Que {2} ces deux voyageurs ?',
      gaps: [
        { id: '1', options: ['joue', 'jouent'], answer: 1 },
        { id: '2', options: ['raconte', 'racontent'], answer: 1 },
      ],
      hint: {
        fr: 'Dans les deux phrases, le sujet est placé après le verbe.',
        es: 'En las dos oraciones, el sujeto va después del verbo.',
      },
      explanation: {
        fr: 'Qui est-ce qui joue ? « Les musiciens » : *jouent*. Qui est-ce qui raconte ? « Ces deux voyageurs » : *racontent*.',
        es: '¿Quién toca? « Les musiciens »: *jouent*. ¿Quién cuenta? « Ces deux voyageurs »: *racontent*.',
      },
    },
    {
      id: 'piege-les',
      kind: 'truefalse',
      prompt: {
        fr: 'Dans « Ma sœur les appelle », le verbe devrait s’écrire « appellent », parce que « les » est au pluriel.',
        es: 'En « Ma sœur les appelle », el verbo debería escribirse « appellent », porque « les » está en plural.',
      },
      answer: false,
      hint: {
        fr: 'Pose la question « Qui est-ce qui appelle ? ».',
        es: 'Haz la pregunta « Qui est-ce qui appelle ? » (¿Quién llama?).',
      },
      explanation: {
        fr: 'Faux. C’est ma sœur qui appelle : le sujet est au singulier. « Les » est un COD, il ne commande pas l’accord du verbe.',
        es: 'Falso. La que llama es mi hermana: el sujeto está en singular. « Les » es un COD y no manda la concordancia del verbo.',
      },
    },
    {
      id: 'classer-gn',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque groupe nominal selon son genre et son nombre.',
        es: 'Coloca cada grupo nominal según su género y su número.',
      },
      categories: [
        {
          id: 'fs',
          label: { fr: 'féminin singulier', es: 'femenino singular' },
        },
        {
          id: 'mp',
          label: { fr: 'masculin pluriel', es: 'masculino plural' },
        },
        {
          id: 'fp',
          label: { fr: 'féminin pluriel', es: 'femenino plural' },
        },
      ],
      items: [
        { id: 'chemins', text: 'des chemins boueux', category: 'mp' },
        { id: 'voix', text: 'une voix douce', category: 'fs' },
        { id: 'nuits', text: 'des nuits fraîches', category: 'fp' },
        { id: 'repas', text: 'des repas copieux', category: 'mp' },
        { id: 'riviere', text: 'une rivière profonde', category: 'fs' },
        { id: 'feuilles', text: 'des feuilles sèches', category: 'fp' },
        { id: 'chevaux', text: 'des chevaux noirs', category: 'mp' },
        { id: 'idee', text: 'une idée nouvelle', category: 'fs' },
      ],
      hint: {
        fr: 'Le déterminant donne le nombre. Pour le genre, essaie « un » ou « une » devant le nom.',
        es: 'El determinante da el número. Para el género, prueba « un » o « une » delante del sustantivo.',
      },
      explanation: {
        fr: '« Une » annonce un féminin singulier. Avec « des », le genre se voit au nom et à l’adjectif : *fraîches*, *sèches* sont féminins ; *chevaux*, *noirs* sont masculins. *Boueux* et *copieux* ne changent pas au pluriel.',
        es: '« Une » anuncia un femenino singular. Con « des », el género se ve en el sustantivo y en el adjetivo: *fraîches*, *sèches* son femeninos; *chevaux*, *noirs* son masculinos. *Boueux* y *copieux* no cambian en plural.',
      },
    },
    {
      id: 'ecrire-attentives',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Accorde l’adjectif « attentif » dans ce groupe nominal : des voyageuses …',
        es: 'Haz concordar el adjetivo « attentif » en este grupo nominal: des voyageuses …',
      },
      answers: ['attentives'],
      hint: {
        fr: 'Le nom est féminin pluriel. Comment fait-on le féminin d’un adjectif en -if ?',
        es: 'El sustantivo es femenino plural. ¿Cómo se forma el femenino de un adjetivo en -if?',
      },
      explanation: {
        fr: 'Au féminin, -if devient -ive : *attentive*. Au pluriel, on ajoute un s : *des voyageuses attentives*.',
        es: 'En femenino, -if se vuelve -ive: *attentive*. En plural se añade una s: *des voyageuses attentives*.',
      },
    },
    {
      id: 'participe-etre',
      kind: 'choice',
      prompt: {
        fr: 'Mes tantes sont … hier soir. Quelle forme de « arriver » faut-il écrire ?',
        es: 'Mes tantes sont … hier soir. ¿Qué forma de « arriver » hay que escribir?',
      },
      options: [
        { id: 'arrive', text: 'arrivé' },
        { id: 'arrivee', text: 'arrivée' },
        { id: 'arrives', text: 'arrivés' },
        { id: 'arrivees', text: 'arrivées' },
      ],
      answer: 'arrivees',
      hint: {
        fr: 'L’auxiliaire est être. Avec quel mot le participe s’accorde-t-il ?',
        es: 'El auxiliar es être. ¿Con qué palabra concuerda el participio?',
      },
      explanation: {
        fr: 'Avec être, le participe s’accorde avec le sujet. « Mes tantes » est féminin pluriel : *arrivées*.',
        es: 'Con être, el participio concuerda con el sujeto. « Mes tantes » es femenino plural: *arrivées*.',
      },
    },
    {
      id: 'participe-avoir',
      kind: 'multi',
      prompt: {
        fr: 'Coche les phrases où le participe passé est bien écrit.',
        es: 'Marca las oraciones en las que el participio pasado está bien escrito.',
      },
      options: [
        { id: 'apprises', text: 'Ces chansons, nous les avons apprises.' },
        { id: 'mangees', text: 'Elles ont mangées des fruits.' },
        { id: 'lue', text: 'Ta lettre ? Je l’ai lue.' },
        { id: 'fini', text: 'Nous avons fini nos devoirs.' },
        { id: 'trouve', text: 'Les clés ? Je les ai trouvé.' },
      ],
      answers: ['apprises', 'lue', 'fini'],
      hint: {
        fr: 'Avec avoir, cherche le COD. Est-il placé avant ou après le verbe ?',
        es: 'Con avoir, busca el COD. ¿Va antes o después del verbo?',
      },
      explanation: {
        fr: '*Apprises* et *lue* s’accordent avec le COD placé avant (« les », « l’ »). *Fini* ne s’accorde pas : le COD vient après. On écrit *Elles ont mangé des fruits* et *Je les ai trouvées*.',
        es: '*Apprises* y *lue* concuerdan con el COD colocado antes (« les », « l’ »). *Fini* no concuerda: el COD va después. Se escribe *Elles ont mangé des fruits* y *Je les ai trouvées*.',
      },
    },
    {
      id: 'relier-tests',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque mot au mot qui peut le remplacer.',
        es: 'Une cada palabra con la palabra que puede reemplazarla.',
      },
      pairs: [
        { id: 'a', left: 'a', right: 'avait' },
        { id: 'est', left: 'est', right: 'était' },
        { id: 'sont', left: 'sont', right: 'étaient' },
        { id: 'ont', left: 'ont', right: 'avaient' },
        { id: 'on', left: 'on', right: 'il' },
        { id: 'son', left: 'son', right: 'mon' },
      ],
      hint: {
        fr: 'Les verbes se remplacent par le même verbe à l’imparfait.',
        es: 'Los verbos se reemplazan por el mismo verbo en imparfait.',
      },
      explanation: {
        fr: '*A*, *est*, *sont*, *ont* sont des verbes : on les met à l’imparfait. *On* est un pronom comme *il*. *Son* est un déterminant comme *mon*.',
        es: '*A*, *est*, *sont*, *ont* son verbos: se ponen en imparfait. *On* es un pronombre como *il*. *Son* es un determinante como *mon*.',
      },
    },
    {
      id: 'texte-echarpe',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec le bon homophone.',
        es: 'Completa con el homófono correcto.',
      },
      text: 'Nadia {1} perdu {2} écharpe. Elle ne sait plus {3} elle l’a posée : sur une chaise {4} dans le bus ?',
      gaps: [
        { id: '1', options: ['a', 'à'], answer: 0 },
        { id: '2', options: ['sont', 'son'], answer: 1 },
        { id: '3', options: ['ou', 'où'], answer: 1 },
        { id: '4', options: ['où', 'ou'], answer: 1 },
      ],
      hint: {
        fr: 'Essaie « avait », « mon » et « ou bien » dans chaque trou.',
        es: 'Prueba « avait », « mon » y « ou bien » en cada espacio.',
      },
      explanation: {
        fr: '*Nadia avait perdu* : *a*. *Mon écharpe* : *son*. Après « ne sait plus », le mot parle d’un lieu : *où*. Le dernier trou propose un choix : *ou*. Devant un nom féminin qui commence par une voyelle, on écrit *son* : *son écharpe*.',
        es: '*Nadia avait perdu*: *a*. *Mon écharpe*: *son*. Después de « ne sait plus », la palabra habla de un lugar: *où*. El último espacio propone una elección: *ou*. Delante de un sustantivo femenino que empieza por vocal se escribe *son*: *son écharpe*.',
      },
    },
    {
      id: 'leur-leurs',
      kind: 'choice',
      prompt: {
        fr: '« Les voisins ? Je … ai rendu … outils. » Quels mots faut-il écrire ?',
        es: '« Les voisins ? Je … ai rendu … outils. » ¿Qué palabras hay que escribir?',
      },
      options: [
        { id: 'leur-leurs', text: 'leur … leurs' },
        { id: 'leurs-leurs', text: 'leurs … leurs' },
        { id: 'leur-leur', text: 'leur … leur' },
        { id: 'leurs-leur', text: 'leurs … leur' },
      ],
      answer: 'leur-leurs',
      hint: {
        fr: 'Regarde ce qui suit chaque trou : un verbe ou un nom ?',
        es: 'Mira lo que sigue a cada espacio: ¿un verbo o un sustantivo?',
      },
      explanation: {
        fr: 'Le premier mot est devant le verbe : c’est un pronom, toujours sans s. Le second est devant le nom pluriel « outils » : *Je leur ai rendu leurs outils.*',
        es: 'La primera palabra va delante del verbo: es un pronombre, siempre sin s. La segunda va delante del sustantivo plural « outils »: *Je leur ai rendu leurs outils.*',
      },
    },
    {
      id: 'message-yuki',
      kind: 'choice',
      prompt: {
        fr: 'Yuki écrit à sa cousine : « Mes parents et moi sommes arrivés à Lima. On à vu des lamas et nous les avons photographiés. » Quel passage contient une erreur ?',
        es: 'Yuki le escribe a su prima: « Mes parents et moi sommes arrivés à Lima. On à vu des lamas et nous les avons photographiés. » ¿Qué parte tiene un error?',
      },
      options: [
        { id: 'sommes', text: 'Mes parents et moi sommes arrivés' },
        { id: 'on-a', text: 'On à vu' },
        { id: 'photographies', text: 'nous les avons photographiés' },
      ],
      answer: 'on-a',
      hint: {
        fr: 'Pour chaque passage, fais le test qui convient : sujet, participe passé, imparfait.',
        es: 'Para cada parte, haz la prueba que corresponde: sujeto, participio pasado, imparfait.',
      },
      explanation: {
        fr: 'On peut dire *On avait vu* : c’est le verbe avoir, sans accent, *On a vu*. *Mes parents et moi* équivaut à « nous », d’où *sommes arrivés*. « Les » remplace « des lamas », placé avant : *photographiés*.',
        es: 'Se puede decir *On avait vu*: es el verbo avoir, sin acento, *On a vu*. *Mes parents et moi* equivale a « nous », de ahí *sommes arrivés*. « Les » reemplaza a « des lamas » y va antes: *photographiés*.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-cri-des-singes',
      kind: 'choice',
      prompt: {
        fr: 'Le cri des singes … les touristes. Quelle forme de « réveiller » faut-il écrire ?',
        es: 'Le cri des singes … les touristes. ¿Qué forma de « réveiller » hay que escribir?',
      },
      options: [
        { id: 'reveille', text: 'réveille' },
        { id: 'reveillent', text: 'réveillent' },
        { id: 'reveilles', text: 'réveilles' },
      ],
      answer: 'reveille',
      explanation: {
        fr: 'Le noyau du sujet est « cri », au singulier. « Des singes » complète ce nom : *Le cri des singes réveille les touristes.*',
        es: 'El núcleo del sujeto es « cri », en singular. « Des singes » completa ese sustantivo: *Le cri des singes réveille les touristes.*',
      },
    },
    {
      id: 'quiz-cerfs-volants',
      kind: 'choice',
      prompt: {
        fr: 'Dans le ciel … deux cerfs-volants. Quelle forme de « voler » faut-il écrire ?',
        es: 'Dans le ciel … deux cerfs-volants. ¿Qué forma de « voler » hay que escribir?',
      },
      options: [
        { id: 'vole', text: 'vole' },
        { id: 'volent', text: 'volent' },
        { id: 'voles', text: 'voles' },
      ],
      answer: 'volent',
      explanation: {
        fr: 'Le sujet est placé après le verbe : qui est-ce qui vole ? « Deux cerfs-volants », au pluriel : *volent*.',
        es: 'El sujeto va después del verbo: ¿qué vuela? « Deux cerfs-volants » (dos papalotes), en plural: *volent*.',
      },
    },
    {
      id: 'quiz-parties',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris le participe passé de « partir » : Les filles sont … tôt.',
        es: 'Escribe el participio pasado de « partir »: Les filles sont … tôt.',
      },
      answers: ['parties'],
      explanation: {
        fr: 'Avec être, le participe s’accorde avec le sujet « les filles », féminin pluriel : *parties*.',
        es: 'Con être, el participio concuerda con el sujeto « les filles », femenino plural: *parties*.',
      },
    },
    {
      id: 'quiz-danse',
      kind: 'truefalse',
      prompt: {
        fr: 'Dans « Elles ont dansé toute la nuit », le participe passé doit s’accorder avec « elles ».',
        es: 'En « Elles ont dansé toute la nuit », el participio pasado debe concordar con « elles ».',
      },
      answer: false,
      explanation: {
        fr: 'Faux. Avec avoir, le participe ne s’accorde jamais avec le sujet. Ici, il n’y a pas de COD placé avant : *dansé* reste invariable.',
        es: 'Falso. Con avoir, el participio nunca concuerda con el sujeto. Aquí no hay COD colocado antes: *dansé* no cambia.',
      },
    },
    {
      id: 'quiz-vagues',
      kind: 'cloze',
      prompt: {
        fr: 'Accorde les adjectifs.',
        es: 'Haz concordar los adjetivos.',
      },
      text: 'Des vagues {1} frappaient les rochers {2}.',
      gaps: [
        { id: '1', options: ['énorme', 'énormes'], answer: 1 },
        { id: '2', options: ['noires', 'noirs', 'noir'], answer: 1 },
      ],
      explanation: {
        fr: '« Vagues » est féminin pluriel, et *énorme* a la même forme au masculin et au féminin : *énormes*. « Rochers » est masculin pluriel : *noirs*.',
        es: '« Vagues » es femenino plural, y *énorme* tiene la misma forma en masculino y en femenino: *énormes*. « Rochers » es masculino plural: *noirs*.',
      },
    },
    {
      id: 'quiz-cueillies',
      kind: 'choice',
      prompt: {
        fr: 'Ces fleurs ? Je les ai … ce matin. Quelle forme faut-il écrire ?',
        es: 'Ces fleurs ? Je les ai … ce matin. ¿Qué forma hay que escribir?',
      },
      options: [
        { id: 'cueilli', text: 'cueilli' },
        { id: 'cueillie', text: 'cueillie' },
        { id: 'cueillies', text: 'cueillies' },
        { id: 'cueillis', text: 'cueillis' },
      ],
      answer: 'cueillies',
      explanation: {
        fr: 'Le COD « les » est placé avant le verbe et remplace « ces fleurs », féminin pluriel : *Je les ai cueillies.*',
        es: 'El COD « les » va antes del verbo y reemplaza a « ces fleurs », femenino plural: *Je les ai cueillies.*',
      },
    },
    {
      id: 'quiz-tom-lina',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec le bon homophone.',
        es: 'Completa con el homófono correcto.',
      },
      text: 'Tom {1} Lina {2} partis {3} la mer. {4} parents {5} ont donné un ballon.',
      gaps: [
        { id: '1', options: ['est', 'et'], answer: 1 },
        { id: '2', options: ['sont', 'son'], answer: 0 },
        { id: '3', options: ['a', 'à'], answer: 1 },
        { id: '4', options: ['Leur', 'Leurs'], answer: 1 },
        { id: '5', options: ['leur', 'leurs'], answer: 0 },
      ],
      explanation: {
        fr: '*Tom et puis Lina* : *et*. *Ils étaient partis* : *sont*. « Avait la mer » ne veut rien dire : *à*. Devant le nom pluriel « parents » : *Leurs*. Devant le verbe « ont donné » : *leur*, sans s.',
        es: '*Tom et puis Lina*: *et*. *Ils étaient partis*: *sont*. « Avait la mer » no tiene sentido: *à*. Delante del sustantivo plural « parents »: *Leurs*. Delante del verbo « ont donné »: *leur*, sin s.',
      },
    },
    {
      id: 'quiz-ces',
      kind: 'choice',
      prompt: {
        fr: 'Regarde … oiseaux-là, sur le fil. Quel mot faut-il écrire ?',
        es: 'Regarde … oiseaux-là, sur le fil. ¿Qué palabra hay que escribir?',
      },
      options: [
        { id: 'ces', text: 'ces' },
        { id: 'ses', text: 'ses' },
        { id: 'cest', text: 'c’est' },
      ],
      answer: 'ces',
      explanation: {
        fr: '« -là » montre les oiseaux : c’est le déterminant démonstratif *ces*. *Ses* dirait à qui sont les oiseaux.',
        es: '« -là » señala los pájaros: es el determinante demostrativo *ces*. *Ses* diría de quién son los pájaros.',
      },
    },
  ],
  flashcards: [
    {
      id: 'trouver-sujet',
      front: {
        fr: 'Comment trouver le sujet d’un verbe ?',
        es: '¿Cómo se encuentra el sujeto de un verbo?',
      },
      back: {
        fr: 'On demande « Qui est-ce qui … ? » devant le verbe, ou on encadre avec « c’est … qui ».',
        es: 'Se pregunta « Qui est-ce qui … ? » delante del verbo, o se encierra con « c’est … qui ».',
      },
    },
    {
      id: 'pronom-les',
      front: {
        fr: '« Ma sœur les appelle » : pourquoi « appelle » est-il au singulier ?',
        es: '« Ma sœur les appelle »: ¿por qué « appelle » está en singular?',
      },
      back: {
        fr: 'Le sujet est « ma sœur ». « Les » est un COD.',
        es: 'El sujeto es « ma sœur ». « Les » es un COD.',
      },
    },
    {
      id: 'participe-etre',
      front: {
        fr: 'Avec être, le participe passé s’accorde avec… ?',
        es: 'Con être, ¿con qué concuerda el participio pasado?',
      },
      back: {
        fr: 'Le sujet : elles sont venues.',
        es: 'El sujeto: elles sont venues.',
      },
    },
    {
      id: 'participe-avoir',
      front: {
        fr: 'Avec avoir, quand le participe passé s’accorde-t-il ?',
        es: 'Con avoir, ¿cuándo concuerda el participio pasado?',
      },
      back: {
        fr: 'Quand le COD est placé avant le verbe : ces photos, je les ai prises.',
        es: 'Cuando el COD va antes del verbo: ces photos, je les ai prises.',
      },
    },
    {
      id: 'a-ou-a',
      front: {
        fr: '« a » ou « à » : quel test faire ?',
        es: '« a » o « à »: ¿qué prueba se hace?',
      },
      back: {
        fr: 'Si on peut dire « avait », c’est le verbe : a. Sinon, c’est la préposition : à.',
        es: 'Si se puede decir « avait », es el verbo: a. Si no, es la preposición: à.',
      },
    },
    {
      id: 'leur-leurs',
      front: {
        fr: '« leur » ou « leurs » ?',
        es: '¿« leur » o « leurs »?',
      },
      back: {
        fr: 'Devant un verbe : leur, sans s. Devant un nom pluriel : leurs.',
        es: 'Delante de un verbo: leur, sin s. Delante de un sustantivo plural: leurs.',
      },
    },
  ],
}
