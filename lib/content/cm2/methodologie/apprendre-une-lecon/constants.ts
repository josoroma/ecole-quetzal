import type { Lesson } from '@/lib/content/schema'

export const CM2_METHODOLOGIE_APPRENDRE_UNE_LECON: Lesson = {
  slug: 'apprendre-une-lecon',
  title: {
    fr: 'Apprendre une leçon, un poème, une table',
    es: 'Aprender una lección, un poema, una tabla',
  },
  summary: {
    fr: 'Tu vas lire en te posant des questions, redire cahier fermé, écrire une fiche de mémoire, puis adapter la méthode à un poème, une table ou une liste de mots.',
    es: 'Vas a leer haciéndote preguntas, decir la lección con el cuaderno cerrado, escribir una ficha de memoria y adaptar el método a un poema, una tabla o una lista de palabras.',
  },
  minutes: 40,
  objectives: [
    {
      fr: 'Je sais lire une leçon en me posant des questions.',
      es: 'Sé leer una lección haciéndome preguntas.',
    },
    {
      fr: 'Je sais fermer le cahier et redire la leçon avec mes mots.',
      es: 'Sé cerrar el cuaderno y decir la lección con mis palabras.',
    },
    {
      fr: 'Je sais écrire une fiche de mémoire, puis la corriger.',
      es: 'Sé escribir una ficha de memoria y luego corregirla.',
    },
    {
      fr: 'Je sais revenir sur une leçon les jours suivants.',
      es: 'Sé volver a una lección los días siguientes.',
    },
    {
      fr: 'Je sais adapter ma méthode à un poème, une table, une liste de mots ou une définition.',
      es: 'Sé adaptar mi método a un poema, una tabla, una lista de palabras o una definición.',
    },
  ],
  programme: ['cycle3-2023'],
  sections: [
    {
      id: 'lire-avec-des-questions',
      title: {
        fr: 'Lire en te posant des questions',
        es: 'Leer haciéndote preguntas',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Kofi lit sa leçon de sciences. Ses yeux suivent les lignes, mais il pense au match de ce soir. Arrivé en bas de la page, il ne sait pas ce qu’il vient de lire.\n\nLire **activement**, c’est lire avec une question en tête. Avant de commencer, regarde le titre et demande-toi ce que tu sais déjà. Après chaque paragraphe, arrête-toi. De quoi parle-t-il ? Pourquoi est-ce vrai ?',
            es: 'Kofi lee su lección de ciencias. Sus ojos siguen las líneas, pero él piensa en el partido de esta noche. Al llegar al final de la página no sabe qué acaba de leer.\n\nLeer **activamente** es leer con una pregunta en la cabeza. Antes de empezar, mira el título y pregúntate qué sabes ya. Después de cada párrafo, detente. ¿De qué habla? ¿Por qué es cierto?',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Lire un paragraphe avec des questions',
            es: 'Leer un párrafo con preguntas',
          },
          steps: [
            {
              text: {
                fr: 'Lis le titre : « Les états de l’eau ». Cherche ce que tu sais déjà : la glace, la pluie, la vapeur au-dessus d’une casserole.',
                es: 'Lee el título: « Los estados del agua ». Busca lo que ya sabes: el hielo, la lluvia, el vapor sobre una olla.',
              },
            },
            {
              text: {
                fr: 'Lis le paragraphe : « L’eau existe sous trois états : solide, liquide et gazeux. Quand on chauffe de la glace, elle fond et devient liquide. »',
                es: 'Lee el párrafo: « El agua existe en tres estados: sólido, líquido y gaseoso. Cuando se calienta el hielo, se derrite y se vuelve líquido. »',
              },
            },
            {
              text: {
                fr: 'Arrête-toi et pose une question : quels sont les trois états ? Réponds **sans regarder**.',
                es: 'Detente y hazte una pregunta: ¿cuáles son los tres estados? Responde **sin mirar**.',
              },
            },
            {
              text: {
                fr: 'Pose un « pourquoi » : pourquoi la glace fond-elle ? Parce qu’on la chauffe. Passe au paragraphe suivant.',
                es: 'Hazte un « por qué »: ¿por qué se derrite el hielo? Porque se calienta. Pasa al párrafo siguiente.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Ce que vaut le « pourquoi ? »',
            es: 'Lo que vale el « ¿por qué? »',
          },
          body: {
            fr: 'En 2013, John Dunlosky et quatre autres chercheurs ont classé dix techniques d’étude. Se demander « pourquoi ? » et s’expliquer ce qu’on lit y ont une utilité moyenne. Relire et surligner y ont une utilité faible.',
            es: 'En 2013, John Dunlosky y otros cuatro investigadores clasificaron diez técnicas de estudio. Preguntarse « ¿por qué? » y explicarse lo que uno lee tienen ahí una utilidad media. Releer y resaltar tienen una utilidad baja.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-lecture-active',
            kind: 'choice',
            prompt: {
              fr: 'Laquelle de ces lectures est active ?',
              es: '¿Cuál de estas lecturas es activa?',
            },
            options: [
              {
                id: 'arret',
                text: {
                  fr: 'Je m’arrête après chaque paragraphe et je me demande de quoi il parle.',
                  es: 'Me detengo después de cada párrafo y me pregunto de qué habla.',
                },
              },
              {
                id: 'traite',
                text: {
                  fr: 'Je lis toute la page d’une traite en pensant à autre chose.',
                  es: 'Leo toda la página de un tirón pensando en otra cosa.',
                },
              },
              {
                id: 'vite',
                text: {
                  fr: 'Je lis le plus vite possible pour avoir fini.',
                  es: 'Leo lo más rápido posible para terminar.',
                },
              },
              {
                id: 'images',
                text: {
                  fr: 'Je regarde les images sans lire le texte.',
                  es: 'Miro las imágenes sin leer el texto.',
                },
              },
            ],
            answer: 'arret',
            hint: {
              fr: 'Cherche la lecture où tu te poses une question.',
              es: 'Busca la lectura en la que te haces una pregunta.',
            },
            explanation: {
              fr: 'S’arrêter et se demander de quoi parle le paragraphe, c’est lire avec une question en tête. Dans les autres cas, les yeux avancent sans que tu vérifies ce que tu retiens.',
              es: 'Detenerse y preguntarse de qué habla el párrafo es leer con una pregunta en la cabeza. En los otros casos, los ojos avanzan sin que compruebes lo que retienes.',
            },
          },
        },
      ],
    },
    {
      id: 'redire-et-expliquer',
      title: {
        fr: 'Fermer le cahier et redire avec tes mots',
        es: 'Cerrar el cuaderno y decirlo con tus palabras',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une fois la leçon lue, ferme le cahier et redis-la à voix haute, avec tes mots à toi. Ce que tu arrives à dire, tu le sais. Là où tu t’arrêtes, tu as trouvé ce qu’il reste à apprendre.\n\nTu peux aussi expliquer la leçon à quelqu’un : un parent, une petite sœur, un ami au téléphone. S’il n’y a personne, une peluche écoute très bien.',
            es: 'Cuando ya leíste la lección, cierra el cuaderno y dila en voz alta, con tus propias palabras. Lo que logras decir, ya lo sabes. Donde te detienes, encontraste lo que falta aprender.\n\nTambién puedes explicarle la lección a alguien: a tu mamá o tu papá, a una hermanita, a un amigo por teléfono. Si no hay nadie, un peluche escucha muy bien.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Redire une leçon en trois temps',
            es: 'Decir una lección en tres tiempos',
          },
          steps: [
            {
              text: {
                fr: 'Ferme le cahier. Dis le titre de la leçon, puis tout ce dont tu te souviens.',
                es: 'Cierra el cuaderno. Di el título de la lección y luego todo lo que recuerdas.',
              },
            },
            {
              text: {
                fr: 'Rouvre le cahier. Qu’as-tu oublié ? Qu’as-tu dit de travers ? Marque ces endroits au crayon.',
                es: 'Vuelve a abrir el cuaderno. ¿Qué olvidaste? ¿Qué dijiste mal? Marca esos lugares con lápiz.',
              },
            },
            {
              text: {
                fr: 'Referme et redis les endroits marqués. Puis explique toute la leçon à quelqu’un, sans le cahier.',
                es: 'Cierra otra vez y di los lugares marcados. Luego explícale toda la lección a alguien, sin el cuaderno.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Pourquoi fermer le cahier',
            es: 'Por qué cerrar el cuaderno',
          },
          body: {
            fr: 'En 2006, les chercheurs Henry Roediger et Jeffrey Karpicke ont comparé des étudiants qui relisaient un texte et des étudiants qui essayaient de s’en souvenir sans le regarder. Une semaine plus tard, le second groupe en savait plus.',
            es: 'En 2006, los investigadores Henry Roediger y Jeffrey Karpicke compararon a unos estudiantes que releían un texto con otros que trataban de recordarlo sin mirarlo. Una semana después, el segundo grupo sabía más.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: '« Je l’ai lue, donc je la sais »',
            es: '« Ya la leí, entonces me la sé »',
          },
          body: {
            fr: 'Avoir lu une leçon et savoir la redire sont deux étapes. Si tu bloques cahier fermé, la leçon n’est pas encore sue, et tu viens de trouver quoi retravailler.',
            es: 'Haber leído una lección y saber decirla son dos etapas. Si te trabas con el cuaderno cerrado, todavía no te sabes la lección, y acabas de encontrar qué volver a trabajar.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-mateo-bloque',
            kind: 'choice',
            prompt: {
              fr: 'Mateo redit sa leçon d’histoire cahier fermé. Il bloque sur une date. Que fait-il ?',
              es: 'Mateo dice su lección de historia con el cuaderno cerrado. Se traba en una fecha. ¿Qué hace?',
            },
            options: [
              {
                id: 'verifier',
                text: {
                  fr: 'Il rouvre le cahier, vérifie la date, referme et la redit.',
                  es: 'Vuelve a abrir el cuaderno, comprueba la fecha, lo cierra y la dice otra vez.',
                },
              },
              {
                id: 'abandon',
                text: {
                  fr: 'Il arrête : il se dit qu’il ne la saura jamais.',
                  es: 'Se detiene: piensa que nunca se la va a saber.',
                },
              },
              {
                id: 'relire',
                text: {
                  fr: 'Il relit toute la leçon trois fois.',
                  es: 'Relee toda la lección tres veces.',
                },
              },
              {
                id: 'sauter',
                text: {
                  fr: 'Il saute la date en espérant qu’on ne la demandera pas.',
                  es: 'Se salta la fecha con la esperanza de que no la pregunten.',
                },
              },
            ],
            answer: 'verifier',
            hint: {
              fr: 'Il a trouvé un endroit précis à retravailler. Que faire de cet endroit ?',
              es: 'Encontró un lugar preciso que trabajar. ¿Qué hacer con ese lugar?',
            },
            explanation: {
              fr: 'Le blocage montre ce qui manque. Mateo vérifie la date, puis la redit cahier fermé. Relire toute la leçon reprendrait aussi ce qu’il sait déjà.',
              es: 'Trabarse muestra lo que falta. Mateo comprueba la fecha y luego la dice con el cuaderno cerrado. Releer toda la lección repetiría también lo que ya sabe.',
            },
          },
        },
      ],
    },
    {
      id: 'fiche-ou-schema',
      title: {
        fr: 'Écrire une fiche ou un schéma de mémoire',
        es: 'Escribir una ficha o un esquema de memoria',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une **fiche** est une petite feuille qui garde le plus important d’une leçon : le titre, quelques **mots-clés**, un exemple. Un **schéma** dit la même chose avec un dessin et des flèches.\n\nRecopier la leçon en plus petit t’aide peu, car la leçon reste sous tes yeux. Écris d’abord ta fiche cahier fermé. Rouvre ensuite le cahier et corrige-la d’une autre couleur.',
            es: 'Una **ficha** es una hoja pequeña que guarda lo más importante de una lección: el título, algunas **palabras clave**, un ejemplo. Un **esquema** dice lo mismo con un dibujo y flechas.\n\nCopiar la lección en más pequeño te ayuda poco, porque la lección sigue delante de tus ojos. Escribe primero tu ficha con el cuaderno cerrado. Luego vuelve a abrir el cuaderno y corrígela con otro color.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'La fiche de Valeria en quatre gestes',
            es: 'La ficha de Valeria en cuatro gestos',
          },
          steps: [
            {
              text: {
                fr: 'Cahier fermé, Valeria écrit le titre et les mots-clés dont elle se souvient.',
                es: 'Con el cuaderno cerrado, Valeria escribe el título y las palabras clave que recuerda.',
              },
            },
            {
              text: {
                fr: 'Elle ajoute un exemple à elle et un petit dessin avec des flèches.',
                es: 'Añade un ejemplo suyo y un dibujito con flechas.',
              },
            },
            {
              text: {
                fr: 'Elle rouvre le cahier et corrige en vert ce qui manque ou ce qui est faux.',
                es: 'Vuelve a abrir el cuaderno y corrige con verde lo que falta o lo que está mal.',
              },
            },
            {
              text: {
                fr: 'Le lendemain, elle cache sa fiche et essaie de la redire. La fiche lui sert de corrigé.',
                es: 'Al día siguiente tapa su ficha y trata de decirla. La ficha le sirve para comprobar.',
              },
            },
          ],
        },
        {
          kind: 'visual',
          title: {
            fr: 'La fiche de Valeria sur les états de l’eau',
            es: 'La ficha de Valeria sobre los estados del agua',
          },
          visual: {
            kind: 'table',
            rows: [
              [
                { fr: 'Titre', es: 'Título' },
                { fr: 'Les états de l’eau', es: 'Los estados del agua' },
              ],
              [
                { fr: 'Mots-clés', es: 'Palabras clave' },
                {
                  fr: 'solide, liquide, gazeux',
                  es: 'sólido, líquido, gaseoso',
                },
              ],
              [
                { fr: 'Exemple', es: 'Ejemplo' },
                {
                  fr: 'Un glaçon fond dans mon verre : solide → liquide',
                  es: 'Un cubo de hielo se derrite en mi vaso: sólido → líquido',
                },
              ],
              [
                { fr: 'Dessin', es: 'Dibujo' },
                {
                  fr: 'glaçon → goutte → vapeur',
                  es: 'hielo → gota → vapor',
                },
              ],
            ],
          },
          caption: {
            fr: 'Quatre lignes : la fiche tient sur une demi-page et se relit en une minute.',
            es: 'Cuatro líneas: la ficha cabe en media página y se lee en un minuto.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Des mots et un dessin ensemble',
            es: 'Palabras y un dibujo juntos',
          },
          body: {
            fr: 'Le psychologue américain Richard Mayer a étudié les leçons qui mêlent texte et images. Deux de ses principes servent pour ta fiche. Ajoute à tes mots un dessin qui explique. Écris chaque mot tout près de la partie du dessin qu’il décrit.',
            es: 'El psicólogo estadounidense Richard Mayer estudió las lecciones que combinan texto e imágenes. Dos de sus principios sirven para tu ficha. Añade a tus palabras un dibujo que explique. Escribe cada palabra muy cerca de la parte del dibujo que describe.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-quelle-fiche',
            kind: 'choice',
            prompt: {
              fr: 'Quelle fiche aidera le plus Valeria ?',
              es: '¿Qué ficha le ayudará más a Valeria?',
            },
            options: [
              {
                id: 'memoire',
                text: {
                  fr: 'Une fiche écrite cahier fermé, puis corrigée avec le cahier',
                  es: 'Una ficha escrita con el cuaderno cerrado y luego corregida con el cuaderno',
                },
              },
              {
                id: 'recopie',
                text: {
                  fr: 'La leçon recopiée en entier, en plus petit',
                  es: 'La lección copiada entera, en más pequeño',
                },
              },
              {
                id: 'decor',
                text: {
                  fr: 'Une fiche très décorée, sans mots-clés',
                  es: 'Una ficha muy decorada, sin palabras clave',
                },
              },
              {
                id: 'frere',
                text: {
                  fr: 'Une fiche écrite par son grand frère',
                  es: 'Una ficha escrita por su hermano mayor',
                },
              },
            ],
            answer: 'memoire',
            hint: {
              fr: 'Dans quel cas Valeria cherche-t-elle la leçon dans sa tête ?',
              es: '¿En qué caso Valeria busca la lección en su cabeza?',
            },
            explanation: {
              fr: 'Écrire la fiche de mémoire est déjà un test, et la correction montre ce qui manquait. Recopier, décorer ou recevoir la fiche d’un autre ne demandent pas de retrouver la leçon.',
              es: 'Escribir la ficha de memoria ya es una prueba, y la corrección muestra lo que faltaba. Copiar, decorar o recibir la ficha de otra persona no piden encontrar la lección.',
            },
          },
        },
      ],
    },
    {
      id: 'y-revenir',
      title: {
        fr: 'Revenir sur la leçon les jours suivants',
        es: 'Volver a la lección los días siguientes',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Ce soir, Awa sait sa leçon. Si elle ne la rouvre plus avant l’évaluation de la semaine prochaine, une partie se sera effacée. Si elle y revient deux ou trois fois, quelques minutes, la leçon tiendra mieux.\n\nÀ chaque retour, elle commence cahier fermé. Elle redit la leçon, puis elle vérifie avec sa fiche. Elle relit un passage seulement s’il ne revient pas.',
            es: 'Esta noche, Awa se sabe su lección. Si no la vuelve a abrir antes de la evaluación de la próxima semana, una parte se habrá borrado. Si vuelve a ella dos o tres veces, unos minutos, la lección durará más.\n\nCada vez que vuelve, empieza con el cuaderno cerrado. Dice la lección y luego comprueba con su ficha. Relee un pasaje solo si no le viene a la mente.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Place tes retours sur la leçon',
            es: 'Coloca tus regresos a la lección',
          },
          lab: { id: 'memory-curve' },
          caption: {
            fr: 'Essaie de garder la courbe haute jusqu’au jour de l’évaluation. Ce modèle est simplifié : il montre l’idée, il ne mesure pas ta mémoire.',
            es: 'Trata de mantener la curva alta hasta el día de la evaluación. Este modelo es simplificado: muestra la idea, no mide tu memoria.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Plusieurs petites fois',
            es: 'Varias veces pequeñas',
          },
          body: {
            fr: 'En 2006, Nicholas Cepeda et quatre autres chercheurs ont rassemblé 317 expériences. Des révisions espacées dans le temps y font retenir plus longtemps que des révisions groupées en une fois.',
            es: 'En 2006, Nicholas Cepeda y otros cuatro investigadores reunieron 317 experimentos. Ahí, los repasos espaciados en el tiempo hacen recordar más tiempo que los repasos agrupados en una sola vez.',
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Trois dates dans la marge',
            es: 'Tres fechas en el margen',
          },
          body: {
            fr: 'À côté du titre de la leçon, écris trois dates : demain, dans trois jours, dans une semaine. Coche chaque date quand tu t’es testé.',
            es: 'Al lado del título de la lección, escribe tres fechas: mañana, dentro de tres días, dentro de una semana. Marca cada fecha cuando te hayas puesto a prueba.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-retours-awa',
            kind: 'choice',
            prompt: {
              fr: 'Awa a appris sa leçon lundi. L’évaluation a lieu le lundi suivant. Quand y revient-elle ?',
              es: 'Awa aprendió su lección el lunes. La evaluación es el lunes siguiente. ¿Cuándo vuelve a ella?',
            },
            options: [
              {
                id: 'espace',
                text: {
                  fr: 'Mardi, jeudi et dimanche, quelques minutes chaque fois',
                  es: 'El martes, el jueves y el domingo, unos minutos cada vez',
                },
              },
              {
                id: 'jamais',
                text: {
                  fr: 'Elle n’y revient pas : elle la savait lundi.',
                  es: 'No vuelve: se la sabía el lunes.',
                },
              },
              {
                id: 'veille',
                text: {
                  fr: 'Dimanche soir seulement, pendant une heure',
                  es: 'Solo el domingo por la noche, durante una hora',
                },
              },
            ],
            answer: 'espace',
            hint: {
              fr: 'Cherche le plan où les retours sont courts et séparés par des jours.',
              es: 'Busca el plan en el que los regresos son cortos y están separados por días.',
            },
            explanation: {
              fr: 'Trois retours courts, espacés d’un à trois jours, aident la leçon à tenir jusqu’au lundi. Sans retour, une partie s’efface. Une heure la veille groupe tout sur un seul moment.',
              es: 'Tres regresos cortos, separados por uno a tres días, ayudan a que la lección dure hasta el lunes. Sin regresos, una parte se borra. Una hora la víspera agrupa todo en un solo momento.',
            },
          },
        },
      ],
    },
    {
      id: 'apprendre-un-poeme',
      title: { fr: 'Apprendre un poème', es: 'Aprender un poema' },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un poème se sait au mot près. Tu l’apprends mieux si tu commences par le comprendre : qui parle, ce qui se passe, les mots que tu ne connais pas. Ensuite, avance par petits morceaux et récite sans regarder.',
            es: 'Un poema se sabe palabra por palabra. Lo aprendes mejor si empiezas por entenderlo: quién habla, qué pasa, las palabras que no conoces. Después avanza por trozos pequeños y recita sin mirar.',
          },
        },
        {
          kind: 'reading',
          language: 'fr',
          title: 'Le Corbeau et le Renard (début)',
          credit: {
            fr: 'Jean de La Fontaine, Fables, 1668',
            es: 'Jean de La Fontaine, Fábulas, 1668',
          },
          paragraphs: [
            'Maître Corbeau, sur un arbre perché,',
            'Tenait en son bec un fromage.',
            'Maître Renard, par l’odeur alléché,',
            'Lui tint à peu près ce langage :',
          ],
          glossary: [
            {
              word: 'perché',
              meaning: {
                fr: 'posé en hauteur, sur une branche',
                es: 'posado en lo alto, sobre una rama',
              },
            },
            {
              word: 'alléché',
              meaning: {
                fr: 'attiré par une bonne odeur',
                es: 'atraído por un buen olor',
              },
            },
            {
              word: 'lui tint ce langage',
              meaning: {
                fr: 'lui dit ces paroles',
                es: 'le dijo estas palabras',
              },
            },
          ],
        },
        {
          kind: 'steps',
          title: {
            fr: 'Apprendre ces quatre vers',
            es: 'Aprender estos cuatro versos',
          },
          steps: [
            {
              text: {
                fr: 'Lis les quatre vers et raconte-les avec tes mots : un corbeau sur un arbre tient un fromage, un renard attiré par l’odeur lui parle.',
                es: 'Lee los cuatro versos y cuéntalos con tus palabras: un cuervo en un árbol sostiene un queso, y un zorro atraído por el olor le habla.',
              },
            },
            {
              text: {
                fr: 'Apprends les deux premiers vers : lis-les, cache-les, récite-les.',
                es: 'Aprende los dos primeros versos: léelos, tápalos, recítalos.',
              },
            },
            {
              text: {
                fr: 'Fais la même chose avec les deux suivants.',
                es: 'Haz lo mismo con los dos siguientes.',
              },
            },
            {
              text: {
                fr: 'Récite les quatre à la suite. Les **rimes** t’aident : « perché » appelle « alléché », « fromage » appelle « langage ».',
                es: 'Recita los cuatro seguidos. Las **rimas** te ayudan: « perché » llama a « alléché », « fromage » llama a « langage ».',
              },
            },
            {
              text: {
                fr: 'Demain, récite d’abord sans regarder. Ajoute ensuite les vers suivants.',
                es: 'Mañana, recita primero sin mirar. Después añade los versos siguientes.',
              },
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-rime-fromage',
            kind: 'input',
            mode: 'text',
            prompt: {
              fr: 'Dans ces quatre vers, quel mot rime avec « fromage » ?',
              es: 'En estos cuatro versos, ¿qué palabra rima con « fromage »?',
            },
            answers: ['langage'],
            hint: {
              fr: 'Regarde le dernier mot de chaque vers et écoute la fin.',
              es: 'Mira la última palabra de cada verso y escucha el final.',
            },
            explanation: {
              fr: '« fromage » et « langage » se terminent par le même son, -age. Ces deux mots finissent le deuxième et le quatrième vers.',
              es: '« fromage » y « langage » terminan con el mismo sonido, -age. Esas dos palabras cierran el segundo y el cuarto verso.',
            },
          },
        },
      ],
    },
    {
      id: 'table-mots-definition',
      title: {
        fr: 'Adapter la méthode à une table, des mots, une définition',
        es: 'Adaptar el método a una tabla, unas palabras, una definición',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le geste reste le même : cacher, retrouver, vérifier. La façon de te tester change selon ce que tu apprends.',
            es: 'El gesto sigue siendo el mismo: tapar, encontrar, comprobar. La manera de ponerte a prueba cambia según lo que aprendes.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Une façon de te tester pour chaque chose à apprendre',
            es: 'Una manera de ponerte a prueba para cada cosa que aprendes',
          },
          headers: [
            { fr: 'Ce que tu apprends', es: 'Lo que aprendes' },
            { fr: 'Comment te tester', es: 'Cómo ponerte a prueba' },
          ],
          rows: [
            [
              {
                fr: 'Une table de multiplication',
                es: 'Una tabla de multiplicar',
              },
              {
                fr: 'Des cartes « 7 × 8 = ? » tirées dans le désordre',
                es: 'Tarjetas « 7 × 8 = ? » sacadas en desorden',
              },
            ],
            [
              {
                fr: 'Une liste de mots à écrire',
                es: 'Una lista de palabras para escribir',
              },
              {
                fr: 'Regarder le mot, le cacher, l’écrire, comparer lettre par lettre',
                es: 'Mirar la palabra, taparla, escribirla, comparar letra por letra',
              },
            ],
            [
              { fr: 'Une définition', es: 'Una definición' },
              {
                fr: 'La dire avec tes mots, puis donner un exemple',
                es: 'Decirla con tus palabras y luego dar un ejemplo',
              },
            ],
            [
              { fr: 'Un poème', es: 'Un poema' },
              {
                fr: 'Deux vers à la fois, cachés puis récités',
                es: 'Dos versos a la vez, tapados y luego recitados',
              },
            ],
          ],
        },
        {
          kind: 'steps',
          title: {
            fr: 'Apprendre à écrire le mot « longtemps »',
            es: 'Aprender a escribir la palabra « longtemps »',
          },
          steps: [
            {
              text: {
                fr: 'Regarde le mot et dis-le à voix haute : longtemps.',
                es: 'Mira la palabra y dila en voz alta: longtemps (mucho tiempo).',
              },
            },
            {
              text: {
                fr: 'Repère ce qui peut te piéger : le g, le p et le s final ne s’entendent pas. Le mot est fait de « long » et de « temps ».',
                es: 'Ubica lo que puede hacerte caer: la g, la p y la s final no se oyen. La palabra está hecha de « long » y « temps ».',
              },
            },
            {
              text: {
                fr: 'Cache le mot et écris-le de mémoire.',
                es: 'Tapa la palabra y escríbela de memoria.',
              },
            },
            {
              text: {
                fr: 'Découvre le mot et compare lettre par lettre. S’il y a une erreur, repars de la première étape.',
                es: 'Destapa la palabra y compara letra por letra. Si hay un error, vuelve a empezar desde el primer paso.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'La table récitée toujours dans l’ordre',
            es: 'La tabla recitada siempre en orden',
          },
          body: {
            fr: 'Si tu connais la table de 7 seulement en partant de 7 × 1, il te faut tout redire pour trouver 7 × 8. Teste-toi dans le désordre : chaque résultat doit venir seul.',
            es: 'Si te sabes la tabla del 7 solo empezando por 7 × 1, tienes que decirla toda para encontrar 7 × 8. Ponte a prueba en desorden: cada resultado tiene que venir solo.',
          },
        },
        {
          kind: 'callout',
          tone: 'exemple',
          title: {
            fr: 'Une définition avec tes mots',
            es: 'Una definición con tus palabras',
          },
          body: {
            fr: 'La leçon dit : « Le **périmètre** est la longueur du tour d’une figure. » Avec tes mots : « Si je marche tout autour de la cour, la distance que je parcours est son périmètre. » Tu gardes le mot exact, périmètre, et tu ajoutes ton exemple.',
            es: 'La lección dice: « El **perímetro** es la longitud del contorno de una figura. » Con tus palabras: « Si camino alrededor de todo el patio, la distancia que recorro es su perímetro. » Conservas la palabra exacta, perímetro, y añades tu ejemplo.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-table-de-6',
            kind: 'choice',
            prompt: {
              fr: 'Linh apprend la table de 6. Quelle façon de se tester lui sera la plus utile ?',
              es: 'Linh aprende la tabla del 6. ¿Qué manera de ponerse a prueba le será más útil?',
            },
            options: [
              {
                id: 'desordre',
                text: {
                  fr: 'Tirer des cartes « 6 × 7 = ? » dans le désordre',
                  es: 'Sacar tarjetas « 6 × 7 = ? » en desorden',
                },
              },
              {
                id: 'ordre',
                text: {
                  fr: 'Réciter la table dans l’ordre, toujours depuis 6 × 1',
                  es: 'Recitar la tabla en orden, siempre desde 6 × 1',
                },
              },
              {
                id: 'mur',
                text: {
                  fr: 'Relire la table affichée au mur',
                  es: 'Releer la tabla pegada en la pared',
                },
              },
              {
                id: 'recopier',
                text: {
                  fr: 'Recopier la table trois fois',
                  es: 'Copiar la tabla tres veces',
                },
              },
            ],
            answer: 'desordre',
            hint: {
              fr: 'Dans un calcul, 6 × 7 arrive seul, sans le reste de la table.',
              es: 'En un cálculo, 6 × 7 llega solo, sin el resto de la tabla.',
            },
            explanation: {
              fr: 'Les cartes dans le désordre demandent chaque résultat seul, comme dans un vrai calcul. Réciter dans l’ordre, relire ou recopier ne testent pas un résultat isolé.',
              es: 'Las tarjetas en desorden piden cada resultado solo, como en un cálculo de verdad. Recitar en orden, releer o copiar no ponen a prueba un resultado aislado.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Lis avec une question en tête et arrête-toi après chaque paragraphe.',
      es: 'Lee con una pregunta en la cabeza y detente después de cada párrafo.',
    },
    {
      fr: 'Ferme le cahier et **redis la leçon avec tes mots**. Là où tu bloques, tu sais quoi retravailler.',
      es: 'Cierra el cuaderno y **di la lección con tus palabras**. Donde te trabas, sabes qué volver a trabajar.',
    },
    {
      fr: 'Écris ta fiche de mémoire, puis corrige-la avec le cahier.',
      es: 'Escribe tu ficha de memoria y luego corrígela con el cuaderno.',
    },
    {
      fr: 'Reviens sur la leçon quelques minutes : demain, dans trois jours, dans une semaine.',
      es: 'Vuelve a la lección unos minutos: mañana, dentro de tres días, dentro de una semana.',
    },
    {
      fr: 'Pour un poème, une table ou un mot : **cache, retrouve, vérifie**.',
      es: 'Para un poema, una tabla o una palabra: **tapa, encuentra, comprueba**.',
    },
  ],
  terms: [
    {
      term: { fr: 'lire activement', es: 'leer activamente' },
      definition: {
        fr: 'Lire avec une question en tête et s’arrêter pour y répondre.',
        es: 'Leer con una pregunta en la cabeza y detenerse para responderla.',
      },
    },
    {
      term: { fr: 'fiche', es: 'ficha' },
      definition: {
        fr: 'Une petite feuille avec le titre, les mots-clés et un exemple d’une leçon.',
        es: 'Una hoja pequeña con el título, las palabras clave y un ejemplo de una lección.',
      },
    },
    {
      term: { fr: 'schéma', es: 'esquema' },
      definition: {
        fr: 'Un dessin avec des mots et des flèches qui explique une idée.',
        es: 'Un dibujo con palabras y flechas que explica una idea.',
      },
    },
    {
      term: { fr: 'mot-clé', es: 'palabra clave' },
      definition: {
        fr: 'Un mot qui, à lui seul, te rappelle une partie de la leçon.',
        es: 'Una palabra que, ella sola, te recuerda una parte de la lección.',
      },
    },
    {
      term: { fr: 'vers', es: 'vers (verso)' },
      definition: {
        fr: 'Une ligne d’un poème.',
        es: 'Una línea de un poema.',
      },
    },
    {
      term: { fr: 'rime', es: 'rime (rima)' },
      definition: {
        fr: 'Le même son à la fin de deux vers, comme « fromage » et « langage ».',
        es: 'El mismo sonido al final de dos versos, como « fromage » y « langage ».',
      },
    },
  ],
  practice: [
    {
      id: 'lecture-active-ou-non',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque façon de lire dans la bonne boîte.',
        es: 'Coloca cada manera de leer en la caja correcta.',
      },
      categories: [
        { id: 'active', label: { fr: 'Lecture active', es: 'Lectura activa' } },
        {
          id: 'passive',
          label: { fr: 'Lecture passive', es: 'Lectura pasiva' },
        },
      ],
      items: [
        {
          id: 'arret',
          text: {
            fr: 'S’arrêter après un paragraphe pour dire de quoi il parle',
            es: 'Detenerse después de un párrafo para decir de qué habla',
          },
          category: 'active',
        },
        {
          id: 'gouter',
          text: {
            fr: 'Lire la page en pensant au goûter',
            es: 'Leer la página pensando en la merienda',
          },
          category: 'passive',
        },
        {
          id: 'pourquoi',
          text: {
            fr: 'Se demander « pourquoi ? »',
            es: 'Preguntarse « ¿por qué? »',
          },
          category: 'active',
        },
        {
          id: 'yeux',
          text: {
            fr: 'Suivre les lignes des yeux sans jamais s’arrêter',
            es: 'Seguir las líneas con los ojos sin detenerse nunca',
          },
          category: 'passive',
        },
        {
          id: 'titre',
          text: {
            fr: 'Regarder le titre et chercher ce qu’on sait déjà',
            es: 'Mirar el título y buscar lo que uno ya sabe',
          },
          category: 'active',
        },
      ],
      hint: {
        fr: 'Dans une lecture active, tu te poses une question.',
        es: 'En una lectura activa, te haces una pregunta.',
      },
      explanation: {
        fr: 'S’arrêter, se demander « pourquoi ? » et partir du titre sont trois façons de lire avec une question. Dans les deux autres cas, les yeux avancent seuls.',
        es: 'Detenerse, preguntarse « ¿por qué? » y partir del título son tres maneras de leer con una pregunta. En los otros dos casos, los ojos avanzan solos.',
      },
    },
    {
      id: 'recopier-en-petit',
      kind: 'truefalse',
      prompt: {
        fr: 'Recopier toute la leçon en plus petit est la meilleure façon de faire une fiche.',
        es: 'Copiar toda la lección en más pequeño es la mejor manera de hacer una ficha.',
      },
      answer: false,
      hint: {
        fr: 'Quand tu recopies, où est la leçon ?',
        es: 'Cuando copias, ¿dónde está la lección?',
      },
      explanation: {
        fr: 'Faux. Quand tu recopies, la leçon reste sous tes yeux. Une fiche écrite de mémoire, puis corrigée, te fait retrouver la leçon dans ta tête.',
        es: 'Falso. Cuando copias, la lección sigue delante de tus ojos. Una ficha escrita de memoria y luego corregida te hace encontrar la lección en tu cabeza.',
      },
    },
    {
      id: 'ordre-methode',
      kind: 'order',
      prompt: {
        fr: 'Remets la méthode dans l’ordre.',
        es: 'Pon el método en orden.',
      },
      items: [
        {
          id: 'lire',
          text: {
            fr: 'Lire la leçon en me posant des questions',
            es: 'Leer la lección haciéndome preguntas',
          },
        },
        {
          id: 'redire',
          text: {
            fr: 'Fermer le cahier et redire la leçon',
            es: 'Cerrar el cuaderno y decir la lección',
          },
        },
        {
          id: 'verifier',
          text: {
            fr: 'Rouvrir le cahier et vérifier ce qui manquait',
            es: 'Volver a abrir el cuaderno y comprobar lo que faltaba',
          },
        },
        {
          id: 'revenir',
          text: {
            fr: 'Y revenir le lendemain, cahier fermé',
            es: 'Volver al día siguiente, con el cuaderno cerrado',
          },
        },
      ],
      hint: {
        fr: 'On ne peut vérifier qu’après avoir essayé de redire.',
        es: 'Solo se puede comprobar después de haber tratado de decirla.',
      },
      explanation: {
        fr: 'Tu lis, tu redis cahier fermé, tu vérifies, puis tu y reviens le lendemain.',
        es: 'Lees, la dices con el cuaderno cerrado, compruebas y vuelves al día siguiente.',
      },
    },
    {
      id: 'relier-tests',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque chose à apprendre à une bonne façon de te tester.',
        es: 'Une cada cosa que aprendes con una buena manera de ponerte a prueba.',
      },
      pairs: [
        {
          id: 'table',
          left: {
            fr: 'Une table de multiplication',
            es: 'Una tabla de multiplicar',
          },
          right: {
            fr: 'Des cartes tirées dans le désordre',
            es: 'Tarjetas sacadas en desorden',
          },
        },
        {
          id: 'mot',
          left: {
            fr: 'Un mot difficile à écrire',
            es: 'Una palabra difícil de escribir',
          },
          right: {
            fr: 'Le cacher, l’écrire, comparer les lettres',
            es: 'Taparla, escribirla, comparar las letras',
          },
        },
        {
          id: 'poeme',
          left: { fr: 'Un poème', es: 'Un poema' },
          right: {
            fr: 'Réciter deux vers à la fois, texte caché',
            es: 'Recitar dos versos a la vez, con el texto tapado',
          },
        },
        {
          id: 'definition',
          left: { fr: 'Une définition', es: 'Una definición' },
          right: {
            fr: 'La dire avec mes mots et donner un exemple',
            es: 'Decirla con mis palabras y dar un ejemplo',
          },
        },
      ],
      hint: {
        fr: 'Demande-toi ce qu’on te demandera : écrire, réciter, calculer ou expliquer.',
        es: 'Pregúntate qué te van a pedir: escribir, recitar, calcular o explicar.',
      },
      explanation: {
        fr: 'Chaque test ressemble à ce qu’on te demandera : un résultat isolé pour la table, l’écriture pour le mot, la récitation pour le poème, un exemple pour la définition.',
        es: 'Cada prueba se parece a lo que te van a pedir: un resultado aislado para la tabla, la escritura para la palabra, la recitación para el poema, un ejemplo para la definición.',
      },
    },
    {
      id: 'fiche-a-trous',
      kind: 'cloze',
      prompt: {
        fr: 'Complète la méthode de la fiche.',
        es: 'Completa el método de la ficha.',
      },
      text: {
        fr: 'J’écris ma fiche cahier {1}. Ensuite je rouvre le cahier et je la {2}.',
        es: 'Escribo mi ficha con el cuaderno {1}. Luego vuelvo a abrir el cuaderno y la {2}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'ouvert', es: 'abierto' },
            { fr: 'fermé', es: 'cerrado' },
            { fr: 'perdu', es: 'perdido' },
          ],
          answer: 1,
        },
        {
          id: '2',
          options: [
            { fr: 'corrige', es: 'corrijo' },
            { fr: 'jette', es: 'boto' },
            { fr: 'décore', es: 'decoro' },
          ],
          answer: 0,
        },
      ],
      hint: {
        fr: 'La fiche est d’abord un test, puis un corrigé.',
        es: 'La ficha es primero una prueba y luego una corrección.',
      },
      explanation: {
        fr: 'Cahier fermé, la fiche est un test. Cahier ouvert, tu la corriges : elle devient juste et complète.',
        es: 'Con el cuaderno cerrado, la ficha es una prueba. Con el cuaderno abierto la corriges: queda correcta y completa.',
      },
    },
    {
      id: 'rime-perche',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: 'Dans les quatre vers de La Fontaine, quel mot rime avec « perché » ?',
        es: 'En los cuatro versos de La Fontaine, ¿qué palabra rima con « perché »?',
      },
      answers: ['alléché', 'alleché', 'alléche', 'alleche'],
      hint: {
        fr: 'Compare la fin du premier vers et la fin du troisième.',
        es: 'Compara el final del primer verso con el final del tercero.',
      },
      explanation: {
        fr: '« perché » et « alléché » se terminent par le même son, -ché. Ils finissent le premier et le troisième vers.',
        es: '« perché » y « alléché » terminan con el mismo sonido, -ché. Cierran el primer verso y el tercero.',
      },
    },
    {
      id: 'contenu-fiche',
      kind: 'multi',
      prompt: {
        fr: 'Que mets-tu sur une fiche ?',
        es: '¿Qué pones en una ficha?',
      },
      options: [
        {
          id: 'titre',
          text: { fr: 'Le titre de la leçon', es: 'El título de la lección' },
        },
        {
          id: 'mots-cles',
          text: { fr: 'Quelques mots-clés', es: 'Algunas palabras clave' },
        },
        {
          id: 'exemple',
          text: { fr: 'Un exemple', es: 'Un ejemplo' },
        },
        {
          id: 'tout',
          text: {
            fr: 'Toutes les phrases de la leçon',
            es: 'Todas las frases de la lección',
          },
        },
        {
          id: 'decor',
          text: {
            fr: 'Des décorations sans rapport avec la leçon',
            es: 'Decoraciones que no tienen que ver con la lección',
          },
        },
      ],
      answers: ['titre', 'mots-cles', 'exemple'],
      hint: {
        fr: 'Une fiche est courte : garde ce qui te rappelle le reste.',
        es: 'Una ficha es corta: quédate con lo que te recuerda lo demás.',
      },
      explanation: {
        fr: 'Le titre, les mots-clés et un exemple suffisent pour retrouver la leçon. Toutes les phrases, c’est la leçon elle-même. Les décorations ne rappellent rien.',
        es: 'El título, las palabras clave y un ejemplo alcanzan para encontrar la lección. Todas las frases son la lección misma. Las decoraciones no recuerdan nada.',
      },
    },
    {
      id: 'ordre-mot',
      kind: 'order',
      prompt: {
        fr: 'Remets dans l’ordre les gestes pour apprendre à écrire un mot.',
        es: 'Ordena los gestos para aprender a escribir una palabra.',
      },
      items: [
        {
          id: 'regarder',
          text: {
            fr: 'Regarder le mot et le dire',
            es: 'Mirar la palabra y decirla',
          },
        },
        {
          id: 'piege',
          text: {
            fr: 'Repérer les lettres qui peuvent piéger',
            es: 'Ubicar las letras que pueden hacer caer',
          },
        },
        {
          id: 'cacher',
          text: {
            fr: 'Cacher le mot et l’écrire de mémoire',
            es: 'Tapar la palabra y escribirla de memoria',
          },
        },
        {
          id: 'comparer',
          text: {
            fr: 'Découvrir le mot et comparer lettre par lettre',
            es: 'Destapar la palabra y comparar letra por letra',
          },
        },
      ],
      hint: {
        fr: 'Tu observes le mot avant de le cacher, et tu compares à la fin.',
        es: 'Observas la palabra antes de taparla y comparas al final.',
      },
      explanation: {
        fr: 'Tu regardes, tu repères le piège, tu caches et tu écris, puis tu compares.',
        es: 'Miras, ubicas la trampa, tapas y escribes, y luego comparas.',
      },
    },
    {
      id: 'kofi-ne-retient-pas',
      kind: 'choice',
      prompt: {
        fr: 'Kofi a lu sa leçon deux fois et ne se souvient de presque rien. Que peut-il changer ?',
        es: 'Kofi leyó su lección dos veces y no recuerda casi nada. ¿Qué puede cambiar?',
      },
      options: [
        {
          id: 'questions',
          text: {
            fr: 'S’arrêter après chaque paragraphe et répondre à une question sans regarder',
            es: 'Detenerse después de cada párrafo y responder una pregunta sin mirar',
          },
        },
        {
          id: 'vite',
          text: {
            fr: 'La lire une troisième fois, plus vite',
            es: 'Leerla una tercera vez, más rápido',
          },
        },
        {
          id: 'surligner',
          text: {
            fr: 'Surligner toutes les lignes',
            es: 'Resaltar todas las líneas',
          },
        },
        {
          id: 'tele',
          text: {
            fr: 'La lire devant la télévision',
            es: 'Leerla frente al televisor',
          },
        },
      ],
      answer: 'questions',
      hint: {
        fr: 'Deux lectures passives n’ont pas marché. Cherche la lecture active.',
        es: 'Dos lecturas pasivas no funcionaron. Busca la lectura activa.',
      },
      explanation: {
        fr: 'Une troisième lecture du même genre donnera le même résultat. S’arrêter et répondre sans regarder change la façon de lire : Kofi vérifie ce qu’il retient, paragraphe par paragraphe.',
        es: 'Una tercera lectura del mismo tipo dará el mismo resultado. Detenerse y responder sin mirar cambia la manera de leer: Kofi comprueba lo que retiene, párrafo por párrafo.',
      },
    },
    {
      id: 'poeme-pour-vendredi',
      kind: 'choice',
      prompt: {
        fr: 'Inès a un poème de huit vers à réciter vendredi. Nous sommes lundi. Quel plan choisit-elle ?',
        es: 'Inès tiene que recitar un poema de ocho versos el viernes. Hoy es lunes. ¿Qué plan elige?',
      },
      options: [
        {
          id: 'deux-par-jour',
          text: {
            fr: 'Deux vers de plus chaque jour jusqu’à jeudi, en récitant d’abord ceux d’avant',
            es: 'Dos versos más cada día hasta el jueves, recitando primero los anteriores',
          },
        },
        {
          id: 'jeudi-soir',
          text: {
            fr: 'Lire les huit vers dix fois jeudi soir',
            es: 'Leer los ocho versos diez veces el jueves por la noche',
          },
        },
        {
          id: 'recopier',
          text: {
            fr: 'Recopier le poème lundi et ne plus y toucher',
            es: 'Copiar el poema el lunes y no volver a tocarlo',
          },
        },
        {
          id: 'rimes',
          text: {
            fr: 'Apprendre seulement les mots qui riment',
            es: 'Aprender solo las palabras que riman',
          },
        },
      ],
      answer: 'deux-par-jour',
      hint: {
        fr: 'Cherche le plan qui avance par petits morceaux et qui revient chaque jour sur ce qui est su.',
        es: 'Busca el plan que avanza por trozos pequeños y vuelve cada día a lo que ya se sabe.',
      },
      explanation: {
        fr: 'De lundi à jeudi, 4 jours × 2 vers = 8 vers. Chaque jour, Inès récite d’abord ce qu’elle sait : elle se teste et elle espace. Les autres plans groupent tout en un soir, s’arrêtent dès lundi ou n’apprennent qu’une partie du poème.',
        es: 'De lunes a jueves, 4 días × 2 versos = 8 versos. Cada día, Inès recita primero lo que sabe: se pone a prueba y espacia. Los otros planes juntan todo en una sola noche, se detienen el lunes o aprenden solo una parte del poema.',
      },
    },
    {
      id: 'definition-comprise',
      kind: 'choice',
      prompt: {
        fr: 'La leçon dit : « Le périmètre est la longueur du tour d’une figure. » Quelle phrase montre que Diego a compris ?',
        es: 'La lección dice: « El perímetro es la longitud del contorno de una figura. » ¿Qué frase muestra que Diego entendió?',
      },
      options: [
        {
          id: 'tour',
          text: {
            fr: '« Si je fais le tour du terrain en marchant, la distance parcourue est son périmètre. »',
            es: '« Si le doy la vuelta a la cancha caminando, la distancia recorrida es su perímetro. »',
          },
        },
        {
          id: 'interieur',
          text: {
            fr: '« Le périmètre, c’est la place qu’il y a à l’intérieur du terrain. »',
            es: '« El perímetro es el espacio que hay dentro de la cancha. »',
          },
        },
        {
          id: 'cote',
          text: {
            fr: '« Le périmètre, c’est le côté le plus long du terrain. »',
            es: '« El perímetro es el lado más largo de la cancha. »',
          },
        },
      ],
      answer: 'tour',
      hint: {
        fr: 'Cherche l’exemple qui parle bien du tour de la figure.',
        es: 'Busca el ejemplo que habla del contorno de la figura.',
      },
      explanation: {
        fr: 'Marcher tout autour du terrain, c’est parcourir son tour : Diego a redit la définition avec un exemple à lui. La place à l’intérieur, c’est l’aire. Un seul côté n’est qu’une partie du tour.',
        es: 'Caminar alrededor de la cancha es recorrer su contorno: Diego dijo la definición con un ejemplo suyo. El espacio de adentro es el área. Un solo lado es apenas una parte del contorno.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-lecture-active',
      kind: 'choice',
      prompt: {
        fr: 'Que fais-tu après chaque paragraphe quand tu lis activement ?',
        es: '¿Qué haces después de cada párrafo cuando lees activamente?',
      },
      options: [
        {
          id: 'question',
          text: {
            fr: 'Je m’arrête et je me demande de quoi il parle.',
            es: 'Me detengo y me pregunto de qué habla.',
          },
        },
        {
          id: 'suivant',
          text: {
            fr: 'Je passe tout de suite au suivant.',
            es: 'Paso enseguida al siguiente.',
          },
        },
        {
          id: 'recopier',
          text: {
            fr: 'Je le recopie mot à mot.',
            es: 'Lo copio palabra por palabra.',
          },
        },
        {
          id: 'surligner',
          text: {
            fr: 'Je le surligne en entier.',
            es: 'Lo resalto entero.',
          },
        },
      ],
      answer: 'question',
      explanation: {
        fr: 'La lecture active s’arrête après chaque paragraphe pour une question : de quoi parle-t-il, pourquoi est-ce vrai ?',
        es: 'La lectura activa se detiene después de cada párrafo para una pregunta: ¿de qué habla?, ¿por qué es cierto?',
      },
    },
    {
      id: 'quiz-bloquer',
      kind: 'truefalse',
      prompt: {
        fr: 'Bloquer en redisant sa leçon cahier fermé montre ce qu’il reste à apprendre.',
        es: 'Trabarse al decir la lección con el cuaderno cerrado muestra lo que falta aprender.',
      },
      answer: true,
      explanation: {
        fr: 'Vrai. L’endroit où tu bloques est celui à vérifier dans le cahier, puis à redire.',
        es: 'Verdadero. El lugar donde te trabas es el que hay que comprobar en el cuaderno y luego volver a decir.',
      },
    },
    {
      id: 'quiz-ordre-fiche',
      kind: 'order',
      prompt: {
        fr: 'Remets dans l’ordre la fabrication d’une fiche.',
        es: 'Ordena la preparación de una ficha.',
      },
      items: [
        {
          id: 'fermer',
          text: { fr: 'Fermer le cahier', es: 'Cerrar el cuaderno' },
        },
        {
          id: 'ecrire',
          text: {
            fr: 'Écrire le titre et les mots-clés de mémoire',
            es: 'Escribir el título y las palabras clave de memoria',
          },
        },
        {
          id: 'rouvrir',
          text: { fr: 'Rouvrir le cahier', es: 'Volver a abrir el cuaderno' },
        },
        {
          id: 'corriger',
          text: {
            fr: 'Corriger la fiche d’une autre couleur',
            es: 'Corregir la ficha con otro color',
          },
        },
      ],
      explanation: {
        fr: 'La fiche s’écrit d’abord cahier fermé. Le cahier se rouvre ensuite, pour corriger.',
        es: 'La ficha se escribe primero con el cuaderno cerrado. Después se vuelve a abrir el cuaderno para corregir.',
      },
    },
    {
      id: 'quiz-revenir',
      kind: 'choice',
      prompt: {
        fr: 'Tu as appris une leçon aujourd’hui. Quand y reviens-tu ?',
        es: 'Aprendiste una lección hoy. ¿Cuándo vuelves a ella?',
      },
      options: [
        {
          id: 'trois-dates',
          text: {
            fr: 'Demain, dans trois jours et dans une semaine, quelques minutes',
            es: 'Mañana, dentro de tres días y dentro de una semana, unos minutos',
          },
        },
        {
          id: 'jamais',
          text: {
            fr: 'Plus jamais, puisque je la sais',
            es: 'Nunca más, porque ya me la sé',
          },
        },
        {
          id: 'veille',
          text: {
            fr: 'Seulement la veille de l’évaluation, longtemps',
            es: 'Solo la víspera de la evaluación, mucho rato',
          },
        },
      ],
      answer: 'trois-dates',
      explanation: {
        fr: 'Trois retours courts et espacés aident la leçon à tenir. Sans retour, une partie s’efface. La veille seulement, tout est groupé sur un seul moment.',
        es: 'Tres regresos cortos y espaciados ayudan a que la lección dure. Sin regresos, una parte se borra. Solo la víspera, todo queda agrupado en un solo momento.',
      },
    },
    {
      id: 'quiz-classer-gestes',
      kind: 'classify',
      prompt: {
        fr: 'Range chaque geste dans la bonne boîte.',
        es: 'Coloca cada gesto en la caja correcta.',
      },
      categories: [
        {
          id: 'test',
          label: { fr: 'Je me teste', es: 'Me pongo a prueba' },
        },
        {
          id: 'yeux',
          label: {
            fr: 'Le modèle reste sous mes yeux',
            es: 'El modelo sigue delante de mis ojos',
          },
        },
      ],
      items: [
        {
          id: 'poeme-cache',
          text: {
            fr: 'Réciter le poème, texte caché',
            es: 'Recitar el poema con el texto tapado',
          },
          category: 'test',
        },
        {
          id: 'poeme-relu',
          text: {
            fr: 'Relire le poème dix fois',
            es: 'Releer el poema diez veces',
          },
          category: 'yeux',
        },
        {
          id: 'cartes',
          text: {
            fr: 'Tirer les cartes de la table dans le désordre',
            es: 'Sacar las tarjetas de la tabla en desorden',
          },
          category: 'test',
        },
        {
          id: 'mot-copie',
          text: {
            fr: 'Recopier un mot en le regardant',
            es: 'Copiar una palabra mirándola',
          },
          category: 'yeux',
        },
        {
          id: 'mot-memoire',
          text: {
            fr: 'Écrire un mot de mémoire, puis comparer',
            es: 'Escribir una palabra de memoria y luego comparar',
          },
          category: 'test',
        },
      ],
      explanation: {
        fr: 'Réciter texte caché, tirer des cartes et écrire de mémoire t’obligent à retrouver la réponse. Relire et recopier se font avec le modèle sous les yeux.',
        es: 'Recitar con el texto tapado, sacar tarjetas y escribir de memoria te obligan a encontrar la respuesta. Releer y copiar se hacen con el modelo delante.',
      },
    },
    {
      id: 'quiz-poeme',
      kind: 'multi',
      prompt: {
        fr: 'Que fais-tu pour apprendre un poème ?',
        es: '¿Qué haces para aprender un poema?',
      },
      options: [
        {
          id: 'comprendre',
          text: {
            fr: 'Je commence par comprendre ce qu’il raconte.',
            es: 'Empiezo por entender lo que cuenta.',
          },
        },
        {
          id: 'deux-vers',
          text: {
            fr: 'J’apprends deux vers à la fois.',
            es: 'Aprendo dos versos a la vez.',
          },
        },
        {
          id: 'reciter',
          text: {
            fr: 'Je récite sans regarder, puis je vérifie.',
            es: 'Recito sin mirar y luego compruebo.',
          },
        },
        {
          id: 'veille',
          text: {
            fr: 'Je le lis une seule fois, la veille.',
            es: 'Lo leo una sola vez, la víspera.',
          },
        },
      ],
      answers: ['comprendre', 'deux-vers', 'reciter'],
      explanation: {
        fr: 'Comprendre, avancer deux vers à la fois et réciter sans regarder sont les trois gestes. Une seule lecture la veille ne teste rien et n’espace rien.',
        es: 'Entender, avanzar de dos en dos versos y recitar sin mirar son los tres gestos. Una sola lectura la víspera no pone nada a prueba ni espacia nada.',
      },
    },
    {
      id: 'quiz-definition',
      kind: 'cloze',
      prompt: {
        fr: 'Complète la méthode pour une définition.',
        es: 'Completa el método para una definición.',
      },
      text: {
        fr: 'Je dis la définition avec mes {1}, puis je donne un {2}.',
        es: 'Digo la definición con mis {1} y luego doy un {2}.',
      },
      gaps: [
        {
          id: '1',
          options: [
            { fr: 'cartes', es: 'tarjetas' },
            { fr: 'mots', es: 'palabras' },
            { fr: 'couleurs', es: 'colores' },
          ],
          answer: 1,
        },
        {
          id: '2',
          options: [
            { fr: 'exemple', es: 'ejemplo' },
            { fr: 'dessert', es: 'postre' },
            { fr: 'poème', es: 'poema' },
          ],
          answer: 0,
        },
      ],
      explanation: {
        fr: 'Dire la définition avec tes mots et l’illustrer par un exemple montre que tu l’as comprise, pas seulement récitée.',
        es: 'Decir la definición con tus palabras e ilustrarla con un ejemplo muestra que la entendiste, no solo que la recitaste.',
      },
    },
  ],
  flashcards: [
    {
      id: 'lire-activement',
      front: {
        fr: 'Que veut dire « lire activement » ?',
        es: '¿Qué quiere decir « leer activamente »?',
      },
      back: {
        fr: 'Lire avec une question en tête et s’arrêter après chaque paragraphe.',
        es: 'Leer con una pregunta en la cabeza y detenerse después de cada párrafo.',
      },
    },
    {
      id: 'apres-lecture',
      front: {
        fr: 'Que fais-tu juste après avoir lu ta leçon ?',
        es: '¿Qué haces justo después de leer tu lección?',
      },
      back: {
        fr: 'Je ferme le cahier et je la redis avec mes mots.',
        es: 'Cierro el cuaderno y la digo con mis palabras.',
      },
    },
    {
      id: 'ecrire-fiche',
      front: {
        fr: 'Comment écris-tu une fiche ?',
        es: '¿Cómo escribes una ficha?',
      },
      back: {
        fr: 'De mémoire d’abord, puis je la corrige avec le cahier.',
        es: 'Primero de memoria y luego la corrijo con el cuaderno.',
      },
    },
    {
      id: 'trois-dates',
      front: {
        fr: 'Quand reviens-tu sur une leçon apprise aujourd’hui ?',
        es: '¿Cuándo vuelves a una lección que aprendiste hoy?',
      },
      back: {
        fr: 'Demain, dans trois jours, dans une semaine.',
        es: 'Mañana, dentro de tres días, dentro de una semana.',
      },
    },
    {
      id: 'apprendre-poeme',
      front: {
        fr: 'Comment apprends-tu un poème ?',
        es: '¿Cómo aprendes un poema?',
      },
      back: {
        fr: 'Je le comprends, puis deux vers à la fois : je lis, je cache, je récite.',
        es: 'Lo entiendo y luego dos versos a la vez: leo, tapo, recito.',
      },
    },
    {
      id: 'apprendre-mot',
      front: {
        fr: 'Comment apprends-tu à écrire un mot ?',
        es: '¿Cómo aprendes a escribir una palabra?',
      },
      back: {
        fr: 'Je regarde, je repère le piège, je cache, j’écris, je compare.',
        es: 'Miro, ubico la trampa, tapo, escribo, comparo.',
      },
    },
    {
      id: 'tester-table',
      front: {
        fr: 'Comment te testes-tu sur une table de multiplication ?',
        es: '¿Cómo te pones a prueba con una tabla de multiplicar?',
      },
      back: {
        fr: 'Avec des cartes tirées dans le désordre.',
        es: 'Con tarjetas sacadas en desorden.',
      },
    },
  ],
}
