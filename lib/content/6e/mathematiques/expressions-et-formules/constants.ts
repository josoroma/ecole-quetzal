import type { Lesson } from '@/lib/content/schema'

export const SIXIEME_MATHS_EXPRESSIONS_ET_FORMULES: Lesson = {
  slug: 'expressions-et-formules',
  title: {
    fr: 'Utiliser une formule et chercher un nombre inconnu',
    es: 'Usar una fórmula y buscar un número desconocido',
  },
  summary: {
    fr: 'En CM2, tu complétais des égalités à trou et tu suivais des programmes de calcul. En 6e, tu utilises des formules écrites avec des lettres, tu testes une égalité et tu décris un motif qui grandit.',
    es: 'En CM2 completabas igualdades con un hueco y seguías programas de cálculo. En 6e usas fórmulas escritas con letras, pruebas una igualdad y describes un patrón que crece.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais utiliser une formule en remplaçant chaque lettre par une mesure.',
      es: 'Sé usar una fórmula cambiando cada letra por una medida.',
    },
    {
      fr: 'Je sais écrire un programme de calcul en une seule expression avec des parenthèses.',
      es: 'Sé escribir un programa de cálculo en una sola expresión con paréntesis.',
    },
    {
      fr: 'Je sais tester si une égalité est vraie pour un nombre donné.',
      es: 'Sé probar si una igualdad es verdadera para un número dado.',
    },
    {
      fr: 'Je sais trouver un nombre inconnu à l’aide d’un schéma.',
      es: 'Sé encontrar un número desconocido con ayuda de un esquema.',
    },
    {
      fr: 'Je sais décrire la règle d’un motif qui grandit.',
      es: 'Sé describir la regla de un patrón que crece.',
    },
  ],
  programme: ['maths-cycle3-2025'],
  sections: [
    {
      id: 'formule',
      title: {
        fr: 'Une formule : des lettres à la place des mesures',
        es: 'Una fórmula: letras en lugar de medidas',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Pour entourer un potager rectangulaire de 6 m sur 4 m, Kofi calcule la longueur du grillage : 6 + 4 + 6 + 4 = 20 m. Pour un autre rectangle, il referait le même calcul avec d’autres nombres.\n\nUne **formule** écrit ce calcul une fois pour tous les rectangles. On remplace les mesures par des lettres : L pour la longueur, l pour la largeur. Le périmètre s’écrit **P = 2 × (L + l)**. En CM2, tu calculais déjà des périmètres et des aires ; en 6e, tu retiens les formules.',
            es: 'Para cercar una huerta rectangular de 6 m por 4 m, Kofi calcula el largo de la malla: 6 + 4 + 6 + 4 = 20 m. Para otro rectángulo, volvería a hacer el mismo cálculo con otros números.\n\nUna **fórmula** (*formule*) escribe ese cálculo una sola vez para todos los rectángulos. Se cambian las medidas por letras: L para el largo (*longueur*), l para el ancho (*largeur*). El perímetro se escribe **P = 2 × (L + l)**. En CM2 ya calculabas perímetros y áreas; en 6e te aprendes las fórmulas.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Le potager de Kofi',
            es: 'La huerta de Kofi',
          },
          visual: { kind: 'rectangle', width: 6, height: 4, unit: 'm' },
          caption: {
            fr: 'L = 6 m et l = 4 m. P = 2 × (6 + 4) = 2 × 10 = 20 m.',
            es: 'L = 6 m y l = 4 m. P = 2 × (6 + 4) = 2 × 10 = 20 m.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Quatre formules à retenir',
            es: 'Cuatro fórmulas para recordar',
          },
          headers: [
            { fr: 'Figure', es: 'Figura' },
            { fr: 'Ce qu’on calcule', es: 'Lo que se calcula' },
            { fr: 'Formule', es: 'Fórmula' },
          ],
          rows: [
            [
              { fr: 'Rectangle', es: 'Rectángulo' },
              { fr: 'périmètre', es: 'perímetro' },
              'P = 2 × (L + l)',
            ],
            [
              { fr: 'Rectangle', es: 'Rectángulo' },
              { fr: 'aire', es: 'área' },
              'A = L × l',
            ],
            [
              { fr: 'Carré de côté c', es: 'Cuadrado de lado c' },
              { fr: 'périmètre', es: 'perímetro' },
              'P = 4 × c',
            ],
            [
              { fr: 'Carré de côté c', es: 'Cuadrado de lado c' },
              { fr: 'aire', es: 'área' },
              'A = c × c',
            ],
          ],
        },
        {
          kind: 'steps',
          title: {
            fr: 'Calculer l’aire d’une salle de 7,5 m sur 4 m',
            es: 'Calcular el área de una sala de 7,5 m por 4 m',
          },
          steps: [
            {
              text: {
                fr: 'Écris la formule : A = L × l.',
                es: 'Escribe la fórmula: A = L × l.',
              },
            },
            {
              text: {
                fr: 'Remplace chaque lettre par sa mesure, dans la même unité : L = 7,5 m et l = 4 m.',
                es: 'Cambia cada letra por su medida, en la misma unidad: L = 7,5 m y l = 4 m.',
              },
              visual: { kind: 'rectangle', width: 7.5, height: 4, unit: 'm' },
            },
            {
              text: {
                fr: 'Calcule : A = 7,5 × 4 = 30. L’aire de la salle est **30 m²**.',
                es: 'Calcula: A = 7,5 × 4 = 30. El área de la sala es **30 m²**.',
              },
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Vérifie la formule en comptant les carreaux',
            es: 'Comprueba la fórmula contando los cuadritos',
          },
          lab: { id: 'area-grid', mode: 'rectangle' },
          caption: {
            fr: 'L’aire du rectangle est le nombre de carreaux d’une ligne multiplié par le nombre de lignes.',
            es: 'El área del rectángulo es el número de cuadritos de una fila multiplicado por el número de filas.',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: 'Une lettre, plusieurs valeurs',
            es: 'Una letra, varios valores',
          },
          body: {
            fr: 'Dans une formule, une lettre désigne un nombre qui change d’une figure à l’autre. La même formule sert pour tous les rectangles : seules les valeurs de L et de l changent.',
            es: 'En una fórmula, una letra designa un número que cambia de una figura a otra. La misma fórmula sirve para todos los rectángulos: solo cambian los valores de L y de l.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-perimetre-carre',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Un carré a un côté de 9 cm. Avec la formule P = 4 × c, calcule son périmètre.',
              es: 'Un cuadrado tiene un lado de 9 cm. Con la fórmula P = 4 × c, calcula su perímetro.',
            },
            answers: ['36'],
            suffix: 'cm',
            hint: {
              fr: 'Remplace la lettre c par la mesure du côté.',
              es: 'Cambia la letra c por la medida del lado.',
            },
            explanation: {
              fr: 'On remplace c par 9 : P = 4 × 9 = 36. Le périmètre est 36 cm. Le calcul 9 × 9 = 81 donnerait l’aire, en cm².',
              es: 'Se cambia c por 9: P = 4 × 9 = 36. El perímetro es 36 cm. El cálculo 9 × 9 = 81 daría el área, en cm².',
            },
          },
        },
      ],
    },
    {
      id: 'expression',
      title: {
        fr: 'Écrire un calcul en une seule ligne',
        es: 'Escribir un cálculo en una sola línea',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Voici un programme de calcul, comme en CM2 : choisis un nombre, ajoute 3, multiplie le résultat par 5. Avec 7 au départ, tu calcules 7 + 3 = 10, puis 10 × 5 = 50.\n\nPour écrire ce calcul en une seule ligne, il faut des **parenthèses** : (7 + 3) × 5. Cette ligne est une **expression**. Les parenthèses montrent le calcul à faire en premier.',
            es: 'Este es un programa de cálculo, como en CM2: elige un número, súmale 3, multiplica el resultado por 5. Si empiezas con 7, calculas 7 + 3 = 10 y luego 10 × 5 = 50.\n\nPara escribir ese cálculo en una sola línea hacen falta **paréntesis** (*parenthèses*): (7 + 3) × 5. Esa línea es una **expresión** (*expression*). Los paréntesis muestran el cálculo que se hace primero.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Le même programme avec trois nombres de départ',
            es: 'El mismo programa con tres números iniciales',
          },
          headers: [
            { fr: 'Nombre de départ', es: 'Número inicial' },
            { fr: 'Après « + 3 »', es: 'Después de «+ 3»' },
            { fr: 'Après « × 5 »', es: 'Después de «× 5»' },
            { fr: 'Expression', es: 'Expresión' },
          ],
          rows: [
            ['7', '10', '50', '(7 + 3) × 5'],
            ['2', '5', '25', '(2 + 3) × 5'],
            ['0,5', '3,5', '17,5', '(0,5 + 3) × 5'],
          ],
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'Les parenthèses d’abord',
            es: 'Primero los paréntesis',
          },
          body: {
            fr: 'Dans une expression, calcule d’abord ce qui est entre parenthèses : (7 + 3) × 5 = 10 × 5 = 50. Avec deux paires de parenthèses, calcule chacune, puis termine : (8 − 2) × (4 + 1) = 6 × 5 = 30.\n\nPour un nombre de départ qu’on ne connaît pas encore, on écrit une lettre à sa place : (n + 3) × 5.',
            es: 'En una expresión, calcula primero lo que está entre paréntesis: (7 + 3) × 5 = 10 × 5 = 50. Con dos pares de paréntesis, calcula cada uno y luego termina: (8 − 2) × (4 + 1) = 6 × 5 = 30.\n\nPara un número inicial que todavía no se conoce, se escribe una letra en su lugar: (n + 3) × 5.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Déplacer les parenthèses change le calcul',
            es: 'Mover los paréntesis cambia el cálculo',
          },
          body: {
            fr: '(7 + 3) × 5 = 50, mais 7 + (3 × 5) = 22. Les mêmes nombres et les mêmes signes donnent deux résultats différents. Recopie toujours les parenthèses là où elles sont.',
            es: '(7 + 3) × 5 = 50, pero 7 + (3 × 5) = 22. Los mismos números y los mismos signos dan dos resultados diferentes. Copia siempre los paréntesis en el lugar donde están.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-programme',
            kind: 'choice',
            prompt: {
              fr: 'Programme : choisis un nombre, retire 2, multiplie le résultat par 6. Quelle expression lui correspond quand le nombre de départ est 9 ?',
              es: 'Programa: elige un número, réstale 2, multiplica el resultado por 6. ¿Qué expresión le corresponde cuando el número inicial es 9?',
            },
            options: [
              { id: 'a', text: '(9 − 2) × 6' },
              { id: 'b', text: '9 − (2 × 6)' },
              { id: 'c', text: '(9 × 6) − 2' },
              { id: 'd', text: '(9 − 6) × 2' },
            ],
            answer: 'a',
            hint: {
              fr: 'Quel calcul le programme fait-il en premier ? C’est lui qui va entre parenthèses.',
              es: '¿Qué cálculo hace primero el programa? Ese es el que va entre paréntesis.',
            },
            explanation: {
              fr: 'Le programme retire d’abord 2 : cette soustraction va entre parenthèses. Il multiplie ensuite le résultat par 6 : (9 − 2) × 6 = 7 × 6 = 42.',
              es: 'El programa primero resta 2: esa resta va entre paréntesis. Después multiplica el resultado por 6: (9 − 2) × 6 = 7 × 6 = 42.',
            },
          },
        },
      ],
    },
    {
      id: 'tester-une-egalite',
      title: {
        fr: 'Tester une égalité',
        es: 'Probar una igualdad',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une **égalité** ressemble à une balance à deux plateaux. Elle est vraie quand les deux côtés du signe = ont la même valeur.\n\nRegarde l’égalité (4 × n) + 2 = 30, où n est un nombre inconnu. Est-elle vraie pour n = 6 ? Remplace n par 6 : (4 × 6) + 2 = 26. Comme 26 est différent de 30, l’égalité est fausse pour n = 6. Essaie n = 7 : (4 × 7) + 2 = 30. Les deux côtés valent 30, l’égalité est vraie pour n = 7.',
            es: 'Una **igualdad** (*égalité*) se parece a una balanza de dos platillos. Es verdadera cuando los dos lados del signo = tienen el mismo valor.\n\nMira la igualdad (4 × n) + 2 = 30, donde n es un número desconocido. ¿Es verdadera para n = 6? Cambia n por 6: (4 × 6) + 2 = 26. Como 26 es diferente de 30, la igualdad es falsa para n = 6. Prueba con n = 7: (4 × 7) + 2 = 30. Los dos lados valen 30, la igualdad es verdadera para n = 7.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Tester 3 × (n + 1) = 18 pour n = 5',
            es: 'Probar 3 × (n + 1) = 18 para n = 5',
          },
          steps: [
            {
              text: {
                fr: 'Remplace n par 5 dans le côté gauche : 3 × (5 + 1).',
                es: 'Cambia n por 5 en el lado izquierdo: 3 × (5 + 1).',
              },
            },
            {
              text: {
                fr: 'Calcule les parenthèses, puis le produit : 5 + 1 = 6 et 3 × 6 = 18.',
                es: 'Calcula los paréntesis y luego el producto: 5 + 1 = 6 y 3 × 6 = 18.',
              },
            },
            {
              text: {
                fr: 'Compare avec le côté droit : 18 = 18. L’égalité est **vraie pour n = 5**.',
                es: 'Compara con el lado derecho: 18 = 18. La igualdad es **verdadera para n = 5**.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Le signe = ne veut pas dire « ça donne »',
            es: 'El signo = no quiere decir «da»',
          },
          body: {
            fr: 'Écrire 7 + 3 = 10 × 5 = 50 est faux, car 7 + 3 ne vaut pas 50. Le signe = affirme que ce qui est à sa gauche et ce qui est à sa droite ont la même valeur. Écris un calcul par ligne : 7 + 3 = 10, puis 10 × 5 = 50.',
            es: 'Escribir 7 + 3 = 10 × 5 = 50 es incorrecto, porque 7 + 3 no vale 50. El signo = afirma que lo que está a su izquierda y lo que está a su derecha tienen el mismo valor. Escribe un cálculo por línea: 7 + 3 = 10, luego 10 × 5 = 50.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-tester',
            kind: 'truefalse',
            prompt: {
              fr: 'L’égalité (2 × n) + 5 = 21 est vraie pour n = 8.',
              es: 'La igualdad (2 × n) + 5 = 21 es verdadera para n = 8.',
            },
            answer: true,
            hint: {
              fr: 'Remplace n par 8, calcule le côté gauche et compare avec 21.',
              es: 'Cambia n por 8, calcula el lado izquierdo y compara con 21.',
            },
            explanation: {
              fr: 'Vrai : (2 × 8) + 5 = 16 + 5 = 21. Les deux côtés ont la même valeur.',
              es: 'Verdadero: (2 × 8) + 5 = 16 + 5 = 21. Los dos lados tienen el mismo valor.',
            },
          },
        },
      ],
    },
    {
      id: 'nombre-inconnu',
      title: {
        fr: 'Trouver un nombre inconnu avec un schéma',
        es: 'Encontrar un número desconocido con un esquema',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Trois cahiers identiques et un stylo à 2 € coûtent 14 € en tout. Quel est le prix d’un cahier ?\n\nDessine une barre pour le total, 14 €. Elle est faite de trois morceaux égaux, les cahiers, et d’un morceau de 2 €, le stylo. Enlève le stylo : il reste 14 − 2 = 12 € pour les trois cahiers. Un cahier coûte 12 ÷ 3 = 4 €.',
            es: 'Tres cuadernos idénticos y un lapicero de 2 € cuestan 14 € en total. ¿Cuál es el precio de un cuaderno?\n\nDibuja una barra para el total, 14 €. Está hecha de tres pedazos iguales, los cuadernos, y de un pedazo de 2 €, el lapicero. Quita el lapicero: quedan 14 − 2 = 12 € para los tres cuadernos. Un cuaderno cuesta 12 ÷ 3 = 4 €.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Une barre de 14 € en quatre morceaux',
            es: 'Una barra de 14 € en cuatro pedazos',
          },
          visual: {
            kind: 'table',
            headers: [
              { fr: 'cahier', es: 'cuaderno' },
              { fr: 'cahier', es: 'cuaderno' },
              { fr: 'cahier', es: 'cuaderno' },
              { fr: 'stylo', es: 'lapicero' },
            ],
            rows: [['?', '?', '?', '2 €']],
          },
          caption: {
            fr: 'Les trois « ? » cachent le même nombre. Les quatre morceaux ensemble valent 14 €.',
            es: 'Los tres «?» esconden el mismo número. Los cuatro pedazos juntos valen 14 €.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Remonter le calcul : (3 × n) + 2 = 14',
            es: 'Deshacer el cálculo: (3 × n) + 2 = 14',
          },
          steps: [
            {
              text: {
                fr: 'Le dernier calcul est « + 2 ». Défais-le : 14 − 2 = 12. Donc 3 × n = 12.',
                es: 'El último cálculo es «+ 2». Deshazlo: 14 − 2 = 12. Entonces 3 × n = 12.',
              },
            },
            {
              text: {
                fr: 'Le calcul d’avant est « × 3 ». Défais-le : 12 ÷ 3 = 4. Donc **n = 4**.',
                es: 'El cálculo anterior es «× 3». Deshazlo: 12 ÷ 3 = 4. Entonces **n = 4**.',
              },
            },
            {
              text: {
                fr: 'Teste ta réponse : (3 × 4) + 2 = 14. L’égalité est vraie.',
                es: 'Prueba tu respuesta: (3 × 4) + 2 = 14. La igualdad es verdadera.',
              },
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: 'Trouve le nombre qui manque, de tête',
            es: 'Encuentra el número que falta, de cabeza',
          },
          lab: { id: 'mental-math', skill: 'complements' },
          caption: {
            fr: 'Chercher un complément, c’est déjà chercher un nombre inconnu : 37 + ? = 100.',
            es: 'Buscar un complemento ya es buscar un número desconocido: 37 + ? = 100.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: { fr: 'Et après la 6e ?', es: '¿Y después de 6e?' },
          body: {
            fr: 'Au cycle 4, de la 5e à la 3e, tu apprendras à calculer avec les lettres et à résoudre des équations. En 6e, tu trouves un nombre inconnu avec un schéma, des essais ou un calcul à l’envers.',
            es: 'En el *cycle 4* (de 5e a 3e, los tres años que siguen a 6e) aprenderás a calcular con las letras y a resolver ecuaciones. En 6e encuentras un número desconocido con un esquema, con pruebas o con un cálculo al revés.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-inconnu',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Trouve le nombre n : (5 × n) + 3 = 38.',
              es: 'Encuentra el número n: (5 × n) + 3 = 38.',
            },
            answers: ['7'],
            hint: {
              fr: 'Défais d’abord le dernier calcul, « + 3 ».',
              es: 'Deshaz primero el último cálculo, «+ 3».',
            },
            explanation: {
              fr: '38 − 3 = 35, donc 5 × n = 35. Puis 35 ÷ 5 = 7. On teste : (5 × 7) + 3 = 38.',
              es: '38 − 3 = 35, así que 5 × n = 35. Luego 35 ÷ 5 = 7. Se prueba: (5 × 7) + 3 = 38.',
            },
          },
        },
      ],
    },
    {
      id: 'motif',
      title: {
        fr: 'Décrire un motif qui grandit',
        es: 'Describir un patrón que crece',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Avec des allumettes, Lucía construit une rangée de carrés collés. Pour 1 carré, il faut 4 allumettes. Pour 2 carrés, 7 allumettes. Pour 3 carrés, 10 allumettes. À chaque nouveau carré, elle ajoute 3 allumettes, car un côté est déjà posé.',
            es: 'Con fósforos, Lucía construye una fila de cuadrados pegados. Para 1 cuadrado hacen falta 4 fósforos. Para 2 cuadrados, 7 fósforos. Para 3 cuadrados, 10 fósforos. Con cada cuadrado nuevo agrega 3 fósforos, porque un lado ya está puesto.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Le motif de Lucía',
            es: 'El patrón de Lucía',
          },
          headers: [
            { fr: 'Nombre de carrés', es: 'Número de cuadrados' },
            '1',
            '2',
            '3',
            '4',
            '10',
          ],
          rows: [
            [
              { fr: 'Nombre d’allumettes', es: 'Número de fósforos' },
              '4',
              '7',
              '10',
              '13',
              '31',
            ],
          ],
        },
        {
          kind: 'visual',
          title: {
            fr: 'Trois allumettes de plus à chaque carré',
            es: 'Tres fósforos más con cada cuadrado',
          },
          visual: {
            kind: 'bars',
            unit: { fr: 'allumettes', es: 'fósforos' },
            data: [
              { label: { fr: '1 carré', es: '1 cuadrado' }, value: 4 },
              { label: { fr: '2 carrés', es: '2 cuadrados' }, value: 7 },
              { label: { fr: '3 carrés', es: '3 cuadrados' }, value: 10 },
              { label: { fr: '4 carrés', es: '4 cuadrados' }, value: 13 },
            ],
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: {
            fr: 'De « + 3 à chaque fois » à une règle',
            es: 'De «+ 3 cada vez» a una regla',
          },
          body: {
            fr: 'Compter de 3 en 3 jusqu’au 100e carré serait long. Regarde plutôt comment une figure est faite : une allumette pour fermer le premier côté, puis 3 allumettes par carré.\n\nPour n carrés, il faut **(3 × n) + 1** allumettes. Pour 100 carrés : (3 × 100) + 1 = 301.',
            es: 'Contar de 3 en 3 hasta el cuadrado número 100 sería largo. Mira mejor cómo está hecha una figura: un fósforo para cerrar el primer lado y luego 3 fósforos por cuadrado.\n\nPara n cuadrados hacen falta **(3 × n) + 1** fósforos. Para 100 cuadrados: (3 × 100) + 1 = 301.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Place les nombres du motif sur la droite',
            es: 'Sitúa los números del patrón en la recta',
          },
          lab: {
            id: 'number-line',
            min: 0,
            max: 20,
            step: 1,
            labelEvery: 5,
            targets: [4, 7, 10, 13, 16],
          },
          caption: {
            fr: 'D’un nombre au suivant, le saut est toujours de 3.',
            es: 'De un número al siguiente, el salto siempre es de 3.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-motif',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Combien d’allumettes faut-il à Lucía pour une rangée de 20 carrés ?',
              es: '¿Cuántos fósforos necesita Lucía para una fila de 20 cuadrados?',
            },
            answers: ['61'],
            hint: {
              fr: 'Utilise la règle : 3 allumettes par carré, plus 1.',
              es: 'Usa la regla: 3 fósforos por cuadrado, más 1.',
            },
            explanation: {
              fr: '(3 × 20) + 1 = 61. Multiplier par 20 le nombre d’allumettes d’un carré, 4, compterait deux fois les côtés communs.',
              es: '(3 × 20) + 1 = 61. Multiplicar por 20 el número de fósforos de un cuadrado, 4, contaría dos veces los lados comunes.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Dans une **formule**, chaque lettre remplace une mesure. Rectangle : P = 2 × (L + l) et A = L × l. Carré : P = 4 × c et A = c × c.',
      es: 'En una **fórmula**, cada letra reemplaza una medida. Rectángulo: P = 2 × (L + l) y A = L × l. Cuadrado: P = 4 × c y A = c × c.',
    },
    {
      fr: 'Dans une expression, on calcule d’abord ce qui est **entre parenthèses**.',
      es: 'En una expresión se calcula primero lo que está **entre paréntesis**.',
    },
    {
      fr: 'Une **égalité** est vraie quand ses deux côtés ont la même valeur. Pour la tester, on remplace la lettre par un nombre et on calcule.',
      es: 'Una **igualdad** es verdadera cuando sus dos lados tienen el mismo valor. Para probarla, se cambia la letra por un número y se calcula.',
    },
    {
      fr: 'Pour trouver un nombre inconnu, on fait un schéma et on **défait les calculs** en partant du résultat.',
      es: 'Para encontrar un número desconocido, se hace un esquema y se **deshacen los cálculos** partiendo del resultado.',
    },
    {
      fr: 'La règle d’un motif qui grandit relie le numéro de la figure au nombre d’objets : (3 × n) + 1 allumettes pour n carrés.',
      es: 'La regla de un patrón que crece relaciona el número de la figura con la cantidad de objetos: (3 × n) + 1 fósforos para n cuadrados.',
    },
  ],
  terms: [
    {
      term: { fr: 'formule', es: 'formule (fórmula)' },
      definition: {
        fr: 'Une égalité écrite avec des lettres, qui dit comment calculer une grandeur : A = L × l.',
        es: 'Una igualdad escrita con letras que dice cómo calcular una magnitud: A = L × l.',
      },
    },
    {
      term: { fr: 'expression', es: 'expression (expresión)' },
      definition: {
        fr: 'Un calcul écrit en une seule ligne, avec des nombres, des signes d’opération et parfois des lettres.',
        es: 'Un cálculo escrito en una sola línea, con números, signos de operación y a veces letras.',
      },
    },
    {
      term: { fr: 'parenthèses', es: 'parenthèses (paréntesis)' },
      definition: {
        fr: 'Les signes ( et ) qui entourent le calcul à faire en premier.',
        es: 'Los signos ( y ) que rodean el cálculo que se hace primero.',
      },
    },
    {
      term: { fr: 'égalité', es: 'égalité (igualdad)' },
      definition: {
        fr: 'Une écriture avec le signe =. Elle est vraie quand les deux côtés ont la même valeur.',
        es: 'Una escritura con el signo =. Es verdadera cuando los dos lados tienen el mismo valor.',
      },
    },
    {
      term: {
        fr: 'programme de calcul',
        es: 'programme de calcul (programa de cálculo)',
      },
      definition: {
        fr: 'Une suite de calculs à faire dans l’ordre à partir d’un nombre de départ.',
        es: 'Una serie de cálculos que se hacen en orden a partir de un número inicial.',
      },
    },
    {
      term: { fr: 'nombre inconnu', es: 'nombre inconnu (número desconocido)' },
      definition: {
        fr: 'Un nombre que l’on cherche. On le note souvent par une lettre ou par un point d’interrogation.',
        es: 'Un número que se busca. Muchas veces se escribe con una letra o con un signo de interrogación.',
      },
    },
    {
      term: { fr: 'motif', es: 'motif (patrón)' },
      definition: {
        fr: 'Une suite de figures construites selon la même règle, de plus en plus grandes.',
        es: 'Una serie de figuras construidas con la misma regla, cada vez más grandes.',
      },
    },
  ],
  practice: [
    {
      id: 'formules-figures',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque grandeur à sa formule.',
        es: 'Une cada magnitud con su fórmula.',
      },
      pairs: [
        {
          id: 'p1',
          left: { fr: 'Périmètre du carré', es: 'Perímetro del cuadrado' },
          right: 'P = 4 × c',
        },
        {
          id: 'p2',
          left: { fr: 'Aire du carré', es: 'Área del cuadrado' },
          right: 'A = c × c',
        },
        {
          id: 'p3',
          left: {
            fr: 'Périmètre du rectangle',
            es: 'Perímetro del rectángulo',
          },
          right: 'P = 2 × (L + l)',
        },
        {
          id: 'p4',
          left: { fr: 'Aire du rectangle', es: 'Área del rectángulo' },
          right: 'A = L × l',
        },
      ],
      hint: {
        fr: 'Le périmètre est la longueur du tour. L’aire est la surface à l’intérieur.',
        es: 'El perímetro es la longitud del borde. El área es la superficie de adentro.',
      },
      explanation: {
        fr: 'Un périmètre additionne des longueurs de côtés : 4 × c, ou 2 × (L + l). Une aire multiplie deux longueurs : c × c, ou L × l.',
        es: 'Un perímetro suma longitudes de lados: 4 × c, o 2 × (L + l). Un área multiplica dos longitudes: c × c, o L × l.',
      },
    },
    {
      id: 'aire-rectangle',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Calcule l’aire de ce rectangle avec la formule A = L × l.',
        es: 'Calcula el área de este rectángulo con la fórmula A = L × l.',
      },
      visual: { kind: 'rectangle', width: 8, height: 5, unit: 'cm' },
      answers: ['40'],
      suffix: 'cm²',
      hint: {
        fr: 'Remplace L et l par les deux mesures du dessin.',
        es: 'Cambia L y l por las dos medidas del dibujo.',
      },
      explanation: {
        fr: 'A = 8 × 5 = 40. L’aire est 40 cm². Le nombre 26 serait le périmètre, en cm.',
        es: 'A = 8 × 5 = 40. El área es 40 cm². El número 26 sería el perímetro, en cm.',
      },
    },
    {
      id: 'deux-parentheses',
      kind: 'cloze',
      prompt: {
        fr: 'Complète le calcul.',
        es: 'Completa el cálculo.',
      },
      text: '(6 + 4) × (9 − 2) = {1} × {2} = {3}',
      gaps: [
        { id: '1', options: ['10', '24', '2'], answer: 0 },
        { id: '2', options: ['7', '11', '18'], answer: 0 },
        { id: '3', options: ['70', '17', '63'], answer: 0 },
      ],
      hint: {
        fr: 'Calcule chaque paire de parenthèses avant de multiplier.',
        es: 'Calcula cada par de paréntesis antes de multiplicar.',
      },
      explanation: {
        fr: '6 + 4 = 10 et 9 − 2 = 7. Ensuite 10 × 7 = 70.',
        es: '6 + 4 = 10 y 9 − 2 = 7. Después 10 × 7 = 70.',
      },
    },
    {
      id: 'programme-expression',
      kind: 'choice',
      prompt: {
        fr: 'Programme : choisis un nombre, ajoute 8, divise le résultat par 4. Quelle expression lui correspond quand le nombre de départ est 20 ?',
        es: 'Programa: elige un número, súmale 8, divide el resultado entre 4. ¿Qué expresión le corresponde cuando el número inicial es 20?',
      },
      options: [
        { id: 'a', text: '(20 + 8) ÷ 4' },
        { id: 'b', text: '20 + (8 ÷ 4)' },
        { id: 'c', text: '(20 ÷ 4) + 8' },
        { id: 'd', text: '(20 + 4) ÷ 8' },
      ],
      answer: 'a',
      hint: {
        fr: 'Le premier calcul du programme va entre parenthèses.',
        es: 'El primer cálculo del programa va entre paréntesis.',
      },
      explanation: {
        fr: 'On ajoute d’abord 8, entre parenthèses, puis on divise le résultat par 4 : (20 + 8) ÷ 4 = 28 ÷ 4 = 7.',
        es: 'Primero se suma 8, entre paréntesis, y luego se divide el resultado entre 4: (20 + 8) ÷ 4 = 28 ÷ 4 = 7.',
      },
    },
    {
      id: 'ranger-expressions',
      kind: 'order',
      prompt: {
        fr: 'Calcule chaque expression, puis range-les du plus petit résultat au plus grand.',
        es: 'Calcula cada expresión y luego ordénalas del menor resultado al mayor.',
      },
      items: [
        { id: 'a', text: '(2 × 3) + 4' },
        { id: 'b', text: '2 + (3 × 4)' },
        { id: 'c', text: '(2 + 3) × 4' },
        { id: 'd', text: '2 × 3 × 4' },
      ],
      hint: {
        fr: 'Commence chaque calcul par les parenthèses.',
        es: 'Empieza cada cálculo por los paréntesis.',
      },
      explanation: {
        fr: '(2 × 3) + 4 = 10. 2 + (3 × 4) = 14. (2 + 3) × 4 = 20. 2 × 3 × 4 = 24. Avec les mêmes nombres, la place des parenthèses change le résultat.',
        es: '(2 × 3) + 4 = 10. 2 + (3 × 4) = 14. (2 + 3) × 4 = 20. 2 × 3 × 4 = 24. Con los mismos números, el lugar de los paréntesis cambia el resultado.',
      },
    },
    {
      id: 'tester-pour-4',
      kind: 'multi',
      prompt: {
        fr: 'Quelles égalités sont vraies pour n = 4 ?',
        es: '¿Qué igualdades son verdaderas para n = 4?',
      },
      options: [
        { id: 'a', text: '(3 × n) + 1 = 13' },
        { id: 'b', text: '(n + 6) × 2 = 20' },
        { id: 'c', text: '(5 × n) − 4 = 15' },
        { id: 'd', text: 'n × n = 8' },
        { id: 'e', text: '(n + 2) × (n − 1) = 18' },
      ],
      answers: ['a', 'b', 'e'],
      hint: {
        fr: 'Remplace n par 4 dans chaque égalité et calcule le côté gauche.',
        es: 'Cambia n por 4 en cada igualdad y calcula el lado izquierdo.',
      },
      explanation: {
        fr: '(3 × 4) + 1 = 13, (4 + 6) × 2 = 20 et (4 + 2) × (4 − 1) = 6 × 3 = 18 : ces trois égalités sont vraies. (5 × 4) − 4 = 16, pas 15. 4 × 4 = 16, pas 8 : n × n n’est pas 2 × n.',
        es: '(3 × 4) + 1 = 13, (4 + 6) × 2 = 20 y (4 + 2) × (4 − 1) = 6 × 3 = 18: estas tres igualdades son verdaderas. (5 × 4) − 4 = 16, no 15. 4 × 4 = 16, no 8: n × n no es 2 × n.',
      },
    },
    {
      id: 'signe-egal',
      kind: 'truefalse',
      prompt: {
        fr: 'Cette écriture est correcte : 6 + 4 = 10 × 3 = 30.',
        es: 'Esta escritura es correcta: 6 + 4 = 10 × 3 = 30.',
      },
      answer: false,
      hint: {
        fr: 'Calcule ce qui se trouve de chaque côté du premier signe =.',
        es: 'Calcula lo que hay a cada lado del primer signo =.',
      },
      explanation: {
        fr: 'Faux. À gauche du premier signe =, 6 + 4 vaut 10. À droite, 10 × 3 vaut 30. On écrit (6 + 4) × 3 = 30, ou bien deux lignes : 6 + 4 = 10, puis 10 × 3 = 30.',
        es: 'Falso. A la izquierda del primer signo =, 6 + 4 vale 10. A la derecha, 10 × 3 vale 30. Se escribe (6 + 4) × 3 = 30, o bien dos líneas: 6 + 4 = 10, luego 10 × 3 = 30.',
      },
    },
    {
      id: 'inconnu-deux-etapes',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Trouve le nombre n : (n − 4) × 3 = 27.',
        es: 'Encuentra el número n: (n − 4) × 3 = 27.',
      },
      answers: ['13'],
      hint: {
        fr: 'Le dernier calcul est « × 3 ». Défais-le en premier.',
        es: 'El último cálculo es «× 3». Deshazlo primero.',
      },
      explanation: {
        fr: '27 ÷ 3 = 9, donc n − 4 = 9. Puis 9 + 4 = 13. On teste : (13 − 4) × 3 = 9 × 3 = 27.',
        es: '27 ÷ 3 = 9, así que n − 4 = 9. Luego 9 + 4 = 13. Se prueba: (13 − 4) × 3 = 9 × 3 = 27.',
      },
    },
    {
      id: 'motif-triangles',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Une rangée de triangles collés est construite avec des allumettes. Combien d’allumettes faut-il pour 10 triangles ?',
        es: 'Una fila de triángulos pegados se construye con fósforos. ¿Cuántos fósforos hacen falta para 10 triángulos?',
      },
      visual: {
        kind: 'table',
        headers: [{ fr: 'Triangles', es: 'Triángulos' }, '1', '2', '3', '4'],
        rows: [[{ fr: 'Allumettes', es: 'Fósforos' }, '3', '5', '7', '9']],
      },
      answers: ['21'],
      hint: {
        fr: 'Combien d’allumettes ajoute-t-on à chaque triangle ? Combien y en a-t-il en plus au tout début ?',
        es: '¿Cuántos fósforos se agregan con cada triángulo? ¿Cuántos hay de más al principio?',
      },
      explanation: {
        fr: 'Chaque triangle ajoute 2 allumettes, et il en faut 1 de plus pour commencer : (2 × n) + 1. Pour 10 triangles : (2 × 10) + 1 = 21.',
        es: 'Cada triángulo agrega 2 fósforos, y hace falta 1 más para empezar: (2 × n) + 1. Para 10 triángulos: (2 × 10) + 1 = 21.',
      },
    },
    {
      id: 'regle-triangles',
      kind: 'choice',
      prompt: {
        fr: 'Dans cette rangée de triangles, il faut 3 allumettes pour 1 triangle, 5 pour 2 triangles et 7 pour 3 triangles. Quelle règle donne le nombre d’allumettes pour n triangles ?',
        es: 'En esa fila de triángulos hacen falta 3 fósforos para 1 triángulo, 5 para 2 triángulos y 7 para 3 triángulos. ¿Qué regla da el número de fósforos para n triángulos?',
      },
      options: [
        { id: 'a', text: '(2 × n) + 1' },
        { id: 'b', text: 'n + 2' },
        { id: 'c', text: '3 × n' },
        { id: 'd', text: '(2 × n) + 3' },
      ],
      answer: 'a',
      hint: {
        fr: 'Teste chaque règle avec n = 1, puis avec n = 2.',
        es: 'Prueba cada regla con n = 1 y luego con n = 2.',
      },
      explanation: {
        fr: '(2 × 1) + 1 = 3, (2 × 2) + 1 = 5 et (2 × 3) + 1 = 7 : la règle convient aux trois figures. Les règles n + 2 et 3 × n donnent 3 pour n = 1, mais 4 et 6 pour n = 2.',
        es: '(2 × 1) + 1 = 3, (2 × 2) + 1 = 5 y (2 × 3) + 1 = 7: la regla sirve para las tres figuras. Las reglas n + 2 y 3 × n dan 3 para n = 1, pero 4 y 6 para n = 2.',
      },
    },
    {
      id: 'probleme-billets',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Maya achète 4 billets de bus au même prix et une boisson à 3 pièces. Elle paie 23 pièces en tout. Combien coûte un billet ?',
        es: 'Maya compra 4 boletos de bus al mismo precio y una bebida de 3 monedas. Paga 23 monedas en total. ¿Cuánto cuesta un boleto?',
      },
      answers: ['5'],
      suffix: { fr: 'pièces', es: 'monedas' },
      hint: {
        fr: 'Dessine une barre de 23 pièces : quatre morceaux égaux et un morceau de 3.',
        es: 'Dibuja una barra de 23 monedas: cuatro pedazos iguales y un pedazo de 3.',
      },
      explanation: {
        fr: 'Sans la boisson, il reste 23 − 3 = 20 pièces pour 4 billets. Un billet coûte 20 ÷ 4 = 5 pièces. On teste : (4 × 5) + 3 = 23.',
        es: 'Sin la bebida quedan 23 − 3 = 20 monedas para 4 boletos. Un boleto cuesta 20 ÷ 4 = 5 monedas. Se prueba: (4 × 5) + 3 = 23.',
      },
    },
    {
      id: 'probleme-enclos',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Un enclos rectangulaire a un périmètre de 30 m. Sa longueur est 9 m. Quelle est sa largeur ?',
        es: 'Un corral rectangular tiene un perímetro de 30 m. Su largo es 9 m. ¿Cuál es su ancho?',
      },
      answers: ['6'],
      suffix: 'm',
      hint: {
        fr: 'Dans P = 2 × (L + l), que vaut L + l quand P = 30 ?',
        es: 'En P = 2 × (L + l), ¿cuánto vale L + l cuando P = 30?',
      },
      explanation: {
        fr: 'L + l est la moitié du périmètre : 30 ÷ 2 = 15 m. Comme L = 9 m, la largeur est 15 − 9 = 6 m. On teste : 2 × (9 + 6) = 30.',
        es: 'L + l es la mitad del perímetro: 30 ÷ 2 = 15 m. Como L = 9 m, el ancho es 15 − 9 = 6 m. Se prueba: 2 × (9 + 6) = 30.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-aire',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Un rectangle mesure 12 cm de long et 7 cm de large. Calcule son aire.',
        es: 'Un rectángulo mide 12 cm de largo y 7 cm de ancho. Calcula su área.',
      },
      answers: ['84'],
      suffix: 'cm²',
      explanation: {
        fr: 'A = L × l = 12 × 7 = 84. L’aire est 84 cm².',
        es: 'A = L × l = 12 × 7 = 84. El área es 84 cm².',
      },
    },
    {
      id: 'quiz-perimetre-carre',
      kind: 'choice',
      prompt: {
        fr: 'Un carré a un côté de 6 m. Quel est son périmètre ?',
        es: 'Un cuadrado tiene un lado de 6 m. ¿Cuál es su perímetro?',
      },
      options: [
        { id: 'a', text: '24 m' },
        { id: 'b', text: '36 m' },
        { id: 'c', text: '12 m' },
        { id: 'd', text: '10 m' },
      ],
      answer: 'a',
      explanation: {
        fr: 'P = 4 × c = 4 × 6 = 24 m. Le nombre 36 vient de c × c : c’est l’aire, en m².',
        es: 'P = 4 × c = 4 × 6 = 24 m. El número 36 sale de c × c: es el área, en m².',
      },
    },
    {
      id: 'quiz-parentheses',
      kind: 'input',
      mode: 'number',
      prompt: '(15 + 5) ÷ 4 = ?',
      answers: ['5'],
      explanation: {
        fr: 'On calcule d’abord les parenthèses : 15 + 5 = 20. Puis 20 ÷ 4 = 5.',
        es: 'Primero se calculan los paréntesis: 15 + 5 = 20. Luego 20 ÷ 4 = 5.',
      },
    },
    {
      id: 'quiz-programme',
      kind: 'choice',
      prompt: {
        fr: 'Programme : choisis un nombre, multiplie-le par 3, ajoute 7 au résultat. Quelle expression lui correspond quand le nombre de départ est 5 ?',
        es: 'Programa: elige un número, multiplícalo por 3, súmale 7 al resultado. ¿Qué expresión le corresponde cuando el número inicial es 5?',
      },
      options: [
        { id: 'a', text: '(5 × 3) + 7' },
        { id: 'b', text: '5 × (3 + 7)' },
        { id: 'c', text: '(5 + 7) × 3' },
        { id: 'd', text: '(5 + 3) × 7' },
      ],
      answer: 'a',
      explanation: {
        fr: 'Le programme multiplie d’abord par 3, puis ajoute 7 : (5 × 3) + 7 = 15 + 7 = 22. L’expression 5 × (3 + 7) ferait l’addition en premier et donnerait 50.',
        es: 'El programa primero multiplica por 3 y luego suma 7: (5 × 3) + 7 = 15 + 7 = 22. La expresión 5 × (3 + 7) haría primero la suma y daría 50.',
      },
    },
    {
      id: 'quiz-tester',
      kind: 'truefalse',
      prompt: {
        fr: 'L’égalité (n + 5) × 2 = 20 est vraie pour n = 10.',
        es: 'La igualdad (n + 5) × 2 = 20 es verdadera para n = 10.',
      },
      answer: false,
      explanation: {
        fr: 'Faux : (10 + 5) × 2 = 15 × 2 = 30, et 30 est différent de 20. L’égalité est vraie pour n = 5, car (5 + 5) × 2 = 20.',
        es: 'Falso: (10 + 5) × 2 = 15 × 2 = 30, y 30 es diferente de 20. La igualdad es verdadera para n = 5, porque (5 + 5) × 2 = 20.',
      },
    },
    {
      id: 'quiz-inconnu',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Trouve le nombre n : (2 × n) + 9 = 25.',
        es: 'Encuentra el número n: (2 × n) + 9 = 25.',
      },
      answers: ['8'],
      explanation: {
        fr: '25 − 9 = 16, donc 2 × n = 16. Puis 16 ÷ 2 = 8. On teste : (2 × 8) + 9 = 25.',
        es: '25 − 9 = 16, así que 2 × n = 16. Luego 16 ÷ 2 = 8. Se prueba: (2 × 8) + 9 = 25.',
      },
    },
    {
      id: 'quiz-motif',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Un motif en forme de croix grandit : chaque figure a 4 points de plus que la précédente. Combien de points compte la figure 10 ?',
        es: 'Un patrón en forma de cruz crece: cada figura tiene 4 puntos más que la anterior. ¿Cuántos puntos tiene la figura 10?',
      },
      visual: {
        kind: 'table',
        headers: [{ fr: 'Figure', es: 'Figura' }, '1', '2', '3', '4'],
        rows: [[{ fr: 'Points', es: 'Puntos' }, '5', '9', '13', '17']],
      },
      answers: ['41'],
      explanation: {
        fr: 'Chaque figure a 1 point au centre et 4 points par numéro de figure : (4 × n) + 1. Pour la figure 10 : (4 × 10) + 1 = 41.',
        es: 'Cada figura tiene 1 punto en el centro y 4 puntos por número de figura: (4 × n) + 1. Para la figura 10: (4 × 10) + 1 = 41.',
      },
    },
    {
      id: 'quiz-regle',
      kind: 'choice',
      prompt: {
        fr: 'Un motif compte 5 points à la figure 1, 9 points à la figure 2 et 13 points à la figure 3. Quelle règle donne le nombre de points de la figure n ?',
        es: 'Un patrón tiene 5 puntos en la figura 1, 9 puntos en la figura 2 y 13 puntos en la figura 3. ¿Qué regla da el número de puntos de la figura n?',
      },
      options: [
        { id: 'a', text: '(4 × n) + 1' },
        { id: 'b', text: 'n + 4' },
        { id: 'c', text: '5 × n' },
        { id: 'd', text: '(4 × n) + 5' },
      ],
      answer: 'a',
      explanation: {
        fr: '(4 × 1) + 1 = 5, (4 × 2) + 1 = 9 et (4 × 3) + 1 = 13. Les règles n + 4 et 5 × n donnent 5 pour la figure 1, mais 6 et 10 pour la figure 2.',
        es: '(4 × 1) + 1 = 5, (4 × 2) + 1 = 9 y (4 × 3) + 1 = 13. Las reglas n + 4 y 5 × n dan 5 para la figura 1, pero 6 y 10 para la figura 2.',
      },
    },
  ],
  flashcards: [
    {
      id: 'aire-rectangle',
      front: {
        fr: 'Quelle est la formule de l’aire d’un rectangle ?',
        es: '¿Cuál es la fórmula del área de un rectángulo?',
      },
      back: {
        fr: 'A = L × l : la longueur multipliée par la largeur.',
        es: 'A = L × l: el largo multiplicado por el ancho.',
      },
    },
    {
      id: 'perimetre-rectangle',
      front: {
        fr: 'Quelle est la formule du périmètre d’un rectangle ?',
        es: '¿Cuál es la fórmula del perímetro de un rectángulo?',
      },
      back: 'P = 2 × (L + l)',
    },
    {
      id: 'formules-carre',
      front: {
        fr: 'Quelles sont les deux formules du carré de côté c ?',
        es: '¿Cuáles son las dos fórmulas del cuadrado de lado c?',
      },
      back: {
        fr: 'Périmètre : P = 4 × c. Aire : A = c × c.',
        es: 'Perímetro: P = 4 × c. Área: A = c × c.',
      },
    },
    {
      id: 'parentheses',
      front: {
        fr: 'Dans une expression, que calcule-t-on en premier ?',
        es: 'En una expresión, ¿qué se calcula primero?',
      },
      back: {
        fr: 'Ce qui est entre parenthèses.',
        es: 'Lo que está entre paréntesis.',
      },
    },
    {
      id: 'tester-egalite',
      front: {
        fr: 'Comment testes-tu une égalité pour un nombre ?',
        es: '¿Cómo pruebas una igualdad para un número?',
      },
      back: {
        fr: 'Je remplace la lettre par ce nombre, je calcule chaque côté et je compare.',
        es: 'Cambio la letra por ese número, calculo cada lado y comparo.',
      },
    },
    {
      id: 'nombre-inconnu',
      front: {
        fr: '(3 × n) + 2 = 14. Combien vaut n ?',
        es: '(3 × n) + 2 = 14. ¿Cuánto vale n?',
      },
      back: {
        fr: '4, car 14 − 2 = 12 et 12 ÷ 3 = 4.',
        es: '4, porque 14 − 2 = 12 y 12 ÷ 3 = 4.',
      },
    },
    {
      id: 'regle-motif',
      front: {
        fr: '4, 7, 10, 13… Quelle règle donne le nombre de rang n ?',
        es: '4, 7, 10, 13… ¿Qué regla da el número del lugar n?',
      },
      back: '(3 × n) + 1',
    },
  ],
}
