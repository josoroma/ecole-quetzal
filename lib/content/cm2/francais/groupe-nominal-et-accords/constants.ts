import type { Lesson } from '@/lib/content/schema'

export const CM2_FRANCAIS_GROUPE_NOMINAL_ET_ACCORDS: Lesson = {
  slug: 'groupe-nominal-et-accords',
  title: {
    fr: 'Construire un groupe nominal et accorder tous ses mots',
    es: 'Construir un grupo nominal y hacer concordar todas sus palabras',
  },
  summary: {
    fr: 'Un groupe nominal se construit autour d’un nom. Tu vas l’enrichir avec des adjectifs et des compléments du nom, puis accorder chacun de ses mots, même ceux dont la fin change.',
    es: 'Un grupo nominal se construye alrededor de un sustantivo. Vas a enriquecerlo con adjetivos y complementos del nombre, y luego hacer concordar cada una de sus palabras, incluso las que cambian de terminación.',
  },
  minutes: 50,
  objectives: [
    {
      fr: 'Je sais repérer un groupe nominal et trouver son nom noyau.',
      es: 'Sé reconocer un grupo nominal y encontrar su sustantivo núcleo.',
    },
    {
      fr: 'Je sais enrichir un nom avec un adjectif épithète ou un complément du nom.',
      es: 'Sé enriquecer un sustantivo con un adjetivo *épithète* (epíteto) o un complemento del nombre.',
    },
    {
      fr: 'Je sais accorder le déterminant et l’adjectif avec le nom, en genre et en nombre.',
      es: 'Sé hacer concordar el determinante y el adjetivo con el sustantivo, en género y en número.',
    },
    {
      fr: 'Je sais écrire les pluriels en -s, -x et -aux, et les féminins dont la fin change.',
      es: 'Sé escribir los plurales en -s, -x y -aux, y los femeninos cuya terminación cambia.',
    },
  ],
  programme: ['francais-cycle3-2025'],
  sections: [
    {
      id: 'reperer-le-groupe-nominal',
      title: {
        fr: 'Trouver le nom au centre du groupe',
        es: 'Encontrar el sustantivo en el centro del grupo',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Sur la porte d’une boulangerie, une affiche dit : « Perdu : un petit chat gris aux yeux verts. » Tous ces mots parlent d’un seul animal. Ils forment un **groupe nominal**, ou GN.\n\nLe mot qui compte le plus dans ce groupe est le nom « chat ». On l’appelle le **nom noyau**. Les autres mots se rangent autour de lui et le précisent.',
            es: 'En la puerta de una panadería, un cartel dice: « Perdu : un petit chat gris aux yeux verts. » (Se busca: un gatito gris de ojos verdes.) Todas esas palabras hablan de un solo animal. Forman un *groupe nominal* (**grupo nominal**), o GN.\n\nLa palabra que más cuenta en ese grupo es el sustantivo « chat ». Se llama el *nom noyau* (**sustantivo núcleo**). Las demás palabras se ordenan a su alrededor y lo precisan.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Un groupe nominal et ses morceaux',
            es: 'Un grupo nominal y sus partes',
          },
          visual: {
            kind: 'sentence',
            parts: [
              { text: 'un', tag: 'determinant' },
              { text: 'petit', tag: 'adjectif' },
              { text: 'chat', tag: 'nom' },
              { text: 'gris', tag: 'adjectif' },
              { text: 'aux yeux verts', tag: 'complement-du-nom' },
            ],
          },
          caption: {
            fr: 'Le déterminant ouvre le groupe. Les adjectifs et le complément du nom précisent le nom noyau, « chat ».',
            es: 'El determinante abre el grupo. Los adjetivos y el complemento del nombre precisan el sustantivo núcleo, « chat ».',
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'Le test de la suppression',
            es: 'La prueba de la supresión',
          },
          body: {
            fr: 'Pour trouver le nom noyau, supprime tout ce qui peut l’être. Il reste un déterminant et un nom : « un petit chat gris aux yeux verts » devient « un chat ». C’est le **GN minimal**.\n\nUn nom propre, comme « Malik », forme un GN à lui seul.',
            es: 'Para encontrar el sustantivo núcleo, suprime todo lo que se pueda suprimir. Queda un determinante y un sustantivo: « un petit chat gris aux yeux verts » se vuelve « un chat ». Es el *GN minimal* (**GN mínimo**).\n\nUn nombre propio, como « Malik », forma un GN por sí solo.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Repère les groupes nominaux',
            es: 'Encuentra los grupos nominales',
          },
          lab: {
            id: 'tagger',
            mode: 'fonctions',
            tags: ['gn', 'verbe'],
            sentences: [
              {
                tokens: [
                  { text: 'Le vieux pêcheur', tag: 'gn' },
                  { text: 'répare', tag: 'verbe' },
                  { text: 'son filet troué.', tag: 'gn' },
                ],
              },
              {
                tokens: [
                  { text: 'Une pluie fine', tag: 'gn' },
                  { text: 'tombe', tag: 'verbe' },
                  { text: 'sur' },
                  { text: 'les toits du village.', tag: 'gn' },
                ],
              },
              {
                tokens: [
                  { text: 'Ma tante', tag: 'gn' },
                  { text: 'prépare', tag: 'verbe' },
                  { text: 'une soupe de légumes.', tag: 'gn' },
                ],
              },
              {
                tokens: [
                  { text: 'Les enfants du quartier', tag: 'gn' },
                  { text: 'jouent', tag: 'verbe' },
                  { text: 'dans' },
                  { text: 'la cour de l’école.', tag: 'gn' },
                ],
              },
              {
                tokens: [
                  { text: 'Malik', tag: 'gn' },
                  { text: 'offre', tag: 'verbe' },
                  { text: 'un bracelet en perles', tag: 'gn' },
                  { text: 'à' },
                  { text: 'sa petite sœur.', tag: 'gn' },
                ],
              },
            ],
          },
          caption: {
            fr: 'Les petits mots « sur », « dans » et « à » restent en dehors du groupe : ce sont des prépositions.',
            es: 'Las palabritas « sur », « dans » y « à » quedan fuera del grupo: son preposiciones.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-nom-noyau',
            kind: 'choice',
            prompt: {
              fr: 'Dans « la tasse de mon frère », quel est le nom noyau ?',
              es: 'En « la tasse de mon frère », ¿cuál es el sustantivo núcleo?',
            },
            options: [
              { id: 'a', text: 'tasse' },
              { id: 'b', text: 'frère' },
              { id: 'c', text: 'mon frère' },
              { id: 'd', text: 'la' },
            ],
            answer: 'a',
            hint: {
              fr: 'Supprime ce qui peut l’être. Que reste-t-il ?',
              es: 'Suprime lo que se pueda suprimir. ¿Qué queda?',
            },
            explanation: {
              fr: 'On peut supprimer « de mon frère » : il reste « la tasse ». Le nom noyau est « tasse ». « frère » fait partie du complément du nom.',
              es: 'Se puede suprimir « de mon frère »: queda « la tasse ». El sustantivo núcleo es « tasse » (taza). « frère » forma parte del complemento del nombre.',
            },
          },
        },
      ],
    },
    {
      id: 'enrichir-le-nom',
      title: {
        fr: 'Enrichir le nom : adjectif et complément du nom',
        es: 'Enriquecer el sustantivo: adjetivo y complemento del nombre',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Pour qu’on reconnaisse ton sac parmi d’autres, tu ne dis pas seulement « un sac ». Tu ajoutes des précisions : « un grand sac », « un sac de sport », « un sac à roulettes ».\n\nUn adjectif placé dans le GN, juste avant ou juste après le nom, est **épithète** : « un grand sac ». Un **complément du nom** est un groupe qui suit le nom. Il commence le plus souvent par une préposition (de, à, en, pour, sans) : « un sac de sport », « un pull en laine ».',
            es: 'Para que reconozcan tu bolso entre otros, no dices solo « un sac » (un bolso). Agregas precisiones: « un grand sac » (un bolso grande), « un sac de sport » (deportivo), « un sac à roulettes » (con rueditas).\n\nUn adjetivo colocado dentro del GN, justo antes o justo después del sustantivo, es *épithète* (**epíteto**): « un grand sac ». Un *complément du nom* (**complemento del nombre**) es un grupo que sigue al sustantivo. Casi siempre empieza con una preposición (de, à, en, pour, sans): « un sac de sport », « un pull en laine ».',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Enrichir « un sac » pas à pas',
            es: 'Enriquecer « un sac » paso a paso',
          },
          steps: [
            {
              text: {
                fr: 'Le GN minimal : « un sac ». Un déterminant et un nom.',
                es: 'El GN mínimo: « un sac ». Un determinante y un sustantivo.',
              },
            },
            {
              text: {
                fr: 'Ajoute un adjectif épithète : « un **grand** sac ».',
                es: 'Agrega un adjetivo epíteto: « un **grand** sac ».',
              },
            },
            {
              text: {
                fr: 'Ajoute un complément du nom : « un grand sac **de sport** ». La préposition « de » le relie au nom.',
                es: 'Agrega un complemento del nombre: « un grand sac **de sport** ». La preposición « de » lo une al sustantivo.',
              },
            },
            {
              text: {
                fr: 'Ajoute un deuxième complément du nom : « un grand sac de sport **à roulettes** ». Chaque ajout peut être supprimé : le nom noyau reste « sac ».',
                es: 'Agrega un segundo complemento del nombre: « un grand sac de sport **à roulettes** ». Cada agregado se puede suprimir: el sustantivo núcleo sigue siendo « sac ».',
              },
              visual: {
                kind: 'sentence',
                parts: [
                  { text: 'un', tag: 'determinant' },
                  { text: 'grand', tag: 'adjectif' },
                  { text: 'sac', tag: 'nom' },
                  { text: 'de sport', tag: 'complement-du-nom' },
                  { text: 'à roulettes', tag: 'complement-du-nom' },
                ],
              },
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Donne son rôle à chaque morceau du groupe',
            es: 'Da su papel a cada parte del grupo',
          },
          lab: {
            id: 'tagger',
            mode: 'fonctions',
            tags: ['determinant', 'adjectif', 'nom', 'complement-du-nom'],
            sentences: [
              {
                tokens: [
                  { text: 'une', tag: 'determinant' },
                  { text: 'tarte', tag: 'nom' },
                  { text: 'aux pommes', tag: 'complement-du-nom' },
                ],
              },
              {
                tokens: [
                  { text: 'ce', tag: 'determinant' },
                  { text: 'joli', tag: 'adjectif' },
                  { text: 'pull', tag: 'nom' },
                  { text: 'en laine', tag: 'complement-du-nom' },
                ],
              },
              {
                tokens: [
                  { text: 'la', tag: 'determinant' },
                  { text: 'vieille', tag: 'adjectif' },
                  { text: 'barque', tag: 'nom' },
                  { text: 'du pêcheur', tag: 'complement-du-nom' },
                ],
              },
              {
                tokens: [
                  { text: 'des', tag: 'determinant' },
                  { text: 'bottes', tag: 'nom' },
                  { text: 'neuves', tag: 'adjectif' },
                  { text: 'pour la pluie', tag: 'complement-du-nom' },
                ],
              },
              {
                tokens: [
                  { text: 'un', tag: 'determinant' },
                  { text: 'jus', tag: 'nom' },
                  { text: 'de mangue', tag: 'complement-du-nom' },
                  { text: 'frais', tag: 'adjectif' },
                ],
              },
            ],
          },
          caption: {
            fr: 'Le complément du nom est un groupe de mots : il commence par une préposition, comme « de », « à », « en » ou « pour ». « du » et « aux » en contiennent une.',
            es: 'El complemento del nombre es un grupo de palabras: empieza con una preposición, como « de », « à », « en » o « pour ». « du » y « aux » contienen una.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Le complément du nom garde son propre nombre',
            es: 'El complemento del nombre conserva su propio número',
          },
          body: {
            fr: 'Mets « un pot de confiture » au pluriel : « des pots de confiture ». « pot » prend un s, mais « confiture » ne change pas.\n\nLe complément du nom ne s’accorde pas avec le nom noyau. Son nombre dépend du sens : « une tarte aux pommes » garde son s, car il y a plusieurs pommes dans la tarte.',
            es: 'Pon « un pot de confiture » (un frasco de mermelada) en plural: « des pots de confiture ». « pot » lleva una s, pero « confiture » no cambia.\n\nEl complemento del nombre no concuerda con el sustantivo núcleo. Su número depende del sentido: « une tarte aux pommes » (un pastel de manzanas) conserva su s, porque hay varias manzanas en el pastel.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-complement-du-nom',
            kind: 'choice',
            prompt: {
              fr: 'Dans « le vélo rouge de Sami », quel groupe est complément du nom ?',
              es: 'En « le vélo rouge de Sami », ¿qué grupo es complemento del nombre?',
            },
            options: [
              { id: 'a', text: 'de Sami' },
              { id: 'b', text: 'rouge' },
              { id: 'c', text: 'le vélo' },
            ],
            answer: 'a',
            hint: {
              fr: 'Cherche le groupe qui commence par une préposition.',
              es: 'Busca el grupo que empieza con una preposición.',
            },
            explanation: {
              fr: '« de Sami » commence par la préposition « de » et dit à qui est le vélo : c’est le complément du nom. « rouge » est un adjectif épithète.',
              es: '« de Sami » empieza con la preposición « de » y dice de quién es la bicicleta: es el complemento del nombre. « rouge » es un adjetivo epíteto.',
            },
          },
        },
      ],
    },
    {
      id: 'chaine-des-accords',
      title: {
        fr: 'Accorder tout le groupe avec le nom',
        es: 'Hacer concordar todo el grupo con el sustantivo',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dans un GN, le nom noyau commande. Il a un **genre**, masculin ou féminin, et un **nombre**, singulier ou pluriel. Le déterminant et les adjectifs prennent le même genre et le même nombre que lui : c’est la **chaîne des accords**.\n\n« des mangues mûres » : « mangues » est au féminin pluriel. « des » est donc au pluriel, et « mûres » prend un e et un s.',
            es: 'En un GN, el sustantivo núcleo manda. Tiene un **género**, masculino o femenino, y un **número**, singular o plural. El determinante y los adjetivos toman el mismo género y el mismo número que él: es la *chaîne des accords* (**cadena de concordancias**).\n\n« des mangues mûres »: « mangues » está en femenino plural. Por eso « des » está en plural, y « mûres » lleva una e y una s.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Un même groupe sous ses quatre formes',
            es: 'Un mismo grupo en sus cuatro formas',
          },
          headers: [
            { fr: 'Genre et nombre', es: 'Género y número' },
            { fr: 'Groupe nominal', es: 'Grupo nominal' },
            { fr: 'Marques', es: 'Marcas' },
          ],
          rows: [
            [
              { fr: 'masculin singulier', es: 'masculino singular' },
              'un voisin poli',
              { fr: 'forme de départ', es: 'forma de partida' },
            ],
            [
              { fr: 'féminin singulier', es: 'femenino singular' },
              'une voisine polie',
              {
                fr: '-e au nom et à l’adjectif',
                es: '-e en el sustantivo y en el adjetivo',
              },
            ],
            [
              { fr: 'masculin pluriel', es: 'masculino plural' },
              'des voisins polis',
              {
                fr: '-s au nom et à l’adjectif',
                es: '-s en el sustantivo y en el adjetivo',
              },
            ],
            [
              { fr: 'féminin pluriel', es: 'femenino plural' },
              'des voisines polies',
              {
                fr: '-es au nom et à l’adjectif',
                es: '-es en el sustantivo y en el adjetivo',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Le pluriel ne s’entend presque pas',
            es: 'El plural casi no se oye',
          },
          body: {
            fr: '« le petit chien » et « les petits chiens » se prononcent presque pareil. À l’oral, seul le déterminant change.\n\nÀ l’écrit, chaque mot du groupe porte la marque. Regarde le déterminant, puis vérifie le nom et chaque adjectif.',
            es: '« le petit chien » y « les petits chiens » se pronuncian casi igual. Al hablar, solo cambia el determinante.\n\nAl escribir, cada palabra del grupo lleva la marca. Mira el determinante y luego revisa el sustantivo y cada adjetivo.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Fais changer le groupe de genre et de nombre',
            es: 'Cambia el género y el número del grupo',
          },
          lab: {
            id: 'agreement',
            phrases: [
              {
                ms: ['un', 'chat', 'roux'],
                fs: ['une', 'chatte', 'rousse'],
                mp: ['des', 'chats', 'roux'],
                fp: ['des', 'chattes', 'rousses'],
              },
              {
                ms: ['le', 'cheval', 'blanc'],
                fs: ['la', 'jument', 'blanche'],
                mp: ['les', 'chevaux', 'blancs'],
                fp: ['les', 'juments', 'blanches'],
              },
              {
                ms: ['un', 'lion', 'peureux'],
                fs: ['une', 'lionne', 'peureuse'],
                mp: ['des', 'lions', 'peureux'],
                fp: ['des', 'lionnes', 'peureuses'],
              },
              {
                ms: ['mon', 'cousin', 'sportif'],
                fs: ['ma', 'cousine', 'sportive'],
                mp: ['mes', 'cousins', 'sportifs'],
                fp: ['mes', 'cousines', 'sportives'],
              },
              {
                ms: ['un', 'boulanger', 'matinal'],
                fs: ['une', 'boulangère', 'matinale'],
                mp: ['des', 'boulangers', 'matinaux'],
                fp: ['des', 'boulangères', 'matinales'],
              },
              {
                ms: ['ce', 'gardien', 'attentif'],
                fs: ['cette', 'gardienne', 'attentive'],
                mp: ['ces', 'gardiens', 'attentifs'],
                fp: ['ces', 'gardiennes', 'attentives'],
              },
            ],
          },
          caption: {
            fr: 'Observe les lettres en couleur : certaines fins changent bien plus qu’avec un simple e ou un simple s.',
            es: 'Observa las letras de color: algunas terminaciones cambian mucho más que con una simple e o una simple s.',
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Quel nom l’adjectif décrit-il ?',
            es: '¿Qué sustantivo describe el adjetivo?',
          },
          body: {
            fr: 'Quand un GN contient deux noms, demande-toi de qui parle l’adjectif. « un jus de mangue frais » : c’est le jus qui est frais, donc « frais » s’accorde avec « jus ». « une boîte de crayons neufs » : ce sont les crayons qui sont neufs.',
            es: 'Cuando un GN contiene dos sustantivos, pregúntate de quién habla el adjetivo. « un jus de mangue frais »: es el jugo el que está fresco, así que « frais » concuerda con « jus ». « une boîte de crayons neufs »: son los lápices los que son nuevos.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-chaine',
            kind: 'cloze',
            prompt: {
              fr: 'Choisis la bonne forme.',
              es: 'Elige la forma correcta.',
            },
            text: 'Nous cueillons des fleurs {1} et des fruits {2}.',
            gaps: [
              {
                id: '1',
                options: ['sauvage', 'sauvages', 'sauvagent'],
                answer: 1,
              },
              { id: '2', options: ['mûr', 'mûrs', 'mûres'], answer: 1 },
            ],
            hint: {
              fr: 'Pour chaque adjectif, trouve le nom qu’il décrit, puis son genre et son nombre.',
              es: 'Para cada adjetivo, encuentra el sustantivo que describe y luego su género y su número.',
            },
            explanation: {
              fr: '« fleurs » est au féminin pluriel : « sauvages », avec un s. La terminaison -ent est réservée aux verbes. « fruits » est au masculin pluriel : « mûrs ».',
              es: '« fleurs » está en femenino plural: « sauvages », con una s. La terminación -ent es solo de los verbos. « fruits » está en masculino plural: « mûrs ».',
            },
          },
        },
      ],
    },
    {
      id: 'pluriels-en-x-et-aux',
      title: {
        fr: 'Écrire les pluriels en -s, -x et -aux',
        es: 'Escribir los plurales en -s, -x y -aux',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'La plupart des noms et des adjectifs prennent un **s** au pluriel : « un vélo rapide », « des vélos rapides ». Ceux qui finissent déjà par s, x ou z ne changent pas : « un bus », « des bus ».\n\nD’autres finales prennent un **x**, ou se transforment en **-aux**. Les adjectifs suivent les mêmes règles que les noms : « beau » devient « beaux », « amical » devient « amicaux ».',
            es: 'La mayoría de los sustantivos y adjetivos llevan una **s** en plural: « un vélo rapide », « des vélos rapides ». Los que ya terminan en s, x o z no cambian: « un bus », « des bus ».\n\nOtras terminaciones llevan una **x**, o se transforman en **-aux**. Los adjetivos siguen las mismas reglas que los sustantivos: « beau » se vuelve « beaux », « amical » se vuelve « amicaux ».',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les pluriels particuliers',
            es: 'Los plurales particulares',
          },
          headers: [
            { fr: 'Le mot finit par', es: 'La palabra termina en' },
            { fr: 'Au pluriel', es: 'En plural' },
            { fr: 'Exemples', es: 'Ejemplos' },
            { fr: 'Exceptions', es: 'Excepciones' },
          ],
          rows: [
            [
              '-s, -x, -z',
              { fr: 'ne change pas', es: 'no cambia' },
              'un bus → des bus, une croix → des croix, un nez → des nez',
              { fr: 'aucune', es: 'ninguna' },
            ],
            [
              '-eau, -au, -eu',
              '+ x',
              'un bateau → des bateaux, un tuyau → des tuyaux, un jeu → des jeux',
              'un pneu → des pneus, bleu → bleus, un landau → des landaus',
            ],
            [
              '-al',
              '-aux',
              'un cheval → des chevaux, un journal → des journaux, amical → amicaux',
              'un bal → des bals, un festival → des festivals, un carnaval → des carnavals',
            ],
            [
              '-ou',
              '+ s',
              'un clou → des clous, un trou → des trous',
              {
                fr: 'sept noms prennent x : bijoux, cailloux, choux, genoux, hiboux, joujoux, poux',
                es: 'siete sustantivos llevan x: bijoux, cailloux, choux, genoux, hiboux, joujoux, poux',
              },
            ],
            [
              '-ail',
              '+ s',
              'un détail → des détails, un portail → des portails',
              'un travail → des travaux, un vitrail → des vitraux, un corail → des coraux',
            ],
          ],
        },
        {
          kind: 'steps',
          title: {
            fr: 'Mettre au pluriel « un journal local »',
            es: 'Poner en plural « un journal local »',
          },
          steps: [
            {
              text: {
                fr: 'Le déterminant passe au pluriel : « un » devient « des ».',
                es: 'El determinante pasa al plural: « un » se vuelve « des ».',
              },
            },
            {
              text: {
                fr: 'Le nom « journal » finit par -al : il devient « journaux ».',
                es: 'El sustantivo « journal » termina en -al: se vuelve « journaux ».',
              },
            },
            {
              text: {
                fr: 'L’adjectif « local » finit aussi par -al et il est au masculin : il devient « locaux ».',
                es: 'El adjetivo « local » también termina en -al y está en masculino: se vuelve « locaux ».',
              },
            },
            {
              text: {
                fr: 'Résultat : « des **journaux locaux** ».',
                es: 'Resultado: « des **journaux locaux** ».',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: '-aux seulement au masculin',
            es: '-aux solo en masculino',
          },
          body: {
            fr: 'Un adjectif en -al fait -aux au masculin pluriel seulement. Au féminin pluriel, il s’écrit -ales : « des matchs amicaux », mais « des rencontres amicales ».',
            es: 'Un adjetivo en -al hace -aux solo en masculino plural. En femenino plural se escribe -ales: « des matchs amicaux », pero « des rencontres amicales ».',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-caillou',
            kind: 'choice',
            prompt: {
              fr: 'Quel est le pluriel de « un caillou » ?',
              es: '¿Cuál es el plural de « un caillou » (una piedrita)?',
            },
            options: [
              { id: 'a', text: 'des cailloux' },
              { id: 'b', text: 'des caillous' },
              { id: 'c', text: 'des caillaux' },
            ],
            answer: 'a',
            hint: {
              fr: 'Relis la ligne des mots en -ou dans le tableau.',
              es: 'Vuelve a leer la fila de las palabras en -ou en la tabla.',
            },
            explanation: {
              fr: '« caillou » est l’un des sept noms en -ou qui prennent un x : bijou, caillou, chou, genou, hibou, joujou, pou.',
              es: '« caillou » es uno de los siete sustantivos en -ou que llevan x: bijou, caillou, chou, genou, hibou, joujou, pou.',
            },
          },
        },
      ],
    },
    {
      id: 'feminins-particuliers',
      title: {
        fr: 'Former le féminin quand la fin change',
        es: 'Formar el femenino cuando la terminación cambia',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'En général, on forme le féminin en ajoutant un **e** : « un ami », « une amie » ; « grand », « grande ». Un mot qui finit déjà par e ne change pas : « un élève », « une élève » ; « rapide ».\n\nBeaucoup de mots changent aussi leur fin. Souvent, on entend la différence : « sportif » devient « sportive », « chanteur » devient « chanteuse ».',
            es: 'En general, el femenino se forma agregando una **e**: « un ami », « une amie »; « grand », « grande ». Una palabra que ya termina en e no cambia: « un élève », « une élève »; « rapide ».\n\nMuchas palabras también cambian su terminación. A menudo se oye la diferencia: « sportif » se vuelve « sportive », « chanteur » se vuelve « chanteuse ».',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Des fins qui changent au féminin',
            es: 'Terminaciones que cambian en femenino',
          },
          headers: [
            { fr: 'Masculin', es: 'Masculino' },
            { fr: 'Féminin', es: 'Femenino' },
            { fr: 'Exemples', es: 'Ejemplos' },
          ],
          rows: [
            ['-er', '-ère', 'boulanger → boulangère, premier → première'],
            [
              '-en, -on',
              '-enne, -onne',
              'gardien → gardienne, lion → lionne, bon → bonne',
            ],
            ['-el, -et', '-elle, -ette', 'cruel → cruelle, muet → muette'],
            ['-f', '-ve', 'sportif → sportive, neuf → neuve'],
            ['-eux', '-euse', 'heureux → heureuse, peureux → peureuse'],
            ['-eur', '-euse, -trice', 'chanteur → chanteuse, acteur → actrice'],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Des féminins à apprendre par cœur',
            es: 'Femeninos que hay que aprender de memoria',
          },
          body: {
            fr: 'Certains mots ne suivent pas le tableau : beau → belle, nouveau → nouvelle, vieux → vieille, doux → douce, blanc → blanche, long → longue, gentil → gentille.\n\nD’autres prennent un accent au lieu de doubler la consonne : complet → complète, inquiet → inquiète.',
            es: 'Algunas palabras no siguen la tabla: beau → belle, nouveau → nouvelle, vieux → vieille, doux → douce, blanc → blanche, long → longue, gentil → gentille.\n\nOtras llevan un acento en lugar de duplicar la consonante: complet → complète, inquiet → inquiète.',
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
            fr: 'En espagnol, le féminin s’entend presque toujours : « bonito », « bonita ». En français, on l’entend surtout quand une consonne finale se met à sonner : on entend le t de « petite », pas celui de « petit ».\n\n« joli » et « jolie » se prononcent pareil. Pour ces mots, pense au e en écrivant.',
            es: 'En español, el femenino casi siempre se oye: « bonito », « bonita ». En francés se oye sobre todo cuando una consonante final empieza a sonar: se oye la t de « petite », no la de « petit ».\n\n« joli » y « jolie » se pronuncian igual. Con esas palabras, piensa en la e al escribir.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-feminin',
            kind: 'input',
            mode: 'text',
            prompt: {
              fr: 'Écris au féminin : « un musicien attentif ».',
              es: 'Escribe en femenino: « un musicien attentif ».',
            },
            answers: ['une musicienne attentive'],
            hint: {
              fr: 'Cherche les fins -ien et -if dans le tableau, sans oublier le déterminant.',
              es: 'Busca las terminaciones -ien e -if en la tabla, sin olvidar el determinante.',
            },
            explanation: {
              fr: '« un » devient « une ». « musicien » finit par -ien : « musicienne ». « attentif » finit par -f : « attentive ».',
              es: '« un » se vuelve « une ». « musicien » termina en -ien: « musicienne ». « attentif » termina en -f: « attentive ».',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Un groupe nominal se construit autour d’un **nom noyau**. Le GN minimal, c’est un déterminant et un nom.',
      es: 'Un grupo nominal se construye alrededor de un **sustantivo núcleo**. El GN mínimo es un determinante y un sustantivo.',
    },
    {
      fr: 'L’**adjectif épithète** et le **complément du nom** enrichissent le nom. Le complément du nom commence le plus souvent par une préposition.',
      es: 'El **adjetivo epíteto** y el **complemento del nombre** enriquecen el sustantivo. El complemento del nombre casi siempre empieza con una preposición.',
    },
    {
      fr: 'Le déterminant et l’adjectif s’accordent en **genre** et en **nombre** avec le nom noyau. Le complément du nom garde son propre nombre.',
      es: 'El determinante y el adjetivo concuerdan en **género** y en **número** con el sustantivo núcleo. El complemento del nombre conserva su propio número.',
    },
    {
      fr: 'Au pluriel : -s le plus souvent, -x après -eau, -au, -eu et pour sept noms en -ou, -aux pour la plupart des mots en -al.',
      es: 'En plural: -s casi siempre, -x después de -eau, -au, -eu y en siete sustantivos en -ou, -aux en la mayoría de las palabras en -al.',
    },
    {
      fr: 'Au féminin, certaines fins changent : -f devient -ve, -eux devient -euse, -er devient -ère, -on devient -onne.',
      es: 'En femenino, algunas terminaciones cambian: -f se vuelve -ve, -eux se vuelve -euse, -er se vuelve -ère, -on se vuelve -onne.',
    },
  ],
  terms: [
    {
      term: {
        fr: 'groupe nominal (GN)',
        es: 'groupe nominal (grupo nominal, GN)',
      },
      definition: {
        fr: 'Un groupe de mots construit autour d’un nom.',
        es: 'Un grupo de palabras construido alrededor de un sustantivo.',
      },
    },
    {
      term: { fr: 'nom noyau', es: 'nom noyau (sustantivo núcleo)' },
      definition: {
        fr: 'Le nom qui reste, avec son déterminant, quand on supprime tout le reste du groupe.',
        es: 'El sustantivo que queda, con su determinante, cuando se suprime todo lo demás del grupo.',
      },
    },
    {
      term: {
        fr: 'adjectif épithète',
        es: 'adjectif épithète (adjetivo epíteto)',
      },
      definition: {
        fr: 'Un adjectif placé dans le GN, juste à côté du nom.',
        es: 'Un adjetivo colocado dentro del GN, justo al lado del sustantivo.',
      },
    },
    {
      term: {
        fr: 'complément du nom',
        es: 'complément du nom (complemento del nombre)',
      },
      definition: {
        fr: 'Un groupe qui suit le nom pour le préciser. Il commence souvent par « de », « à » ou « en ».',
        es: 'Un grupo que sigue al sustantivo para precisarlo. A menudo empieza con « de », « à » o « en ».',
      },
    },
    {
      term: { fr: 'préposition', es: 'préposition (preposición)' },
      definition: {
        fr: 'Un petit mot qui ne change jamais et qui relie un groupe à un autre : à, de, en, pour, sans, sur.',
        es: 'Una palabra corta que nunca cambia y que une un grupo con otro: à, de, en, pour, sans, sur.',
      },
    },
    {
      term: { fr: 'genre et nombre', es: 'genre et nombre (género y número)' },
      definition: {
        fr: 'Le genre, c’est masculin ou féminin. Le nombre, c’est singulier ou pluriel.',
        es: 'El género es masculino o femenino. El número es singular o plural.',
      },
    },
    {
      term: {
        fr: 'chaîne des accords',
        es: 'chaîne des accords (cadena de concordancias)',
      },
      definition: {
        fr: 'Les mots du GN qui prennent le genre et le nombre du nom noyau.',
        es: 'Las palabras del GN que toman el género y el número del sustantivo núcleo.',
      },
    },
  ],
  practice: [
    {
      id: 'cocher-les-gn',
      kind: 'multi',
      prompt: {
        fr: 'Coche les groupes nominaux.',
        es: 'Marca los grupos nominales.',
      },
      options: [
        { id: 'a', text: 'une rivière profonde' },
        { id: 'b', text: 'traverse' },
        { id: 'c', text: 'le pont de bois' },
        { id: 'd', text: 'très vite' },
        { id: 'e', text: 'Fatima' },
      ],
      answers: ['a', 'c', 'e'],
      hint: {
        fr: 'Un GN contient un nom. Un nom propre suffit.',
        es: 'Un GN contiene un sustantivo. Un nombre propio basta.',
      },
      explanation: {
        fr: '« une rivière profonde » et « le pont de bois » sont construits autour d’un nom. « Fatima » est un nom propre : il forme un GN à lui seul. « traverse » est un verbe et « très vite » ne contient pas de nom.',
        es: '« une rivière profonde » y « le pont de bois » se construyen alrededor de un sustantivo. « Fatima » es un nombre propio: forma un GN por sí solo. « traverse » es un verbo y « très vite » no contiene ningún sustantivo.',
      },
    },
    {
      id: 'trouver-le-noyau',
      kind: 'choice',
      prompt: {
        fr: 'Dans « les chaussures de course de ma cousine », quel est le nom noyau ?',
        es: 'En « les chaussures de course de ma cousine », ¿cuál es el sustantivo núcleo?',
      },
      options: [
        { id: 'a', text: 'chaussures' },
        { id: 'b', text: 'course' },
        { id: 'c', text: 'cousine' },
        { id: 'd', text: 'ma cousine' },
      ],
      answer: 'a',
      hint: {
        fr: 'Supprime les compléments du nom un par un.',
        es: 'Suprime los complementos del nombre uno por uno.',
      },
      explanation: {
        fr: 'On supprime « de ma cousine », puis « de course » : il reste « les chaussures ». Le nom noyau est « chaussures ».',
        es: 'Se suprime « de ma cousine » y luego « de course »: queda « les chaussures ». El sustantivo núcleo es « chaussures » (zapatos).',
      },
    },
    {
      id: 'epithete-ou-complement',
      kind: 'classify',
      prompt: {
        fr: 'Chacun de ces mots ou groupes enrichit un nom. Range-le.',
        es: 'Cada una de estas palabras o grupos enriquece un sustantivo. Clasifícalo.',
      },
      categories: [
        {
          id: 'epithete',
          label: { fr: 'Adjectif épithète', es: 'Adjetivo epíteto' },
        },
        {
          id: 'complement',
          label: { fr: 'Complément du nom', es: 'Complemento del nombre' },
        },
      ],
      items: [
        { id: 'osier', text: 'en osier', category: 'complement' },
        { id: 'lourd', text: 'lourd', category: 'epithete' },
        { id: 'grand-mere', text: 'de ma grand-mère', category: 'complement' },
        { id: 'brillantes', text: 'brillantes', category: 'epithete' },
        { id: 'vapeur', text: 'à vapeur', category: 'complement' },
        { id: 'immense', text: 'immense', category: 'epithete' },
        { id: 'sucre', text: 'sans sucre', category: 'complement' },
        { id: 'tropicale', text: 'tropicale', category: 'epithete' },
      ],
      hint: {
        fr: 'Regarde le premier mot : est-ce une préposition ?',
        es: 'Mira la primera palabra: ¿es una preposición?',
      },
      explanation: {
        fr: 'Un complément du nom commence par une préposition : en, de, à, sans. Un adjectif épithète est un seul mot qui dit comment est le nom.',
        es: 'Un complemento del nombre empieza con una preposición: en, de, à, sans. Un adjetivo epíteto es una sola palabra que dice cómo es el sustantivo.',
      },
    },
    {
      id: 'ordonner-le-gn',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: 'Remets les morceaux dans l’ordre pour former un groupe nominal.',
        es: 'Ordena las partes para formar un grupo nominal.',
      },
      items: [
        { id: 'a', text: 'une' },
        { id: 'b', text: 'petite' },
        { id: 'c', text: 'pirogue' },
        { id: 'd', text: 'en bois' },
      ],
      hint: {
        fr: 'Le déterminant ouvre le groupe. Le complément du nom vient après le nom.',
        es: 'El determinante abre el grupo. El complemento del nombre va después del sustantivo.',
      },
      explanation: {
        fr: '« une petite pirogue en bois » : le déterminant, l’adjectif « petite » placé avant le nom, le nom noyau, puis le complément du nom.',
        es: '« une petite pirogue en bois » (una pequeña piragua de madera): el determinante, el adjetivo « petite » colocado antes del sustantivo, el sustantivo núcleo y luego el complemento del nombre.',
      },
    },
    {
      id: 'accorder-le-groupe',
      kind: 'cloze',
      prompt: {
        fr: 'Accorde chaque mot avec le nom qu’il accompagne.',
        es: 'Haz concordar cada palabra con el sustantivo al que acompaña.',
      },
      text: 'J’ai vu {1} oiseaux {2} sur une branche {3}.',
      gaps: [
        { id: '1', options: ['un', 'des'], answer: 1 },
        { id: '2', options: ['bleu', 'bleus', 'bleux'], answer: 1 },
        { id: '3', options: ['fleuri', 'fleurie', 'fleuries'], answer: 1 },
      ],
      hint: {
        fr: 'Donne le genre et le nombre de « oiseaux », puis de « branche ». Vérifie aussi la ligne -eu du tableau des pluriels.',
        es: 'Da el género y el número de « oiseaux » y luego de « branche ». Revisa también la fila -eu de la tabla de plurales.',
      },
      explanation: {
        fr: '« oiseaux » est au masculin pluriel : « des oiseaux bleus ». « bleu » fait partie des exceptions en -eu : il prend un s. « branche » est au féminin singulier : « fleurie ».',
        es: '« oiseaux » está en masculino plural: « des oiseaux bleus ». « bleu » es una de las excepciones en -eu: lleva s. « branche » está en femenino singular: « fleurie ».',
      },
    },
    {
      id: 'sac-de-riz',
      kind: 'truefalse',
      prompt: {
        fr: 'Au pluriel, « un sac de riz » s’écrit « des sacs de riz ».',
        es: 'En plural, « un sac de riz » se escribe « des sacs de riz ».',
      },
      answer: true,
      hint: {
        fr: 'Quel est le nom noyau ? Le complément du nom s’accorde-t-il avec lui ?',
        es: '¿Cuál es el sustantivo núcleo? ¿El complemento del nombre concuerda con él?',
      },
      explanation: {
        fr: 'Vrai. Le nom noyau « sac » prend un s. Le complément du nom « de riz » garde son nombre : on parle du riz en général.',
        es: 'Verdadero. El sustantivo núcleo « sac » lleva una s. El complemento del nombre « de riz » conserva su número: se habla del arroz en general.',
      },
    },
    {
      id: 'pluriel-s-ou-x',
      kind: 'classify',
      prompt: {
        fr: 'Au pluriel, ces noms prennent-ils un s ou un x ?',
        es: 'En plural, ¿estos sustantivos llevan s o x?',
      },
      categories: [
        { id: 's', label: { fr: 'Pluriel en -s', es: 'Plural en -s' } },
        { id: 'x', label: { fr: 'Pluriel en -x', es: 'Plural en -x' } },
      ],
      items: [
        { id: 'genou', text: 'un genou', category: 'x' },
        { id: 'trou', text: 'un trou', category: 's' },
        { id: 'pneu', text: 'un pneu', category: 's' },
        { id: 'cadeau', text: 'un cadeau', category: 'x' },
        { id: 'neveu', text: 'un neveu', category: 'x' },
        { id: 'detail', text: 'un détail', category: 's' },
        { id: 'hibou', text: 'un hibou', category: 'x' },
        { id: 'kangourou', text: 'un kangourou', category: 's' },
      ],
      hint: {
        fr: 'Regarde la fin de chaque nom, puis pense aux exceptions du tableau.',
        es: 'Mira el final de cada sustantivo y luego piensa en las excepciones de la tabla.',
      },
      explanation: {
        fr: '« cadeau » et « neveu » finissent par -eau et -eu : x. « genou » et « hibou » sont dans la liste des sept noms en -ou. « pneu » est une exception en -eu. « trou », « kangourou » et « détail » suivent la règle générale.',
        es: '« cadeau » y « neveu » terminan en -eau y -eu: x. « genou » y « hibou » están en la lista de los siete sustantivos en -ou. « pneu » es una excepción en -eu. « trou », « kangourou » y « détail » siguen la regla general.',
      },
    },
    {
      id: 'animal-sauvage',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris au pluriel : « un animal sauvage ».',
        es: 'Escribe en plural: « un animal sauvage ».',
      },
      answers: ['des animaux sauvages'],
      hint: {
        fr: 'Les noms en -al ont un pluriel particulier. Et « sauvage » ?',
        es: 'Los sustantivos en -al tienen un plural particular. ¿Y « sauvage »?',
      },
      explanation: {
        fr: '« un » devient « des ». « animal » finit par -al : « animaux ». « sauvage » prend un s : « des animaux sauvages ».',
        es: '« un » se vuelve « des ». « animal » termina en -al: « animaux ». « sauvage » lleva una s: « des animaux sauvages ».',
      },
    },
    {
      id: 'feminins-irreguliers',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque adjectif masculin à son féminin.',
        es: 'Une cada adjetivo masculino con su femenino.',
      },
      pairs: [
        { id: 'beau', left: 'beau', right: 'belle' },
        { id: 'vieux', left: 'vieux', right: 'vieille' },
        { id: 'doux', left: 'doux', right: 'douce' },
        { id: 'blanc', left: 'blanc', right: 'blanche' },
        { id: 'long', left: 'long', right: 'longue' },
        { id: 'gentil', left: 'gentil', right: 'gentille' },
      ],
      hint: {
        fr: 'Dis chaque adjectif dans « il est … », puis dans « elle est … ».',
        es: 'Di cada adjetivo en « il est … » y luego en « elle est … ».',
      },
      explanation: {
        fr: 'Ces six adjectifs ne suivent aucune règle simple : on les apprend par cœur. On entend leur féminin : belle, vieille, douce, blanche, longue, gentille.',
        es: 'Estos seis adjetivos no siguen ninguna regla sencilla: se aprenden de memoria. Su femenino se oye: belle, vieille, douce, blanche, longue, gentille.',
      },
    },
    {
      id: 'nouvelle-voisine',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris au féminin : « un nouveau voisin ».',
        es: 'Escribe en femenino: « un nouveau voisin ».',
      },
      answers: ['une nouvelle voisine'],
      hint: {
        fr: 'Trois mots changent. « nouveau » fait partie des féminins à apprendre par cœur.',
        es: 'Cambian tres palabras. « nouveau » es uno de los femeninos que se aprenden de memoria.',
      },
      explanation: {
        fr: '« un » devient « une », « voisin » devient « voisine » et « nouveau » devient « nouvelle ».',
        es: '« un » se vuelve « une », « voisin » se vuelve « voisine » y « nouveau » se vuelve « nouvelle ».',
      },
    },
    {
      id: 'ardoise-du-marche',
      kind: 'choice',
      prompt: {
        fr: 'Sur l’ardoise d’un marchand, Kofi lit : « Des chou vert, des poireau et des noix de coco. » Quelle est la bonne correction ?',
        es: 'En la pizarra de un vendedor, Kofi lee: « Des chou vert, des poireau et des noix de coco. » ¿Cuál es la corrección correcta?',
      },
      options: [
        {
          id: 'a',
          text: 'Des choux verts, des poireaux et des noix de coco.',
        },
        {
          id: 'b',
          text: 'Des choux vert, des poireaux et des noix de cocos.',
        },
        {
          id: 'c',
          text: 'Des chous verts, des poireaus et des noix de coco.',
        },
        {
          id: 'd',
          text: 'Des choux verts, des poireaux et des noixs de coco.',
        },
      ],
      answer: 'a',
      hint: {
        fr: 'Pour chaque GN, trouve le nom noyau et vérifie sa finale. Puis accorde l’adjectif.',
        es: 'En cada GN, encuentra el sustantivo núcleo y revisa su terminación. Luego haz concordar el adjetivo.',
      },
      explanation: {
        fr: '« chou » est l’un des sept noms en -ou qui prennent un x, et « vert » s’accorde avec lui. « poireau » finit par -eau : x. « noix » finit déjà par x, et « de coco » est un complément du nom qui ne change pas.',
        es: '« chou » es uno de los siete sustantivos en -ou que llevan x, y « vert » concuerda con él. « poireau » termina en -eau: x. « noix » ya termina en x, y « de coco » es un complemento del nombre que no cambia.',
      },
    },
    {
      id: 'affiche-de-lucia',
      kind: 'cloze',
      prompt: {
        fr: 'Pour son chien, Lucía avait écrit : « Perdu : un petit chien noir et peureux. » Aujourd’hui, c’est sa chienne qui s’est perdue. Aide-la à écrire la nouvelle affiche.',
        es: 'Para su perro, Lucía había escrito: « Perdu : un petit chien noir et peureux. » Hoy es su perra la que se perdió. Ayúdala a escribir el nuevo cartel.',
      },
      text: 'Perdue : {1} {2} chienne {3} et {4}.',
      gaps: [
        { id: '1', options: ['un', 'une'], answer: 1 },
        { id: '2', options: ['petit', 'petite', 'petites'], answer: 1 },
        { id: '3', options: ['noir', 'noire', 'noirs'], answer: 1 },
        { id: '4', options: ['peureux', 'peureuse', 'peureuses'], answer: 1 },
      ],
      hint: {
        fr: '« chienne » est au féminin singulier. Tous les mots du groupe suivent.',
        es: '« chienne » está en femenino singular. Todas las palabras del grupo la siguen.',
      },
      explanation: {
        fr: '« Perdue : une petite chienne noire et peureuse. » Le déterminant et les trois adjectifs prennent le féminin singulier. « peureux » devient « peureuse » : -eux fait -euse.',
        es: '« Perdue : une petite chienne noire et peureuse. » El determinante y los tres adjetivos toman el femenino singular. « peureux » se vuelve « peureuse »: -eux hace -euse.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-noyau',
      kind: 'choice',
      prompt: {
        fr: 'Dans « un bol de soupe brûlante », quel est le nom noyau ?',
        es: 'En « un bol de soupe brûlante », ¿cuál es el sustantivo núcleo?',
      },
      options: [
        { id: 'a', text: 'bol' },
        { id: 'b', text: 'soupe' },
        { id: 'c', text: 'brûlante' },
        { id: 'd', text: 'un' },
      ],
      answer: 'a',
      explanation: {
        fr: 'Si on supprime « de soupe brûlante », il reste « un bol ». « brûlante » décrit la soupe, mais le nom noyau du GN est « bol ».',
        es: 'Si se suprime « de soupe brûlante », queda « un bol » (un tazón). « brûlante » describe la sopa, pero el sustantivo núcleo del GN es « bol ».',
      },
    },
    {
      id: 'quiz-complements',
      kind: 'multi',
      prompt: {
        fr: 'Dans « une belle robe de fête à rayures », coche les compléments du nom.',
        es: 'En « une belle robe de fête à rayures », marca los complementos del nombre.',
      },
      options: [
        { id: 'a', text: 'une' },
        { id: 'b', text: 'belle' },
        { id: 'c', text: 'de fête' },
        { id: 'd', text: 'à rayures' },
        { id: 'e', text: 'robe' },
      ],
      answers: ['c', 'd'],
      explanation: {
        fr: '« de fête » et « à rayures » suivent le nom et commencent par une préposition : ce sont des compléments du nom. « belle » est un adjectif épithète, « une » un déterminant et « robe » le nom noyau.',
        es: '« de fête » y « à rayures » siguen al sustantivo y empiezan con una preposición: son complementos del nombre. « belle » es un adjetivo epíteto, « une » un determinante y « robe » el sustantivo núcleo.',
      },
    },
    {
      id: 'quiz-accords',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis la bonne forme.',
        es: 'Elige la forma correcta.',
      },
      text: 'Mes {1} {2} habitent dans une maison {3}.',
      gaps: [
        { id: '1', options: ['cousine', 'cousines'], answer: 1 },
        {
          id: '2',
          options: ['italien', 'italienne', 'italiennes'],
          answer: 2,
        },
        { id: '3', options: ['ancien', 'ancienne', 'anciennes'], answer: 1 },
      ],
      explanation: {
        fr: '« Mes » annonce un pluriel : « cousines », féminin pluriel, donc « italiennes ». « maison » est au féminin singulier : « ancienne ». Les mots en -ien doublent le n au féminin.',
        es: '« Mes » anuncia un plural: « cousines », femenino plural, así que « italiennes ». « maison » está en femenino singular: « ancienne ». Las palabras en -ien duplican la n en femenino.',
      },
    },
    {
      id: 'quiz-pluriels',
      kind: 'classify',
      prompt: {
        fr: 'Ces pluriels sont-ils bien écrits ?',
        es: '¿Estos plurales están bien escritos?',
      },
      categories: [
        { id: 'correct', label: { fr: 'Bien écrit', es: 'Bien escrito' } },
        { id: 'faux', label: { fr: 'Mal écrit', es: 'Mal escrito' } },
      ],
      items: [
        { id: 'journaux', text: 'des journaux', category: 'correct' },
        { id: 'festivaux', text: 'des festivaux', category: 'faux' },
        { id: 'bijoux', text: 'des bijoux', category: 'correct' },
        { id: 'clous', text: 'des clous', category: 'correct' },
        { id: 'jeus', text: 'des jeus', category: 'faux' },
        { id: 'pneux', text: 'des pneux', category: 'faux' },
        { id: 'travaux', text: 'des travaux', category: 'correct' },
        { id: 'chevals', text: 'des chevals', category: 'faux' },
      ],
      explanation: {
        fr: 'On écrit des festivals (exception en -al), des jeux (-eu prend x), des pneus (exception en -eu) et des chevaux (-al devient -aux). Journaux, bijoux, clous et travaux sont corrects.',
        es: 'Se escribe des festivals (excepción en -al), des jeux (-eu lleva x), des pneus (excepción en -eu) y des chevaux (-al se vuelve -aux). Journaux, bijoux, clous y travaux son correctos.',
      },
    },
    {
      id: 'quiz-feminin',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris au féminin : « un gardien sportif ».',
        es: 'Escribe en femenino: « un gardien sportif ».',
      },
      answers: ['une gardienne sportive'],
      explanation: {
        fr: '« un » devient « une ». -ien fait -ienne : « gardienne ». -f fait -ve : « sportive ».',
        es: '« un » se vuelve « une ». -ien hace -ienne: « gardienne ». -f hace -ve: « sportive ».',
      },
    },
    {
      id: 'quiz-amicales',
      kind: 'choice',
      prompt: {
        fr: 'Quel groupe nominal est bien écrit ?',
        es: '¿Qué grupo nominal está bien escrito?',
      },
      options: [
        { id: 'a', text: 'des rencontres amicales' },
        { id: 'b', text: 'des rencontres amicaux' },
        { id: 'c', text: 'des matchs amicals' },
        { id: 'd', text: 'des rencontres amicale' },
      ],
      answer: 'a',
      explanation: {
        fr: '« rencontres » est au féminin pluriel : « amicales ». La forme -aux ne sert qu’au masculin pluriel : « des matchs amicaux ».',
        es: '« rencontres » está en femenino plural: « amicales ». La forma -aux solo se usa en masculino plural: « des matchs amicaux ».',
      },
    },
    {
      id: 'quiz-complement-nombre',
      kind: 'truefalse',
      prompt: {
        fr: 'Quand le nom noyau est au pluriel, son complément du nom passe toujours au pluriel lui aussi.',
        es: 'Cuando el sustantivo núcleo está en plural, su complemento del nombre siempre pasa también al plural.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. Le complément du nom a son propre nombre, qui dépend du sens : « des pots de confiture », mais « une tarte aux pommes ».',
        es: 'Falso. El complemento del nombre tiene su propio número, que depende del sentido: « des pots de confiture », pero « une tarte aux pommes ».',
      },
    },
    {
      id: 'quiz-nouveaux-bateaux',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris au pluriel : « le nouveau bateau ».',
        es: 'Escribe en plural: « le nouveau bateau ».',
      },
      answers: ['les nouveaux bateaux'],
      explanation: {
        fr: '« le » devient « les ». « nouveau » et « bateau » finissent par -eau : ils prennent un x. On écrit « les nouveaux bateaux ».',
        es: '« le » se vuelve « les ». « nouveau » y « bateau » terminan en -eau: llevan x. Se escribe « les nouveaux bateaux ».',
      },
    },
  ],
  flashcards: [
    {
      id: 'gn-minimal',
      front: {
        fr: 'De quoi est fait le GN minimal ?',
        es: '¿De qué está hecho el GN mínimo?',
      },
      back: {
        fr: 'D’un déterminant et d’un nom : « un sac ».',
        es: 'De un determinante y un sustantivo: « un sac ».',
      },
    },
    {
      id: 'trouver-noyau',
      front: {
        fr: 'Comment trouver le nom noyau d’un GN ?',
        es: '¿Cómo se encuentra el sustantivo núcleo de un GN?',
      },
      back: {
        fr: 'Je supprime les adjectifs et les compléments du nom. Il reste le déterminant et le nom noyau.',
        es: 'Suprimo los adjetivos y los complementos del nombre. Quedan el determinante y el sustantivo núcleo.',
      },
    },
    {
      id: 'reconnaitre-complement',
      front: {
        fr: 'Comment reconnaître un complément du nom ?',
        es: '¿Cómo se reconoce un complemento del nombre?',
      },
      back: {
        fr: 'Il suit le nom et commence le plus souvent par une préposition : « un pull en laine ».',
        es: 'Sigue al sustantivo y casi siempre empieza con una preposición: « un pull en laine ».',
      },
    },
    {
      id: 'chaine',
      front: {
        fr: 'Avec quoi s’accordent le déterminant et l’adjectif ?',
        es: '¿Con qué concuerdan el determinante y el adjetivo?',
      },
      back: {
        fr: 'Avec le nom noyau, en genre et en nombre.',
        es: 'Con el sustantivo núcleo, en género y en número.',
      },
    },
    {
      id: 'sept-noms-en-ou',
      front: {
        fr: 'Quels noms en -ou prennent un x au pluriel ?',
        es: '¿Qué sustantivos en -ou llevan x en plural?',
      },
      back: 'bijoux, cailloux, choux, genoux, hiboux, joujoux, poux',
    },
    {
      id: 'cheval-festival',
      front: {
        fr: 'Pluriel de « un cheval » et de « un festival » ?',
        es: '¿Plural de « un cheval » y de « un festival »?',
      },
      back: 'des chevaux, des festivals',
    },
    {
      id: 'trois-feminins',
      front: {
        fr: 'Féminin de « sportif », « peureux » et « boulanger » ?',
        es: '¿Femenino de « sportif », « peureux » y « boulanger »?',
      },
      back: 'sportive, peureuse, boulangère',
    },
  ],
}
