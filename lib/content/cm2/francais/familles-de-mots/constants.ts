import type { Lesson } from '@/lib/content/schema'

export const CM2_FRANCAIS_FAMILLES_DE_MOTS: Lesson = {
  slug: 'familles-de-mots',
  title: {
    fr: 'Démonter un mot : radical, préfixe, suffixe',
    es: 'Desarmar una palabra: radical, prefijo, sufijo',
  },
  summary: {
    fr: 'Un mot se démonte en morceaux : un radical, parfois un préfixe devant, parfois un suffixe derrière. Tu vas t’en servir pour comprendre un mot nouveau et pour écrire une lettre muette.',
    es: 'Una palabra francesa se desarma en piezas: un radical, a veces un prefijo delante, a veces un sufijo detrás. Vas a usarlas para entender una palabra nueva y para escribir una letra muda.',
  },
  minutes: 40,
  objectives: [
    {
      fr: 'Je sais trouver le radical commun aux mots d’une même famille.',
      es: 'Sé encontrar el radical común a las palabras de una misma familia.',
    },
    {
      fr: 'Je sais dire ce qu’un préfixe change au sens d’un mot.',
      es: 'Sé decir qué cambia un prefijo en el sentido de una palabra.',
    },
    {
      fr: 'Je sais dire ce qu’un suffixe change au sens et à la classe d’un mot.',
      es: 'Sé decir qué cambia un sufijo en el sentido y en la clase de una palabra.',
    },
    {
      fr: 'Je sais m’appuyer sur un mot de la famille pour écrire une lettre muette.',
      es: 'Sé apoyarme en una palabra de la familia para escribir una letra muda.',
    },
  ],
  programme: ['francais-cycle3-2025'],
  sections: [
    {
      id: 'radical',
      title: {
        fr: 'Trouver le radical d’une famille',
        es: 'Encontrar el radical de una familia',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dans le jardin de l’école, Mateo *plante* des haricots. Sa grand-mère admire sa *plantation*. Quand les *plants* auront grandi, il faudra en *replanter* quelques-uns un peu plus loin.\n\nCes quatre mots se ressemblent et parlent de la même chose : mettre une plante en terre. Ils forment une **famille de mots**. La partie qu’ils ont en commun, *plant*, s’appelle le **radical**.',
            es: 'Lee estas frases en francés: « Mateo plante des haricots. Sa grand-mère admire sa plantation. Quand les plants auront grandi, il faudra en replanter quelques-uns. »\n\n*Plante*, *plantation*, *plants*, *replanter*: las cuatro palabras se parecen y hablan de lo mismo, poner una planta en la tierra. Forman una *famille de mots* (**familia de palabras**). La parte que tienen en común, *plant*, se llama el *radical* (**radical** o raíz).',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Cinq mots de la famille de « plant », découpés en morceaux.',
            es: 'Cinco palabras de la familia de « plant », cortadas en piezas.',
          },
          headers: [
            { fr: 'Mot', es: 'Palabra' },
            { fr: 'Préfixe', es: 'Prefijo' },
            'Radical',
            { fr: 'Suffixe', es: 'Sufijo' },
            { fr: 'Sens', es: 'Sentido' },
          ],
          rows: [
            [
              'planter',
              '—',
              'plant',
              'er',
              { fr: 'mettre en terre', es: 'poner en la tierra' },
            ],
            [
              'plantation',
              '—',
              'plant',
              'ation',
              {
                fr: 'action de planter ; terrain planté',
                es: 'acción de plantar; terreno plantado',
              },
            ],
            [
              'replanter',
              're',
              'plant',
              'er',
              { fr: 'planter de nouveau', es: 'volver a plantar' },
            ],
            [
              'déplanter',
              'dé',
              'plant',
              'er',
              {
                fr: 'retirer une plante de la terre',
                es: 'sacar una planta de la tierra',
              },
            ],
            [
              'transplanter',
              'trans',
              'plant',
              'er',
              {
                fr: 'planter à un autre endroit',
                es: 'plantar en otro lugar',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Se ressembler ne suffit pas',
            es: 'No basta con parecerse',
          },
          body: {
            fr: 'Les mots d’une même famille ont un radical commun **et** un sens commun. *Terrible* commence comme *terre*, mais il ne parle pas de la terre : il n’est pas de la famille de *terrain*, *enterrer* et *souterrain*.\n\nLe radical change parfois un peu d’un mot à l’autre : *mer* et *marin*, *fleur* et *floral* sont bien de la même famille.',
            es: 'Las palabras de una misma familia tienen un radical común **y** un sentido común. *Terrible* empieza como *terre* (tierra), pero no habla de la tierra: no es de la familia de *terrain*, *enterrer* y *souterrain*.\n\nEl radical cambia a veces un poco de una palabra a otra: *mer* y *marin*, *fleur* y *floral* sí son de la misma familia.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-intrus-terre',
            kind: 'choice',
            prompt: {
              fr: 'Quel mot n’est pas de la famille de « terre » ?',
              es: '¿Qué palabra no es de la familia de « terre » (tierra)?',
            },
            options: [
              { id: 'terrain', text: 'terrain' },
              { id: 'enterrer', text: 'enterrer' },
              { id: 'terrible', text: 'terrible' },
              { id: 'souterrain', text: 'souterrain' },
            ],
            answer: 'terrible',
            hint: {
              fr: 'Demande-toi pour chaque mot : parle-t-il de la terre ?',
              es: 'Pregúntate con cada palabra: ¿habla de la tierra?',
            },
            explanation: {
              fr: '« Terrible » veut dire « qui fait très peur ». Il ressemble à « terre », mais son sens est tout autre. Les trois autres parlent de la terre : un terrain, mettre en terre, sous la terre.',
              es: '« Terrible » quiere decir « que da mucho miedo ». Se parece a « terre », pero su sentido es otro. Las otras tres hablan de la tierra: un terreno, poner bajo tierra, debajo de la tierra.',
            },
          },
        },
      ],
    },
    {
      id: 'prefixes',
      title: {
        fr: 'Ajouter un préfixe devant le radical',
        es: 'Añadir un prefijo delante del radical',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Tu sais *faire* un nœud. Tu peux le *refaire*, ou le *défaire*. Devant le mot, on a placé un petit morceau : *re-*, *dé-*. C’est un **préfixe**. Il change le sens du mot.\n\nLa classe du mot, elle, ne bouge pas : *faire*, *refaire* et *défaire* sont trois verbes ; *juste* et *injuste* sont deux adjectifs.',
            es: 'En francés sabes *faire* (hacer) un nudo. Puedes *refaire* (volver a hacerlo) o *défaire* (deshacerlo). Delante de la palabra se colocó una pieza pequeña: *re-*, *dé-*. Es un *préfixe* (**prefijo**). Cambia el sentido de la palabra.\n\nLa clase de la palabra no se mueve: *faire*, *refaire* y *défaire* son tres verbos; *juste* e *injuste* son dos adjetivos.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Six préfixes que tu rencontres souvent.',
            es: 'Seis prefijos que encuentras a menudo.',
          },
          headers: [
            { fr: 'Préfixe', es: 'Prefijo' },
            { fr: 'Ce qu’il ajoute', es: 'Lo que añade' },
            { fr: 'Exemples', es: 'Ejemplos' },
          ],
          rows: [
            [
              're-, ré-, r-',
              {
                fr: 'de nouveau, ou retour en arrière',
                es: 'de nuevo, o vuelta atrás',
              },
              'relire, réchauffer, rappeler',
            ],
            [
              'dé-, dés-',
              {
                fr: 'le contraire : on enlève, on défait',
                es: 'lo contrario: se quita, se deshace',
              },
              'défaire, déboucher, désobéir',
            ],
            [
              'in-, im-',
              { fr: 'le contraire', es: 'lo contrario' },
              'injuste, invisible, impossible',
            ],
            [
              'mal-',
              { fr: 'le contraire, ou « mal »', es: 'lo contrario, o « mal »' },
              'maladroit, malheureux, malhonnête',
            ],
            [
              'pré-',
              { fr: 'avant, à l’avance', es: 'antes, con anticipación' },
              'prévoir, préchauffer, préhistoire',
            ],
            [
              'sur-',
              { fr: 'au-dessus, ou trop', es: 'por encima, o demasiado' },
              'survoler, surcharger',
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Deux préfixes qui changent de forme',
            es: 'Dos prefijos que cambian de forma',
          },
          body: {
            fr: '*in-* s’écrit *im-* devant **m**, **b** et **p** : *immobile*, *imbattable*, *impossible*. *dé-* devient *dés-* devant une voyelle : *désobéir*, *désordre*.\n\nSi tu parles espagnol, tu connais déjà ces préfixes : *re-* dans « rehacer », *des-* dans « deshacer », *in-* dans « injusto ». Dans les deux langues, ils viennent du latin.',
            es: '*in-* se escribe *im-* delante de **m**, **b** y **p**: *immobile*, *imbattable*, *impossible*. *dé-* se vuelve *dés-* delante de una vocal: *désobéir*, *désordre*.\n\nSi hablas español, ya conoces estos prefijos: *re-* en « rehacer », *des-* en « deshacer », *in-* en « injusto ». En los dos idiomas vienen del latín.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Essaie des préfixes',
            es: 'Prueba prefijos',
          },
          lab: {
            id: 'word-builder',
            prefixes: ['re', 'dé', 'sur', 'pré', 'in', 'mal'],
            suffixes: [],
            bases: [
              {
                base: 'monter',
                words: [
                  {
                    prefix: '',
                    suffix: '',
                    word: 'monter',
                    meaning: {
                      fr: 'aller vers le haut ; assembler les pièces d’un objet',
                      es: 'subir; armar las piezas de un objeto',
                    },
                  },
                  {
                    prefix: 're',
                    suffix: '',
                    word: 'remonter',
                    meaning: {
                      fr: 'monter de nouveau',
                      es: 'volver a subir; volver a armar',
                    },
                  },
                  {
                    prefix: 'dé',
                    suffix: '',
                    word: 'démonter',
                    meaning: {
                      fr: 'séparer les pièces d’un objet : le contraire de monter',
                      es: 'desarmar un objeto: lo contrario de armar',
                    },
                  },
                  {
                    prefix: 'sur',
                    suffix: '',
                    word: 'surmonter',
                    meaning: {
                      fr: 'passer par-dessus un obstacle, venir à bout d’une difficulté',
                      es: 'pasar por encima de un obstáculo, superar una dificultad',
                    },
                  },
                ],
              },
              {
                base: 'voir',
                words: [
                  {
                    prefix: '',
                    suffix: '',
                    word: 'voir',
                    meaning: {
                      fr: 'percevoir avec les yeux',
                      es: 'ver',
                    },
                  },
                  {
                    prefix: 're',
                    suffix: '',
                    word: 'revoir',
                    meaning: { fr: 'voir de nouveau', es: 'volver a ver' },
                  },
                  {
                    prefix: 'pré',
                    suffix: '',
                    word: 'prévoir',
                    meaning: {
                      fr: 'penser à l’avance à ce qui va arriver',
                      es: 'pensar con anticipación en lo que va a pasar',
                    },
                  },
                ],
              },
              {
                base: 'placer',
                words: [
                  {
                    prefix: '',
                    suffix: '',
                    word: 'placer',
                    meaning: {
                      fr: 'mettre à une place',
                      es: 'poner en un lugar',
                    },
                  },
                  {
                    prefix: 're',
                    suffix: '',
                    word: 'replacer',
                    meaning: {
                      fr: 'remettre à sa place',
                      es: 'volver a poner en su lugar',
                    },
                  },
                  {
                    prefix: 'dé',
                    suffix: '',
                    word: 'déplacer',
                    meaning: {
                      fr: 'changer de place',
                      es: 'cambiar de lugar',
                    },
                  },
                ],
              },
              {
                base: 'juste',
                words: [
                  {
                    prefix: '',
                    suffix: '',
                    word: 'juste',
                    meaning: {
                      fr: 'qui donne à chacun ce qui lui revient',
                      es: 'que da a cada uno lo que le corresponde',
                    },
                  },
                  {
                    prefix: 'in',
                    suffix: '',
                    word: 'injuste',
                    meaning: {
                      fr: 'qui n’est pas juste',
                      es: 'que no es justo',
                    },
                  },
                ],
              },
              {
                base: 'adroit',
                words: [
                  {
                    prefix: '',
                    suffix: '',
                    word: 'adroit',
                    meaning: {
                      fr: 'habile de ses mains',
                      es: 'hábil con las manos',
                    },
                  },
                  {
                    prefix: 'mal',
                    suffix: '',
                    word: 'maladroit',
                    meaning: {
                      fr: 'qui n’est pas adroit : il fait tomber, il renverse',
                      es: 'que no es hábil: deja caer, derrama',
                    },
                  },
                ],
              },
            ],
          },
          caption: {
            fr: 'Choisis un mot, puis un préfixe. Tous les assemblages n’existent pas : « malvoir » ne se dit pas. En cas de doute, le dictionnaire tranche.',
            es: 'Elige una palabra y luego un prefijo. No todas las combinaciones existen: « malvoir » no se dice. Si dudas, el diccionario decide.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Un faux préfixe', es: 'Un falso prefijo' },
          body: {
            fr: 'Toutes les syllabes du début ne sont pas des préfixes. Enlève *re* à *renard* : il reste « nard », qui ne veut rien dire. Enlève *dé* à *décembre* : il reste « cembre ». Un vrai préfixe se détache d’un mot qui existe : *re* + *lire*, *dé* + *faire*.',
            es: 'No todas las sílabas del principio son prefijos. Quítale *re* a *renard* (zorro): queda « nard », que no significa nada. Quítale *dé* a *décembre*: queda « cembre ». Un prefijo de verdad se separa de una palabra que existe: *re* + *lire*, *dé* + *faire*.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-imprudent',
            kind: 'choice',
            prompt: {
              fr: 'Que veut dire « imprudent » ?',
              es: '¿Qué quiere decir « imprudent »?',
            },
            options: [
              {
                id: 'contraire',
                text: {
                  fr: 'qui n’est pas prudent',
                  es: 'que no es prudente',
                },
              },
              {
                id: 'tres',
                text: { fr: 'très prudent', es: 'muy prudente' },
              },
              {
                id: 'encore',
                text: {
                  fr: 'prudent de nouveau',
                  es: 'prudente de nuevo',
                },
              },
              {
                id: 'avant',
                text: {
                  fr: 'prudent à l’avance',
                  es: 'prudente con anticipación',
                },
              },
            ],
            answer: 'contraire',
            hint: {
              fr: 'Le mot commence par im-, la forme que prend in- devant un p.',
              es: 'La palabra empieza por im-, la forma que toma in- delante de una p.',
            },
            explanation: {
              fr: 'im- est le préfixe in- devant un p : il donne le sens contraire. Un enfant imprudent traverse sans regarder.',
              es: 'im- es el prefijo in- delante de una p: da el sentido contrario. Un niño « imprudent » cruza sin mirar.',
            },
          },
        },
      ],
    },
    {
      id: 'suffixes',
      title: {
        fr: 'Ajouter un suffixe derrière le radical',
        es: 'Añadir un sufijo detrás del radical',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Derrière le radical, on peut aussi ajouter un morceau : le **suffixe**. Dans *fillette*, le suffixe *-ette* veut dire « petite ». Dans *lavable*, *-able* veut dire « qu’on peut » : un tissu lavable, on peut le laver.\n\nSouvent, le suffixe change aussi la **classe** du mot. À partir du verbe *laver*, on fabrique le nom *lavage* et l’adjectif *lavable*.',
            es: 'Detrás del radical también se puede añadir una pieza: el *suffixe* (**sufijo**). En *fillette*, el sufijo *-ette* quiere decir « pequeña ». En *lavable*, *-able* quiere decir « que se puede »: una tela *lavable* se puede lavar.\n\nMuchas veces el sufijo cambia también la **clase** de la palabra. A partir del verbo *laver* se fabrican el sustantivo *lavage* y el adjetivo *lavable*.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Sept suffixes et ce qu’ils fabriquent.',
            es: 'Siete sufijos y lo que fabrican.',
          },
          headers: [
            { fr: 'Suffixe', es: 'Sufijo' },
            { fr: 'Ce qu’il fabrique', es: 'Lo que fabrica' },
            { fr: 'Exemples', es: 'Ejemplos' },
          ],
          rows: [
            [
              '-eur, -euse',
              {
                fr: 'un nom : la personne ou la machine qui fait l’action',
                es: 'un sustantivo: la persona o la máquina que hace la acción',
              },
              'laveur, chanteur, danseuse',
            ],
            [
              '-age',
              {
                fr: 'un nom : l’action ou son résultat',
                es: 'un sustantivo: la acción o su resultado',
              },
              'lavage, pliage, jardinage',
            ],
            [
              '-able',
              {
                fr: 'un adjectif : « qu’on peut… »',
                es: 'un adjetivo: « que se puede… »',
              },
              'lavable, pliable, jouable',
            ],
            [
              '-ier, -ière',
              {
                fr: 'un nom : un métier, un arbre, un objet',
                es: 'un sustantivo: un oficio, un árbol, un objeto',
              },
              'jardinier, pommier, sucrier',
            ],
            [
              '-ette',
              {
                fr: 'un nom : la même chose en plus petit',
                es: 'un sustantivo: lo mismo en más pequeño',
              },
              'fillette, maisonnette, clochette',
            ],
            [
              '-ment',
              {
                fr: 'un adverbe : la manière',
                es: 'un adverbio: la manera',
              },
              'lentement, doucement, calmement',
            ],
            [
              '-eux, -euse',
              {
                fr: 'un adjectif : « qui a… »',
                es: 'un adjetivo: « que tiene… »',
              },
              'courageux, peureux, joyeuse',
            ],
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Fabrique des mots avec des suffixes',
            es: 'Fabrica palabras con sufijos',
          },
          lab: {
            id: 'word-builder',
            prefixes: [],
            suffixes: ['er', 'eur', 'age', 'able', 'ier', 'ette'],
            bases: [
              {
                base: 'lav',
                words: [
                  {
                    prefix: '',
                    suffix: 'er',
                    word: 'laver',
                    meaning: {
                      fr: 'verbe : nettoyer avec de l’eau',
                      es: 'verbo: limpiar con agua',
                    },
                  },
                  {
                    prefix: '',
                    suffix: 'eur',
                    word: 'laveur',
                    meaning: {
                      fr: 'nom : personne qui lave',
                      es: 'sustantivo: persona que lava',
                    },
                  },
                  {
                    prefix: '',
                    suffix: 'age',
                    word: 'lavage',
                    meaning: {
                      fr: 'nom : action de laver',
                      es: 'sustantivo: acción de lavar',
                    },
                  },
                  {
                    prefix: '',
                    suffix: 'able',
                    word: 'lavable',
                    meaning: {
                      fr: 'adjectif : qu’on peut laver',
                      es: 'adjetivo: que se puede lavar',
                    },
                  },
                  {
                    prefix: '',
                    suffix: 'ette',
                    word: 'lavette',
                    meaning: {
                      fr: 'nom : petit carré de tissu pour laver la vaisselle',
                      es: 'sustantivo: trapito para lavar los platos',
                    },
                  },
                ],
              },
              {
                base: 'jardin',
                words: [
                  {
                    prefix: '',
                    suffix: '',
                    word: 'jardin',
                    meaning: {
                      fr: 'nom : terrain où l’on cultive des fleurs ou des légumes',
                      es: 'sustantivo: terreno donde se cultivan flores o verduras',
                    },
                  },
                  {
                    prefix: '',
                    suffix: 'er',
                    word: 'jardiner',
                    meaning: {
                      fr: 'verbe : s’occuper d’un jardin',
                      es: 'verbo: cuidar un jardín',
                    },
                  },
                  {
                    prefix: '',
                    suffix: 'age',
                    word: 'jardinage',
                    meaning: {
                      fr: 'nom : travail du jardin',
                      es: 'sustantivo: trabajo del jardín',
                    },
                  },
                  {
                    prefix: '',
                    suffix: 'ier',
                    word: 'jardinier',
                    meaning: {
                      fr: 'nom : personne qui s’occupe d’un jardin',
                      es: 'sustantivo: persona que cuida un jardín',
                    },
                  },
                ],
              },
              {
                base: 'pli',
                words: [
                  {
                    prefix: '',
                    suffix: '',
                    word: 'pli',
                    meaning: {
                      fr: 'nom : marque qui reste quand on a plié',
                      es: 'sustantivo: marca que queda cuando se dobla algo',
                    },
                  },
                  {
                    prefix: '',
                    suffix: 'er',
                    word: 'plier',
                    meaning: {
                      fr: 'verbe : rabattre une partie sur une autre',
                      es: 'verbo: doblar',
                    },
                  },
                  {
                    prefix: '',
                    suffix: 'eur',
                    word: 'plieur',
                    meaning: {
                      fr: 'nom : personne qui plie le papier ou le tissu',
                      es: 'sustantivo: persona que dobla papel o tela',
                    },
                  },
                  {
                    prefix: '',
                    suffix: 'age',
                    word: 'pliage',
                    meaning: {
                      fr: 'nom : action de plier ; objet en papier plié',
                      es: 'sustantivo: acción de doblar; objeto de papel doblado',
                    },
                  },
                  {
                    prefix: '',
                    suffix: 'able',
                    word: 'pliable',
                    meaning: {
                      fr: 'adjectif : qu’on peut plier',
                      es: 'adjetivo: que se puede doblar',
                    },
                  },
                ],
              },
              {
                base: 'lait',
                words: [
                  {
                    prefix: '',
                    suffix: '',
                    word: 'lait',
                    meaning: {
                      fr: 'nom : liquide blanc que donnent la vache, la chèvre…',
                      es: 'sustantivo: leche',
                    },
                  },
                  {
                    prefix: '',
                    suffix: 'age',
                    word: 'laitage',
                    meaning: {
                      fr: 'nom : aliment fait avec du lait',
                      es: 'sustantivo: alimento hecho con leche',
                    },
                  },
                  {
                    prefix: '',
                    suffix: 'ier',
                    word: 'laitier',
                    meaning: {
                      fr: 'nom : personne qui vend ou livre le lait',
                      es: 'sustantivo: persona que vende o reparte la leche',
                    },
                  },
                ],
              },
              {
                base: 'jou',
                words: [
                  {
                    prefix: '',
                    suffix: 'er',
                    word: 'jouer',
                    meaning: {
                      fr: 'verbe : s’amuser à un jeu',
                      es: 'verbo: jugar',
                    },
                  },
                  {
                    prefix: '',
                    suffix: 'eur',
                    word: 'joueur',
                    meaning: {
                      fr: 'nom : personne qui joue',
                      es: 'sustantivo: persona que juega',
                    },
                  },
                  {
                    prefix: '',
                    suffix: 'able',
                    word: 'jouable',
                    meaning: {
                      fr: 'adjectif : qu’on peut jouer',
                      es: 'adjetivo: que se puede jugar',
                    },
                  },
                ],
              },
            ],
          },
          caption: {
            fr: 'Pour chaque mot que tu fabriques, lis sa classe : le suffixe l’a souvent changée.',
            es: 'En cada palabra que fabriques, lee su clase: muchas veces el sufijo la cambió.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-classe-pliable',
            kind: 'choice',
            prompt: {
              fr: '« Pliable » est formé sur le radical de « plier ». Quelle est sa classe ?',
              es: '« Pliable » está formado sobre el radical de « plier » (doblar). ¿Cuál es su clase?',
            },
            options: [
              {
                id: 'adjectif',
                text: { fr: 'un adjectif', es: 'un adjetivo' },
              },
              { id: 'nom', text: { fr: 'un nom', es: 'un sustantivo' } },
              { id: 'verbe', text: { fr: 'un verbe', es: 'un verbo' } },
              { id: 'adverbe', text: { fr: 'un adverbe', es: 'un adverbio' } },
            ],
            answer: 'adjectif',
            hint: {
              fr: 'Essaie le mot dans un groupe nominal : « une chaise pliable ».',
              es: 'Prueba la palabra en un grupo nominal: « une chaise pliable ».',
            },
            explanation: {
              fr: 'Le suffixe -able fabrique des adjectifs : une chaise pliable est une chaise qu’on peut plier.',
              es: 'El sufijo -able fabrica adjetivos: « une chaise pliable » es una silla que se puede doblar.',
            },
          },
        },
      ],
    },
    {
      id: 'mot-nouveau',
      title: {
        fr: 'Comprendre un mot nouveau en le démontant',
        es: 'Entender una palabra nueva desarmándola',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Tu lis : « Ma deuxième chaussette est *introuvable*. » Tu n’as peut-être jamais vu ce mot, mais tu connais ses morceaux. Démonte-le avant d’ouvrir le dictionnaire.',
            es: 'Lees: « Ma deuxième chaussette est *introuvable*. » Quizá nunca viste esa palabra, pero conoces sus piezas. Desármala antes de abrir el diccionario.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Démonter « introuvable »',
            es: 'Desarmar « introuvable »',
          },
          steps: [
            {
              text: {
                fr: 'Je cherche à l’intérieur un mot que je connais : *trouver*. Le radical est *trouv*.',
                es: 'Busco dentro una palabra que conozco: *trouver* (encontrar). El radical es *trouv*.',
              },
            },
            {
              text: {
                fr: 'Je regarde derrière le radical : *-able*, « qu’on peut ». *Trouvable* : qu’on peut trouver.',
                es: 'Miro detrás del radical: *-able*, « que se puede ». *Trouvable*: que se puede encontrar.',
              },
            },
            {
              text: {
                fr: 'Je regarde devant : *in-*, le contraire.',
                es: 'Miro delante: *in-*, lo contrario.',
              },
            },
            {
              text: {
                fr: 'J’assemble : **introuvable**, « qu’on ne peut pas trouver ». Je relis la phrase pour vérifier que ce sens convient.',
                es: 'Junto las piezas: **introuvable**, « que no se puede encontrar ». Releo la frase para comprobar que ese sentido conviene.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Des morceaux venus du latin',
            es: 'Piezas que vienen del latín',
          },
          body: {
            fr: 'Des mots savants se démontent de la même façon. *-vore* veut dire « qui mange » : un *herbivore* mange de l’herbe, un *carnivore* de la viande, un *insectivore* des insectes. *-cide* veut dire « qui tue » : un *insecticide* tue les insectes.',
            es: 'Algunas palabras cultas se desarman de la misma manera. *-vore* quiere decir « que come »: un *herbivore* come hierba, un *carnivore* carne, un *insectivore* insectos. *-cide* quiere decir « que mata »: un *insecticide* mata los insectos. En español pasa lo mismo: herbívoro, carnívoro, insecticida.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-frugivore',
            kind: 'input',
            mode: 'text',
            prompt: {
              fr: 'Le quetzal est un oiseau « frugivore ». Que mange-t-il surtout ? Écris un seul mot.',
              es: 'El quetzal es un ave « frugivore ». ¿Qué come sobre todo? Escribe una sola palabra.',
            },
            answers: [
              'fruits',
              'fruit',
              'des fruits',
              'frutas',
              'fruta',
              'frutos',
            ],
            hint: {
              fr: '-vore veut dire « qui mange ». Le début du mot ressemble à un mot que tu connais.',
              es: '-vore quiere decir « que come ». El principio de la palabra se parece a una que conoces.',
            },
            explanation: {
              fr: '« Frugi- » vient du mot latin qui désigne le fruit. Un frugivore mange surtout des fruits.',
              es: '« Frugi- » viene de la palabra latina que designa el fruto. Un « frugivore » (frugívoro) come sobre todo frutas.',
            },
          },
        },
      ],
    },
    {
      id: 'lettre-muette',
      title: {
        fr: 'Écrire une lettre muette grâce à la famille',
        es: 'Escribir una letra muda gracias a la familia',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dans *grand*, on n’entend pas le **d** final. Dans *chant*, on n’entend pas le **t**. Ces lettres finales qui ne se prononcent pas sont des **lettres muettes**.\n\nPour ne pas les oublier, cherche un mot de la même famille, ou le féminin : la lettre s’y fait entendre. *Grand* donne *grandir* et *grande*. *Chant* donne *chanter*.',
            es: 'En *grand* no se oye la **d** final. En *chant* no se oye la **t**. Esas letras finales que no se pronuncian son *lettres muettes* (**letras mudas**). En español casi todas las letras suenan; en francés, muchas finales no.\n\nPara no olvidarlas, busca una palabra de la misma familia, o el femenino: ahí la letra se oye. *Grand* da *grandir* y *grande*. *Chant* da *chanter*.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Le mot de la famille fait entendre la lettre muette.',
            es: 'La palabra de la familia deja oír la letra muda.',
          },
          headers: [
            { fr: 'Mot', es: 'Palabra' },
            { fr: 'Lettre muette', es: 'Letra muda' },
            {
              fr: 'Mots de la famille où on l’entend',
              es: 'Palabras de la familia donde se oye',
            },
          ],
          rows: [
            ['grand', 'd', 'grandir, grandeur'],
            ['chant', 't', 'chanter, chanteur'],
            ['long', 'g', 'longue, longueur'],
            ['gris', 's', 'grise, grisaille'],
            ['galop', 'p', 'galoper'],
            ['bord', 'd', 'border, bordure'],
            ['plomb', 'b', 'plombier'],
            ['dos', 's', 'dossier, adosser'],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Des mots sans aide, et un piège',
            es: 'Palabras sin ayuda, y una trampa',
          },
          body: {
            fr: 'Quelques mots n’ont pas de famille pour t’aider : *toujours*, *jamais*, *souris*. Ceux-là s’apprennent par cœur.\n\nLa famille joue parfois un tour : on dit *abriter*, mais *abri* s’écrit sans t. Dans le doute, ouvre le dictionnaire.',
            es: 'Algunas palabras no tienen familia que te ayude: *toujours*, *jamais*, *souris*. Esas se aprenden de memoria.\n\nA veces la familia engaña: se dice *abriter*, pero *abri* (refugio) se escribe sin t. Si dudas, abre el diccionario.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-lettres-muettes',
            kind: 'cloze',
            prompt: {
              fr: 'Choisis la bonne écriture de chaque mot.',
              es: 'Elige la escritura correcta de cada palabra.',
            },
            text: 'un manteau {1}, un {2} voyage, le {3} du cheval',
            gaps: [
              { id: '1', options: ['gri', 'gris', 'grit'], answer: 1 },
              { id: '2', options: ['lon', 'lond', 'long'], answer: 2 },
              { id: '3', options: ['galop', 'galot', 'galo'], answer: 0 },
            ],
            hint: {
              fr: 'Pour chaque mot, cherche le féminin ou un verbe de la famille et écoute la lettre qui apparaît.',
              es: 'Con cada palabra, busca el femenino o un verbo de la familia y escucha la letra que aparece.',
            },
            explanation: {
              fr: '« Grise » fait entendre le s de « gris », « longue » le g de « long », « galoper » le p de « galop ».',
              es: '« Grise » deja oír la s de « gris », « longue » la g de « long », « galoper » la p de « galop ».',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Les mots d’une même famille ont le même **radical** et un sens commun : *plant*, *planter*, *plantation*.',
      es: 'Las palabras de una misma familia tienen el mismo **radical** y un sentido común: *plant*, *planter*, *plantation*.',
    },
    {
      fr: 'Un **préfixe** se place devant et change le sens : *re-* (de nouveau), *dé-*, *in-* et *mal-* (le contraire), *pré-* (avant).',
      es: 'Un **prefijo** se coloca delante y cambia el sentido: *re-* (de nuevo), *dé-*, *in-* y *mal-* (lo contrario), *pré-* (antes).',
    },
    {
      fr: 'Un **suffixe** se place derrière ; il change souvent la classe du mot : *laver* (verbe), *lavage* (nom), *lavable* (adjectif).',
      es: 'Un **sufijo** se coloca detrás; muchas veces cambia la clase de la palabra: *laver* (verbo), *lavage* (sustantivo), *lavable* (adjetivo).',
    },
    {
      fr: 'Pour écrire une **lettre muette**, je cherche un mot de la famille où elle s’entend : *grand* → *grandir*.',
      es: 'Para escribir una **letra muda**, busco una palabra de la familia donde se oye: *grand* → *grandir*.',
    },
  ],
  terms: [
    {
      term: {
        fr: 'famille de mots',
        es: 'famille de mots (familia de palabras)',
      },
      definition: {
        fr: 'Des mots construits sur le même radical et qui ont un sens commun.',
        es: 'Palabras construidas sobre el mismo radical y que tienen un sentido común.',
      },
    },
    {
      term: { fr: 'radical', es: 'radical (radical o raíz)' },
      definition: {
        fr: 'La partie commune à tous les mots d’une famille.',
        es: 'La parte común a todas las palabras de una familia.',
      },
    },
    {
      term: { fr: 'préfixe', es: 'préfixe (prefijo)' },
      definition: {
        fr: 'Le morceau placé devant le radical. Il change le sens du mot.',
        es: 'La pieza colocada delante del radical. Cambia el sentido de la palabra.',
      },
    },
    {
      term: { fr: 'suffixe', es: 'suffixe (sufijo)' },
      definition: {
        fr: 'Le morceau placé derrière le radical. Il change le sens et souvent la classe du mot.',
        es: 'La pieza colocada detrás del radical. Cambia el sentido y muchas veces la clase de la palabra.',
      },
    },
    {
      term: { fr: 'lettre muette', es: 'lettre muette (letra muda)' },
      definition: {
        fr: 'Une lettre qu’on écrit mais qu’on ne prononce pas, comme le d de « grand ».',
        es: 'Una letra que se escribe pero no se pronuncia, como la d de « grand ».',
      },
    },
  ],
  practice: [
    {
      id: 'intrus-dent',
      kind: 'choice',
      prompt: {
        fr: 'Quel mot n’appartient pas à la famille de « dent » ?',
        es: '¿Qué palabra no pertenece a la familia de « dent » (diente)?',
      },
      options: [
        { id: 'dentiste', text: 'dentiste' },
        { id: 'dentier', text: 'dentier' },
        { id: 'accident', text: 'accident' },
        { id: 'dentaire', text: 'dentaire' },
      ],
      answer: 'accident',
      hint: {
        fr: 'Trois de ces mots parlent des dents. Le quatrième contient seulement les mêmes lettres.',
        es: 'Tres de estas palabras hablan de los dientes. La cuarta solo contiene las mismas letras.',
      },
      explanation: {
        fr: 'On retrouve les lettres d, e, n, t dans « accident », mais ce mot ne parle pas des dents. Le dentiste les soigne, le dentier les remplace, « dentaire » veut dire « des dents ».',
        es: 'Las letras d, e, n, t aparecen en « accident », pero esa palabra no habla de los dientes. El « dentiste » los cuida, el « dentier » los reemplaza, « dentaire » quiere decir « de los dientes ».',
      },
    },
    {
      id: 'radical-jardin',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris le radical commun à « jardinage », « jardinier » et « jardiner ».',
        es: 'Escribe el radical común a « jardinage », « jardinier » y « jardiner ».',
      },
      answers: ['jardin'],
      hint: {
        fr: 'Cherche les lettres qui se répètent, dans le même ordre, au début des trois mots.',
        es: 'Busca las letras que se repiten, en el mismo orden, al principio de las tres palabras.',
      },
      explanation: {
        fr: 'Les trois mots commencent par « jardin » et parlent du jardin. Seul le suffixe change : -age, -ier, -er.',
        es: 'Las tres palabras empiezan por « jardin » y hablan del jardín. Solo cambia el sufijo: -age, -ier, -er.',
      },
    },
    {
      id: 'sens-prefixes',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque mot à son sens.',
        es: 'Une cada palabra con su sentido.',
      },
      pairs: [
        {
          id: 'relire',
          left: 'relire',
          right: { fr: 'lire de nouveau', es: 'leer de nuevo' },
        },
        {
          id: 'imprecis',
          left: 'imprécis',
          right: { fr: 'qui n’est pas précis', es: 'que no es preciso' },
        },
        {
          id: 'prevoir',
          left: 'prévoir',
          right: {
            fr: 'penser à l’avance à ce qui arrivera',
            es: 'pensar con anticipación en lo que pasará',
          },
        },
        {
          id: 'survoler',
          left: 'survoler',
          right: { fr: 'voler au-dessus', es: 'volar por encima' },
        },
      ],
      hint: {
        fr: 'Isole le préfixe de chaque mot et rappelle-toi ce qu’il ajoute.',
        es: 'Separa el prefijo de cada palabra y recuerda lo que añade.',
      },
      explanation: {
        fr: 're- : de nouveau. im- : le contraire. pré- : avant. sur- : au-dessus.',
        es: 're-: de nuevo. im-: lo contrario. pré-: antes. sur-: por encima.',
      },
    },
    {
      id: 'classe-des-mots',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque mot selon sa classe. Le suffixe t’aide.',
        es: 'Coloca cada palabra según su clase. El sufijo te ayuda.',
      },
      categories: [
        { id: 'nom', label: { fr: 'Nom', es: 'Nom (sustantivo)' } },
        { id: 'verbe', label: { fr: 'Verbe', es: 'Verbe (verbo)' } },
        {
          id: 'adjectif',
          label: { fr: 'Adjectif', es: 'Adjectif (adjetivo)' },
        },
      ],
      items: [
        { id: 'lavage', text: 'lavage', category: 'nom' },
        { id: 'jardiner', text: 'jardiner', category: 'verbe' },
        { id: 'lavable', text: 'lavable', category: 'adjectif' },
        { id: 'jardinier', text: 'jardinier', category: 'nom' },
        { id: 'grandir', text: 'grandir', category: 'verbe' },
        { id: 'courageux', text: 'courageux', category: 'adjectif' },
        { id: 'joueur', text: 'joueur', category: 'nom' },
        { id: 'plier', text: 'plier', category: 'verbe' },
      ],
      hint: {
        fr: 'Mets « le » ou « un » devant le mot pour repérer un nom, « il faut » pour un verbe.',
        es: 'Pon « le » o « un » delante de la palabra para reconocer un sustantivo, « il faut » para un verbo.',
      },
      explanation: {
        fr: '-age, -ier et -eur fabriquent des noms. -er et -ir terminent des verbes à l’infinitif. -able et -eux fabriquent des adjectifs.',
        es: '-age, -ier y -eur fabrican sustantivos. -er e -ir terminan verbos en infinitivo. -able y -eux fabrican adjetivos.',
      },
    },
    {
      id: 'in-ou-im',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis la forme du préfixe qui convient.',
        es: 'Elige la forma del prefijo que conviene.',
      },
      text: 'une mission {1}possible, une décision {2}juste, une eau {3}buvable, un chien {4}fatigable',
      gaps: [
        { id: '1', options: ['in', 'im'], answer: 1 },
        { id: '2', options: ['in', 'im'], answer: 0 },
        { id: '3', options: ['in', 'im'], answer: 1 },
        { id: '4', options: ['in', 'im'], answer: 0 },
      ],
      hint: {
        fr: 'Regarde la première lettre du mot qui suit le préfixe.',
        es: 'Mira la primera letra de la palabra que sigue al prefijo.',
      },
      explanation: {
        fr: 'Devant p et b, on écrit im- : impossible, imbuvable. Devant les autres lettres, in- : injuste, infatigable.',
        es: 'Delante de p y b se escribe im-: impossible, imbuvable. Delante de las otras letras, in-: injuste, infatigable.',
      },
    },
    {
      id: 'nom-action',
      kind: 'choice',
      prompt: {
        fr: 'Quel nom désigne l’action de plier ?',
        es: '¿Qué sustantivo designa la acción de « plier » (doblar)?',
      },
      options: [
        { id: 'pliage', text: 'le pliage' },
        { id: 'pliable', text: 'pliable' },
        { id: 'plier', text: 'plier' },
        { id: 'plieur', text: 'le plieur' },
      ],
      answer: 'pliage',
      hint: {
        fr: 'Pense à « laver » et au nom de l’action : le lavage.',
        es: 'Piensa en « laver » y en el nombre de la acción: « le lavage ».',
      },
      explanation: {
        fr: 'Le suffixe -age donne le nom de l’action : le pliage. « Pliable » est un adjectif et « le plieur » est la personne qui plie.',
        es: 'El sufijo -age da el nombre de la acción: « le pliage ». « Pliable » es un adjetivo y « le plieur » es la persona que dobla.',
      },
    },
    {
      id: 'assembler-demontable',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: 'Remets les trois morceaux dans l’ordre pour former l’adjectif qui veut dire « qu’on peut défaire en pièces ».',
        es: 'Ordena las tres piezas para formar el adjetivo que quiere decir « que se puede desarmar en piezas ».',
      },
      items: [
        { id: 'prefixe', text: 'dé' },
        { id: 'radical', text: 'mont' },
        { id: 'suffixe', text: 'able' },
      ],
      hint: {
        fr: 'Préfixe devant, radical au milieu, suffixe derrière.',
        es: 'Prefijo delante, radical en medio, sufijo detrás.',
      },
      explanation: {
        fr: 'dé + mont + able : démontable. Une étagère démontable se défait en plusieurs pièces.',
        es: 'dé + mont + able: « démontable ». Un estante « démontable » se desarma en varias piezas.',
      },
    },
    {
      id: 'lettres-finales',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis la bonne écriture de chaque mot.',
        es: 'Elige la escritura correcta de cada palabra.',
      },
      text: 'Le cheval part au {1}. Il saute un {2} tronc et arrive sans {3}.',
      gaps: [
        { id: '1', options: ['galot', 'galop', 'galo'], answer: 1 },
        { id: '2', options: ['gros', 'gro', 'grot'], answer: 0 },
        { id: '3', options: ['retar', 'retart', 'retard'], answer: 2 },
      ],
      hint: {
        fr: 'Cherche un verbe ou un féminin de la même famille pour chaque mot.',
        es: 'Busca un verbo o un femenino de la misma familia para cada palabra.',
      },
      explanation: {
        fr: '« Galoper », « grosse » et « retarder » font entendre la lettre finale : galop, gros, retard.',
        es: '« Galoper », « grosse » y « retarder » dejan oír la letra final: galop, gros, retard.',
      },
    },
    {
      id: 'piege-abri',
      kind: 'truefalse',
      prompt: {
        fr: '« Abri » s’écrit avec un t final, puisqu’on dit « abriter ».',
        es: '« Abri » se escribe con una t final, ya que se dice « abriter ».',
      },
      answer: false,
      hint: {
        fr: 'Relis l’encadré sur les mots qui jouent un tour.',
        es: 'Relee el recuadro sobre las palabras que engañan.',
      },
      explanation: {
        fr: 'C’est une exception : « abri » s’écrit sans t. La famille aide presque toujours, mais pas ici.',
        es: 'Es una excepción: « abri » se escribe sin t. La familia ayuda casi siempre, pero aquí no.',
      },
    },
    {
      id: 'sens-infranchissable',
      kind: 'choice',
      prompt: {
        fr: 'Après l’orage, la rivière est « infranchissable ». Que veut dire cet adjectif ?',
        es: 'Después de la tormenta, el río está « infranchissable ». ¿Qué quiere decir ese adjetivo?',
      },
      options: [
        {
          id: 'pas',
          text: {
            fr: 'qu’on ne peut pas traverser',
            es: 'que no se puede cruzar',
          },
        },
        {
          id: 'facile',
          text: {
            fr: 'qu’on traverse sans effort',
            es: 'que se cruza sin esfuerzo',
          },
        },
        {
          id: 'encore',
          text: {
            fr: 'qu’on traverse une deuxième fois',
            es: 'que se cruza por segunda vez',
          },
        },
        {
          id: 'vite',
          text: { fr: 'qui coule très vite', es: 'que corre muy rápido' },
        },
      ],
      answer: 'pas',
      hint: {
        fr: 'Démonte le mot : un préfixe, le verbe « franchir », un suffixe.',
        es: 'Desarma la palabra: un prefijo, el verbo « franchir » (cruzar), un sufijo.',
      },
      explanation: {
        fr: 'in- (le contraire) + franchir + -able (qu’on peut) : qu’on ne peut pas franchir, donc pas traverser.',
        es: 'in- (lo contrario) + franchir + -able (que se puede): que no se puede « franchir », es decir, cruzar.',
      },
    },
    {
      id: 'notice-four',
      kind: 'choice',
      prompt: {
        fr: 'Sur une recette, Inès lit : « Préchauffer le four dix minutes. » Que doit-elle faire ?',
        es: 'En una receta, Inès lee: « Préchauffer le four dix minutes. » ¿Qué debe hacer?',
      },
      options: [
        {
          id: 'avant',
          text: {
            fr: 'Allumer le four dix minutes avant d’y mettre le plat.',
            es: 'Encender el horno diez minutos antes de meter el plato.',
          },
        },
        {
          id: 'trop',
          text: {
            fr: 'Chauffer le four plus fort que d’habitude.',
            es: 'Calentar el horno más fuerte que de costumbre.',
          },
        },
        {
          id: 'encore',
          text: {
            fr: 'Rallumer le four après la cuisson.',
            es: 'Volver a encender el horno después de la cocción.',
          },
        },
        {
          id: 'eteindre',
          text: {
            fr: 'Éteindre le four pendant dix minutes.',
            es: 'Apagar el horno durante diez minutos.',
          },
        },
      ],
      answer: 'avant',
      hint: {
        fr: 'Que veut dire pré- dans « prévoir » ou « préhistoire » ?',
        es: '¿Qué quiere decir pré- en « prévoir » o « préhistoire »?',
      },
      explanation: {
        fr: 'pré- veut dire « avant ». Préchauffer, c’est chauffer à l’avance : le four est déjà chaud quand le plat y entre.',
        es: 'pré- quiere decir « antes ». « Préchauffer » es calentar con anticipación: el horno ya está caliente cuando entra el plato.',
      },
    },
    {
      id: 'corriger-bond',
      kind: 'choice',
      prompt: {
        fr: 'Sami a écrit : « Le chat fait un bon par-dessus le mur. » Quel mot de la famille l’aide à corriger le mot « bon » ?',
        es: 'Sami escribió: « Le chat fait un bon par-dessus le mur. » ¿Qué palabra de la familia lo ayuda a corregir la palabra « bon »?',
      },
      options: [
        { id: 'bondir', text: 'bondir' },
        { id: 'bonte', text: 'bonté' },
        { id: 'bonbon', text: 'bonbon' },
        { id: 'bonjour', text: 'bonjour' },
      ],
      answer: 'bondir',
      hint: {
        fr: 'Le chat ne fait pas quelque chose de « bon » : il saute. Quel verbe veut dire « sauter » ?',
        es: 'El gato no hace algo « bon » (bueno): salta. ¿Qué verbo quiere decir « saltar »?',
      },
      explanation: {
        fr: 'Le saut du chat est un « bond », de la famille de « bondir » : le d s’y entend. « Bon », sans d, est l’adjectif de « bonté ».',
        es: 'El salto del gato es un « bond », de la familia de « bondir »: ahí se oye la d. « Bon », sin d, es el adjetivo de « bonté ».',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-famille-terre',
      kind: 'multi',
      prompt: {
        fr: 'Quels mots sont de la famille de « terre » ?',
        es: '¿Qué palabras son de la familia de « terre » (tierra)?',
      },
      options: [
        { id: 'terrain', text: 'terrain' },
        { id: 'terrible', text: 'terrible' },
        { id: 'enterrer', text: 'enterrer' },
        { id: 'atterrir', text: 'atterrir' },
        { id: 'terminer', text: 'terminer' },
      ],
      answers: ['terrain', 'enterrer', 'atterrir'],
      explanation: {
        fr: 'Un terrain, enterrer (mettre en terre) et atterrir (se poser à terre) parlent de la terre. « Terrible » et « terminer » ne font que lui ressembler.',
        es: '« Terrain », « enterrer » (poner bajo tierra) y « atterrir » (posarse en tierra) hablan de la tierra. « Terrible » y « terminer » solo se le parecen.',
      },
    },
    {
      id: 'quiz-radical',
      kind: 'choice',
      prompt: {
        fr: 'Quel est le radical de « replantation » ?',
        es: '¿Cuál es el radical de « replantation »?',
      },
      options: [
        { id: 'plant', text: 'plant' },
        { id: 'replant', text: 'replant' },
        { id: 're', text: 're' },
        { id: 'ation', text: 'ation' },
      ],
      answer: 'plant',
      explanation: {
        fr: 're- est le préfixe, -ation le suffixe. Il reste le radical « plant », commun à planter et à plantation.',
        es: 're- es el prefijo, -ation el sufijo. Queda el radical « plant », común a « planter » y a « plantation ».',
      },
    },
    {
      id: 'quiz-prefixe-des',
      kind: 'choice',
      prompt: {
        fr: 'Dans « désordre », qu’indique le préfixe dés- ?',
        es: 'En « désordre », ¿qué indica el prefijo dés-?',
      },
      options: [
        { id: 'contraire', text: { fr: 'le contraire', es: 'lo contrario' } },
        { id: 'encore', text: { fr: 'de nouveau', es: 'de nuevo' } },
        { id: 'avant', text: { fr: 'avant', es: 'antes' } },
        { id: 'dessus', text: { fr: 'au-dessus', es: 'por encima' } },
      ],
      answer: 'contraire',
      explanation: {
        fr: 'dés- est la forme de dé- devant une voyelle. Le désordre est le contraire de l’ordre.',
        es: 'dés- es la forma de dé- delante de una vocal. « Le désordre » es lo contrario del orden.',
      },
    },
    {
      id: 'quiz-suffixe-classe',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec la classe de chaque mot.',
        es: 'Completa con la clase de cada palabra.',
      },
      text: {
        fr: '« Courage » est un {1}. Avec le suffixe -eux, on obtient « courageux », un {2}.',
        es: '« Courage » es un {1}. Con el sufijo -eux se obtiene « courageux », un {2}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'verbe', es: 'verbo' },
            { fr: 'nom', es: 'sustantivo' },
            { fr: 'adjectif', es: 'adjetivo' },
          ],
          answer: 1,
        },
        {
          id: '2',
          options: [
            { fr: 'verbe', es: 'verbo' },
            { fr: 'nom', es: 'sustantivo' },
            { fr: 'adjectif', es: 'adjetivo' },
          ],
          answer: 2,
        },
      ],
      explanation: {
        fr: 'On dit « le courage » : c’est un nom. « Un enfant courageux » : le suffixe -eux a fabriqué un adjectif.',
        es: 'Se dice « le courage »: es un sustantivo. « Un enfant courageux »: el sufijo -eux fabricó un adjetivo.',
      },
    },
    {
      id: 'quiz-insecticide',
      kind: 'choice',
      prompt: {
        fr: 'À quoi sert un produit « insecticide » ?',
        es: '¿Para qué sirve un producto « insecticide »?',
      },
      options: [
        {
          id: 'tuer',
          text: { fr: 'à tuer les insectes', es: 'para matar los insectos' },
        },
        {
          id: 'nourrir',
          text: {
            fr: 'à nourrir les insectes',
            es: 'para alimentar a los insectos',
          },
        },
        {
          id: 'manger',
          text: { fr: 'à manger des insectes', es: 'para comer insectos' },
        },
        {
          id: 'attirer',
          text: {
            fr: 'à attirer les insectes',
            es: 'para atraer a los insectos',
          },
        },
      ],
      answer: 'tuer',
      explanation: {
        fr: '-cide veut dire « qui tue ». C’est -vore qui veut dire « qui mange », comme dans « insectivore ».',
        es: '-cide quiere decir « que mata ». Es -vore el que quiere decir « que come », como en « insectivore ».',
      },
    },
    {
      id: 'quiz-saut',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Le lion fait un grand sau… par-dessus le rocher. Écris le mot entier, avec sa lettre muette.',
        es: '« Le lion fait un grand sau… par-dessus le rocher. » Escribe la palabra entera, con su letra muda.',
      },
      answers: ['saut'],
      explanation: {
        fr: 'Dans « sauter », on entend le t : le nom s’écrit « saut ».',
        es: 'En « sauter » se oye la t: el sustantivo se escribe « saut ».',
      },
    },
    {
      id: 'quiz-plomb',
      kind: 'choice',
      prompt: {
        fr: 'Quel mot de la même famille prouve que « plomb » se termine par un b ?',
        es: '¿Qué palabra de la misma familia prueba que « plomb » (plomo) termina en b?',
      },
      options: [
        { id: 'plombier', text: 'plombier' },
        { id: 'plonger', text: 'plonger' },
        { id: 'pompier', text: 'pompier' },
        { id: 'plume', text: 'plume' },
      ],
      answer: 'plombier',
      explanation: {
        fr: 'Dans « plombier », le b s’entend. Autrefois, le plombier travaillait des tuyaux en plomb.',
        es: 'En « plombier » la b se oye. Antes, el « plombier » (fontanero) trabajaba tuberías de plomo.',
      },
    },
    {
      id: 'quiz-malheureux',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Ajoute un préfixe à « heureux » pour dire le contraire. Écris le mot.',
        es: 'Añade un prefijo a « heureux » (feliz) para decir lo contrario. Escribe la palabra.',
      },
      answers: ['malheureux'],
      explanation: {
        fr: 'mal- donne le sens contraire : malheureux, « qui n’est pas heureux ».',
        es: 'mal- da el sentido contrario: « malheureux », « que no es feliz ».',
      },
    },
  ],
  flashcards: [
    {
      id: 'radical',
      front: {
        fr: 'Qu’est-ce que le radical d’un mot ?',
        es: '¿Qué es el radical de una palabra?',
      },
      back: {
        fr: 'La partie commune aux mots de la famille : « plant » dans planter et plantation.',
        es: 'La parte común a las palabras de la familia: « plant » en planter y plantation.',
      },
    },
    {
      id: 'prefixe',
      front: {
        fr: 'Où se place un préfixe, et que change-t-il ?',
        es: '¿Dónde se coloca un prefijo y qué cambia?',
      },
      back: {
        fr: 'Devant le radical. Il change le sens du mot.',
        es: 'Delante del radical. Cambia el sentido de la palabra.',
      },
    },
    {
      id: 'suffixe',
      front: {
        fr: 'Où se place un suffixe, et que change-t-il ?',
        es: '¿Dónde se coloca un sufijo y qué cambia?',
      },
      back: {
        fr: 'Derrière le radical. Il change le sens et souvent la classe du mot.',
        es: 'Detrás del radical. Cambia el sentido y muchas veces la clase de la palabra.',
      },
    },
    {
      id: 're-et-de',
      front: {
        fr: 'Que veulent dire les préfixes re- et dé- ?',
        es: '¿Qué quieren decir los prefijos re- y dé-?',
      },
      back: {
        fr: 're- : de nouveau. dé- : le contraire.',
        es: 're-: de nuevo. dé-: lo contrario.',
      },
    },
    {
      id: 'suffixe-able',
      front: {
        fr: 'Que veut dire le suffixe -able dans « lavable » ?',
        es: '¿Qué quiere decir el sufijo -able en « lavable »?',
      },
      back: {
        fr: '« Qu’on peut » : lavable, qu’on peut laver.',
        es: '« Que se puede »: lavable, que se puede lavar.',
      },
    },
    {
      id: 'lettre-muette-grand',
      front: {
        fr: 'Comment savoir que « grand » finit par un d ?',
        es: '¿Cómo saber que « grand » termina en d?',
      },
      back: {
        fr: 'Je pense à un mot de la famille où le d s’entend : grandir, grande.',
        es: 'Pienso en una palabra de la familia donde la d se oye: grandir, grande.',
      },
    },
    {
      id: 'vore',
      front: {
        fr: 'Que veut dire -vore dans « herbivore » ?',
        es: '¿Qué quiere decir -vore en « herbivore »?',
      },
      back: {
        fr: '« Qui mange » : un herbivore mange de l’herbe.',
        es: '« Que come »: un « herbivore » come hierba.',
      },
    },
  ],
}
