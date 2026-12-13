import type { Lesson } from '@/lib/content/schema'

export const SIXIEME_FRANCAIS_LES_TEMPS_DU_RECIT: Lesson = {
  slug: 'les-temps-du-recit',
  title: {
    fr: 'Choisir les temps pour raconter au passé',
    es: 'Elegir los tiempos para contar en pasado',
  },
  summary: {
    fr: 'Un récit au passé mélange plusieurs temps, et chacun a son travail. Tu vas apprendre à choisir entre l’imparfait, le passé simple, le passé composé et le plus-que-parfait.',
    es: 'Un relato en pasado mezcla varios tiempos, y cada uno tiene su tarea. Vas a aprender a elegir entre el imparfait, el passé simple, el passé composé y el plus-que-parfait.',
  },
  minutes: 50,
  objectives: [
    {
      fr: 'Je sais séparer dans un récit le décor, à l’imparfait, et les événements, au passé simple.',
      es: 'Sé separar en un relato el decorado, en imparfait, y los sucesos, en passé simple.',
    },
    {
      fr: 'Je sais conjuguer au passé simple, à toutes les personnes, être, avoir, les verbes des 1er et 2e groupes et les verbes fréquents du 3e groupe.',
      es: 'Sé conjugar en passé simple, en todas las personas, être, avoir, los verbos del 1.er y 2.º grupo y los verbos frecuentes del 3.er grupo.',
    },
    {
      fr: 'Je sais expliquer pourquoi les personnages parlent au passé composé.',
      es: 'Sé explicar por qué los personajes hablan en passé composé.',
    },
    {
      fr: 'Je sais employer le plus-que-parfait pour une action qui s’est passée avant une autre.',
      es: 'Sé usar el plus-que-parfait para una acción que ocurrió antes que otra.',
    },
  ],
  programme: ['francais-cycle3-2025'],
  sections: [
    {
      id: 'decor-et-evenements',
      title: {
        fr: 'Séparer le décor et les événements',
        es: 'Separar el decorado y los sucesos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Ouvre un livre de contes. La première phrase pose souvent le décor : *Il était une fois un roi qui avait trois filles.* Puis un événement arrive : *Un jour, la plus jeune partit seule dans la forêt.*\n\nUn récit au passé a donc deux plans. L’**arrière-plan** est le décor : les descriptions, les habitudes, les actions en train de se faire. Il est à l’**imparfait**.\n\nLe **premier plan** rassemble les événements qui se suivent et font avancer l’histoire. Il est au **passé simple**.',
            es: 'Abre un libro de cuentos. La primera oración suele presentar el decorado: *Il était une fois un roi qui avait trois filles* (Érase una vez un rey que tenía tres hijas). Luego ocurre un suceso: *Un jour, la plus jeune partit seule dans la forêt* (Un día, la menor se fue sola al bosque).\n\nUn relato en pasado tiene, entonces, dos planos. El *arrière-plan* (**segundo plano**) es el decorado: las descripciones, las costumbres, las acciones que están ocurriendo. Va en *imparfait*.\n\nEl *premier plan* (**primer plano**) reúne los sucesos que se siguen y hacen avanzar la historia. Va en *passé simple*.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Deux temps, deux rôles dans le récit',
            es: 'Dos tiempos, dos papeles en el relato',
          },
          headers: [
            { fr: 'Dans le récit', es: 'En el relato' },
            'imparfait',
            'passé simple',
          ],
          rows: [
            [
              { fr: 'Plan', es: 'Plano' },
              {
                fr: 'l’arrière-plan : le décor',
                es: 'el segundo plano: el decorado',
              },
              {
                fr: 'le premier plan : les événements',
                es: 'el primer plano: los sucesos',
              },
            ],
            [
              { fr: 'Ce qu’il raconte', es: 'Lo que cuenta' },
              {
                fr: 'descriptions, habitudes, actions en cours',
                es: 'descripciones, costumbres, acciones en curso',
              },
              {
                fr: 'actions qui se suivent et qui ont une fin',
                es: 'acciones que se siguen y que terminan',
              },
            ],
            [
              { fr: 'Mots qui l’annoncent', es: 'Palabras que lo anuncian' },
              'chaque soir, toujours, d’habitude, depuis longtemps',
              'soudain, tout à coup, un jour, alors, puis',
            ],
            [
              { fr: 'Exemple', es: 'Ejemplo' },
              'La rivière coulait lentement.',
              'Le pont s’écroula.',
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: { fr: 'Comme en espagnol', es: 'Como en español' },
          body: {
            fr: 'L’espagnol fait la même différence. Dans *Llovía cuando sonó el teléfono*, « llovía » est le décor, comme l’imparfait, et « sonó » est l’événement, comme le passé simple. Si tu parles espagnol, appuie-toi sur ce que tu entends dans cette langue.',
            es: 'El español hace la misma diferencia. En *Llovía cuando sonó el teléfono*, «llovía» es el decorado, como el *imparfait*, y «sonó» es el suceso, como el *passé simple*. Si hablas español, apóyate en lo que oyes en esa lengua.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Repère les indicateurs de temps',
            es: 'Localiza los indicadores de tiempo',
          },
          lab: {
            id: 'tagger',
            mode: 'fonctions',
            tags: ['sujet', 'verbe', 'cc-temps'],
            sentences: [
              {
                tokens: [
                  { text: 'Chaque soir,', tag: 'cc-temps' },
                  { text: 'les pêcheurs', tag: 'sujet' },
                  { text: 'rentraient', tag: 'verbe' },
                  { text: 'au port.' },
                ],
              },
              {
                tokens: [
                  { text: 'Un soir,', tag: 'cc-temps' },
                  { text: 'une tempête', tag: 'sujet' },
                  { text: 'éclata.', tag: 'verbe' },
                ],
              },
              {
                tokens: [
                  { text: 'Tout à coup,', tag: 'cc-temps' },
                  { text: 'une vague', tag: 'sujet' },
                  { text: 'souleva', tag: 'verbe' },
                  { text: 'la barque.' },
                ],
              },
              {
                tokens: [
                  { text: 'Depuis le matin,', tag: 'cc-temps' },
                  { text: 'Lina', tag: 'sujet' },
                  { text: 'attendait', tag: 'verbe' },
                  { text: 'sur la plage.' },
                ],
              },
              {
                tokens: [
                  { text: 'Le lendemain,', tag: 'cc-temps' },
                  { text: 'les pêcheurs', tag: 'sujet' },
                  { text: 'réparèrent', tag: 'verbe' },
                  { text: 'leurs filets.' },
                ],
              },
            ],
          },
          caption: {
            fr: 'Étiquette le sujet, le verbe et le complément de temps. Ensuite, regarde quels verbes sont à l’imparfait et lesquels sont au passé simple.',
            es: 'Etiqueta el sujeto, el verbo y el complemento de tiempo. Después, mira qué verbos están en imparfait y cuáles en passé simple.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Une action longue peut être au passé simple',
            es: 'Una acción larga puede ir en passé simple',
          },
          body: {
            fr: '*Ils marchèrent pendant trois jours.* L’action dure longtemps, et pourtant elle est au passé simple. Elle a un début et une fin, et elle fait avancer l’histoire.\n\nNe te demande pas si l’action est longue. Demande-toi si c’est le décor de la scène ou une étape de l’histoire.',
            es: '*Ils marchèrent pendant trois jours* (Caminaron durante tres días). La acción dura mucho y, sin embargo, va en passé simple. Tiene un comienzo y un final, y hace avanzar la historia.\n\nNo te preguntes si la acción es larga. Pregúntate si es el decorado de la escena o una etapa de la historia.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-evenement',
            kind: 'choice',
            prompt: {
              fr: 'Dans « Il faisait nuit. Soudain, la porte grinça. », quel verbe raconte un événement ?',
              es: 'En « Il faisait nuit. Soudain, la porte grinça. », ¿qué verbo cuenta un suceso?',
            },
            options: [
              { id: 'faisait', text: 'faisait' },
              { id: 'grinca', text: 'grinça' },
              {
                id: 'les-deux',
                text: { fr: 'les deux verbes', es: 'los dos verbos' },
              },
            ],
            answer: 'grinca',
            hint: {
              fr: 'Lequel des deux décrit la scène, et lequel la fait bouger ?',
              es: '¿Cuál de los dos describe la escena y cuál la pone en movimiento?',
            },
            explanation: {
              fr: '« Faisait » est à l’imparfait : il pose le décor, la nuit. « Grinça » est au passé simple, annoncé par « soudain » : c’est l’événement.',
              es: '« Faisait » está en imparfait: presenta el decorado, la noche. « Grinça » está en passé simple, anunciado por « soudain » (de repente): es el suceso.',
            },
          },
        },
      ],
    },
    {
      id: 'passe-simple-toutes-personnes',
      title: {
        fr: 'Conjuguer le passé simple à toutes les personnes',
        es: 'Conjugar el passé simple en todas las personas',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Tu as appris le passé simple en CM2. Il sert surtout à l’écrit, dans les contes, les romans et les récits d’histoire. En 6e, tu le revois à toutes les personnes.\n\nUne même voyelle revient dans les terminaisons d’un verbe : **a** pour les verbes en -er, **i** pour finir et beaucoup de verbes du 3e groupe, **u** pour être, avoir, pouvoir et vouloir, **in** pour venir.',
            es: 'Aprendiste el *passé simple* en CM2 (último año de primaria). Se usa sobre todo por escrito, en los cuentos, las novelas y los relatos de historia. En la *sixième* (primer año de colegio), lo repasas en todas las personas.\n\nUna misma vocal vuelve en las terminaciones de un verbo: **a** para los verbos en -er, **i** para finir y muchos verbos del 3.er grupo, **u** para être, avoir, pouvoir y vouloir, **in** para venir.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Un verbe en -er au passé simple',
            es: 'Un verbo en -er en passé simple',
          },
          visual: {
            kind: 'conjugation',
            verb: 'chanter',
            tense: 'passé simple',
            forms: [
              { pronoun: 'je', stem: 'chant', ending: 'ai' },
              { pronoun: 'tu', stem: 'chant', ending: 'as' },
              { pronoun: 'il / elle', stem: 'chant', ending: 'a' },
              { pronoun: 'nous', stem: 'chant', ending: 'âmes' },
              { pronoun: 'vous', stem: 'chant', ending: 'âtes' },
              { pronoun: 'ils / elles', stem: 'chant', ending: 'èrent' },
            ],
          },
          caption: {
            fr: 'Le a revient partout, sauf à « ils », qui prend -èrent.',
            es: 'La a vuelve en todas partes, salvo en « ils », que lleva -èrent.',
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'Ce qui ne change jamais',
            es: 'Lo que nunca cambia',
          },
          body: {
            fr: 'Avec « nous », la terminaison finit par **-mes**. Avec « vous », elle finit par **-tes**. Avec « ils », elle finit par **-rent**.\n\nNous et vous prennent un accent circonflexe : *nous chantâmes*, *vous finîtes*, *nous fûmes*, *vous vîntes*.',
            es: 'Con « nous », la terminación acaba en **-mes**. Con « vous », acaba en **-tes**. Con « ils », acaba en **-rent**.\n\nNous y vous llevan acento circunflejo: *nous chantâmes*, *vous finîtes*, *nous fûmes*, *vous vîntes*.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Être, avoir et les verbes fréquents du 3e groupe',
            es: 'Être, avoir y los verbos frecuentes del 3.er grupo',
          },
          headers: [
            { fr: 'Verbe', es: 'Verbo' },
            'je',
            'il / elle',
            'nous',
            'ils / elles',
          ],
          rows: [
            ['être', 'je fus', 'il fut', 'nous fûmes', 'ils furent'],
            ['avoir', 'j’eus', 'il eut', 'nous eûmes', 'ils eurent'],
            ['aller', 'j’allai', 'il alla', 'nous allâmes', 'ils allèrent'],
            ['faire', 'je fis', 'il fit', 'nous fîmes', 'ils firent'],
            ['dire', 'je dis', 'il dit', 'nous dîmes', 'ils dirent'],
            ['prendre', 'je pris', 'il prit', 'nous prîmes', 'ils prirent'],
            ['voir', 'je vis', 'il vit', 'nous vîmes', 'ils virent'],
            ['pouvoir', 'je pus', 'il put', 'nous pûmes', 'ils purent'],
            [
              'vouloir',
              'je voulus',
              'il voulut',
              'nous voulûmes',
              'ils voulurent',
            ],
            ['venir', 'je vins', 'il vint', 'nous vînmes', 'ils vinrent'],
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Complète le passé simple, puis compare avec l’imparfait',
            es: 'Completa el passé simple y compáralo con el imparfait',
          },
          lab: {
            id: 'conjugator',
            verbs: [
              'chanter',
              'finir',
              'être',
              'avoir',
              'aller',
              'faire',
              'venir',
              'prendre',
            ],
            tenses: ['passe-simple', 'imparfait'],
          },
          caption: {
            fr: 'Observe d’abord un verbe, puis complète ses six formes. Passe ensuite à l’imparfait : ses terminaisons sont les mêmes pour tous les verbes.',
            es: 'Observa primero un verbo y luego completa sus seis formas. Después pasa al imparfait: sus terminaciones son las mismas para todos los verbos.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Le piège de -ai et de -ais',
            es: 'La trampa de -ai y -ais',
          },
          body: {
            fr: '*Je chantai* (passé simple) et *je chantais* (imparfait) se prononcent presque pareil. Pour choisir, remplace « je » par « il » : *il chanta* raconte un événement, *il chantait* décrit le décor.\n\nVérifie aussi deux détails : on écrit *ils chantèrent*, jamais « ils chantirent ». Les verbes en -ger gardent le e devant a (*il mangea*) et les verbes en -cer prennent une cédille (*il commença*).',
            es: '*Je chantai* (passé simple) y *je chantais* (imparfait) se pronuncian casi igual. Para elegir, cambia « je » por « il »: *il chanta* cuenta un suceso, *il chantait* describe el decorado.\n\nRevisa también dos detalles: se escribe *ils chantèrent*, nunca « ils chantirent ». Los verbos en -ger conservan la e delante de a (*il mangea*) y los verbos en -cer llevan cedilla (*il commença*).',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-prirent',
            kind: 'choice',
            prompt: {
              fr: 'Quel est le passé simple de « prendre » avec « ils » ?',
              es: '¿Cuál es el passé simple de « prendre » con « ils »?',
            },
            options: [
              { id: 'prirent', text: 'ils prirent' },
              { id: 'prenerent', text: 'ils prenèrent' },
              { id: 'prendirent', text: 'ils prendirent' },
              { id: 'prenaient', text: 'ils prenaient' },
            ],
            answer: 'prirent',
            hint: {
              fr: 'Pars de « il prit » et cherche la terminaison de « ils » qui va avec la voyelle i.',
              es: 'Parte de « il prit » y busca la terminación de « ils » que va con la vocal i.',
            },
            explanation: {
              fr: '« Prendre » fait *il prit*, avec un i. À « ils », on écrit *ils prirent*. « Prenaient » est l’imparfait, et les deux autres formes n’existent pas.',
              es: '« Prendre » hace *il prit*, con i. Con « ils » se escribe *ils prirent*. « Prenaient » es el imparfait, y las otras dos formas no existen.',
            },
          },
        },
      ],
    },
    {
      id: 'dialogue-passe-compose',
      title: {
        fr: 'Faire parler les personnages au passé composé',
        es: 'Hacer hablar a los personajes en passé composé',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Quand les personnages d’un récit prennent la parole, ils parlent comme on parle aujourd’hui. Leurs répliques sont au présent, au futur et au **passé composé**.\n\nLe passé composé raconte une action passée vue depuis le moment où l’on parle. À l’oral, il a remplacé le passé simple : on dit *Hier, j’ai vu un film*, jamais « hier, je vis un film ».',
            es: 'Cuando los personajes de un relato toman la palabra, hablan como se habla hoy. Sus réplicas van en presente, en futuro y en *passé composé* (**pretérito perfecto compuesto**).\n\nEl passé composé cuenta una acción pasada vista desde el momento en que se habla. En la lengua oral reemplazó al passé simple: se dice *Hier, j’ai vu un film* (Ayer vi una película), nunca « hier, je vis un film ».',
          },
        },
        {
          kind: 'reading',
          language: 'fr',
          title: 'La nuit de l’orage',
          paragraphs: [
            'Ce soir-là, il pleuvait sur le village depuis des heures. Les poules dormaient sous le toit et la rivière grondait au bout du chemin.',
            'Tout à coup, un éclair déchira le ciel. Kofi sursauta, courut à la fenêtre et aperçut une lumière près du pont.',
            'Plus tôt dans la soirée, la petite chèvre s’était échappée. Sa grand-mère était partie la chercher avec une lampe.',
            'Kofi ouvrit la porte. La vieille femme entra, trempée, la chèvre dans les bras.',
            '« Je l’ai trouvée sous le pont ! dit-elle en riant. Elle a eu plus peur que moi. »',
            'Kofi installa la chèvre près du feu. Dehors, la pluie tombait toujours, mais plus personne ne tremblait.',
          ],
          glossary: [
            {
              word: 'gronder',
              meaning: {
                fr: 'faire un bruit sourd et menaçant',
                es: 'hacer un ruido sordo y amenazante',
              },
            },
            {
              word: 'déchirer',
              meaning: {
                fr: 'ici, traverser d’un coup',
                es: 'aquí, atravesar de golpe',
              },
            },
            {
              word: 'sursauter',
              meaning: {
                fr: 'faire un petit bond de surprise',
                es: 'dar un respingo, saltar del susto',
              },
            },
            {
              word: 's’échapper',
              meaning: {
                fr: 'se sauver, partir sans permission',
                es: 'escaparse',
              },
            },
            {
              word: 'trempé',
              meaning: { fr: 'très mouillé', es: 'empapado' },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Quatre temps dans un seul récit',
            es: 'Cuatro tiempos en un solo relato',
          },
          body: {
            fr: 'Relis le texte. *Il pleuvait*, *dormaient*, *grondait* posent le décor : imparfait. *Déchira*, *sursauta*, *courut*, *ouvrit* font avancer l’histoire : passé simple.\n\n*S’était échappée* et *était partie* racontent ce qui s’est passé avant : plus-que-parfait. Quand la grand-mère parle, elle dit *je l’ai trouvée* et *elle a eu peur* : passé composé.',
            es: 'Vuelve a leer el texto. *Il pleuvait*, *dormaient*, *grondait* presentan el decorado: imparfait. *Déchira*, *sursauta*, *courut*, *ouvrit* hacen avanzar la historia: passé simple.\n\n*S’était échappée* y *était partie* cuentan lo que pasó antes: plus-que-parfait. Cuando la abuela habla, dice *je l’ai trouvée* y *elle a eu peur*: passé composé.',
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Le « comí » espagnol devient un passé composé',
            es: 'El «comí» del español se vuelve passé composé',
          },
          body: {
            fr: 'En espagnol, on dit *Ayer comí arroz*. En français parlé, on ne dit pas « hier, je mangeai du riz », mais *Hier, j’ai mangé du riz*. Quand on parle, le passé composé français sert pour ce que l’espagnol dit avec « comí ». Le passé simple reste dans les livres.',
            es: 'En español se dice *Ayer comí arroz*. En francés hablado no se dice « hier, je mangeai du riz », sino *Hier, j’ai mangé du riz*. Al hablar, el passé composé francés sirve para lo que el español dice con «comí». El passé simple se queda en los libros.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-dialogue',
            kind: 'choice',
            prompt: {
              fr: 'Pourquoi la grand-mère dit-elle « Je l’ai trouvée » et pas « Je la trouvai » ?',
              es: '¿Por qué la abuela dice « Je l’ai trouvée » y no « Je la trouvai »?',
            },
            options: [
              {
                id: 'parole',
                text: {
                  fr: 'C’est un personnage qui parle.',
                  es: 'Es un personaje que habla.',
                },
              },
              {
                id: 'avant',
                text: {
                  fr: 'L’action s’est passée avant toutes les autres.',
                  es: 'La acción ocurrió antes que todas las demás.',
                },
              },
              {
                id: 'decor',
                text: {
                  fr: 'C’est une description du décor.',
                  es: 'Es una descripción del decorado.',
                },
              },
            ],
            answer: 'parole',
            hint: {
              fr: 'Regarde les guillemets autour de la phrase.',
              es: 'Mira las comillas alrededor de la oración.',
            },
            explanation: {
              fr: 'La phrase est entre guillemets : la grand-mère parle. Les personnages parlent comme aujourd’hui, donc au passé composé.',
              es: 'La oración está entre comillas: habla la abuela. Los personajes hablan como hoy, así que usan el passé composé.',
            },
          },
        },
      ],
    },
    {
      id: 'plus-que-parfait',
      title: {
        fr: 'Revenir en arrière avec le plus-que-parfait',
        es: 'Volver atrás con el plus-que-parfait',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: '*Quand Awa arriva à la gare, le train était parti.* Ces deux actions sont passées. Laquelle a eu lieu d’abord ? Le train est parti, puis Awa est arrivée.\n\nPour une action qui s’est passée **avant** une autre action passée, on emploie le **plus-que-parfait**. Il se forme avec l’auxiliaire avoir ou être à l’imparfait, puis le participe passé : *j’avais fini*, *elle était partie*.',
            es: '*Quand Awa arriva à la gare, le train était parti* (Cuando Awa llegó a la estación, el tren había salido). Las dos acciones son pasadas. ¿Cuál ocurrió primero? El tren salió y luego llegó Awa.\n\nPara una acción que ocurrió **antes** de otra acción pasada se usa el *plus-que-parfait* (**pluscuamperfecto**). Se forma con el auxiliar avoir o être en imparfait y luego el participio pasado: *j’avais fini* (había terminado), *elle était partie* (había salido).',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Former le plus-que-parfait de « partir » et de « finir »',
            es: 'Formar el plus-que-parfait de « partir » y de « finir »',
          },
          steps: [
            {
              text: {
                fr: '« Partir » prend l’auxiliaire **être** au passé composé : *elle est partie*. Il garde le même auxiliaire au plus-que-parfait.',
                es: '« Partir » lleva el auxiliar **être** en passé composé: *elle est partie*. Conserva el mismo auxiliar en plus-que-parfait.',
              },
            },
            {
              text: {
                fr: 'Mets l’auxiliaire à l’imparfait : *j’étais, tu étais, elle était, nous étions, vous étiez, elles étaient*.',
                es: 'Pon el auxiliar en imparfait: *j’étais, tu étais, elle était, nous étions, vous étiez, elles étaient*.',
              },
            },
            {
              text: {
                fr: 'Ajoute le participe passé. Avec être, il s’accorde avec le sujet : *elle était partie*, *ils étaient partis*.',
                es: 'Añade el participio pasado. Con être concuerda con el sujeto: *elle était partie*, *ils étaient partis*.',
              },
            },
            {
              text: {
                fr: '« Finir » prend **avoir** : *nous avions fini*, *elles avaient fini*. Avec avoir, le participe ne s’accorde pas avec le sujet.',
                es: '« Finir » lleva **avoir**: *nous avions fini*, *elles avaient fini*. Con avoir, el participio no concuerda con el sujeto.',
              },
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Du passé composé au plus-que-parfait',
            es: 'Del passé composé al plus-que-parfait',
          },
          lab: {
            id: 'conjugator',
            verbs: [
              'partir',
              'arriver',
              'tomber',
              'finir',
              'voir',
              'dire',
              'pouvoir',
              'vouloir',
            ],
            tenses: ['plus-que-parfait', 'passe-compose'],
          },
          caption: {
            fr: 'Compare les deux temps : seul l’auxiliaire change, le participe passé reste le même.',
            es: 'Compara los dos tiempos: solo cambia el auxiliar, el participio pasado sigue igual.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Avoir ou être : pas comme en espagnol',
            es: 'Avoir o être: no como en español',
          },
          body: {
            fr: 'L’espagnol emploie « haber » avec tous les verbes : *había salido*, *habían venido*. Le français emploie être avec certains verbes, comme aller, venir, partir, arriver, entrer, sortir, tomber et rester : *elle était sortie*, *ils étaient venus*.\n\nAvec être, n’oublie pas d’accorder le participe passé avec le sujet.',
            es: 'El español usa «haber» con todos los verbos: *había salido*, *habían venido*. El francés usa être con algunos verbos, como aller, venir, partir, arriver, entrer, sortir, tomber y rester: *elle était sortie*, *ils étaient venus*.\n\nCon être, no olvides que el participio pasado concuerda con el sujeto.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-train',
            kind: 'truefalse',
            prompt: {
              fr: 'Dans « Quand Awa arriva à la gare, le train était parti », le train part après l’arrivée d’Awa.',
              es: 'En « Quand Awa arriva à la gare, le train était parti », el tren sale después de que llega Awa.',
            },
            answer: false,
            hint: {
              fr: 'Quel verbe est au plus-que-parfait ? Ce temps raconte l’action la plus ancienne.',
              es: '¿Qué verbo está en plus-que-parfait? Ese tiempo cuenta la acción más antigua.',
            },
            explanation: {
              fr: 'Faux. « Était parti » est au plus-que-parfait : le train est parti en premier. Awa arrive trop tard.',
              es: 'Falso. « Était parti » está en plus-que-parfait: el tren salió primero. Awa llega demasiado tarde.',
            },
          },
        },
      ],
    },
    {
      id: 'choisir-les-temps',
      title: {
        fr: 'Choisir le temps de chaque verbe',
        es: 'Elegir el tiempo de cada verbo',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Pour écrire un récit au passé, pose-toi quatre questions devant chaque verbe. Garde-les dans cet ordre : la première qui reçoit un « oui » donne le temps.',
            es: 'Para escribir un relato en pasado, hazte cuatro preguntas delante de cada verbo. Mantenlas en este orden: la primera que recibe un «sí» da el tiempo.',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              fr: 'Un personnage parle ? Présent, passé composé ou futur.',
              es: '¿Habla un personaje? Présent, passé composé o futur.',
            },
            {
              fr: 'L’action s’est passée avant le moment raconté ? Plus-que-parfait.',
              es: '¿La acción ocurrió antes del momento que se cuenta? Plus-que-parfait.',
            },
            {
              fr: 'C’est le décor, une habitude ou une action en cours ? Imparfait.',
              es: '¿Es el decorado, una costumbre o una acción en curso? Imparfait.',
            },
            {
              fr: 'C’est une étape qui fait avancer l’histoire ? Passé simple.',
              es: '¿Es una etapa que hace avanzar la historia? Passé simple.',
            },
          ],
        },
        {
          kind: 'steps',
          title: {
            fr: 'Mettre une petite histoire au passé',
            es: 'Pasar una pequeña historia al pasado',
          },
          steps: [
            {
              text: {
                fr: 'Voici l’histoire au présent : *Il pleut. Mei lit dans sa chambre. Soudain, elle entend un cri. Elle descend. Son frère est tombé dans l’escalier.*',
                es: 'Esta es la historia en presente: *Il pleut. Mei lit dans sa chambre. Soudain, elle entend un cri. Elle descend. Son frère est tombé dans l’escalier.*',
              },
            },
            {
              text: {
                fr: '« Pleut » et « lit » décrivent la scène : imparfait. *Il pleuvait. Mei lisait dans sa chambre.*',
                es: '« Pleut » y « lit » describen la escena: imparfait. *Il pleuvait. Mei lisait dans sa chambre.*',
              },
            },
            {
              text: {
                fr: '« Entend » et « descend » sont des étapes : passé simple. *Soudain, elle entendit un cri. Elle descendit.*',
                es: '« Entend » y « descend » son etapas: passé simple. *Soudain, elle entendit un cri. Elle descendit.*',
              },
            },
            {
              text: {
                fr: 'La chute a eu lieu avant le cri : plus-que-parfait. *Son frère était tombé dans l’escalier.*',
                es: 'La caída ocurrió antes del grito: plus-que-parfait. *Son frère était tombé dans l’escalier.*',
              },
            },
            {
              text: {
                fr: 'Si Mei parle, sa réplique garde le passé composé : *« Tu t’es fait mal ? » demanda-t-elle.*',
                es: 'Si Mei habla, su réplica conserva el passé composé: *« Tu t’es fait mal ? » demanda-t-elle.*',
              },
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-marche',
            kind: 'cloze',
            prompt: {
              fr: 'Choisis le temps de chaque verbe.',
              es: 'Elige el tiempo de cada verbo.',
            },
            text: 'Le marché {1} plein de monde. Une femme {2} des oranges. Soudain, un chien {3} sur la table.',
            gaps: [
              { id: '1', options: ['était', 'fut'], answer: 0 },
              { id: '2', options: ['vendit', 'vendait'], answer: 1 },
              { id: '3', options: ['sauta', 'sautait'], answer: 0 },
            ],
            hint: {
              fr: 'Pour chaque verbe : décor ou événement ? Cherche le mot qui annonce un événement.',
              es: 'Para cada verbo: ¿decorado o suceso? Busca la palabra que anuncia un suceso.',
            },
            explanation: {
              fr: 'Le marché plein et la femme qui vend forment le décor : *était*, *vendait*. « Soudain » annonce l’événement : *sauta*.',
              es: 'El mercado lleno y la mujer que vende forman el decorado: *était*, *vendait*. « Soudain » (de repente) anuncia el suceso: *sauta*.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Dans un récit au passé, l’**imparfait** pose le décor et les habitudes ; le **passé simple** raconte les événements qui font avancer l’histoire.',
      es: 'En un relato en pasado, el **imparfait** presenta el decorado y las costumbres; el **passé simple** cuenta los sucesos que hacen avanzar la historia.',
    },
    {
      fr: 'Au passé simple, « nous » finit par -mes, « vous » par -tes et « ils » par -rent : *nous fûmes*, *vous prîtes*, *ils chantèrent*.',
      es: 'En passé simple, « nous » termina en -mes, « vous » en -tes e « ils » en -rent: *nous fûmes*, *vous prîtes*, *ils chantèrent*.',
    },
    {
      fr: 'Quand les personnages parlent, ils emploient le présent, le futur et le **passé composé**.',
      es: 'Cuando los personajes hablan, usan el présent, el futur y el **passé composé**.',
    },
    {
      fr: 'Le **plus-que-parfait** (auxiliaire à l’imparfait + participe passé) raconte ce qui s’était passé avant : *le train était parti*.',
      es: 'El **plus-que-parfait** (auxiliar en imparfait + participio pasado) cuenta lo que había pasado antes: *le train était parti*.',
    },
  ],
  terms: [
    {
      term: { fr: 'récit', es: 'récit (relato)' },
      definition: {
        fr: 'Une histoire racontée, vraie ou inventée, où des événements se suivent.',
        es: 'Una historia contada, real o inventada, en la que los sucesos se siguen.',
      },
    },
    {
      term: { fr: 'arrière-plan', es: 'arrière-plan (segundo plano)' },
      definition: {
        fr: 'Le décor d’un récit : les lieux, les descriptions, les habitudes. Il est à l’imparfait.',
        es: 'El decorado de un relato: los lugares, las descripciones, las costumbres. Va en imparfait.',
      },
    },
    {
      term: { fr: 'premier plan', es: 'premier plan (primer plano)' },
      definition: {
        fr: 'Les événements qui font avancer l’histoire. Ils sont au passé simple.',
        es: 'Los sucesos que hacen avanzar la historia. Van en passé simple.',
      },
    },
    {
      term: { fr: 'auxiliaire', es: 'auxiliaire (auxiliar)' },
      definition: {
        fr: 'Le verbe avoir ou être qui aide à former un temps composé.',
        es: 'El verbo avoir o être que ayuda a formar un tiempo compuesto.',
      },
    },
    {
      term: {
        fr: 'plus-que-parfait',
        es: 'plus-que-parfait (pluscuamperfecto)',
      },
      definition: {
        fr: 'Un temps composé : l’auxiliaire à l’imparfait et le participe passé. Il dit ce qui s’était passé avant.',
        es: 'Un tiempo compuesto: el auxiliar en imparfait y el participio pasado. Dice lo que había pasado antes.',
      },
    },
    {
      term: { fr: 'réplique', es: 'réplique (réplica)' },
      definition: {
        fr: 'Ce que dit un personnage, souvent entre guillemets.',
        es: 'Lo que dice un personaje, a menudo entre comillas.',
      },
    },
  ],
  practice: [
    {
      id: 'classer-plans',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque morceau de phrase : décor ou événement ?',
        es: 'Coloca cada trozo de oración: ¿decorado o suceso?',
      },
      categories: [
        {
          id: 'decor',
          label: { fr: 'Décor (imparfait)', es: 'Decorado (imparfait)' },
        },
        {
          id: 'evenement',
          label: {
            fr: 'Événement (passé simple)',
            es: 'Suceso (passé simple)',
          },
        },
      ],
      items: [
        { id: 'chaud', text: 'il faisait chaud', category: 'decor' },
        { id: 'vent', text: 'le vent soufflait', category: 'decor' },
        { id: 'fenetre', text: 'Ana ouvrit la fenêtre', category: 'evenement' },
        { id: 'oiseau', text: 'un oiseau entra', category: 'evenement' },
        { id: 'enfants', text: 'les enfants dormaient', category: 'decor' },
        { id: 'cri', text: 'elle poussa un cri', category: 'evenement' },
      ],
      hint: {
        fr: 'Regarde la terminaison de chaque verbe : -ait ou -aient (imparfait), ou bien -a ou -it (passé simple) ?',
        es: 'Mira la terminación de cada verbo: ¿-ait o -aient (imparfait), o bien -a o -it (passé simple)?',
      },
      explanation: {
        fr: 'La chaleur, le vent et les enfants qui dorment forment le décor, à l’imparfait. Ana ouvre, l’oiseau entre, elle crie : trois événements au passé simple.',
        es: 'El calor, el viento y los niños que duermen forman el decorado, en imparfait. Ana abre, el pájaro entra, ella grita: tres sucesos en passé simple.',
      },
    },
    {
      id: 'nous-finimes',
      kind: 'choice',
      prompt: {
        fr: 'Nous … le travail avant la nuit. Quelle forme de « finir » au passé simple faut-il écrire ?',
        es: 'Nous … le travail avant la nuit. ¿Qué forma de « finir » en passé simple hay que escribir?',
      },
      options: [
        { id: 'finimes-accent', text: 'finîmes' },
        { id: 'finissions', text: 'finissions' },
        { id: 'finames', text: 'finâmes' },
        { id: 'finimes', text: 'finimes' },
      ],
      answer: 'finimes-accent',
      hint: {
        fr: '« Finir » fait « il finit » au passé simple. Quelle voyelle garder, et quel accent faut-il à « nous » ?',
        es: '« Finir » hace « il finit » en passé simple. ¿Qué vocal se conserva y qué acento necesita « nous »?',
      },
      explanation: {
        fr: '« Finir » garde le i : *nous finîmes*, avec un accent circonflexe. « Finissions » est l’imparfait. « Finâmes » prend la terminaison des verbes en -er.',
        es: '« Finir » conserva la i: *nous finîmes*, con acento circunflejo. « Finissions » es el imparfait. « Finâmes » toma la terminación de los verbos en -er.',
      },
    },
    {
      id: 'relier-il',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque verbe à sa forme du passé simple avec « il ».',
        es: 'Une cada verbo con su forma de passé simple con « il ».',
      },
      pairs: [
        { id: 'faire', left: 'faire', right: 'il fit' },
        { id: 'venir', left: 'venir', right: 'il vint' },
        { id: 'vouloir', left: 'vouloir', right: 'il voulut' },
        { id: 'voir', left: 'voir', right: 'il vit' },
        { id: 'aller', left: 'aller', right: 'il alla' },
      ],
      hint: {
        fr: 'Repère la voyelle de chaque terminaison : a, i, u ou in.',
        es: 'Localiza la vocal de cada terminación: a, i, u o in.',
      },
      explanation: {
        fr: '*Il fit*, *il vit* : terminaison en i. *Il voulut* : en u. *Il vint* : en in. *Il alla* : en a, comme les verbes en -er.',
        es: '*Il fit*, *il vit*: terminación en i. *Il voulut*: en u. *Il vint*: en in. *Il alla*: en a, como los verbos en -er.',
      },
    },
    {
      id: 'ecrire-chanterent',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris « chanter » au passé simple : Les enfants … une chanson.',
        es: 'Escribe « chanter » en passé simple: Les enfants … une chanson.',
      },
      answers: ['chantèrent'],
      hint: {
        fr: 'Le sujet est au pluriel, comme « ils ». Pense à la terminaison en -rent des verbes en -er.',
        es: 'El sujeto está en plural, como « ils ». Piensa en la terminación en -rent de los verbos en -er.',
      },
      explanation: {
        fr: '« Les enfants » peut être remplacé par « ils ». Les verbes en -er font -èrent : *Les enfants chantèrent une chanson.*',
        es: '« Les enfants » puede reemplazarse por « ils ». Los verbos en -er hacen -èrent: *Les enfants chantèrent une chanson.*',
      },
    },
    {
      id: 'vrai-faux-ai-ais',
      kind: 'truefalse',
      prompt: {
        fr: '« Je mangeai » et « je mangeais » sont deux formes du même temps.',
        es: '« Je mangeai » y « je mangeais » son dos formas del mismo tiempo.',
      },
      answer: false,
      hint: {
        fr: 'Remplace « je » par « il » et compare les deux formes.',
        es: 'Cambia « je » por « il » y compara las dos formas.',
      },
      explanation: {
        fr: 'Faux. *Je mangeai* est au passé simple (*il mangea*). *Je mangeais* est à l’imparfait (*il mangeait*). Elles se ressemblent à l’oreille, pas à l’écrit.',
        es: 'Falso. *Je mangeai* está en passé simple (*il mangea*). *Je mangeais* está en imparfait (*il mangeait*). Se parecen al oído, no por escrito.',
      },
    },
    {
      id: 'completer-recit',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis la bonne forme de chaque verbe.',
        es: 'Elige la forma correcta de cada verbo.',
      },
      text: 'Il {1} nuit. Les chiens {2} quand, soudain, un bruit {3} le silence.',
      gaps: [
        { id: '1', options: ['faisait', 'fit'], answer: 0 },
        { id: '2', options: ['dormirent', 'dormaient'], answer: 1 },
        { id: '3', options: ['troublait', 'troubla'], answer: 1 },
      ],
      hint: {
        fr: 'Trouve le mot qui annonce l’événement. Ce qui vient avant lui est le décor.',
        es: 'Encuentra la palabra que anuncia el suceso. Lo que viene antes es el decorado.',
      },
      explanation: {
        fr: 'La nuit et les chiens qui dorment sont le décor : *faisait*, *dormaient*. « Soudain » annonce l’événement : *troubla*.',
        es: 'La noche y los perros que duermen son el decorado: *faisait*, *dormaient*. « Soudain » anuncia el suceso: *troubla*.',
      },
    },
    {
      id: 'reperer-passe-simple',
      kind: 'multi',
      prompt: {
        fr: 'Coche les formes qui sont au passé simple.',
        es: 'Marca las formas que están en passé simple.',
      },
      options: [
        { id: 'prirent', text: 'elles prirent' },
        { id: 'allions', text: 'nous allions' },
        { id: 'futes', text: 'vous fûtes' },
        { id: 'voyait', text: 'il voyait' },
        { id: 'vins', text: 'tu vins' },
        { id: 'disais', text: 'je disais' },
      ],
      answers: ['prirent', 'futes', 'vins'],
      hint: {
        fr: 'L’imparfait a toujours les mêmes terminaisons : -ais, -ais, -ait, -ions, -iez, -aient.',
        es: 'El imparfait siempre tiene las mismas terminaciones: -ais, -ais, -ait, -ions, -iez, -aient.',
      },
      explanation: {
        fr: '*Elles prirent*, *vous fûtes* et *tu vins* sont au passé simple. *Nous allions*, *il voyait* et *je disais* ont les terminaisons de l’imparfait.',
        es: '*Elles prirent*, *vous fûtes* y *tu vins* están en passé simple. *Nous allions*, *il voyait* y *je disais* tienen las terminaciones del imparfait.',
      },
    },
    {
      id: 'replique-voisine',
      kind: 'choice',
      prompt: {
        fr: 'Complète la réplique : « Tu … mon chat ? » demanda la voisine.',
        es: 'Completa la réplica: « Tu … mon chat ? » demanda la voisine.',
      },
      options: [
        { id: 'as-vu', text: 'as vu' },
        { id: 'vis', text: 'vis' },
        { id: 'voyais', text: 'voyais' },
      ],
      answer: 'as-vu',
      hint: {
        fr: 'Qui parle entre les guillemets : le narrateur ou un personnage ?',
        es: '¿Quién habla entre las comillas: el narrador o un personaje?',
      },
      explanation: {
        fr: 'La voisine parle. Sa question est au passé composé, comme on parle aujourd’hui : *« Tu as vu mon chat ? »*. Le récit, lui, reste au passé simple : *demanda*.',
        es: 'Habla la vecina. Su pregunta va en passé composé, como se habla hoy: *« Tu as vu mon chat ? »*. El relato sigue en passé simple: *demanda*.',
      },
    },
    {
      id: 'ordre-stade',
      kind: 'order',
      layout: 'liste',
      prompt: {
        fr: '« Quand Jade arriva au stade, le match avait commencé. Elle s’assit et regarda la fin. » Range les actions dans l’ordre où elles se sont passées.',
        es: '« Quand Jade arriva au stade, le match avait commencé. Elle s’assit et regarda la fin. » Ordena las acciones en el orden en que ocurrieron.',
      },
      items: [
        { id: 'match', text: 'Le match commence.' },
        { id: 'arrivee', text: 'Jade arrive au stade.' },
        { id: 'assise', text: 'Jade s’assoit.' },
        { id: 'fin', text: 'Jade regarde la fin.' },
      ],
      hint: {
        fr: 'Le verbe au plus-que-parfait raconte l’action la plus ancienne.',
        es: 'El verbo en plus-que-parfait cuenta la acción más antigua.',
      },
      explanation: {
        fr: '« Avait commencé » est au plus-que-parfait : le match a commencé avant l’arrivée de Jade. Ensuite, les passés simples se suivent dans l’ordre : arriva, s’assit, regarda.',
        es: '« Avait commencé » está en plus-que-parfait: el partido empezó antes de que llegara Jade. Después, los passés simples se siguen en orden: arriva, s’assit, regarda.',
      },
    },
    {
      id: 'ecrire-parties',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris « partir » au plus-que-parfait : Quand j’arrivai chez moi, mes sœurs …',
        es: 'Escribe « partir » en plus-que-parfait: Quand j’arrivai chez moi, mes sœurs …',
      },
      answers: ['étaient parties'],
      hint: {
        fr: '« Partir » prend l’auxiliaire être. Mets-le à l’imparfait et accorde le participe avec le sujet.',
        es: '« Partir » lleva el auxiliar être. Ponlo en imparfait y haz concordar el participio con el sujeto.',
      },
      explanation: {
        fr: 'L’auxiliaire être à l’imparfait avec « mes sœurs » donne *étaient*. Le participe s’accorde au féminin pluriel : *mes sœurs étaient parties*.',
        es: 'El auxiliar être en imparfait con « mes sœurs » da *étaient*. El participio concuerda en femenino plural: *mes sœurs étaient parties*.',
      },
    },
    {
      id: 'probleme-car',
      kind: 'cloze',
      prompt: {
        fr: 'Complète ce passage d’un récit de voyage.',
        es: 'Completa este pasaje de un relato de viaje.',
      },
      text: 'Le car roulait depuis une heure quand Moussa {1} un cri. Il {2} son sac à l’hôtel. « Mon passeport {3} dedans ! » expliqua-t-il au chauffeur.',
      gaps: [
        { id: '1', options: ['poussait', 'poussa', 'avait poussé'], answer: 1 },
        {
          id: '2',
          options: ['oublia', 'oubliait', 'avait oublié'],
          answer: 2,
        },
        { id: '3', options: ['resta', 'est resté', 'restait'], answer: 1 },
      ],
      hint: {
        fr: 'Pour chaque trou, demande-toi : événement, action d’avant, ou paroles d’un personnage ?',
        es: 'Para cada espacio, pregúntate: ¿suceso, acción anterior o palabras de un personaje?',
      },
      explanation: {
        fr: 'Le cri est un événement : *poussa*. Le sac a été oublié avant le cri : *avait oublié*. Moussa parle au chauffeur, donc au passé composé : *est resté*.',
        es: 'El grito es un suceso: *poussa*. La mochila se olvidó antes del grito: *avait oublié*. Moussa le habla al chofer, así que usa el passé composé: *est resté*.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-premier-plan',
      kind: 'choice',
      prompt: {
        fr: 'Dans un récit au passé, à quel temps met-on une action qui fait avancer l’histoire ?',
        es: 'En un relato en pasado, ¿en qué tiempo se pone una acción que hace avanzar la historia?',
      },
      options: [
        { id: 'passe-simple', text: 'passé simple' },
        { id: 'imparfait', text: 'imparfait' },
        { id: 'plus-que-parfait', text: 'plus-que-parfait' },
        { id: 'present', text: 'présent' },
      ],
      answer: 'passe-simple',
      explanation: {
        fr: 'Les événements du premier plan sont au passé simple. L’imparfait pose le décor et le plus-que-parfait raconte ce qui s’était passé avant.',
        es: 'Los sucesos del primer plano van en passé simple. El imparfait presenta el decorado y el plus-que-parfait cuenta lo que había pasado antes.',
      },
    },
    {
      id: 'quiz-vinmes',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Écris « venir » au passé simple : Nous … te voir.',
        es: 'Escribe « venir » en passé simple: Nous … te voir.',
      },
      answers: ['vînmes'],
      explanation: {
        fr: '« Venir » a des terminaisons en in : *je vins*, *il vint*, *nous vînmes*, avec un accent circonflexe sur le i.',
        es: '« Venir » tiene terminaciones en in: *je vins*, *il vint*, *nous vînmes*, con acento circunflejo sobre la i.',
      },
    },
    {
      id: 'quiz-traverserent',
      kind: 'choice',
      prompt: {
        fr: 'Ils … la rivière à la nage. Quelle forme est au passé simple ?',
        es: 'Ils … la rivière à la nage. ¿Qué forma está en passé simple?',
      },
      options: [
        { id: 'traversaient', text: 'traversaient' },
        { id: 'traversirent', text: 'traversirent' },
        { id: 'traverserent', text: 'traversèrent' },
        { id: 'traverserent-aigu', text: 'traversérent' },
      ],
      answer: 'traverserent',
      explanation: {
        fr: '« Traverser » est un verbe en -er : à « ils », il fait -èrent, avec un accent grave. « Traversaient » est l’imparfait.',
        es: '« Traverser » es un verbo en -er: con « ils » hace -èrent, con acento grave. « Traversaient » es el imparfait.',
      },
    },
    {
      id: 'quiz-eurent',
      kind: 'choice',
      prompt: {
        fr: 'Quel est le passé simple d’« avoir » avec « elles » ?',
        es: '¿Cuál es el passé simple de « avoir » con « elles »?',
      },
      options: [
        { id: 'avaient', text: 'elles avaient' },
        { id: 'eurent', text: 'elles eurent' },
        { id: 'eurent-accent', text: 'elles eûrent' },
        { id: 'averent', text: 'elles avèrent' },
      ],
      answer: 'eurent',
      explanation: {
        fr: '« Avoir » fait *il eut*, *ils eurent*. L’accent circonflexe n’apparaît qu’à « nous » et « vous » : *nous eûmes*, *vous eûtes*.',
        es: '« Avoir » hace *il eut*, *ils eurent*. El acento circunflejo solo aparece con « nous » y « vous »: *nous eûmes*, *vous eûtes*.',
      },
    },
    {
      id: 'quiz-avant-apres',
      kind: 'truefalse',
      prompt: {
        fr: 'Dans « Quand nous arrivâmes, la pluie avait cessé », la pluie a cessé avant notre arrivée.',
        es: 'En « Quand nous arrivâmes, la pluie avait cessé », la lluvia paró antes de que llegáramos.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai. « Avait cessé » est au plus-que-parfait : cette action a eu lieu avant « nous arrivâmes ».',
        es: 'Verdadero. « Avait cessé » está en plus-que-parfait: esa acción ocurrió antes de « nous arrivâmes ».',
      },
    },
    {
      id: 'quiz-classer-temps',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque forme sous le nom de son temps.',
        es: 'Coloca cada forma bajo el nombre de su tiempo.',
      },
      categories: [
        { id: 'imparfait', label: 'imparfait' },
        { id: 'passe-simple', label: 'passé simple' },
        { id: 'passe-compose', label: 'passé composé' },
        { id: 'plus-que-parfait', label: 'plus-que-parfait' },
      ],
      items: [
        { id: 'partait', text: 'il partait', category: 'imparfait' },
        { id: 'partit', text: 'il partit', category: 'passe-simple' },
        { id: 'est-parti', text: 'il est parti', category: 'passe-compose' },
        {
          id: 'etait-parti',
          text: 'il était parti',
          category: 'plus-que-parfait',
        },
        { id: 'voulions', text: 'nous voulions', category: 'imparfait' },
        { id: 'voulumes', text: 'nous voulûmes', category: 'passe-simple' },
        {
          id: 'avons-voulu',
          text: 'nous avons voulu',
          category: 'passe-compose',
        },
        {
          id: 'avions-voulu',
          text: 'nous avions voulu',
          category: 'plus-que-parfait',
        },
      ],
      explanation: {
        fr: 'Les temps simples tiennent en un mot : *partait*, *voulions* (imparfait) ; *partit*, *voulûmes* (passé simple). Les temps composés ont un auxiliaire : au présent pour le passé composé, à l’imparfait pour le plus-que-parfait.',
        es: 'Los tiempos simples caben en una palabra: *partait*, *voulions* (imparfait); *partit*, *voulûmes* (passé simple). Los tiempos compuestos tienen un auxiliar: en présent para el passé composé, en imparfait para el plus-que-parfait.',
      },
    },
    {
      id: 'quiz-dialogue',
      kind: 'choice',
      prompt: {
        fr: 'Kenji raconte sa matinée à son père. Quelle phrase dit-il ?',
        es: 'Kenji le cuenta su mañana a su papá. ¿Qué oración dice?',
      },
      options: [
        {
          id: 'pc',
          text: 'Ce matin, j’ai trouvé un nid dans le jardin.',
        },
        {
          id: 'ps',
          text: 'Ce matin, je trouvai un nid dans le jardin.',
        },
        {
          id: 'imp',
          text: 'Ce matin, je trouvais un nid dans le jardin.',
        },
      ],
      answer: 'pc',
      explanation: {
        fr: 'Kenji parle : il emploie le passé composé, comme tout le monde à l’oral. Le passé simple appartient à l’écrit, et l’imparfait décrirait un décor ou une habitude.',
        es: 'Kenji habla: usa el passé composé, como todo el mundo al hablar. El passé simple pertenece a la escritura, y el imparfait describiría un decorado o una costumbre.',
      },
    },
    {
      id: 'quiz-dauphin',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis le temps de chaque verbe.',
        es: 'Elige el tiempo de cada verbo.',
      },
      text: 'La mer {1} calme. La veille, les pêcheurs {2} leurs filets. Soudain, un dauphin {3} hors de l’eau.',
      gaps: [
        { id: '1', options: ['fut', 'était'], answer: 1 },
        { id: '2', options: ['avaient réparé', 'réparaient'], answer: 0 },
        { id: '3', options: ['sautait', 'sauta'], answer: 1 },
      ],
      explanation: {
        fr: 'La mer calme est le décor : *était*. « La veille » renvoie à une action d’avant : *avaient réparé*. « Soudain » annonce l’événement : *sauta*.',
        es: 'El mar tranquilo es el decorado: *était*. « La veille » (el día anterior) remite a una acción anterior: *avaient réparé*. « Soudain » anuncia el suceso: *sauta*.',
      },
    },
  ],
  flashcards: [
    {
      id: 'role-imparfait',
      front: {
        fr: 'À quoi sert l’imparfait dans un récit ?',
        es: '¿Para qué sirve el imparfait en un relato?',
      },
      back: {
        fr: 'À poser le décor : descriptions, habitudes, actions en cours.',
        es: 'Para presentar el decorado: descripciones, costumbres, acciones en curso.',
      },
    },
    {
      id: 'role-passe-simple',
      front: {
        fr: 'À quoi sert le passé simple dans un récit ?',
        es: '¿Para qué sirve el passé simple en un relato?',
      },
      back: {
        fr: 'À raconter les événements qui se suivent et font avancer l’histoire.',
        es: 'Para contar los sucesos que se siguen y hacen avanzar la historia.',
      },
    },
    {
      id: 'terminaisons-er',
      front: {
        fr: 'Les terminaisons du passé simple des verbes en -er ?',
        es: '¿Las terminaciones del passé simple de los verbos en -er?',
      },
      back: '-ai, -as, -a, -âmes, -âtes, -èrent',
    },
    {
      id: 'etre-avoir',
      front: {
        fr: '« Être » et « avoir » au passé simple avec « il » ?',
        es: '¿« Être » y « avoir » en passé simple con « il »?',
      },
      back: 'il fut, il eut',
    },
    {
      id: 'former-pqp',
      front: {
        fr: 'Comment se forme le plus-que-parfait ?',
        es: '¿Cómo se forma el plus-que-parfait?',
      },
      back: {
        fr: 'Auxiliaire à l’imparfait + participe passé : j’avais fini, elle était partie.',
        es: 'Auxiliar en imparfait + participio pasado: j’avais fini, elle était partie.',
      },
    },
    {
      id: 'temps-dialogue',
      front: {
        fr: 'À quels temps parlent les personnages d’un récit ?',
        es: '¿En qué tiempos hablan los personajes de un relato?',
      },
      back: {
        fr: 'Au présent, au futur et au passé composé.',
        es: 'En présent, futur y passé composé.',
      },
    },
  ],
}
