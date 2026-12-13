import type { Lesson } from '@/lib/content/schema'

export const SIXIEME_MATHS_DONNEES_ET_HASARD: Lesson = {
  slug: 'donnees-et-hasard',
  title: {
    fr: 'Organiser des données et calculer une probabilité',
    es: 'Organizar datos y calcular una probabilidad',
  },
  summary: {
    fr: 'En CM2, tu disais « une chance sur six ». En 6e, tu ranges les résultats d’une enquête, tu lis trois sortes de graphiques et tu écris une probabilité comme un nombre entre 0 et 1.',
    es: 'En CM2 decías «una posibilidad entre seis». En 6e ordenas los resultados de una encuesta, lees tres tipos de gráficos y escribes una probabilidad como un número entre 0 y 1.',
  },
  minutes: 60,
  objectives: [
    {
      fr: 'Je sais ranger les réponses d’une enquête dans un tableau, le filtrer et compter les effectifs.',
      es: 'Sé ordenar las respuestas de una encuesta en una tabla, filtrarla y contar las frecuencias absolutas.',
    },
    {
      fr: 'Je sais lire un diagramme en barres, un diagramme circulaire et un graphique.',
      es: 'Sé leer un gráfico de barras, un gráfico circular y un gráfico de líneas.',
    },
    {
      fr: 'Je sais calculer une probabilité et l’écrire en fraction, en nombre décimal ou en pourcentage.',
      es: 'Sé calcular una probabilidad y escribirla como fracción, como número decimal o como porcentaje.',
    },
    {
      fr: 'Je sais calculer une fréquence et la comparer à la probabilité.',
      es: 'Sé calcular una frecuencia relativa y compararla con la probabilidad.',
    },
  ],
  programme: ['maths-cycle3-2025'],
  sections: [
    {
      id: 'tableau-de-donnees',
      title: {
        fr: 'Ranger les réponses d’une enquête dans un tableau',
        es: 'Ordenar las respuestas de una encuesta en una tabla',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'La classe d’Amara veut savoir comment les élèves viennent à l’école. Chacun des 24 élèves répond à la même question. Amara écrit une ligne par élève : son prénom, son âge, son trajet et la durée du trajet.\n\nC’est un **tableau de données**. Chaque ligne est une personne interrogée. Chaque colonne donne une information sur elle.',
            es: 'La clase de Amara quiere saber cómo llegan los alumnos a la escuela. Cada uno de los 24 alumnos responde a la misma pregunta. Amara escribe una fila por alumno: su nombre, su edad, su medio de transporte y la duración del trayecto.\n\nEs una **tabla de datos**. Cada fila es una persona encuestada. Cada columna da un dato sobre ella.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les six premières lignes du tableau d’Amara',
            es: 'Las seis primeras filas de la tabla de Amara',
          },
          headers: [
            { fr: 'Prénom', es: 'Nombre' },
            { fr: 'Âge', es: 'Edad' },
            { fr: 'Trajet', es: 'Transporte' },
            { fr: 'Durée (min)', es: 'Duración (min)' },
          ],
          rows: [
            ['Amara', '11', { fr: 'À pied', es: 'A pie' }, '10'],
            ['Kenji', '12', { fr: 'Bus', es: 'Autobús' }, '25'],
            ['Lucía', '11', { fr: 'Vélo', es: 'Bicicleta' }, '15'],
            ['Malik', '11', { fr: 'À pied', es: 'A pie' }, '5'],
            ['Priya', '12', { fr: 'Bus', es: 'Autobús' }, '15'],
            ['Yao', '11', { fr: 'Voiture', es: 'Carro' }, '20'],
          ],
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: { fr: 'Filtrer un tableau', es: 'Filtrar una tabla' },
          body: {
            fr: 'Pour **filtrer** un tableau, tu choisis une condition, par exemple « vient en bus ». Tu gardes seulement les lignes qui respectent cette condition. Les autres lignes sont cachées : tu peux les retrouver.\n\nAvec la condition « vient en bus », il reste deux lignes : Kenji et Priya. Un tableur fait ce tri en un clic.',
            es: 'Para **filtrar** una tabla, eliges una condición, por ejemplo «llega en autobús». Te quedas solo con las filas que cumplen esa condición. Las demás filas quedan ocultas: puedes recuperarlas.\n\nCon la condición «llega en autobús» quedan dos filas: Kenji y Priya. Una hoja de cálculo hace este filtro con un clic.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-filtrer',
            kind: 'multi',
            prompt: {
              fr: 'Filtre le tableau avec la condition « trajet de 15 minutes ou plus ». Quelles lignes restent ?',
              es: 'Filtra la tabla con la condición «trayecto de 15 minutos o más». ¿Qué filas quedan?',
            },
            options: [
              { id: 'amara', text: 'Amara' },
              { id: 'kenji', text: 'Kenji' },
              { id: 'lucia', text: 'Lucía' },
              { id: 'malik', text: 'Malik' },
              { id: 'priya', text: 'Priya' },
              { id: 'yao', text: 'Yao' },
            ],
            answers: ['kenji', 'lucia', 'priya', 'yao'],
            hint: {
              fr: 'Lis seulement la colonne « Durée ». Que veut dire « ou plus » ?',
              es: 'Lee solo la columna «Duración». ¿Qué significa «o más»?',
            },
            explanation: {
              fr: 'Kenji (25), Lucía (15), Priya (15) et Yao (20) respectent la condition. « 15 ou plus » garde aussi les trajets de 15 minutes. Amara (10) et Malik (5) sont cachés.',
              es: 'Kenji (25), Lucía (15), Priya (15) y Yao (20) cumplen la condición. «15 o más» también deja los trayectos de 15 minutos. Amara (10) y Malik (5) quedan ocultos.',
            },
          },
        },
      ],
    },
    {
      id: 'effectifs',
      title: {
        fr: 'Compter les réponses : les effectifs',
        es: 'Contar las respuestas: la frecuencia absoluta',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Avec 24 lignes, on voit mal quel trajet est le plus courant. Amara compte combien d’élèves ont donné chaque réponse. Ce nombre est l’**effectif** de la réponse.\n\nSi tu additionnes tous les effectifs, tu retrouves le nombre de personnes interrogées. Tu vérifies ainsi que personne n’a été oublié ni compté deux fois.',
            es: 'Con 24 filas cuesta ver qué transporte es el más común. Amara cuenta cuántos alumnos dieron cada respuesta. Ese número es la **frecuencia absoluta** de la respuesta (en francés, *effectif*).\n\nSi sumas todas las frecuencias absolutas, obtienes el número de personas encuestadas. Así compruebas que nadie quedó fuera ni se contó dos veces.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les effectifs pour toute la classe',
            es: 'Las frecuencias absolutas de toda la clase',
          },
          headers: [
            { fr: 'Trajet', es: 'Transporte' },
            { fr: 'Effectif', es: 'Frecuencia absoluta' },
          ],
          rows: [
            [{ fr: 'À pied', es: 'A pie' }, '12'],
            [{ fr: 'Bus', es: 'Autobús' }, '6'],
            [{ fr: 'Vélo', es: 'Bicicleta' }, '3'],
            [{ fr: 'Voiture', es: 'Carro' }, '3'],
            [{ fr: 'Total', es: 'Total' }, '24'],
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Construis le diagramme en barres',
            es: 'Construye el gráfico de barras',
          },
          lab: {
            id: 'bar-chart',
            title: {
              fr: 'Comment les élèves viennent à l’école',
              es: 'Cómo llegan los alumnos a la escuela',
            },
            unit: { fr: 'élèves', es: 'alumnos' },
            data: [
              { label: { fr: 'À pied', es: 'A pie' }, value: 12 },
              { label: { fr: 'Bus', es: 'Autobús' }, value: 6 },
              { label: { fr: 'Vélo', es: 'Bicicleta' }, value: 3 },
              { label: { fr: 'Voiture', es: 'Carro' }, value: 3 },
            ],
          },
          caption: {
            fr: 'Glisse chaque barre jusqu’à l’effectif du tableau, puis réponds aux questions.',
            es: 'Desliza cada barra hasta la frecuencia absoluta de la tabla y luego responde las preguntas.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-effectifs',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Combien d’élèves viennent en bus ou à vélo ?',
              es: '¿Cuántos alumnos llegan en autobús o en bicicleta?',
            },
            answers: ['9'],
            hint: {
              fr: 'Additionne deux effectifs du tableau.',
              es: 'Suma dos frecuencias absolutas de la tabla.',
            },
            explanation: {
              fr: 'Bus : 6 élèves. Vélo : 3 élèves. 6 + 3 = 9 élèves.',
              es: 'Autobús: 6 alumnos. Bicicleta: 3 alumnos. 6 + 3 = 9 alumnos.',
            },
          },
        },
      ],
    },
    {
      id: 'diagramme-circulaire',
      title: {
        fr: 'Lire un diagramme circulaire',
        es: 'Leer un gráfico circular',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'La même enquête peut se dessiner dans un disque. Le disque entier représente les 24 élèves. Chaque réponse reçoit une part, d’autant plus grande que son effectif est grand.\n\nCe **diagramme circulaire** montre la place de chaque réponse dans le total. Il répond vite à une question comme « La moitié de la classe vient-elle à pied ? ».',
            es: 'La misma encuesta se puede dibujar en un disco. El disco entero representa a los 24 alumnos. Cada respuesta recibe una parte, más grande cuanto mayor es su frecuencia absoluta.\n\nEste **gráfico circular** (en francés, *diagramme circulaire*) muestra el lugar de cada respuesta en el total. Responde rápido a una pregunta como «¿La mitad de la clase llega a pie?».',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Les parts du disque, une par une',
            es: 'Las partes del disco, una por una',
          },
          steps: [
            {
              text: {
                fr: '**À pied** : 12 élèves sur 24. 12 est la moitié de 24, donc la part occupe **la moitié** du disque.',
                es: '**A pie**: 12 alumnos de 24. 12 es la mitad de 24, así que la parte ocupa **la mitad** del disco.',
              },
              visual: {
                kind: 'fraction',
                numerator: 1,
                denominator: 2,
                shape: 'disque',
              },
            },
            {
              text: {
                fr: '**Bus** : 6 élèves sur 24. 6 est le quart de 24, donc la part occupe **un quart** du disque.',
                es: '**Autobús**: 6 alumnos de 24. 6 es la cuarta parte de 24, así que la parte ocupa **un cuarto** del disco.',
              },
              visual: {
                kind: 'fraction',
                numerator: 1,
                denominator: 4,
                shape: 'disque',
              },
            },
            {
              text: {
                fr: '**Vélo** et **voiture** : 3 élèves chacun. 3 est le huitième de 24, donc chaque part occupe **un huitième** du disque.',
                es: '**Bicicleta** y **carro**: 3 alumnos cada uno. 3 es la octava parte de 24, así que cada parte ocupa **un octavo** del disco.',
              },
              visual: {
                kind: 'fraction',
                numerator: 1,
                denominator: 8,
                shape: 'disque',
              },
            },
            {
              text: {
                fr: '12 + 6 + 3 + 3 = 24 : les quatre parts remplissent tout le disque.',
                es: '12 + 6 + 3 + 3 = 24: las cuatro partes llenan todo el disco.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Le piège : lire une part comme un nombre',
            es: 'La trampa: leer una parte como un número',
          },
          body: {
            fr: 'Le disque montre des parts du total, pas des nombres d’élèves. Pour trouver un effectif, tu as besoin du total. Un quart de 24 élèves, c’est 6 élèves. Un quart de 100 élèves, c’est 25 élèves.',
            es: 'El disco muestra partes del total, no cantidades de alumnos. Para encontrar una frecuencia absoluta necesitas el total. Un cuarto de 24 alumnos son 6 alumnos. Un cuarto de 100 alumnos son 25 alumnos.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-part',
            kind: 'choice',
            prompt: {
              fr: 'Dans une autre classe de 28 élèves, la part « vélo » occupe un quart du disque. Combien d’élèves viennent à vélo ?',
              es: 'En otra clase de 28 alumnos, la parte «bicicleta» ocupa un cuarto del disco. ¿Cuántos alumnos llegan en bicicleta?',
            },
            options: [
              { id: 'a', text: '7' },
              { id: 'b', text: '4' },
              { id: 'c', text: '25' },
              { id: 'd', text: '14' },
            ],
            answer: 'a',
            hint: {
              fr: 'Un quart, c’est le total partagé en 4 parts égales.',
              es: 'Un cuarto es el total repartido en 4 partes iguales.',
            },
            explanation: {
              fr: '28 ÷ 4 = 7 élèves. Le 4 de « un quart » n’est pas un nombre d’élèves, 25 serait le quart de 100 et 14 la moitié de 28.',
              es: '28 ÷ 4 = 7 alumnos. El 4 de «un cuarto» no es una cantidad de alumnos, 25 sería la cuarta parte de 100 y 14 la mitad de 28.',
            },
          },
        },
      ],
    },
    {
      id: 'graphique',
      title: {
        fr: 'Suivre une évolution sur un graphique',
        es: 'Seguir un cambio en un gráfico de líneas',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Kofi mesure la température de son jardin toutes les deux heures, de 6 h à 18 h. Il veut voir comment elle change pendant la journée.\n\nChaque mesure devient un point. L’heure se lit sur l’axe horizontal, la température sur l’axe vertical. Kofi relie les points par des segments : il obtient un **graphique**, qu’on appelle aussi une courbe.',
            es: 'Kofi mide la temperatura de su jardín cada dos horas, de las 6 h a las 18 h. Quiere ver cómo cambia durante el día.\n\nCada medida se convierte en un punto. La hora se lee en el eje horizontal y la temperatura en el eje vertical. Kofi une los puntos con segmentos: obtiene un **gráfico de líneas** (en francés, *graphique* o *courbe*).',
          },
        },
        {
          kind: 'table',
          caption: { fr: 'Les mesures de Kofi', es: 'Las medidas de Kofi' },
          headers: [
            { fr: 'Heure', es: 'Hora' },
            { fr: 'Température (°C)', es: 'Temperatura (°C)' },
          ],
          rows: [
            ['6 h', '14'],
            ['8 h', '17'],
            ['10 h', '22'],
            ['12 h', '25'],
            ['14 h', '27'],
            ['16 h', '24'],
            ['18 h', '20'],
          ],
        },
        {
          kind: 'visual',
          title: { fr: 'Une barre par mesure', es: 'Una barra por medida' },
          visual: {
            kind: 'bars',
            unit: '°C',
            data: [
              { label: '6 h', value: 14 },
              { label: '8 h', value: 17 },
              { label: '10 h', value: 22 },
              { label: '12 h', value: 25 },
              { label: '14 h', value: 27 },
              { label: '16 h', value: 24 },
              { label: '18 h', value: 20 },
            ],
          },
          caption: {
            fr: 'Pour le graphique, Kofi garde seulement le haut de chaque barre : un point. Puis il relie les points. La ligne monte jusqu’à 14 h, puis elle descend.',
            es: 'Para el gráfico de líneas, Kofi se queda solo con la parte de arriba de cada barra: un punto. Luego une los puntos. La línea sube hasta las 14 h y después baja.',
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: { fr: 'Lire un graphique', es: 'Leer un gráfico de líneas' },
          body: {
            fr: 'Lis d’abord le nom et l’unité de chaque axe. Pour une heure donnée, monte jusqu’au point, puis lis la valeur sur l’axe vertical.\n\nQuand la ligne monte, la grandeur augmente. Plus la ligne monte fort entre deux points, plus la hausse est grande.',
            es: 'Lee primero el nombre y la unidad de cada eje. Para una hora dada, sube hasta el punto y luego lee el valor en el eje vertical.\n\nCuando la línea sube, la magnitud aumenta. Cuanto más empinada sube la línea entre dos puntos, mayor es el aumento.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-evolution',
            kind: 'choice',
            prompt: {
              fr: 'D’après les mesures de Kofi, entre quelles heures la température monte-t-elle le plus ?',
              es: 'Según las medidas de Kofi, ¿entre qué horas sube más la temperatura?',
            },
            options: [
              {
                id: 'a',
                text: {
                  fr: 'Entre 8 h et 10 h',
                  es: 'Entre las 8 h y las 10 h',
                },
              },
              {
                id: 'b',
                text: {
                  fr: 'Entre 12 h et 14 h',
                  es: 'Entre las 12 h y las 14 h',
                },
              },
              {
                id: 'c',
                text: { fr: 'Entre 6 h et 8 h', es: 'Entre las 6 h y las 8 h' },
              },
              {
                id: 'd',
                text: {
                  fr: 'Entre 16 h et 18 h',
                  es: 'Entre las 16 h y las 18 h',
                },
              },
            ],
            answer: 'a',
            hint: {
              fr: 'Calcule l’écart entre deux mesures qui se suivent.',
              es: 'Calcula la diferencia entre dos medidas seguidas.',
            },
            explanation: {
              fr: 'De 8 h à 10 h, la température passe de 17 °C à 22 °C : 5 °C de plus. C’est la plus forte hausse. Il fait le plus chaud à 14 h, mais entre 12 h et 14 h la hausse est de 2 °C. Entre 16 h et 18 h, la température baisse.',
              es: 'De las 8 h a las 10 h, la temperatura pasa de 17 °C a 22 °C: 5 °C más. Es el mayor aumento. A las 14 h hace más calor, pero entre las 12 h y las 14 h el aumento es de 2 °C. Entre las 16 h y las 18 h, la temperatura baja.',
            },
          },
        },
      ],
    },
    {
      id: 'probabilite',
      title: {
        fr: 'Écrire une probabilité entre 0 et 1',
        es: 'Escribir una probabilidad entre 0 y 1',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Nadia a un sac avec 4 boules de même taille : 1 rouge et 3 vertes. Elle en tire une sans regarder. Chaque boule a la même chance de sortir.\n\nChaque résultat possible s’appelle une **issue**. Ici, il y a 4 issues, une par boule.\n\nEn CM2, tu disais « une chance sur quatre de tirer la rouge ». En 6e, tu écris ce nombre : la **probabilité** de tirer la boule rouge est **1/4**.',
            es: 'Nadia tiene una bolsa con 4 bolas del mismo tamaño: 1 roja y 3 verdes. Saca una sin mirar. Cada bola tiene la misma posibilidad de salir.\n\nCada cosa que puede salir es un **resultado** (en francés, *issue*). Aquí hay 4 resultados, uno por bola.\n\nEn CM2 decías «una posibilidad entre cuatro de sacar la roja». En 6e escribes ese número: la **probabilidad** de sacar la bola roja es **1/4**.',
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'Calculer une probabilité',
            es: 'Calcular una probabilidad',
          },
          body: {
            fr: 'Si toutes les issues ont la même chance, la probabilité d’un événement est : **issues favorables ÷ nombre total d’issues**. Une issue est favorable quand elle réalise l’événement.\n\nTirer une boule verte : 3 issues favorables sur 4, la probabilité est 3/4.',
            es: 'Si todos los resultados tienen la misma posibilidad, la probabilidad de un evento es: **resultados favorables ÷ número total de resultados**. Un resultado es favorable cuando cumple el evento.\n\nSacar una bola verde: 3 resultados favorables de 4, la probabilidad es 3/4.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'De l’impossible au certain',
            es: 'De lo imposible a lo seguro',
          },
          visual: {
            kind: 'number-line',
            min: 0,
            max: 1,
            step: 0.25,
            labelEvery: 4,
            marks: [
              { value: 0.25, label: '1/4' },
              { value: 0.75, label: '3/4' },
            ],
          },
          caption: {
            fr: 'Une probabilité est toujours entre 0 et 1. 0 veut dire impossible, 1 veut dire certain. Tirer la rouge (1/4) est moins probable que tirer une verte (3/4).',
            es: 'Una probabilidad siempre está entre 0 y 1. 0 significa imposible y 1 significa seguro. Sacar la roja (1/4) es menos probable que sacar una verde (3/4).',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Trois écritures de la même probabilité',
            es: 'Tres maneras de escribir la misma probabilidad',
          },
          steps: [
            {
              text: {
                fr: 'En fraction : 1 issue favorable sur 4 issues, la probabilité est **1/4**.',
                es: 'Como fracción: 1 resultado favorable de 4 resultados, la probabilidad es **1/4**.',
              },
              visual: {
                kind: 'fraction',
                numerator: 1,
                denominator: 4,
                shape: 'barre',
              },
            },
            {
              text: {
                fr: 'En nombre décimal : 1/4 = 25/100 = **0,25**.',
                es: 'Como número decimal: 1/4 = 25/100 = **0,25**.',
              },
            },
            {
              text: {
                fr: 'En pourcentage : 25/100 se dit aussi **25 %**. C’est 25 cases sur 100.',
                es: 'Como porcentaje: 25/100 también se dice **25 %**. Son 25 casillas de 100.',
              },
              visual: { kind: 'grid', rows: 10, cols: 10, filled: 25 },
            },
          ],
        },
        {
          kind: 'lab',
          title: { fr: 'Colorie des pourcentages', es: 'Colorea porcentajes' },
          lab: { id: 'decimal-grid', mode: 'pourcentage' },
          caption: {
            fr: 'Le carré entier vaut 1 : c’est le certain. Une probabilité de 0,25, c’est 25 cases sur 100, soit 25 %.',
            es: 'El cuadrado entero vale 1: es lo seguro. Una probabilidad de 0,25 son 25 casillas de 100, es decir, 25 %.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Le piège : comparer les issues entre elles',
            es: 'La trampa: comparar los resultados entre sí',
          },
          body: {
            fr: 'Avec 1 boule rouge et 3 vertes, une erreur fréquente est d’écrire 1/3 pour la rouge. On a alors comparé la rouge aux vertes. Une probabilité compare les issues favorables à **toutes** les issues : 1/4.\n\nUne probabilité n’est jamais plus grande que 1. Si tu trouves une fraction plus grande que 1, comme 4/1, tu as inversé les deux nombres.',
            es: 'Con 1 bola roja y 3 verdes, un error frecuente es escribir 1/3 para la roja. Así se compara la roja con las verdes. Una probabilidad compara los resultados favorables con **todos** los resultados: 1/4.\n\nUna probabilidad nunca es mayor que 1. Si obtienes una fracción mayor que 1, como 4/1, invertiste los dos números.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-probabilite',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Un sac contient 10 jetons : 3 bleus et 7 jaunes. Quelle est la probabilité de tirer un jeton bleu ? Écris-la en nombre décimal.',
              es: 'Una bolsa contiene 10 fichas: 3 azules y 7 amarillas. ¿Cuál es la probabilidad de sacar una ficha azul? Escríbela como número decimal.',
            },
            answers: ['0,3'],
            hint: {
              fr: 'Combien d’issues en tout ? Combien sont favorables ?',
              es: '¿Cuántos resultados hay en total? ¿Cuántos son favorables?',
            },
            explanation: {
              fr: '3 issues favorables sur 10 : 3/10 = 0,3. Tu peux aussi l’écrire 30 %.',
              es: '3 resultados favorables de 10: 3/10 = 0,3. También puedes escribirla 30 %.',
            },
          },
        },
      ],
    },
    {
      id: 'frequence',
      title: {
        fr: 'Répéter une expérience et calculer une fréquence',
        es: 'Repetir un experimento y calcular una frecuencia relativa',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Léo lance une pièce de monnaie. La probabilité d’obtenir « face » est 1/2, soit 0,5. Il lance la pièce 10 fois et obtient 7 fois « face ». La pièce est-elle truquée ?\n\nPour comparer, Léo calcule la **fréquence** de « face » : le nombre de « face » divisé par le nombre de lancers. Ici, 7/10 = 0,7. Puis il recommence avec beaucoup plus de lancers.',
            es: 'Léo lanza una moneda. La probabilidad de que salga cara es 1/2, es decir, 0,5. Lanza la moneda 10 veces y sale cara 7 veces. ¿Estará trucada la moneda?\n\nPara comparar, Léo calcula la **frecuencia relativa** de cara (en francés, *fréquence*): el número de caras dividido entre el número de lanzamientos. Aquí, 7/10 = 0,7. Luego vuelve a empezar con muchos más lanzamientos.',
          },
        },
        {
          kind: 'table',
          caption: { fr: 'Les lancers de Léo', es: 'Los lanzamientos de Léo' },
          headers: [
            { fr: 'Lancers', es: 'Lanzamientos' },
            { fr: 'Nombre de « face »', es: 'Veces que salió cara' },
            { fr: 'Fréquence de « face »', es: 'Frecuencia relativa de cara' },
          ],
          rows: [
            ['10', '7', '0,7'],
            ['100', '46', '0,46'],
            ['1 000', '508', '0,508'],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'La fréquence se rapproche de la probabilité',
            es: 'La frecuencia relativa se acerca a la probabilidad',
          },
          body: {
            fr: 'Sur 10 lancers, la fréquence peut tomber loin de 0,5. Sur 1 000 lancers, elle en est presque toujours proche.\n\nPlus tu répètes une expérience, plus la fréquence a tendance à se rapprocher de la probabilité. 7 « face » sur 10 lancers ne prouvent donc pas que la pièce est truquée.',
            es: 'Con 10 lanzamientos, la frecuencia relativa puede quedar lejos de 0,5. Con 1 000 lanzamientos, casi siempre queda cerca.\n\nCuanto más repites un experimento, más tiende la frecuencia relativa a acercarse a la probabilidad. Por eso, 7 caras en 10 lanzamientos no prueban que la moneda esté trucada.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Construis le diagramme des 100 lancers',
            es: 'Construye el gráfico de los 100 lanzamientos',
          },
          lab: {
            id: 'bar-chart',
            title: {
              fr: '100 lancers d’un dé',
              es: '100 lanzamientos de un dado',
            },
            unit: { fr: 'lancers', es: 'lanzamientos' },
            data: [
              { label: '1', value: 15 },
              { label: '2', value: 18 },
              { label: '3', value: 16 },
              { label: '4', value: 17 },
              { label: '5', value: 19 },
              { label: '6', value: 15 },
            ],
          },
          caption: {
            fr: 'Ravi a lancé un dé 100 fois. La probabilité de chaque nombre est 1/6, à peu près 0,17. Regarde si les six barres ont presque la même hauteur.',
            es: 'Ravi lanzó un dado 100 veces. La probabilidad de cada número es 1/6, más o menos 0,17. Mira si las seis barras tienen casi la misma altura.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Le hasard n’a pas de mémoire',
            es: 'El azar no tiene memoria',
          },
          body: {
            fr: 'Après cinq « face » de suite, le lancer suivant a toujours une probabilité de 1/2 de donner « face ». La pièce ne se souvient pas des lancers d’avant.',
            es: 'Después de cinco caras seguidas, el lanzamiento siguiente sigue teniendo una probabilidad de 1/2 de dar cara. La moneda no recuerda los lanzamientos anteriores.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-frequence',
            kind: 'choice',
            prompt: {
              fr: 'Inès lance un dé 50 fois. Elle obtient le 6 onze fois. Quelle est la fréquence du 6 ?',
              es: 'Inès lanza un dado 50 veces. Saca el 6 once veces. ¿Cuál es la frecuencia relativa del 6?',
            },
            options: [
              { id: 'a', text: '0,22' },
              { id: 'b', text: '11' },
              { id: 'c', text: '1/6' },
              { id: 'd', text: '0,11' },
            ],
            answer: 'a',
            hint: {
              fr: 'Divise le nombre de 6 obtenus par le nombre total de lancers.',
              es: 'Divide el número de veces que salió el 6 entre el número total de lanzamientos.',
            },
            explanation: {
              fr: '11/50 = 22/100 = 0,22. 11 est l’effectif, 1/6 est la probabilité, et 0,11 compterait 100 lancers au lieu de 50. Sur 50 lancers, la fréquence peut s’écarter un peu de 1/6.',
              es: '11/50 = 22/100 = 0,22. 11 es la frecuencia absoluta, 1/6 es la probabilidad y 0,11 contaría 100 lanzamientos en vez de 50. Con 50 lanzamientos, la frecuencia relativa puede alejarse un poco de 1/6.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'L’**effectif** d’une réponse est le nombre de fois où elle apparaît. La somme des effectifs est le nombre de personnes interrogées.',
      es: 'La **frecuencia absoluta** de una respuesta es el número de veces que aparece. La suma de las frecuencias absolutas es el número de personas encuestadas.',
    },
    {
      fr: 'Un diagramme en barres compare des effectifs, un diagramme circulaire montre des parts du total, un graphique montre une évolution.',
      es: 'Un gráfico de barras compara frecuencias absolutas, un gráfico circular muestra partes del total y un gráfico de líneas muestra un cambio.',
    },
    {
      fr: 'Si les issues ont toutes la même chance, **probabilité** = issues favorables ÷ nombre total d’issues. C’est un nombre entre 0 et 1.',
      es: 'Si todos los resultados tienen la misma posibilidad, **probabilidad** = resultados favorables ÷ número total de resultados. Es un número entre 0 y 1.',
    },
    {
      fr: 'Une probabilité s’écrit en fraction, en nombre décimal ou en pourcentage : 1/4 = 0,25 = 25 %.',
      es: 'Una probabilidad se escribe como fracción, como número decimal o como porcentaje: 1/4 = 0,25 = 25 %.',
    },
    {
      fr: 'La **fréquence** est l’effectif divisé par le nombre d’essais. Plus on répète l’expérience, plus elle a tendance à se rapprocher de la probabilité.',
      es: 'La **frecuencia relativa** es la frecuencia absoluta dividida entre el número de intentos. Cuanto más se repite el experimento, más tiende a acercarse a la probabilidad.',
    },
  ],
  terms: [
    {
      term: { fr: 'effectif', es: 'effectif (frecuencia absoluta)' },
      definition: {
        fr: 'Le nombre de fois où une réponse apparaît dans les données.',
        es: 'El número de veces que una respuesta aparece en los datos.',
      },
    },
    {
      term: { fr: 'filtrer', es: 'filtrer (filtrar)' },
      definition: {
        fr: 'Garder seulement les lignes d’un tableau qui respectent une condition.',
        es: 'Quedarse solo con las filas de una tabla que cumplen una condición.',
      },
    },
    {
      term: {
        fr: 'diagramme circulaire',
        es: 'diagramme circulaire (gráfico circular)',
      },
      definition: {
        fr: 'Un disque coupé en parts. Chaque part montre la place d’une réponse dans le total.',
        es: 'Un disco cortado en partes. Cada parte muestra el lugar de una respuesta en el total.',
      },
    },
    {
      term: { fr: 'graphique', es: 'graphique (gráfico de líneas)' },
      definition: {
        fr: 'Des points reliés qui montrent comment une grandeur change, souvent au fil du temps.',
        es: 'Puntos unidos que muestran cómo cambia una magnitud, a menudo con el paso del tiempo.',
      },
    },
    {
      term: { fr: 'issue', es: 'issue (resultado)' },
      definition: {
        fr: 'Un résultat possible d’une expérience : 1, 2, 3, 4, 5 ou 6 pour un dé.',
        es: 'Un resultado posible de un experimento: 1, 2, 3, 4, 5 o 6 en un dado.',
      },
    },
    {
      term: { fr: 'probabilité', es: 'probabilité (probabilidad)' },
      definition: {
        fr: 'Un nombre entre 0 et 1 qui dit quelle chance un événement a de se produire.',
        es: 'Un número entre 0 y 1 que dice qué posibilidad tiene un evento de ocurrir.',
      },
    },
    {
      term: { fr: 'fréquence', es: 'fréquence (frecuencia relativa)' },
      definition: {
        fr: 'Le nombre de fois où une issue est sortie, divisé par le nombre d’essais.',
        es: 'El número de veces que salió un resultado, dividido entre el número de intentos.',
      },
    },
  ],
  practice: [
    {
      id: 'total-fruits',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Les élèves d’une classe ont choisi leur fruit préféré. Combien d’élèves ont répondu en tout ?',
        es: 'Los alumnos de una clase eligieron su fruta favorita. ¿Cuántos alumnos respondieron en total?',
      },
      visual: {
        kind: 'table',
        headers: [
          { fr: 'Fruit', es: 'Fruta' },
          { fr: 'Effectif', es: 'Frecuencia absoluta' },
        ],
        rows: [
          [{ fr: 'Mangue', es: 'Mango' }, '8'],
          [{ fr: 'Banane', es: 'Banano' }, '5'],
          [{ fr: 'Papaye', es: 'Papaya' }, '4'],
          [{ fr: 'Ananas', es: 'Piña' }, '3'],
        ],
      },
      answers: ['20'],
      hint: {
        fr: 'Chaque élève a donné une seule réponse. Additionne les effectifs.',
        es: 'Cada alumno dio una sola respuesta. Suma las frecuencias absolutas.',
      },
      explanation: {
        fr: '8 + 5 + 4 + 3 = 20. La somme des effectifs donne le nombre de personnes interrogées.',
        es: '8 + 5 + 4 + 3 = 20. La suma de las frecuencias absolutas da el número de personas encuestadas.',
      },
    },
    {
      id: 'filtrer-deux-conditions',
      kind: 'multi',
      prompt: {
        fr: 'Filtre ce tableau avec deux conditions : « sport : football » et « âge : 12 ans ». Quelles lignes restent ?',
        es: 'Filtra esta tabla con dos condiciones: «deporte: fútbol» y «edad: 12 años». ¿Qué filas quedan?',
      },
      visual: {
        kind: 'table',
        headers: [
          { fr: 'Prénom', es: 'Nombre' },
          { fr: 'Âge', es: 'Edad' },
          { fr: 'Sport', es: 'Deporte' },
        ],
        rows: [
          ['Sofía', '11', { fr: 'Natation', es: 'Natación' }],
          ['Nam', '12', { fr: 'Football', es: 'Fútbol' }],
          ['Aïcha', '11', { fr: 'Football', es: 'Fútbol' }],
          ['Mateo', '10', { fr: 'Basket', es: 'Baloncesto' }],
          ['Zara', '12', { fr: 'Football', es: 'Fútbol' }],
          ['Tomás', '12', { fr: 'Natation', es: 'Natación' }],
        ],
      },
      options: [
        { id: 'sofia', text: 'Sofía' },
        { id: 'nam', text: 'Nam' },
        { id: 'aicha', text: 'Aïcha' },
        { id: 'mateo', text: 'Mateo' },
        { id: 'zara', text: 'Zara' },
        { id: 'tomas', text: 'Tomás' },
      ],
      answers: ['nam', 'zara'],
      hint: {
        fr: 'Une ligne reste seulement si elle respecte les deux conditions à la fois.',
        es: 'Una fila queda solo si cumple las dos condiciones a la vez.',
      },
      explanation: {
        fr: 'Nam et Zara jouent au football et ont 12 ans. Aïcha joue au football mais a 11 ans. Tomás a 12 ans mais fait de la natation.',
        es: 'Nam y Zara juegan fútbol y tienen 12 años. Aïcha juega fútbol pero tiene 11 años. Tomás tiene 12 años pero hace natación.',
      },
    },
    {
      id: 'ecart-barres',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Ce diagramme montre le sport préféré des élèves. Combien d’élèves de plus ont choisi le football plutôt que la danse ?',
        es: 'Este gráfico muestra el deporte favorito de los alumnos. ¿Cuántos alumnos más eligieron fútbol que baile?',
      },
      visual: {
        kind: 'bars',
        unit: { fr: 'élèves', es: 'alumnos' },
        data: [
          { label: { fr: 'Football', es: 'Fútbol' }, value: 9 },
          { label: { fr: 'Natation', es: 'Natación' }, value: 6 },
          { label: { fr: 'Basket', es: 'Baloncesto' }, value: 4 },
          { label: { fr: 'Danse', es: 'Baile' }, value: 5 },
        ],
      },
      answers: ['4'],
      hint: {
        fr: 'Lis la valeur des deux barres, puis calcule l’écart.',
        es: 'Lee el valor de las dos barras y luego calcula la diferencia.',
      },
      explanation: {
        fr: 'Football : 9 élèves. Danse : 5 élèves. 9 − 5 = 4 élèves de plus.',
        es: 'Fútbol: 9 alumnos. Baile: 5 alumnos. 9 − 5 = 4 alumnos más.',
      },
    },
    {
      id: 'role-graphiques',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque façon de présenter des données à ce qu’elle montre le mieux.',
        es: 'Une cada forma de presentar datos con lo que mejor muestra.',
      },
      pairs: [
        {
          id: 'barres',
          left: { fr: 'Diagramme en barres', es: 'Gráfico de barras' },
          right: {
            fr: 'Comparer des effectifs d’un coup d’œil',
            es: 'Comparar frecuencias absolutas de un vistazo',
          },
        },
        {
          id: 'circulaire',
          left: { fr: 'Diagramme circulaire', es: 'Gráfico circular' },
          right: {
            fr: 'Voir la part de chaque réponse dans le total',
            es: 'Ver la parte de cada respuesta en el total',
          },
        },
        {
          id: 'courbe',
          left: { fr: 'Graphique (courbe)', es: 'Gráfico de líneas' },
          right: {
            fr: 'Suivre une grandeur qui change au fil du temps',
            es: 'Seguir una magnitud que cambia con el tiempo',
          },
        },
        {
          id: 'tableau',
          left: { fr: 'Tableau d’effectifs', es: 'Tabla de frecuencias' },
          right: {
            fr: 'Lire le nombre exact de chaque réponse',
            es: 'Leer el número exacto de cada respuesta',
          },
        },
      ],
      hint: {
        fr: 'Demande-toi ce que l’on regarde en premier : des longueurs, des parts, une ligne ou des nombres.',
        es: 'Pregúntate qué se mira primero: longitudes, partes, una línea o números.',
      },
      explanation: {
        fr: 'Les barres se comparent par leur longueur. Le disque montre des parts du total. La ligne d’un graphique suit une évolution. Le tableau donne les nombres exacts.',
        es: 'Las barras se comparan por su longitud. El disco muestra partes del total. La línea de un gráfico sigue un cambio. La tabla da los números exactos.',
      },
    },
    {
      id: 'parts-du-disque',
      kind: 'cloze',
      prompt: {
        fr: 'Un diagramme circulaire montre les réponses de 40 élèves. Complète.',
        es: 'Un gráfico circular muestra las respuestas de 40 alumnos. Completa.',
      },
      text: {
        fr: 'La moitié du disque représente {1} élèves. Un quart du disque représente {2} élèves. Un huitième du disque représente {3} élèves.',
        es: 'La mitad del disco representa {1} alumnos. Un cuarto del disco representa {2} alumnos. Un octavo del disco representa {3} alumnos.',
      },
      gaps: [
        { id: '1', options: ['20', '2', '40'], answer: 0 },
        { id: '2', options: ['4', '10', '25'], answer: 1 },
        { id: '3', options: ['8', '5', '12'], answer: 1 },
      ],
      hint: {
        fr: 'Le disque entier vaut 40 élèves. Partage 40 en 2, en 4, puis en 8.',
        es: 'El disco entero vale 40 alumnos. Reparte 40 en 2, en 4 y luego en 8.',
      },
      explanation: {
        fr: '40 ÷ 2 = 20, 40 ÷ 4 = 10 et 40 ÷ 8 = 5. Une part du disque se lit toujours par rapport au total.',
        es: '40 ÷ 2 = 20, 40 ÷ 4 = 10 y 40 ÷ 8 = 5. Una parte del disco siempre se lee con respecto al total.',
      },
    },
    {
      id: 'croissance-plante',
      kind: 'choice',
      prompt: {
        fr: 'Hugo mesure sa plante chaque semaine pour tracer un graphique. Entre quelles semaines la ligne monte-t-elle le plus ?',
        es: 'Hugo mide su planta cada semana para trazar un gráfico de líneas. ¿Entre qué semanas sube más la línea?',
      },
      visual: {
        kind: 'table',
        headers: [
          { fr: 'Semaine', es: 'Semana' },
          { fr: 'Hauteur (cm)', es: 'Altura (cm)' },
        ],
        rows: [
          ['1', '2'],
          ['2', '5'],
          ['3', '9'],
          ['4', '12'],
          ['5', '13'],
        ],
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'Entre la semaine 2 et la semaine 3',
            es: 'Entre la semana 2 y la semana 3',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'Entre la semaine 4 et la semaine 5',
            es: 'Entre la semana 4 y la semana 5',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Entre la semaine 1 et la semaine 2',
            es: 'Entre la semana 1 y la semana 2',
          },
        },
        {
          id: 'd',
          text: {
            fr: 'Entre la semaine 3 et la semaine 4',
            es: 'Entre la semana 3 y la semana 4',
          },
        },
      ],
      answer: 'a',
      hint: {
        fr: 'La ligne monte le plus là où la plante grandit le plus. Calcule chaque hausse.',
        es: 'La línea sube más donde la planta crece más. Calcula cada aumento.',
      },
      explanation: {
        fr: 'Les hausses sont 3 cm, 4 cm, 3 cm, puis 1 cm. La plus forte va de 5 cm à 9 cm, entre la semaine 2 et la semaine 3. À la semaine 5, la plante est la plus haute, mais elle a grandi de 1 cm seulement.',
        es: 'Los aumentos son 3 cm, 4 cm, 3 cm y luego 1 cm. El mayor va de 5 cm a 9 cm, entre la semana 2 y la semana 3. En la semana 5 la planta es la más alta, pero solo creció 1 cm.',
      },
    },
    {
      id: 'zero-ou-un',
      kind: 'classify',
      prompt: {
        fr: 'Tu lances un dé à six faces, numérotées de 1 à 6. Range chaque événement selon sa probabilité.',
        es: 'Lanzas un dado de seis caras, numeradas del 1 al 6. Clasifica cada evento según su probabilidad.',
      },
      categories: [
        { id: 'zero', label: { fr: 'Probabilité 0', es: 'Probabilidad 0' } },
        { id: 'entre', label: { fr: 'Entre 0 et 1', es: 'Entre 0 y 1' } },
        { id: 'un', label: { fr: 'Probabilité 1', es: 'Probabilidad 1' } },
      ],
      items: [
        {
          id: 'sept',
          text: { fr: 'Obtenir 7', es: 'Sacar 7' },
          category: 'zero',
        },
        {
          id: 'quatre',
          text: { fr: 'Obtenir 4', es: 'Sacar 4' },
          category: 'entre',
        },
        {
          id: 'un-a-six',
          text: {
            fr: 'Obtenir un nombre de 1 à 6',
            es: 'Sacar un número del 1 al 6',
          },
          category: 'un',
        },
        {
          id: 'pair',
          text: { fr: 'Obtenir un nombre pair', es: 'Sacar un número par' },
          category: 'entre',
        },
        {
          id: 'obtenir-zero',
          text: { fr: 'Obtenir 0', es: 'Sacar 0' },
          category: 'zero',
        },
        {
          id: 'moins-de-dix',
          text: {
            fr: 'Obtenir un nombre plus petit que 10',
            es: 'Sacar un número menor que 10',
          },
          category: 'un',
        },
      ],
      hint: {
        fr: 'Probabilité 0 : aucune issue ne convient. Probabilité 1 : toutes les issues conviennent.',
        es: 'Probabilidad 0: ningún resultado sirve. Probabilidad 1: todos los resultados sirven.',
      },
      explanation: {
        fr: 'Le dé ne porte ni 0 ni 7 : probabilité 0, impossible. Toutes les faces sont entre 1 et 6, et plus petites que 10 : probabilité 1, certain. Obtenir 4 (1/6) ou un nombre pair (3/6) est possible sans être certain.',
        es: 'El dado no tiene ni 0 ni 7: probabilidad 0, imposible. Todas las caras están entre 1 y 6 y son menores que 10: probabilidad 1, seguro. Sacar 4 (1/6) o un número par (3/6) es posible sin ser seguro.',
      },
    },
    {
      id: 'roue-secteurs',
      kind: 'choice',
      prompt: {
        fr: 'Une roue est partagée en 8 secteurs égaux : 3 jaunes et 5 bleus. Tu la fais tourner. Quelle est la probabilité que la flèche s’arrête sur le jaune ?',
        es: 'Una ruleta está dividida en 8 sectores iguales: 3 amarillos y 5 azules. La haces girar. ¿Cuál es la probabilidad de que la flecha se detenga en amarillo?',
      },
      options: [
        { id: 'a', text: '3/8' },
        { id: 'b', text: '3/5' },
        { id: 'c', text: '5/8' },
        { id: 'd', text: '1/8' },
      ],
      answer: 'a',
      hint: {
        fr: 'Combien de secteurs en tout ? Combien sont jaunes ?',
        es: '¿Cuántos sectores hay en total? ¿Cuántos son amarillos?',
      },
      explanation: {
        fr: 'Il y a 8 secteurs de même taille et 3 sont jaunes : 3/8. 3/5 compare le jaune au bleu au lieu de comparer à tous les secteurs. 5/8 est la probabilité du bleu.',
        es: 'Hay 8 sectores del mismo tamaño y 3 son amarillos: 3/8. 3/5 compara el amarillo con el azul en vez de compararlo con todos los sectores. 5/8 es la probabilidad del azul.',
      },
    },
    {
      id: 'ranger-probabilites',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: 'Range ces probabilités de la plus petite à la plus grande.',
        es: 'Ordena estas probabilidades de la menor a la mayor.',
      },
      items: [
        { id: 'a', text: '0,05' },
        { id: 'b', text: '1/4' },
        { id: 'c', text: '0,3' },
        { id: 'd', text: '50 %' },
        { id: 'e', text: '9/10' },
      ],
      hint: {
        fr: 'Écris-les toutes en nombre décimal pour les comparer.',
        es: 'Escríbelas todas como número decimal para compararlas.',
      },
      explanation: {
        fr: 'En nombre décimal : 0,05 < 0,25 < 0,3 < 0,5 < 0,9. Donc 0,05 < 1/4 < 0,3 < 50 % < 9/10.',
        es: 'Como número decimal: 0,05 < 0,25 < 0,3 < 0,5 < 0,9. Entonces 0,05 < 1/4 < 0,3 < 50 % < 9/10.',
      },
    },
    {
      id: 'sac-de-billes',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Un sac contient 8 billes rouges, 7 billes bleues et 5 billes vertes. Tu tires une bille sans regarder. Quelle est la probabilité de tirer une bille bleue ? Écris-la en nombre décimal.',
        es: 'Una bolsa contiene 8 canicas rojas, 7 canicas azules y 5 canicas verdes. Sacas una canica sin mirar. ¿Cuál es la probabilidad de sacar una canica azul? Escríbela como número decimal.',
      },
      answers: ['0,35'],
      hint: {
        fr: 'Compte d’abord toutes les billes. Puis cherche une fraction égale sur 100.',
        es: 'Cuenta primero todas las canicas. Luego busca una fracción igual sobre 100.',
      },
      explanation: {
        fr: '8 + 7 + 5 = 20 billes, dont 7 bleues : 7/20 = 35/100 = 0,35.',
        es: '8 + 7 + 5 = 20 canicas, de las cuales 7 son azules: 7/20 = 35/100 = 0,35.',
      },
    },
    {
      id: 'capsule-frequence',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Yuki lance une capsule de bouteille 40 fois. Elle retombe 26 fois l’ouverture vers le haut. Quelle est la fréquence de cette issue ? Écris-la en nombre décimal.',
        es: 'Yuki lanza una tapa de botella 40 veces. Cae 26 veces con la abertura hacia arriba. ¿Cuál es la frecuencia relativa de ese resultado? Escríbela como número decimal.',
      },
      answers: ['0,65'],
      hint: {
        fr: 'Divise le nombre de fois observé par le nombre de lancers. Cherche une fraction égale sur 100.',
        es: 'Divide el número de veces observado entre el número de lanzamientos. Busca una fracción igual sobre 100.',
      },
      explanation: {
        fr: '26/40 = 13/20 = 65/100 = 0,65. Les deux côtés d’une capsule ne sont pas pareils : tu ne peux pas trouver sa probabilité en comptant des issues. La fréquence sur beaucoup de lancers en donne une idée.',
        es: '26/40 = 13/20 = 65/100 = 0,65. Los dos lados de una tapa no son iguales: no puedes hallar su probabilidad contando resultados. La frecuencia relativa en muchos lanzamientos da una idea de ella.',
      },
    },
    {
      id: 'tombola',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Pour la fête de l’école, Diego met 50 tickets dans une boîte, dont 10 gagnants. Quelle est la probabilité de tirer un ticket gagnant ? Écris-la en pourcentage.',
        es: 'Para la fiesta de la escuela, Diego pone 50 boletos en una caja, de los cuales 10 son ganadores. ¿Cuál es la probabilidad de sacar un boleto ganador? Escríbela como porcentaje.',
      },
      answers: ['20'],
      suffix: '%',
      hint: {
        fr: 'Écris la fraction, puis cherche une fraction égale sur 100.',
        es: 'Escribe la fracción y luego busca una fracción igual sobre 100.',
      },
      explanation: {
        fr: '10 tickets gagnants sur 50 : 10/50 = 20/100 = 20 %. Un ticket sur cinq gagne.',
        es: '10 boletos ganadores de 50: 10/50 = 20/100 = 20 %. Uno de cada cinco boletos gana.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-effectif-manquant',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: '30 élèves ont choisi un sport. Il manque un effectif dans le tableau. Combien d’élèves ont choisi la natation ?',
        es: '30 alumnos eligieron un deporte. Falta una frecuencia absoluta en la tabla. ¿Cuántos alumnos eligieron natación?',
      },
      visual: {
        kind: 'table',
        headers: [
          { fr: 'Sport', es: 'Deporte' },
          { fr: 'Effectif', es: 'Frecuencia absoluta' },
        ],
        rows: [
          [{ fr: 'Football', es: 'Fútbol' }, '11'],
          [{ fr: 'Natation', es: 'Natación' }, '?'],
          [{ fr: 'Basket', es: 'Baloncesto' }, '7'],
          [{ fr: 'Danse', es: 'Baile' }, '5'],
          [{ fr: 'Total', es: 'Total' }, '30'],
        ],
      },
      answers: ['7'],
      explanation: {
        fr: '11 + 7 + 5 = 23 élèves pour les autres sports. 30 − 23 = 7 élèves pour la natation.',
        es: '11 + 7 + 5 = 23 alumnos para los otros deportes. 30 − 23 = 7 alumnos para natación.',
      },
    },
    {
      id: 'quiz-filtre',
      kind: 'multi',
      prompt: {
        fr: 'Filtre le tableau avec deux conditions : « classe : 6e A » et « trajet de plus de 15 minutes ». Quelles lignes restent ?',
        es: 'Filtra la tabla con dos condiciones: «clase: 6e A» y «trayecto de más de 15 minutos». ¿Qué filas quedan?',
      },
      visual: {
        kind: 'table',
        headers: [
          { fr: 'Prénom', es: 'Nombre' },
          { fr: 'Classe', es: 'Clase' },
          { fr: 'Trajet (min)', es: 'Trayecto (min)' },
        ],
        rows: [
          ['Ana', '6e A', '12'],
          ['Bilal', '6e B', '30'],
          ['Chloé', '6e A', '25'],
          ['Mei', '6e B', '8'],
          ['Rahim', '6e A', '18'],
          ['Lina', '6e B', '20'],
        ],
      },
      options: [
        { id: 'ana', text: 'Ana' },
        { id: 'bilal', text: 'Bilal' },
        { id: 'chloe', text: 'Chloé' },
        { id: 'mei', text: 'Mei' },
        { id: 'rahim', text: 'Rahim' },
        { id: 'lina', text: 'Lina' },
      ],
      answers: ['chloe', 'rahim'],
      explanation: {
        fr: 'Chloé (25 min) et Rahim (18 min) sont en 6e A et mettent plus de 15 minutes. Ana est en 6e A mais met 12 minutes. Bilal et Lina mettent plus de 15 minutes mais sont en 6e B.',
        es: 'Chloé (25 min) y Rahim (18 min) están en 6e A y tardan más de 15 minutos. Ana está en 6e A pero tarda 12 minutos. Bilal y Lina tardan más de 15 minutos pero están en 6e B.',
      },
    },
    {
      id: 'quiz-barres',
      kind: 'choice',
      prompt: {
        fr: 'Quel trajet a un effectif deux fois plus grand que celui du vélo ?',
        es: '¿Qué transporte tiene una frecuencia absoluta dos veces mayor que la de la bicicleta?',
      },
      visual: {
        kind: 'bars',
        unit: { fr: 'élèves', es: 'alumnos' },
        data: [
          { label: { fr: 'Bus', es: 'Autobús' }, value: 10 },
          { label: { fr: 'À pied', es: 'A pie' }, value: 8 },
          { label: { fr: 'Vélo', es: 'Bicicleta' }, value: 4 },
          { label: { fr: 'Voiture', es: 'Carro' }, value: 6 },
        ],
      },
      options: [
        { id: 'bus', text: { fr: 'Le bus', es: 'El autobús' } },
        { id: 'a-pied', text: { fr: 'À pied', es: 'A pie' } },
        { id: 'voiture', text: { fr: 'La voiture', es: 'El carro' } },
      ],
      answer: 'a-pied',
      explanation: {
        fr: 'Le vélo a un effectif de 4. 2 × 4 = 8 : c’est l’effectif de « à pied ». La voiture a 2 élèves de plus que le vélo, pas deux fois plus.',
        es: 'La bicicleta tiene una frecuencia absoluta de 4. 2 × 4 = 8: es la frecuencia absoluta de «a pie». El carro tiene 2 alumnos más que la bicicleta, no el doble.',
      },
    },
    {
      id: 'quiz-circulaire',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Un diagramme circulaire montre les réponses de 32 élèves. La part « bus » occupe un huitième du disque. Combien d’élèves prennent le bus ?',
        es: 'Un gráfico circular muestra las respuestas de 32 alumnos. La parte «autobús» ocupa un octavo del disco. ¿Cuántos alumnos toman el autobús?',
      },
      answers: ['4'],
      explanation: {
        fr: 'Un huitième du total : 32 ÷ 8 = 4 élèves.',
        es: 'Un octavo del total: 32 ÷ 8 = 4 alumnos.',
      },
    },
    {
      id: 'quiz-courbe',
      kind: 'choice',
      prompt: {
        fr: 'Sur un graphique de température, la ligne descend entre 16 h et 18 h. Que peux-tu dire ?',
        es: 'En un gráfico de líneas de temperatura, la línea baja entre las 16 h y las 18 h. ¿Qué puedes decir?',
      },
      options: [
        {
          id: 'a',
          text: {
            fr: 'La température baisse entre 16 h et 18 h.',
            es: 'La temperatura baja entre las 16 h y las 18 h.',
          },
        },
        {
          id: 'b',
          text: {
            fr: 'La température monte entre 16 h et 18 h.',
            es: 'La temperatura sube entre las 16 h y las 18 h.',
          },
        },
        {
          id: 'c',
          text: {
            fr: 'Il fait moins de 0 °C à 18 h.',
            es: 'Hace menos de 0 °C a las 18 h.',
          },
        },
      ],
      answer: 'a',
      explanation: {
        fr: 'Une ligne qui descend montre une grandeur qui diminue. Elle ne dit pas que la température passe sous 0 °C : pour le savoir, tu lis la valeur sur l’axe vertical.',
        es: 'Una línea que baja muestra una magnitud que disminuye. No dice que la temperatura esté bajo 0 °C: para saberlo, lees el valor en el eje vertical.',
      },
    },
    {
      id: 'quiz-de-pair',
      kind: 'choice',
      prompt: {
        fr: 'Tu lances un dé à six faces. Quelle est la probabilité d’obtenir un nombre pair ?',
        es: 'Lanzas un dado de seis caras. ¿Cuál es la probabilidad de sacar un número par?',
      },
      options: [
        { id: 'a', text: '1/2' },
        { id: 'b', text: '1/6' },
        { id: 'c', text: '3' },
        { id: 'd', text: '1/3' },
      ],
      answer: 'a',
      explanation: {
        fr: 'Les issues favorables sont 2, 4 et 6 : 3 issues sur 6, et 3/6 = 1/2. Le nombre 3 compte les issues favorables. Ce n’est pas une probabilité, car une probabilité est entre 0 et 1.',
        es: 'Los resultados favorables son 2, 4 y 6: 3 resultados de 6, y 3/6 = 1/2. El número 3 cuenta los resultados favorables. No es una probabilidad, porque una probabilidad está entre 0 y 1.',
      },
    },
    {
      id: 'quiz-pourcentage',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Une urne contient 4 boules : 3 blanches et 1 noire. Quelle est la probabilité de tirer une boule blanche ? Écris-la en pourcentage.',
        es: 'Una urna contiene 4 bolas: 3 blancas y 1 negra. ¿Cuál es la probabilidad de sacar una bola blanca? Escríbela como porcentaje.',
      },
      answers: ['75'],
      suffix: '%',
      explanation: {
        fr: '3 issues favorables sur 4 : 3/4 = 75/100 = 75 %.',
        es: '3 resultados favorables de 4: 3/4 = 75/100 = 75 %.',
      },
    },
    {
      id: 'quiz-frequence',
      kind: 'choice',
      prompt: {
        fr: 'Lucas lance une pièce 20 fois et obtient « face » 9 fois. Quelle est la fréquence de « face » ?',
        es: 'Lucas lanza una moneda 20 veces y sale cara 9 veces. ¿Cuál es la frecuencia relativa de cara?',
      },
      options: [
        { id: 'a', text: '0,45' },
        { id: 'b', text: '0,09' },
        { id: 'c', text: '9/11' },
        { id: 'd', text: '9' },
      ],
      answer: 'a',
      explanation: {
        fr: '9/20 = 45/100 = 0,45, proche de la probabilité 0,5. 9/11 compare les 9 « face » aux 11 « pile » au lieu de les comparer à tous les lancers.',
        es: '9/20 = 45/100 = 0,45, cerca de la probabilidad 0,5. 9/11 compara las 9 caras con los otros 11 lanzamientos en vez de compararlas con todos los lanzamientos.',
      },
    },
  ],
  flashcards: [
    {
      id: 'effectif',
      front: {
        fr: 'Qu’est-ce que l’effectif d’une réponse ?',
        es: '¿Qué es la frecuencia absoluta de una respuesta?',
      },
      back: {
        fr: 'Le nombre de fois où elle apparaît dans les données.',
        es: 'El número de veces que aparece en los datos.',
      },
    },
    {
      id: 'diagramme-circulaire',
      front: {
        fr: 'Que montre un diagramme circulaire ?',
        es: '¿Qué muestra un gráfico circular?',
      },
      back: {
        fr: 'La part de chaque réponse dans le total.',
        es: 'La parte de cada respuesta en el total.',
      },
    },
    {
      id: 'calcul-probabilite',
      front: {
        fr: 'Comment calculer une probabilité quand toutes les issues ont la même chance ?',
        es: '¿Cómo se calcula una probabilidad cuando todos los resultados tienen la misma posibilidad?',
      },
      back: {
        fr: 'Nombre d’issues favorables divisé par le nombre total d’issues.',
        es: 'Número de resultados favorables dividido entre el número total de resultados.',
      },
    },
    {
      id: 'entre-zero-et-un',
      front: {
        fr: 'Entre quels nombres se trouve toujours une probabilité ?',
        es: '¿Entre qué números está siempre una probabilidad?',
      },
      back: {
        fr: 'Entre 0 (impossible) et 1 (certain).',
        es: 'Entre 0 (imposible) y 1 (seguro).',
      },
    },
    {
      id: 'un-quart',
      front: {
        fr: 'Écris la probabilité 1/4 en nombre décimal et en pourcentage.',
        es: 'Escribe la probabilidad 1/4 como número decimal y como porcentaje.',
      },
      back: '0,25 = 25 %',
    },
    {
      id: 'calcul-frequence',
      front: {
        fr: 'Comment calculer une fréquence ?',
        es: '¿Cómo se calcula una frecuencia relativa?',
      },
      back: {
        fr: 'L’effectif divisé par le nombre d’essais.',
        es: 'La frecuencia absoluta dividida entre el número de intentos.',
      },
    },
    {
      id: 'beaucoup-d-essais',
      front: {
        fr: 'Que devient la fréquence quand on répète beaucoup l’expérience ?',
        es: '¿Qué pasa con la frecuencia relativa cuando se repite muchas veces el experimento?',
      },
      back: {
        fr: 'Elle a tendance à se rapprocher de la probabilité.',
        es: 'Tiende a acercarse a la probabilidad.',
      },
    },
  ],
}
