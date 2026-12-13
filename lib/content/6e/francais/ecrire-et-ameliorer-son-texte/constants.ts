import type { Lesson } from '@/lib/content/schema'

export const SIXIEME_FRANCAIS_ECRIRE_ET_AMELIORER_SON_TEXTE: Lesson = {
  slug: 'ecrire-et-ameliorer-son-texte',
  title: {
    fr: 'Écrire en plusieurs étapes et améliorer son texte',
    es: 'Escribir por etapas y mejorar tu texto',
  },
  summary: {
    fr: 'Tu vas préparer un plan, écrire un brouillon, le relire avec une grille, puis l’améliorer phrase par phrase : verbes précis, pronoms, connecteurs, dialogue et paragraphes.',
    es: 'Vas a preparar un plan, escribir un borrador, releerlo con una lista de preguntas y mejorarlo frase por frase: verbos precisos, pronombres, conectores, diálogo y párrafos.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais écrire en plusieurs étapes : un plan, un brouillon, une relecture, une version finale.',
      es: 'Sé escribir por etapas: un plan, un borrador, una relectura y una versión final.',
    },
    {
      fr: 'Je sais relire mon brouillon avec une grille de relecture.',
      es: 'Sé releer mi borrador con una lista de preguntas de relectura.',
    },
    {
      fr: 'Je sais choisir des verbes précis et des adjectifs qui apportent une information.',
      es: 'Sé elegir verbos precisos y adjetivos que aportan información.',
    },
    {
      fr: 'Je sais éviter les répétitions avec des pronoms et des synonymes, et relier mes phrases avec des connecteurs.',
      es: 'Sé evitar las repeticiones con pronombres y sinónimos, y unir mis frases con conectores.',
    },
    {
      fr: 'Je sais ponctuer un dialogue et découper mon texte en paragraphes.',
      es: 'Sé puntuar un diálogo y dividir mi texto en párrafos.',
    },
  ],
  programme: ['francais-cycle3-2025'],
  sections: [
    {
      id: 'les-etapes',
      title: {
        fr: 'Écrire en quatre étapes',
        es: 'Escribir en cuatro etapas',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un dessinateur commence par un croquis au crayon. Il gomme, il recommence, puis il passe à l’encre. Un texte se fabrique de la même façon : la première version est rarement la dernière.\n\nLa première version s’appelle le **brouillon**. Tu l’écris pour toi, et tu as le droit de raturer.',
            es: 'Un dibujante empieza con un boceto a lápiz. Borra, vuelve a empezar y luego pasa a la tinta. Un texto se fabrica de la misma manera: la primera versión casi nunca es la última.\n\nLa primera versión se llama *brouillon* (**borrador**). La escribes para ti, y tienes derecho a tachar.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'De l’idée au texte final',
            es: 'De la idea al texto final',
          },
          steps: [
            {
              text: {
                fr: '**Préparer.** Lis la consigne deux fois. Note tes idées en vrac, puis range-les dans un **plan** : le début, le problème, les événements, la fin.',
                es: '**Preparar.** Lee la consigna dos veces. Anota tus ideas sin orden y luego ordénalas en un **plan**: el inicio, el problema, los sucesos, el final.',
              },
            },
            {
              text: {
                fr: '**Écrire le brouillon.** Écris sans t’arrêter sur chaque mot. Saute une ligne sur deux : tu auras la place de corriger.',
                es: '**Escribir el borrador.** Escribe sin detenerte en cada palabra. Deja una línea en blanco de cada dos: así tendrás espacio para corregir.',
              },
            },
            {
              text: {
                fr: '**Relire.** Relis ton brouillon plusieurs fois avec une grille de relecture. Souligne ce qui ne va pas.',
                es: '**Releer.** Relee tu borrador varias veces con una lista de preguntas. Subraya lo que no funciona.',
              },
            },
            {
              text: {
                fr: '**Améliorer et recopier.** Ajoute, supprime, remplace ou déplace des mots. Puis recopie proprement la version finale.',
                es: '**Mejorar y pasar en limpio.** Agrega, quita, reemplaza o cambia de lugar palabras. Luego copia con cuidado la versión final.',
              },
            },
          ],
        },
        {
          kind: 'table',
          caption: {
            fr: 'Le plan d’une histoire courte : « Le chien du marché »',
            es: 'El plan de una historia corta: « Le chien du marché » (El perro del mercado)',
          },
          headers: [
            { fr: 'Partie', es: 'Parte' },
            { fr: 'Question à se poser', es: 'Pregunta que hay que hacerse' },
            { fr: 'Pour l’histoire de Noa', es: 'Para la historia de Noa' },
          ],
          rows: [
            [
              { fr: 'Début', es: 'Inicio' },
              { fr: 'Qui ? Où ? Quand ?', es: '¿Quién? ¿Dónde? ¿Cuándo?' },
              {
                fr: 'Noa et sa grand-mère, au marché, un dimanche matin.',
                es: 'Noa y su abuela, en el mercado, un domingo por la mañana.',
              },
            ],
            [
              { fr: 'Problème', es: 'Problema' },
              { fr: 'Que se passe-t-il ?', es: '¿Qué pasa?' },
              {
                fr: 'Noa rencontre un chien qui a faim.',
                es: 'Noa encuentra un perro que tiene hambre.',
              },
            ],
            [
              { fr: 'Événements', es: 'Sucesos' },
              {
                fr: 'Que font les personnages ?',
                es: '¿Qué hacen los personajes?',
              },
              {
                fr: 'Elle lui donne du pain. Il la suit.',
                es: 'Ella le da pan. Él la sigue.',
              },
            ],
            [
              { fr: 'Fin', es: 'Final' },
              {
                fr: 'Comment cela se termine-t-il ?',
                es: '¿Cómo termina?',
              },
              {
                fr: 'La grand-mère refuse de garder le chien. Noa est triste.',
                es: 'La abuela no quiere quedarse con el perro. Noa está triste.',
              },
            ],
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-plan',
            kind: 'choice',
            prompt: {
              fr: 'Tu dois raconter une journée de pluie. Que fais-tu en premier ?',
              es: 'Debes contar un día de lluvia. ¿Qué haces primero?',
            },
            options: [
              {
                id: 'a',
                text: {
                  fr: 'J’écris tout de suite la version finale, au propre.',
                  es: 'Escribo enseguida la versión final, en limpio.',
                },
              },
              {
                id: 'b',
                text: {
                  fr: 'Je relis la consigne et je range mes idées dans un plan.',
                  es: 'Releo la consigna y ordeno mis ideas en un plan.',
                },
              },
              {
                id: 'c',
                text: {
                  fr: 'Je cherche les fautes d’orthographe.',
                  es: 'Busco las faltas de ortografía.',
                },
              },
            ],
            answer: 'b',
            hint: {
              fr: 'Peut-on corriger un texte qui n’existe pas encore ?',
              es: '¿Se puede corregir un texto que todavía no existe?',
            },
            explanation: {
              fr: 'On commence par préparer : comprendre la consigne et faire un plan. L’orthographe se corrige à la fin, sur le brouillon.',
              es: 'Se empieza por preparar: entender la consigna y hacer un plan. La ortografía se corrige al final, en el borrador.',
            },
          },
        },
      ],
    },
    {
      id: 'relire',
      title: {
        fr: 'Relire son brouillon avec une grille',
        es: 'Releer el borrador con una lista de preguntas',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Ton brouillon est fini. Laisse-le reposer un moment si tu peux, puis relis-le comme si quelqu’un d’autre l’avait écrit.\n\nUne **grille de relecture** t’aide. C’est une liste de questions. Pose-toi une seule question à chaque lecture.',
            es: 'Tu borrador está terminado. Déjalo reposar un rato si puedes y luego reléelo como si lo hubiera escrito otra persona.\n\nUna *grille de relecture* (**lista de preguntas para releer**) te ayuda. Hazte una sola pregunta en cada lectura.',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              fr: 'Mon texte répond-il à la consigne ?',
              es: '¿Mi texto responde a la consigna?',
            },
            {
              fr: 'Le lecteur comprend-il qui fait quoi, et qui parle ?',
              es: '¿El lector entiende quién hace qué y quién habla?',
            },
            {
              fr: 'Ai-je répété le même mot dans des phrases qui se suivent ?',
              es: '¿Repetí la misma palabra en frases seguidas?',
            },
            {
              fr: 'Mes phrases sont-elles reliées par des connecteurs variés ?',
              es: '¿Mis frases están unidas con conectores variados?',
            },
            {
              fr: 'Chaque phrase commence-t-elle par une majuscule et finit-elle par un point ?',
              es: '¿Cada frase empieza con mayúscula y termina con un punto?',
            },
            {
              fr: 'Les verbes sont-ils accordés avec leur sujet, les adjectifs avec leur nom ?',
              es: '¿Los verbos concuerdan con su sujeto y los adjetivos con su sustantivo?',
            },
            {
              fr: 'Ai-je fait des paragraphes ?',
              es: '¿Hice párrafos?',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: { fr: 'Lire à mi-voix', es: 'Leer en voz baja' },
          body: {
            fr: 'Lis ton texte à mi-voix, en suivant avec le doigt. Une phrase trop longue te coupe le souffle. Un mot oublié te fait trébucher.',
            es: 'Lee tu texto en voz baja, siguiendo con el dedo. Una frase demasiado larga te deja sin aire. Una palabra olvidada te hace tropezar.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'D’abord le sens, ensuite l’orthographe',
            es: 'Primero el sentido, luego la ortografía',
          },
          body: {
            fr: 'Vérifie d’abord que l’histoire se comprend. Corrige l’orthographe à la fin : inutile d’accorder les mots d’une phrase que tu vas réécrire.',
            es: 'Comprueba primero que la historia se entiende. Corrige la ortografía al final: no sirve de nada corregir una frase que vas a reescribir.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-grille',
            kind: 'multi',
            prompt: {
              fr: 'Relis cette phrase de brouillon avec la grille : « noa a donné du pain au chien et le chien a mangé le pain et le chien était content » Que faut-il corriger ?',
              es: 'Relee esta frase de borrador con la lista: « noa a donné du pain au chien et le chien a mangé le pain et le chien était content » ¿Qué hay que corregir?',
            },
            options: [
              {
                id: 'a',
                text: {
                  fr: 'Il manque la majuscule de « Noa ».',
                  es: 'Falta la mayúscula de « Noa ».',
                },
              },
              {
                id: 'b',
                text: {
                  fr: 'Le mot « chien » est répété trois fois.',
                  es: 'La palabra « chien » (perro) se repite tres veces.',
                },
              },
              {
                id: 'c',
                text: {
                  fr: 'Il manque le point final.',
                  es: 'Falta el punto final.',
                },
              },
              {
                id: 'd',
                text: {
                  fr: 'Le verbe « a mangé » est mal accordé.',
                  es: 'El verbo « a mangé » no concuerda con su sujeto.',
                },
              },
            ],
            answers: ['a', 'b', 'c'],
            hint: {
              fr: 'Passe les questions de la grille une par une.',
              es: 'Recorre las preguntas de la lista una por una.',
            },
            explanation: {
              fr: 'Un prénom prend une majuscule, une phrase finit par un point, et le mot « chien » revient trois fois. « Le chien a mangé » est bien accordé : un seul chien, donc « a ».',
              es: 'Un nombre propio lleva mayúscula, una frase termina con punto y la palabra « chien » aparece tres veces. « Le chien a mangé » está bien: un solo perro, así que « a ».',
            },
          },
        },
      ],
    },
    {
      id: 'mots-precis',
      title: {
        fr: 'Choisir des verbes précis et des adjectifs utiles',
        es: 'Elegir verbos precisos y adjetivos útiles',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Certains verbes servent partout : **dire**, **faire**, **mettre**, **aller**, **il y a**. On les appelle des verbes passe-partout. Ils sont corrects, mais ils montrent peu de choses.\n\nUn **verbe précis** dit exactement ce qui se passe. « Il a fait un gâteau » devient « Il a préparé un gâteau ». Le lecteur voit mieux la scène.',
            es: 'Algunos verbos sirven para todo: *dire* (decir), *faire* (hacer), *mettre* (poner), *aller* (ir), *il y a* (hay). Se llaman verbos comodín (*verbes passe-partout*). Son correctos, pero muestran poco.\n\nUn **verbo preciso** dice exactamente lo que pasa. « Il a fait un gâteau » (Hizo un pastel) se convierte en « Il a préparé un gâteau » (Preparó un pastel). El lector ve mejor la escena.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Des verbes passe-partout et des verbes plus précis',
            es: 'Verbos comodín y verbos más precisos',
          },
          headers: [
            { fr: 'Verbe passe-partout', es: 'Verbo comodín' },
            { fr: 'Verbes plus précis', es: 'Verbos más precisos' },
            { fr: 'Exemple', es: 'Ejemplo' },
          ],
          rows: [
            [
              'dire',
              'murmurer, crier, répondre, demander, supplier',
              '« Viens, a murmuré Noa. »',
            ],
            [
              'faire',
              'préparer, construire, dessiner, fabriquer',
              'Il a fait un gâteau. → Il a préparé un gâteau.',
            ],
            [
              'mettre',
              'poser, ranger, enfiler, glisser',
              'Elle a mis son pull. → Elle a enfilé son pull.',
            ],
            [
              'voir',
              'apercevoir, observer, remarquer',
              'J’ai vu un oiseau au loin. → J’ai aperçu un oiseau au loin.',
            ],
            [
              'aller',
              'courir, marcher, se précipiter, trottiner',
              'Le chien est allé vers elle. → Le chien a trottiné vers elle.',
            ],
            [
              'il y a',
              'se trouver, se dresser, pousser',
              'Il y a un arbre dans la cour. → Un manguier se dresse dans la cour.',
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Un adjectif qui apporte quelque chose',
            es: 'Un adjetivo que aporta algo',
          },
          body: {
            fr: '« Un beau chien » dit seulement que le chien te plaît. « Un chien maigre, au poil couleur de sable » le montre au lecteur. Un adjectif utile dit ce qu’on voit, ce qu’on entend, ce qu’on sent ou ce qu’on touche.\n\nUn ou deux adjectifs bien choisis suffisent. « Un petit chien maigre sale mignon triste » fatigue le lecteur.',
            es: '« Un beau chien » (un perro bonito) solo dice que el perro te gusta. « Un chien maigre, au poil couleur de sable » (un perro flaco, de pelo color arena) se lo muestra al lector. Un adjetivo útil dice lo que se ve, se oye, se huele o se toca.\n\nBastan uno o dos adjetivos bien elegidos. « Un petit chien maigre sale mignon triste » (un perrito flaco sucio lindo triste) cansa al lector.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Repère les verbes précis et les adjectifs utiles',
            es: 'Encuentra los verbos precisos y los adjetivos útiles',
          },
          lab: {
            id: 'tagger',
            mode: 'classes',
            tags: ['verbe', 'adjectif'],
            sentences: [
              {
                tokens: [
                  { text: 'Soudain,' },
                  { text: 'Noa' },
                  { text: 'a aperçu', tag: 'verbe' },
                  { text: 'un' },
                  { text: 'petit', tag: 'adjectif' },
                  { text: 'chien' },
                  { text: 'maigre.', tag: 'adjectif' },
                ],
              },
              {
                tokens: [
                  { text: 'La' },
                  { text: 'foule' },
                  { text: 'bruyante', tag: 'adjectif' },
                  { text: 'se bousculait', tag: 'verbe' },
                  { text: 'entre' },
                  { text: 'les' },
                  { text: 'étals' },
                  { text: 'colorés.', tag: 'adjectif' },
                ],
              },
              {
                tokens: [
                  { text: 'Le' },
                  { text: 'vieux', tag: 'adjectif' },
                  { text: 'marchand' },
                  { text: 'annonçait', tag: 'verbe' },
                  { text: 'ses' },
                  { text: 'mangues' },
                  { text: 'juteuses.', tag: 'adjectif' },
                ],
              },
            ],
          },
          caption: {
            fr: 'Colorie les verbes et les adjectifs de ces phrases retravaillées.',
            es: 'Colorea los verbos y los adjetivos de estas frases mejoradas.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-verbe',
            kind: 'choice',
            prompt: {
              fr: 'Quel verbe convient le mieux ? « Le bébé dort. Pour ne pas le réveiller, Inès ___ à l’oreille de son frère. »',
              es: '¿Qué verbo queda mejor? « Le bébé dort. Pour ne pas le réveiller, Inès ___ à l’oreille de son frère. » (El bebé duerme. Para no despertarlo, Inès ___ al oído de su hermano.)',
            },
            options: [
              { id: 'a', text: 'a crié' },
              { id: 'b', text: 'a fait' },
              { id: 'c', text: 'a murmuré' },
              { id: 'd', text: 'a dit' },
            ],
            answer: 'c',
            hint: {
              fr: 'Comment parle-t-on quand un bébé dort ?',
              es: '¿Cómo se habla cuando un bebé duerme?',
            },
            explanation: {
              fr: '« Murmurer », c’est parler tout bas : c’est ce qu’on fait près d’un bébé qui dort. « A dit » est correct, mais il ne dit pas comment Inès parle.',
              es: '« Murmurer » es hablar muy bajito: es lo que se hace cerca de un bebé que duerme. « A dit » (dijo) es correcto, pero no dice cómo habla Inès.',
            },
          },
        },
      ],
    },
    {
      id: 'repetitions-connecteurs',
      title: {
        fr: 'Éviter les répétitions et relier les phrases',
        es: 'Evitar las repeticiones y unir las frases',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Quand le même mot revient sans arrêt, le texte devient lourd. Pour reprendre un personnage sans le répéter, tu as deux outils.\n\nUn **pronom** : il, elle, ils, elles, le, la, les, lui, leur. Un **autre groupe nominal** qui désigne le même personnage, comme un synonyme : Noa devient « la fillette », le chien devient « l’animal ».\n\nLes **connecteurs** relient les phrases et montrent l’ordre des événements : d’abord, ensuite, puis, soudain, le lendemain, enfin. D’autres montrent une opposition (mais, pourtant) ou une cause (car, parce que).',
            es: 'Cuando la misma palabra vuelve una y otra vez, el texto se vuelve pesado. Para retomar un personaje sin repetirlo, tienes dos herramientas.\n\nUn **pronombre** (*pronom*): *il, elle, ils, elles, le, la, les, lui, leur*. **Otro grupo nominal** que designa al mismo personaje, como un sinónimo: Noa se convierte en *la fillette* (la niña), el perro en *l’animal* (el animal).\n\nLos **conectores** (*connecteurs*) unen las frases y muestran el orden de los sucesos: *d’abord, ensuite, puis, soudain, le lendemain, enfin* (primero, luego, después, de pronto, al día siguiente, por último). Otros muestran una oposición (*mais, pourtant*: pero, sin embargo) o una causa (*car, parce que*: pues, porque).',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Réécrire trois phrases répétitives',
            es: 'Reescribir tres frases repetitivas',
          },
          steps: [
            {
              text: {
                fr: 'Le brouillon : « Le chien avait faim. Le chien a mangé le pain. Après le chien a suivi Noa. » Le mot « chien » revient trois fois, et « après » sonne comme à l’oral.',
                es: 'El borrador: « Le chien avait faim. Le chien a mangé le pain. Après le chien a suivi Noa. » La palabra *chien* (perro) aparece tres veces, y *après* (después) suena a lengua hablada.',
              },
            },
            {
              text: {
                fr: 'Remplace le deuxième « chien » par un pronom : « Il a dévoré le pain. » Au passage, « dévorer » est plus précis que « manger ».',
                es: 'Reemplaza el segundo *chien* por un pronombre: « Il a dévoré le pain. » (Devoró el pan.) De paso, *dévorer* (devorar) es más preciso que *manger* (comer).',
              },
            },
            {
              text: {
                fr: 'Remplace le troisième par un autre groupe nominal : « l’animal ».',
                es: 'Reemplaza el tercero por otro grupo nominal: *l’animal* (el animal).',
              },
            },
            {
              text: {
                fr: 'Choisis un connecteur plus précis que « après ». Résultat : « Le chien avait faim. Il a dévoré le pain. Puis l’animal a suivi Noa. »',
                es: 'Elige un conector más preciso que *après*. Resultado: « Le chien avait faim. Il a dévoré le pain. Puis l’animal a suivi Noa. »',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Un pronom doit être clair',
            es: 'Un pronombre debe ser claro',
          },
          body: {
            fr: '« Noa parle à sa grand-mère. Elle sourit. » Qui sourit ? On ne le sait pas : les deux personnages sont féminins. Dans ce cas, garde le nom ou choisis un autre groupe nominal : « La vieille dame sourit. »',
            es: '« Noa parle à sa grand-mère. Elle sourit. » (Noa le habla a su abuela. Ella sonríe.) ¿Quién sonríe? No se sabe: los dos personajes son femeninos. En ese caso, conserva el nombre o elige otro grupo nominal: « La vieille dame sourit. » (La anciana sonríe.)',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-pronom',
            kind: 'cloze',
            prompt: {
              fr: 'Complète sans répéter « le chien ».',
              es: 'Completa sin repetir « le chien » (el perro).',
            },
            text: 'Le chien a mangé le pain. {1} a remué la queue. {2}, il a suivi Noa.',
            gaps: [
              { id: '1', options: ['Elle', 'Il', 'Ils'], answer: 1 },
              { id: '2', options: ['Ensuite', 'Pourtant', 'Car'], answer: 0 },
            ],
            hint: {
              fr: '« Le chien » est masculin singulier. Puis cherche un connecteur de temps.',
              es: '*Le chien* es masculino singular. Luego busca un conector de tiempo.',
            },
            explanation: {
              fr: '« Il » remplace « le chien », masculin singulier. « Ensuite » montre que l’action vient après. « Pourtant » marquerait une opposition, et « car » une cause.',
              es: '« Il » reemplaza a « le chien », masculino singular. « Ensuite » (luego) muestra que la acción viene después. « Pourtant » (sin embargo) marcaría una oposición, y « car » (pues) una causa.',
            },
          },
        },
      ],
    },
    {
      id: 'dialogue-paragraphes',
      title: {
        fr: 'Ponctuer un dialogue et faire des paragraphes',
        es: 'Puntuar un diálogo y hacer párrafos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Quand les personnages parlent, le lecteur doit voir tout de suite où commencent les paroles et qui parle. La ponctuation du dialogue sert à cela.',
            es: 'Cuando los personajes hablan, el lector debe ver enseguida dónde empiezan las palabras dichas y quién habla. La puntuación del diálogo sirve para eso. En francés funciona así:',
          },
        },
        {
          kind: 'list',
          items: [
            {
              fr: 'Les **guillemets** « » ouvrent le dialogue et le ferment à la fin.',
              es: 'Las **comillas** « » abren el diálogo y lo cierran al final.',
            },
            {
              fr: 'À chaque changement de personne qui parle, on va à la ligne et on met un **tiret** (—).',
              es: 'Cada vez que habla otra persona, se pasa a la línea siguiente y se pone una **raya** (—).',
            },
            {
              fr: 'Le verbe de parole peut se glisser dans la réplique : c’est une **incise**. Le sujet passe alors après le verbe : « dit-elle », « a répondu Noa ».',
              es: 'El verbo que dice quién habla puede ir dentro de la frase dicha: es una *incise* (**inciso**). El sujeto va entonces después del verbo: « dit-elle », « a répondu Noa ».',
            },
            {
              fr: 'Un verbe de parole précis dit comment on parle : murmurer, s’écrier, supplier, répondre.',
              es: 'Un verbo preciso dice cómo se habla: *murmurer* (murmurar), *s’écrier* (exclamar), *supplier* (suplicar), *répondre* (responder).',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'exemple',
          title: {
            fr: 'Un dialogue bien ponctué',
            es: 'Un diálogo bien puntuado',
          },
          body: '« Tu as vu ce chien ? a demandé Noa.\n\n— Lequel ? a répondu sa grand-mère.\n\n— Celui qui dort sous la table du poissonnier. »',
        },
        {
          kind: 'text',
          body: {
            fr: 'Un **paragraphe** regroupe les phrases qui parlent d’un même moment, d’un même lieu ou d’une même idée. Tu changes de paragraphe quand l’histoire passe à un autre moment ou à un autre lieu, ou quand un dialogue commence.\n\nChaque paragraphe commence à la ligne, avec un petit retrait : l’**alinéa**.',
            es: 'Un **párrafo** (*paragraphe*) reúne las frases que hablan de un mismo momento, de un mismo lugar o de una misma idea. Cambias de párrafo cuando la historia pasa a otro momento o a otro lugar, o cuando empieza un diálogo.\n\nCada párrafo empieza en una línea nueva, con un pequeño espacio al comienzo: el *alinéa* (**sangría**).',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-dialogue',
            kind: 'choice',
            prompt: {
              fr: 'Quel dialogue est bien ponctué ?',
              es: '¿Qué diálogo está bien puntuado?',
            },
            options: [
              {
                id: 'a',
                text: '« Tu viens ? a demandé Malik. J’arrive, a répondu Inès. »',
              },
              {
                id: 'b',
                text: '« Tu viens ? a demandé Malik. — J’arrive, a répondu Inès. »',
              },
              {
                id: 'c',
                text: 'Tu viens a demandé Malik. J’arrive a répondu Inès.',
              },
              {
                id: 'd',
                text: '« Tu viens ? Malik a demandé. — J’arrive, Inès a répondu. »',
              },
            ],
            answer: 'b',
            hint: {
              fr: 'Vérifie les guillemets, le tiret et la place du sujet dans l’incise.',
              es: 'Revisa las comillas, la raya y el lugar del sujeto en el inciso.',
            },
            explanation: {
              fr: 'Le dialogue s’ouvre et se ferme par des guillemets, un tiret annonce la réplique d’Inès, et le sujet vient après le verbe : « a demandé Malik ». Dans la vraie copie, le tiret commence une nouvelle ligne.',
              es: 'El diálogo se abre y se cierra con comillas, una raya anuncia lo que dice Inès y el sujeto va después del verbo: « a demandé Malik ». En el cuaderno, la raya empieza una línea nueva.',
            },
          },
        },
      ],
    },
    {
      id: 'avant-apres',
      title: {
        fr: 'Avant, après : un paragraphe retravaillé',
        es: 'Antes y después: un párrafo mejorado',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Voici le brouillon de l’histoire de Noa, phrase par phrase, à côté de sa version améliorée. L’histoire reste la même. Les mots, les liens entre les phrases et la mise en page changent.',
            es: 'Aquí está el borrador de la historia de Noa, frase por frase, junto a su versión mejorada. La historia sigue igual. Cambian las palabras, los enlaces entre las frases y la presentación en la página.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Le brouillon et sa version améliorée',
            es: 'El borrador y su versión mejorada',
          },
          headers: [
            { fr: 'Brouillon', es: 'Borrador' },
            { fr: 'Version améliorée', es: 'Versión mejorada' },
            { fr: 'Ce qui a changé', es: 'Qué cambió' },
          ],
          rows: [
            [
              'Dimanche, Noa est allée au marché avec sa grand-mère.',
              'Dimanche matin, Noa a accompagné sa grand-mère au marché.',
              {
                fr: 'Un verbe plus précis et un moment plus précis.',
                es: 'Un verbo más preciso y un momento más preciso.',
              },
            ],
            [
              'Il y avait beaucoup de monde.',
              'Entre les étals de mangues et de poissons, la foule se bousculait.',
              {
                fr: '« Il y avait » est remplacé par un verbe qui montre la scène.',
                es: '« Il y avait » (había) se reemplaza por un verbo que muestra la escena.',
              },
            ],
            [
              'Noa a vu un chien. Le chien était beau.',
              'Soudain, Noa a aperçu un petit chien maigre, au poil couleur de sable.',
              {
                fr: 'Un connecteur, un verbe précis et des adjectifs utiles à la place de « beau ».',
                es: 'Un conector, un verbo preciso y adjetivos útiles en lugar de « beau » (bonito).',
              },
            ],
            [
              'Le chien avait faim.',
              'Il reniflait les épluchures sous une table.',
              {
                fr: 'Un pronom évite la répétition. Le geste montre que le chien a faim.',
                es: 'Un pronombre evita la repetición. El gesto muestra que el perro tiene hambre.',
              },
            ],
            [
              'Noa a donné un morceau de pain au chien.',
              'Elle lui a tendu un morceau de pain.',
              {
                fr: 'Deux pronoms : « elle » pour Noa, « lui » pour le chien.',
                es: 'Dos pronombres: « elle » para Noa, « lui » para el perro.',
              },
            ],
            [
              'Après le chien a suivi Noa.',
              'L’animal l’a avalé d’un coup, puis il a trottiné derrière elle jusqu’à la sortie.',
              {
                fr: 'Un synonyme (« l’animal »), le connecteur « puis » et un verbe précis.',
                es: 'Un sinónimo (« l’animal »), el conector « puis » (luego) y un verbo preciso.',
              },
            ],
            [
              'Après sa grand-mère a dit tu ne peux pas garder ce chien.',
              '« Tu ne peux pas garder ce chien, a dit sa grand-mère. — Même pas jusqu’à la maison ? a supplié Noa. »',
              {
                fr: 'Les paroles sont entre guillemets, et un tiret marque la réponse de Noa.',
                es: 'Las palabras dichas van entre comillas, y una raya marca la respuesta de Noa.',
              },
            ],
            [
              'Noa était triste.',
              'Noa a baissé la tête. Elle a caressé le chien une dernière fois.',
              {
                fr: 'Des gestes montrent la tristesse au lieu de la nommer.',
                es: 'Unos gestos muestran la tristeza en lugar de nombrarla.',
              },
            ],
          ],
        },
        {
          kind: 'reading',
          language: 'fr',
          title: 'Le chien du marché (version améliorée)',
          credit: {
            fr: 'Texte écrit pour ce cours.',
            es: 'Texto escrito para este curso.',
          },
          paragraphs: [
            'Dimanche matin, Noa a accompagné sa grand-mère au marché. Entre les étals de mangues et de poissons, la foule se bousculait.',
            'Soudain, Noa a aperçu un petit chien maigre, au poil couleur de sable. Il reniflait les épluchures sous une table. Elle lui a tendu un morceau de pain. L’animal l’a avalé d’un coup, puis il a trottiné derrière elle jusqu’à la sortie.',
            '« Tu ne peux pas garder ce chien, a dit sa grand-mère.',
            '— Même pas jusqu’à la maison ? a supplié Noa. »',
            'Noa a baissé la tête. Elle a caressé le chien une dernière fois.',
          ],
          glossary: [
            {
              word: 'les étals',
              meaning: {
                fr: 'les tables où les marchands montrent ce qu’ils vendent',
                es: 'los puestos del mercado',
              },
            },
            {
              word: 'se bousculait',
              meaning: {
                fr: 'se poussait, tant il y avait de monde',
                es: 'se empujaba, de tanta gente que había',
              },
            },
            {
              word: 'a aperçu',
              meaning: {
                fr: 'a vu, d’un coup ou de loin',
                es: 'vio de pronto o de lejos',
              },
            },
            {
              word: 'les épluchures',
              meaning: {
                fr: 'la peau qu’on enlève aux fruits et aux légumes',
                es: 'las cáscaras de frutas y verduras',
              },
            },
            {
              word: 'a trottiné',
              meaning: {
                fr: 'a marché à petits pas rapides',
                es: 'trotó con pasitos rápidos',
              },
            },
            {
              word: 'a supplié',
              meaning: {
                fr: 'a demandé avec beaucoup d’insistance',
                es: 'suplicó',
              },
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-ameliorations',
            kind: 'multi',
            prompt: {
              fr: 'Quelles améliorations trouves-tu dans la version finale ?',
              es: '¿Qué mejoras encuentras en la versión final?',
            },
            options: [
              {
                id: 'a',
                text: {
                  fr: 'Des paragraphes',
                  es: 'Párrafos',
                },
              },
              {
                id: 'b',
                text: {
                  fr: 'Un dialogue ponctué',
                  es: 'Un diálogo puntuado',
                },
              },
              {
                id: 'c',
                text: {
                  fr: 'Des pronoms à la place des répétitions',
                  es: 'Pronombres en lugar de repeticiones',
                },
              },
              {
                id: 'd',
                text: {
                  fr: 'Une morale à la fin',
                  es: 'Una moraleja al final',
                },
              },
              {
                id: 'e',
                text: {
                  fr: 'Une fin différente',
                  es: 'Un final diferente',
                },
              },
            ],
            answers: ['a', 'b', 'c'],
            hint: {
              fr: 'Compare les deux colonnes du tableau, ligne par ligne.',
              es: 'Compara las dos columnas de la tabla, fila por fila.',
            },
            explanation: {
              fr: 'La version finale a des paragraphes, un dialogue entre guillemets et des pronoms. L’histoire et sa fin restent les mêmes, et il n’y a pas de morale.',
              es: 'La versión final tiene párrafos, un diálogo entre comillas y pronombres. La historia y su final siguen iguales, y no hay moraleja.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'On écrit en plusieurs étapes : un **plan**, un **brouillon**, une relecture avec une grille, puis une version améliorée recopiée au propre.',
      es: 'Se escribe por etapas: un **plan**, un **borrador**, una relectura con una lista de preguntas y una versión mejorada pasada en limpio.',
    },
    {
      fr: 'Un **verbe précis** remplace les verbes passe-partout (dire, faire, mettre, il y a). Un adjectif est utile s’il apporte une information.',
      es: 'Un **verbo preciso** reemplaza a los verbos comodín (*dire, faire, mettre, il y a*). Un adjetivo es útil si aporta información.',
    },
    {
      fr: 'Pour éviter une répétition, on emploie un **pronom** ou un autre groupe nominal. Les **connecteurs** relient les phrases.',
      es: 'Para evitar una repetición, se usa un **pronombre** u otro grupo nominal. Los **conectores** unen las frases.',
    },
    {
      fr: 'Dans un dialogue, les **guillemets** ouvrent et ferment les paroles, et un **tiret** marque chaque changement de personne qui parle.',
      es: 'En un diálogo, las **comillas** abren y cierran lo dicho, y una **raya** marca cada cambio de persona que habla.',
    },
    {
      fr: 'On change de **paragraphe** quand l’histoire passe à un autre moment ou à un autre lieu, ou quand un dialogue commence.',
      es: 'Se cambia de **párrafo** cuando la historia pasa a otro momento o a otro lugar, o cuando empieza un diálogo.',
    },
  ],
  terms: [
    {
      term: { fr: 'brouillon', es: 'brouillon (borrador)' },
      definition: {
        fr: 'La première version d’un texte, qu’on peut raturer et corriger.',
        es: 'La primera versión de un texto, que se puede tachar y corregir.',
      },
    },
    {
      term: { fr: 'plan', es: 'plan (plan)' },
      definition: {
        fr: 'La liste des parties du texte, dans l’ordre, écrite avant le brouillon.',
        es: 'La lista de las partes del texto, en orden, escrita antes del borrador.',
      },
    },
    {
      term: {
        fr: 'grille de relecture',
        es: 'grille de relecture (lista de preguntas para releer)',
      },
      definition: {
        fr: 'Une liste de questions pour vérifier son texte, une à la fois.',
        es: 'Una lista de preguntas para revisar el texto, una a la vez.',
      },
    },
    {
      term: {
        fr: 'verbe passe-partout',
        es: 'verbe passe-partout (verbo comodín)',
      },
      definition: {
        fr: 'Un verbe qui sert partout mais montre peu : dire, faire, mettre.',
        es: 'Un verbo que sirve para todo pero muestra poco: *dire, faire, mettre*.',
      },
    },
    {
      term: { fr: 'connecteur', es: 'connecteur (conector)' },
      definition: {
        fr: 'Un mot qui relie deux phrases : ensuite, puis, mais, car.',
        es: 'Una palabra que une dos frases: *ensuite, puis, mais, car*.',
      },
    },
    {
      term: { fr: 'incise', es: 'incise (inciso)' },
      definition: {
        fr: 'Les mots glissés dans une réplique pour dire qui parle : « a dit Noa ».',
        es: 'Las palabras metidas en una frase dicha para indicar quién habla: « a dit Noa ».',
      },
    },
    {
      term: { fr: 'paragraphe', es: 'paragraphe (párrafo)' },
      definition: {
        fr: 'Un groupe de phrases sur un même moment ou une même idée.',
        es: 'Un grupo de frases sobre un mismo momento o una misma idea.',
      },
    },
    {
      term: { fr: 'alinéa', es: 'alinéa (sangría)' },
      definition: {
        fr: 'Le petit retrait au début de la première ligne d’un paragraphe.',
        es: 'El pequeño espacio al comienzo de la primera línea de un párrafo.',
      },
    },
  ],
  practice: [
    {
      id: 'ordre-etapes',
      kind: 'order',
      prompt: {
        fr: 'Range les étapes de l’écriture dans l’ordre.',
        es: 'Ordena las etapas de la escritura.',
      },
      items: [
        {
          id: 'consigne',
          text: {
            fr: 'Lire la consigne et chercher des idées',
            es: 'Leer la consigna y buscar ideas',
          },
        },
        {
          id: 'plan',
          text: { fr: 'Faire un plan', es: 'Hacer un plan' },
        },
        {
          id: 'brouillon',
          text: { fr: 'Écrire le brouillon', es: 'Escribir el borrador' },
        },
        {
          id: 'relire',
          text: {
            fr: 'Relire avec la grille',
            es: 'Releer con la lista de preguntas',
          },
        },
        {
          id: 'recopier',
          text: {
            fr: 'Améliorer et recopier au propre',
            es: 'Mejorar y pasar en limpio',
          },
        },
      ],
      hint: {
        fr: 'On ne peut pas relire ce qui n’est pas encore écrit.',
        es: 'No se puede releer lo que todavía no está escrito.',
      },
      explanation: {
        fr: 'On prépare (consigne, idées, plan), on écrit le brouillon, on le relit, puis on l’améliore et on le recopie.',
        es: 'Se prepara (consigna, ideas, plan), se escribe el borrador, se relee, y luego se mejora y se pasa en limpio.',
      },
    },
    {
      id: 'verbes-precis',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque expression au verbe précis qui la remplace.',
        es: 'Une cada expresión con el verbo preciso que la reemplaza.',
      },
      pairs: [
        { id: 'gateau', left: 'faire un gâteau', right: 'préparer' },
        { id: 'dessin', left: 'faire un dessin', right: 'dessiner' },
        { id: 'pull', left: 'mettre un pull', right: 'enfiler' },
        { id: 'bas', left: 'dire tout bas', right: 'murmurer' },
        { id: 'loin', left: 'voir de loin', right: 'apercevoir' },
      ],
      hint: {
        fr: 'Commence par les paires dont tu es sûr, puis termine par élimination.',
        es: 'Empieza por los pares de los que estás seguro y termina por descarte.',
      },
      explanation: {
        fr: 'On prépare un gâteau, on dessine, on enfile un pull, on murmure quand on parle tout bas, on aperçoit ce qu’on voit de loin.',
        es: 'Un pastel se prepara (*préparer*), un dibujo se dibuja (*dessiner*), un suéter se pone (*enfiler*), se murmura (*murmurer*) al hablar bajito, y se divisa (*apercevoir*) lo que se ve de lejos.',
      },
    },
    {
      id: 'adjectif-utile',
      kind: 'choice',
      prompt: {
        fr: 'Quel groupe nominal donne le plus d’informations au lecteur ?',
        es: '¿Qué grupo nominal le da más información al lector?',
      },
      options: [
        { id: 'a', text: 'un beau gâteau' },
        { id: 'b', text: 'un très très beau gâteau' },
        { id: 'c', text: 'un gâteau tiède qui sent la vanille' },
        { id: 'd', text: 'un gâteau bien' },
      ],
      answer: 'c',
      hint: {
        fr: 'Lequel te fait voir, sentir ou toucher le gâteau ?',
        es: '¿Cuál te hace ver, oler o tocar el pastel?',
      },
      explanation: {
        fr: '« Tiède » et « qui sent la vanille » parlent au toucher et à l’odorat. « Beau » et « bien » disent seulement qu’on aime le gâteau, même répétés.',
        es: '« Tiède » (tibio) y « qui sent la vanille » (que huele a vainilla) hablan al tacto y al olfato. « Beau » y « bien » solo dicen que el pastel gusta, aunque se repitan.',
      },
    },
    {
      id: 'il-y-a',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis le verbe le plus précis pour chaque trou.',
        es: 'Elige el verbo más preciso para cada espacio.',
      },
      text: 'Au milieu de la cour, un vieux manguier {1}. Sous ses branches, des poules {2} dans la poussière.',
      gaps: [
        { id: '1', options: ['est', 'se dresse', 'est là'], answer: 1 },
        {
          id: '2',
          options: ['picorent', 'sont', 'font des choses'],
          answer: 0,
        },
      ],
      hint: {
        fr: 'Que fait un grand arbre ? Que font des poules qui cherchent à manger ?',
        es: '¿Qué hace un árbol grande? ¿Qué hacen unas gallinas que buscan comida?',
      },
      explanation: {
        fr: '« Se dresse » montre un arbre haut et droit. « Picorent » montre les poules qui donnent des coups de bec. « Est » et « sont » sont corrects, mais ne montrent rien.',
        es: '« Se dresse » (se alza) muestra un árbol alto y recto. « Picorent » (picotean) muestra a las gallinas dando picotazos. « Est » y « sont » son correctos, pero no muestran nada.',
      },
    },
    {
      id: 'pronom-repetition',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Réécris la deuxième phrase avec un pronom pour ne pas répéter « Awa » : « Awa a ouvert la fenêtre. Awa a regardé la pluie. »',
        es: 'Reescribe la segunda frase con un pronombre para no repetir « Awa »: « Awa a ouvert la fenêtre. Awa a regardé la pluie. »',
      },
      answers: ['Elle a regardé la pluie.', 'Elle a regardé la pluie'],
      hint: {
        fr: 'Awa est une fille. Quel pronom sujet la remplace ?',
        es: 'Awa es una niña. ¿Qué pronombre sujeto la reemplaza en francés?',
      },
      explanation: {
        fr: '« Elle » remplace Awa : « Elle a regardé la pluie. » Le lecteur sait de qui on parle, car Awa vient d’être nommée.',
        es: '« Elle » (ella) reemplaza a Awa: « Elle a regardé la pluie. » El lector sabe de quién se habla, porque Awa acaba de ser nombrada.',
      },
    },
    {
      id: 'reprises',
      kind: 'multi',
      prompt: {
        fr: 'Yaw a trouvé un chiot sous la pluie. Pour ne pas répéter « le chiot », quels mots peux-tu employer ?',
        es: 'Yaw encontró un cachorro bajo la lluvia. Para no repetir « le chiot » (el cachorro), ¿qué palabras puedes usar?',
      },
      options: [
        { id: 'a', text: 'il' },
        { id: 'b', text: 'l’animal' },
        { id: 'c', text: 'le petit chien' },
        { id: 'd', text: 'elle' },
        { id: 'e', text: 'le chat' },
        { id: 'f', text: 'leur' },
      ],
      answers: ['a', 'b', 'c'],
      hint: {
        fr: 'Le mot doit désigner le même animal, au masculin singulier.',
        es: 'La palabra debe designar al mismo animal, en masculino singular.',
      },
      explanation: {
        fr: '« Il », « l’animal » et « le petit chien » reprennent le chiot. « Elle » est féminin, « leur » est pluriel, et « le chat » est un autre animal.',
        es: '« Il », « l’animal » y « le petit chien » retoman al cachorro. « Elle » es femenino, « leur » es plural y « le chat » (el gato) es otro animal.',
      },
    },
    {
      id: 'connecteurs',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque connecteur selon ce qu’il exprime.',
        es: 'Clasifica cada conector según lo que expresa.',
      },
      categories: [
        { id: 'temps', label: { fr: 'Le temps', es: 'El tiempo' } },
        {
          id: 'opposition',
          label: { fr: 'L’opposition', es: 'La oposición' },
        },
        { id: 'cause', label: { fr: 'La cause', es: 'La causa' } },
      ],
      items: [
        { id: 'dabord', text: 'd’abord', category: 'temps' },
        { id: 'lendemain', text: 'le lendemain', category: 'temps' },
        { id: 'soudain', text: 'soudain', category: 'temps' },
        { id: 'mais', text: 'mais', category: 'opposition' },
        { id: 'pourtant', text: 'pourtant', category: 'opposition' },
        { id: 'car', text: 'car', category: 'cause' },
        { id: 'parce-que', text: 'parce que', category: 'cause' },
      ],
      hint: {
        fr: 'Pour chaque mot, demande-toi : dit-il quand, oppose-t-il deux idées, ou donne-t-il une raison ?',
        es: 'Para cada palabra, pregúntate: ¿dice cuándo, opone dos ideas o da una razón?',
      },
      explanation: {
        fr: '« D’abord », « le lendemain » et « soudain » situent dans le temps. « Mais » et « pourtant » opposent deux idées. « Car » et « parce que » donnent une cause.',
        es: '« D’abord », « le lendemain » y « soudain » sitúan en el tiempo. « Mais » y « pourtant » oponen dos ideas. « Car » y « parce que » dan una causa.',
      },
    },
    {
      id: 'dialogue-incise',
      kind: 'cloze',
      prompt: {
        fr: 'Complète la ponctuation et les incises de ce dialogue.',
        es: 'Completa la puntuación y los incisos de este diálogo.',
      },
      text: '« Où vas-tu ? {1} sa mère. {2} Au terrain de football, {3} Malik. »',
      gaps: [
        {
          id: '1',
          options: ['elle a demandé', 'a demandé', 'demandé'],
          answer: 1,
        },
        { id: '2', options: ['«', '.', '—'], answer: 2 },
        {
          id: '3',
          options: ['il a répondu', 'a répondu', 'répondu'],
          answer: 1,
        },
      ],
      hint: {
        fr: 'Dans une incise, le sujet vient juste après le verbe, une seule fois.',
        es: 'En un inciso, el sujeto va justo después del verbo, una sola vez.',
      },
      explanation: {
        fr: '« A demandé sa mère » et « a répondu Malik » : le sujet suit le verbe, sans « elle » ni « il » en plus. Le tiret annonce que Malik prend la parole.',
        es: '« A demandé sa mère » y « a répondu Malik »: el sujeto sigue al verbo, sin « elle » ni « il » de más. La raya anuncia que Malik toma la palabra.',
      },
    },
    {
      id: 'paragraphe',
      kind: 'truefalse',
      prompt: {
        fr: 'On commence un nouveau paragraphe quand l’histoire passe à un autre moment ou à un autre lieu.',
        es: 'Se empieza un nuevo párrafo cuando la historia pasa a otro momento o a otro lugar.',
      },
      answer: true,
      hint: {
        fr: 'Pense à la version améliorée de l’histoire de Noa : où commence chaque paragraphe ?',
        es: 'Piensa en la versión mejorada de la historia de Noa: ¿dónde empieza cada párrafo?',
      },
      explanation: {
        fr: 'Vrai. Un nouveau paragraphe signale au lecteur que quelque chose change : le moment, le lieu, ou le début d’un dialogue.',
        es: 'Verdadero. Un nuevo párrafo le indica al lector que algo cambia: el momento, el lugar o el comienzo de un diálogo.',
      },
    },
    {
      id: 'brouillon-kofi',
      kind: 'choice',
      prompt: {
        fr: 'Kofi a écrit : « Le match a commencé. Le match était dur. Kofi a marqué un but. Après Kofi a sauté de joie. » Quelle version améliorée choisis-tu ?',
        es: 'Kofi escribió: « Le match a commencé. Le match était dur. Kofi a marqué un but. Après Kofi a sauté de joie. » ¿Qué versión mejorada eliges?',
      },
      options: [
        {
          id: 'a',
          text: 'Le match a commencé. Le match était très très dur. Kofi a marqué un but. Après Kofi a sauté de joie.',
        },
        {
          id: 'b',
          text: 'Il a commencé. Il était dur. Il a marqué un but. Il a sauté de joie.',
        },
        {
          id: 'c',
          text: 'Le match a commencé. La partie était difficile. Pourtant, Kofi a marqué un but, puis il a bondi de joie.',
        },
        {
          id: 'd',
          text: 'Le match a commencé et le match était dur et Kofi a marqué un but et après il a sauté de joie.',
        },
      ],
      answer: 'c',
      hint: {
        fr: 'Cherche la version sans répétition, où l’on comprend toujours qui fait quoi.',
        es: 'Busca la versión sin repeticiones en la que siempre se entiende quién hace qué.',
      },
      explanation: {
        fr: 'La bonne version emploie un synonyme (« la partie »), un pronom clair, deux connecteurs et un verbe précis. Avec seulement des « il », on ne sait plus si c’est le match ou Kofi qui marque.',
        es: 'La versión correcta usa un sinónimo (« la partie »), un pronombre claro, dos conectores y un verbo preciso. Con solo « il », ya no se sabe si es el partido o Kofi quien anota.',
      },
    },
    {
      id: 'brouillon-ines',
      kind: 'multi',
      prompt: {
        fr: 'Inès a écrit : « Il y avait un gros orage. Inès avait peur. Après Inès a fermé les volets. » Quelles corrections améliorent son texte ?',
        es: 'Inès escribió: « Il y avait un gros orage. Inès avait peur. Après Inès a fermé les volets. » ¿Qué correcciones mejoran su texto?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Écrire « L’orage grondait au-dessus du toit » au lieu de « Il y avait un gros orage ».',
            es: 'Escribir « L’orage grondait au-dessus du toit » (La tormenta rugía sobre el techo) en lugar de « Il y avait un gros orage ».',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Remplacer le deuxième « Inès » par « elle ».',
            es: 'Reemplazar el segundo « Inès » por « elle ».',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Remplacer « Après » par « Alors ».',
            es: 'Reemplazar « Après » por « Alors » (entonces).',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Ajouter « très très » devant « peur ».',
            es: 'Añadir « très très » (muy muy) antes de « peur ».',
          },
        },
        {
          id: 'e',
          text: {
            fr: 'Faire une seule phrase avec des « et ».',
            es: 'Hacer una sola frase con muchos « et » (y).',
          },
        },
      ],
      answers: ['a', 'b', 'c'],
      hint: {
        fr: 'Reprends la grille : verbes précis, répétitions, connecteurs.',
        es: 'Retoma la lista: verbos precisos, repeticiones, conectores.',
      },
      explanation: {
        fr: '« Grondait » est un verbe précis, « elle » évite la répétition, et « alors » relie la peur au geste d’Inès. « Très très » et les « et » en chaîne alourdissent le texte.',
        es: '« Grondait » es un verbo preciso, « elle » evita la repetición y « alors » une el miedo con lo que hace Inès. « Très très » y la cadena de « et » hacen el texto más pesado.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-relecture',
      kind: 'choice',
      prompt: {
        fr: 'Ton brouillon est fini. Que fais-tu ensuite ?',
        es: 'Tu borrador está terminado. ¿Qué haces después?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Je le recopie tout de suite au propre.',
            es: 'Lo paso en limpio enseguida.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Je corrige seulement l’orthographe.',
            es: 'Corrijo solo la ortografía.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Je le relis plusieurs fois avec la grille, une question à la fois.',
            es: 'Lo releo varias veces con la lista, una pregunta a la vez.',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Je le jette et je recommence.',
            es: 'Lo tiro y vuelvo a empezar.',
          },
        },
      ],
      answer: 'c',
      explanation: {
        fr: 'Après le brouillon vient la relecture avec la grille : le sens d’abord, l’orthographe à la fin. Ensuite seulement, on recopie.',
        es: 'Después del borrador viene la relectura con la lista: primero el sentido, al final la ortografía. Solo después se pasa en limpio.',
      },
    },
    {
      id: 'quiz-verbe',
      kind: 'choice',
      prompt: {
        fr: 'Quel verbe est le plus précis ? « Toute la nuit, le vent ___ les volets. »',
        es: '¿Qué verbo es el más preciso? « Toute la nuit, le vent ___ les volets. » (Toda la noche, el viento ___ las persianas.)',
      },
      options: [
        { id: 'a', text: 'faisait bouger' },
        { id: 'b', text: 'secouait' },
        { id: 'c', text: 'mettait' },
        { id: 'd', text: 'avait' },
      ],
      answer: 'b',
      explanation: {
        fr: '« Secouait » dit en un mot que le vent agitait fort les volets. « Faisait bouger » est plus vague. « Mettait » et « avait » n’ont pas de sens ici.',
        es: '« Secouait » (sacudía) dice en una palabra que el viento agitaba fuerte las persianas. « Faisait bouger » (hacía mover) es más vago. « Mettait » y « avait » no tienen sentido aquí.',
      },
    },
    {
      id: 'quiz-adjectif',
      kind: 'truefalse',
      prompt: {
        fr: 'Dans « une soupe brûlante », l’adjectif apporte une information utile au lecteur.',
        es: 'En « une soupe brûlante » (una sopa hirviendo), el adjetivo le da al lector una información útil.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai. « Brûlante » dit quelque chose qu’on peut sentir : la soupe est très chaude, il faut attendre avant de la boire.',
        es: 'Verdadero. « Brûlante » dice algo que se puede sentir: la sopa está muy caliente, hay que esperar antes de tomarla.',
      },
    },
    {
      id: 'quiz-pronom',
      kind: 'cloze',
      prompt: {
        fr: 'Complète sans répéter « Aïcha » ni « sa clé ».',
        es: 'Completa sin repetir « Aïcha » ni « sa clé » (su llave).',
      },
      text: 'Aïcha a perdu sa clé. {1} {2} cherche partout.',
      gaps: [
        { id: '1', options: ['Il', 'Elle', 'Ils'], answer: 1 },
        { id: '2', options: ['lui', 'la', 'leur'], answer: 1 },
      ],
      explanation: {
        fr: '« Elle » remplace Aïcha, sujet du verbe. « La » remplace « sa clé », complément du verbe : « Elle la cherche partout. »',
        es: '« Elle » reemplaza a Aïcha, sujeto del verbo. « La » reemplaza a « sa clé », complemento del verbo: « Elle la cherche partout. » (La busca por todas partes.)',
      },
    },
    {
      id: 'quiz-connecteur',
      kind: 'choice',
      prompt: {
        fr: 'Quel connecteur convient ? « Il pleuvait très fort. ___, le match a continué. »',
        es: '¿Qué conector queda bien? « Il pleuvait très fort. ___, le match a continué. » (Llovía muy fuerte. ___, el partido siguió.)',
      },
      options: [
        { id: 'a', text: 'Donc' },
        { id: 'b', text: 'Car' },
        { id: 'c', text: 'D’abord' },
        { id: 'd', text: 'Pourtant' },
      ],
      answer: 'd',
      explanation: {
        fr: 'On s’attend à ce que la pluie arrête le match, mais il continue : c’est une opposition. « Pourtant » l’exprime.',
        es: 'Se espera que la lluvia detenga el partido, pero sigue: es una oposición. « Pourtant » (sin embargo) la expresa.',
      },
    },
    {
      id: 'quiz-dialogue',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque signe du dialogue à son rôle.',
        es: 'Une cada signo del diálogo con su función.',
      },
      pairs: [
        {
          id: 'ouvre',
          left: '«',
          right: { fr: 'ouvre le dialogue', es: 'abre el diálogo' },
        },
        {
          id: 'tiret',
          left: '—',
          right: {
            fr: 'montre qu’un autre personnage parle',
            es: 'muestra que habla otro personaje',
          },
        },
        {
          id: 'ferme',
          left: '»',
          right: { fr: 'ferme le dialogue', es: 'cierra el diálogo' },
        },
        {
          id: 'incise',
          left: 'a répondu Noa',
          right: {
            fr: 'une incise qui dit qui parle',
            es: 'un inciso que dice quién habla',
          },
        },
      ],
      explanation: {
        fr: 'Les guillemets encadrent tout le dialogue, le tiret marque chaque nouvelle réplique, et l’incise nomme celui qui parle.',
        es: 'Las comillas encierran todo el diálogo, la raya marca cada nueva intervención y el inciso nombra a quien habla.',
      },
    },
    {
      id: 'quiz-paragraphe',
      kind: 'choice',
      prompt: {
        fr: 'Dans quel cas commences-tu un nouveau paragraphe ?',
        es: '¿En qué caso empiezas un nuevo párrafo?',
      },
      options: [
        {
          id: 'a',
          text: { fr: 'Après chaque phrase.', es: 'Después de cada frase.' },
        },
        {
          id: 'b',
          text: {
            fr: 'Le récit passe au lendemain, dans un autre lieu.',
            es: 'El relato pasa al día siguiente, en otro lugar.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Quand une phrase est longue.',
            es: 'Cuando una frase es larga.',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Seulement à la fin du texte.',
            es: 'Solo al final del texto.',
          },
        },
      ],
      answer: 'b',
      explanation: {
        fr: 'Un changement de moment et de lieu ouvre un nouveau paragraphe. Couper après chaque phrase ou selon la longueur ne guide pas le lecteur.',
        es: 'Un cambio de momento y de lugar abre un nuevo párrafo. Cortar después de cada frase o según la longitud no guía al lector.',
      },
    },
  ],
  flashcards: [
    {
      id: 'etapes',
      front: {
        fr: 'Quelles sont les étapes de l’écriture ?',
        es: '¿Cuáles son las etapas de la escritura?',
      },
      back: {
        fr: 'Préparer un plan, écrire un brouillon, relire avec une grille, améliorer et recopier.',
        es: 'Preparar un plan, escribir un borrador, releer con una lista, mejorar y pasar en limpio.',
      },
    },
    {
      id: 'brouillon',
      front: {
        fr: 'Pourquoi sauter une ligne sur deux dans un brouillon ?',
        es: '¿Por qué dejar una línea en blanco de cada dos en un borrador?',
      },
      back: {
        fr: 'Pour avoir la place de corriger.',
        es: 'Para tener espacio para corregir.',
      },
    },
    {
      id: 'verbe-dire',
      front: {
        fr: 'Donne deux verbes plus précis que « dire ».',
        es: 'Da dos verbos más precisos que « dire » (decir).',
      },
      back: 'murmurer, répondre, s’écrier, supplier…',
    },
    {
      id: 'repetition',
      front: {
        fr: 'Comment éviter de répéter un nom ?',
        es: '¿Cómo evitar repetir un sustantivo?',
      },
      back: {
        fr: 'Avec un pronom (il, elle, le, lui) ou un autre groupe nominal (l’animal, la fillette).',
        es: 'Con un pronombre (*il, elle, le, lui*) u otro grupo nominal (*l’animal, la fillette*).',
      },
    },
    {
      id: 'tiret',
      front: {
        fr: 'À quoi sert le tiret dans un dialogue ?',
        es: '¿Para qué sirve la raya en un diálogo?',
      },
      back: {
        fr: 'À montrer qu’un autre personnage prend la parole.',
        es: 'Para mostrar que otro personaje toma la palabra.',
      },
    },
    {
      id: 'paragraphe',
      front: {
        fr: 'Quand change-t-on de paragraphe ?',
        es: '¿Cuándo se cambia de párrafo?',
      },
      back: {
        fr: 'Quand on change de moment ou de lieu, ou quand un dialogue commence.',
        es: 'Cuando cambia el momento o el lugar, o cuando empieza un diálogo.',
      },
    },
  ],
}
