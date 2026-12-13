import type { Lesson } from '@/lib/content/schema'

export const SIXIEME_MATHS_AIRES_ET_VOLUMES: Lesson = {
  slug: 'aires-et-volumes',
  title: {
    fr: 'Périmètre, aire, volume : mesurer un tour, une surface, un espace',
    es: 'Perímetro, área, volumen: medir un contorno, una superficie, un espacio',
  },
  summary: {
    fr: 'En CM2, tu as trouvé l’aire d’un carré et d’un rectangle en comptant des carreaux. Tu vas utiliser les formules, mesurer le tour d’un cercle et compter des cubes pour trouver un volume.',
    es: 'En CM2 encontraste el área de un cuadrado y de un rectángulo contando cuadros. Vas a usar las fórmulas, medir el contorno de una circunferencia y contar cubos para encontrar un volumen.',
  },
  minutes: 55,
  objectives: [
    {
      fr: 'Je sais calculer le périmètre d’une figure composée et la longueur d’un cercle.',
      es: 'Sé calcular el perímetro de una figura compuesta y la longitud de una circunferencia.',
    },
    {
      fr: 'Je sais convertir une aire entre cm², dm² et m².',
      es: 'Sé convertir un área entre cm², dm² y m².',
    },
    {
      fr: 'Je sais calculer l’aire d’un carré, d’un rectangle et d’une figure que je découpe en rectangles.',
      es: 'Sé calcular el área de un cuadrado, de un rectángulo y de una figura que divido en rectángulos.',
    },
    {
      fr: 'Je sais trouver un volume en cm³ en comptant des cubes, et comparer deux volumes.',
      es: 'Sé encontrar un volumen en cm³ contando cubos y comparar dos volúmenes.',
    },
  ],
  programme: ['maths-cycle3-2025'],
  sections: [
    {
      id: 'tour-et-surface',
      title: {
        fr: 'Distinguer le tour et la surface',
        es: 'Distinguir el contorno y la superficie',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Samira prépare un potager rectangulaire de 6 m sur 4 m. Pour le protéger des poules, elle achète du grillage : il lui faut la longueur du **tour**. Pour le couvrir de terreau, elle doit connaître la **surface** à recouvrir.\n\nLe **périmètre** est la longueur du tour d’une figure. Il se mesure en unités de longueur : m, cm. L’**aire** est la mesure de la surface. Elle se mesure en unités d’aire : m², cm².',
            es: 'Samira prepara una huerta rectangular de 6 m por 4 m. Para protegerla de las gallinas compra malla: necesita la longitud del **contorno**. Para cubrirla de abono, debe conocer la **superficie** que va a cubrir.\n\nEl *périmètre* (**perímetro**) es la longitud del contorno de una figura. Se mide en unidades de longitud: m, cm. El *aire* (**área**) es la medida de la superficie. Se mide en unidades de área: m², cm².',
          },
        },
        {
          kind: 'visual',
          title: { fr: 'Le potager de Samira', es: 'La huerta de Samira' },
          visual: {
            kind: 'rectangle',
            width: 6,
            height: 4,
            unit: 'm',
            grid: true,
          },
          caption: {
            fr: 'Tour : 6 + 4 + 6 + 4 = 20 m de grillage. Surface : 24 carrés de 1 m de côté, donc 24 m².',
            es: 'Contorno: 6 + 4 + 6 + 4 = 20 m de malla. Superficie: 24 cuadrados de 1 m de lado, es decir, 24 m².',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Une **figure composée** est faite de plusieurs figures simples collées. Son périmètre est la longueur de son bord extérieur, et de lui seul.',
            es: 'Una **figura compuesta** está hecha de varias figuras simples pegadas. Su perímetro es la longitud de su borde exterior, y solo de él.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Le tour d’une maison et de son garage',
            es: 'El contorno de una casa y de su garaje',
          },
          steps: [
            {
              text: {
                fr: 'Le plan de la maison est un rectangle de 9 m sur 6 m. Seule, son tour mesure 9 + 6 + 9 + 6 = 30 m.',
                es: 'El plano de la casa es un rectángulo de 9 m por 6 m. Sola, su contorno mide 9 + 6 + 9 + 6 = 30 m.',
              },
              visual: { kind: 'rectangle', width: 9, height: 6, unit: 'm' },
            },
            {
              text: {
                fr: 'Le garage est un carré de 3 m de côté, collé contre un mur de 6 m. Seul, son tour mesure 4 × 3 = 12 m.',
                es: 'El garaje es un cuadrado de 3 m de lado, pegado contra una pared de 6 m. Solo, su contorno mide 4 × 3 = 12 m.',
              },
              visual: { kind: 'rectangle', width: 3, height: 3, unit: 'm' },
            },
            {
              text: {
                fr: 'Fais le tour de l’ensemble. En bas : 9 + 3 = 12 m. Puis le garage : 3 m et 3 m. Puis le reste du mur de la maison : 6 − 3 = 3 m.',
                es: 'Recorre el contorno del conjunto. Abajo: 9 + 3 = 12 m. Luego el garaje: 3 m y 3 m. Luego el resto de la pared de la casa: 6 − 3 = 3 m.',
              },
            },
            {
              text: {
                fr: 'Il reste le haut de la maison, 9 m, et son côté gauche, 6 m. Périmètre : 12 + 3 + 3 + 3 + 9 + 6 = **36 m**.',
                es: 'Quedan la parte de arriba de la casa, 9 m, y su lado izquierdo, 6 m. Perímetro: 12 + 3 + 3 + 3 + 9 + 6 = **36 m**.',
              },
            },
            {
              text: {
                fr: 'Contrôle : 30 + 12 = 42 m. Le mur commun de 3 m est à l’intérieur ; il était compté deux fois. 42 − 6 = 36 m.',
                es: 'Control: 30 + 12 = 42 m. La pared común de 3 m queda dentro; estaba contada dos veces. 42 − 6 = 36 m.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Les côtés collés ne comptent plus',
            es: 'Los lados pegados ya no cuentan',
          },
          body: {
            fr: 'Si tu additionnes les périmètres des morceaux, tu comptes des côtés qui sont à l’intérieur de la figure. Le périmètre ne suit que le bord extérieur.',
            es: 'Si sumas los perímetros de las partes, cuentas lados que están dentro de la figura. El perímetro solo sigue el borde exterior.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Même aire, périmètres différents',
            es: 'Misma área, perímetros diferentes',
          },
          lab: { id: 'area-grid', mode: 'rectangle' },
          caption: {
            fr: 'Étire le rectangle. Regarde le périmètre et l’aire changer chacun à sa façon, puis relève les défis.',
            es: 'Estira el rectángulo. Mira cómo el perímetro y el área cambian cada uno a su manera y luego resuelve los retos.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-grandeur',
            kind: 'choice',
            prompt: {
              fr: 'Tu colles un ruban tout autour d’un cadre. Pour acheter la bonne longueur de ruban, que calcules-tu ?',
              es: 'Pegas una cinta alrededor de un marco. Para comprar la longitud correcta de cinta, ¿qué calculas?',
            },
            options: [
              {
                id: 'perimetre',
                text: {
                  fr: 'Le périmètre du cadre',
                  es: 'El perímetro del marco',
                },
              },
              {
                id: 'aire',
                text: { fr: 'L’aire du cadre', es: 'El área del marco' },
              },
              {
                id: 'volume',
                text: { fr: 'Le volume du cadre', es: 'El volumen del marco' },
              },
            ],
            answer: 'perimetre',
            hint: {
              fr: 'Le ruban suit le bord du cadre.',
              es: 'La cinta sigue el borde del marco.',
            },
            explanation: {
              fr: 'Le ruban fait le tour du cadre : sa longueur est le périmètre. L’aire servirait pour choisir la vitre qui couvre le cadre.',
              es: 'La cinta rodea el marco: su longitud es el perímetro. El área serviría para elegir el vidrio que cubre el marco.',
            },
          },
        },
      ],
    },
    {
      id: 'longueur-du-cercle',
      title: {
        fr: 'Mesurer le tour d’un cercle',
        es: 'Medir el contorno de una circunferencia',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Entoure un couvercle rond avec une ficelle, puis mesure la ficelle. Mesure aussi le diamètre du couvercle. Recommence avec une pièce, une assiette, une roue.\n\nLa ficelle mesure toujours un peu plus de 3 fois le diamètre. La longueur d’un cercle est **proportionnelle** à son diamètre : si le diamètre double, le tour double.',
            es: 'Rodea una tapa redonda con un cordel y luego mide el cordel. Mide también el diámetro de la tapa. Repite con una moneda, un plato, una rueda.\n\nEl cordel mide siempre un poco más de 3 veces el diámetro. La longitud de una circunferencia es **proporcional** a su diámetro: si el diámetro se duplica, el contorno se duplica.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Des mesures prises à la ficelle',
            es: 'Medidas tomadas con un cordel',
          },
          headers: [
            { fr: 'Objet', es: 'Objeto' },
            { fr: 'Diamètre', es: 'Diámetro' },
            { fr: 'Tour mesuré', es: 'Contorno medido' },
            { fr: 'Tour ÷ diamètre', es: 'Contorno ÷ diámetro' },
          ],
          rows: [
            [
              { fr: 'pièce', es: 'moneda' },
              '2 cm',
              { fr: 'environ 6,3 cm', es: 'unos 6,3 cm' },
              { fr: 'environ 3,15', es: 'cerca de 3,15' },
            ],
            [
              { fr: 'couvercle', es: 'tapa' },
              '10 cm',
              { fr: 'environ 31,4 cm', es: 'unos 31,4 cm' },
              { fr: 'environ 3,14', es: 'cerca de 3,14' },
            ],
            [
              { fr: 'assiette', es: 'plato' },
              '25 cm',
              { fr: 'environ 78,5 cm', es: 'unos 78,5 cm' },
              { fr: 'environ 3,14', es: 'cerca de 3,14' },
            ],
            [
              { fr: 'roue de vélo', es: 'rueda de bicicleta' },
              '60 cm',
              { fr: 'environ 188 cm', es: 'unos 188 cm' },
              { fr: 'environ 3,13', es: 'cerca de 3,13' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: { fr: 'Le nombre π', es: 'El número π' },
          body: {
            fr: 'Ce nombre, le même pour tous les cercles, s’appelle **π**. On lit « pi ». Il vaut environ **3,14**. Ses décimales ne s’arrêtent jamais, alors on utilise une valeur approchée.\n\n**Longueur d’un cercle = π × diamètre.** Comme le diamètre vaut deux rayons, on écrit aussi 2 × π × rayon.',
            es: 'Ese número, el mismo para todas las circunferencias, se llama **π**. Se lee «pi». Vale aproximadamente **3,14**. Sus decimales no terminan nunca, por eso se usa un valor aproximado.\n\n**Longitud de una circunferencia = π × diámetro.** Como el diámetro vale dos radios, también se escribe 2 × π × radio.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Le tour d’une roue de 60 cm de diamètre',
            es: 'El contorno de una rueda de 60 cm de diámetro',
          },
          steps: [
            {
              text: {
                fr: 'Repère le diamètre : 60 cm. Si l’énoncé donne le rayon, double-le d’abord.',
                es: 'Identifica el diámetro: 60 cm. Si el enunciado da el radio, primero duplícalo.',
              },
              visual: { kind: 'polygon', shape: 'cercle' },
            },
            {
              text: {
                fr: 'Multiplie le diamètre par π ≈ 3,14 : il faut calculer 3,14 × 60.',
                es: 'Multiplica el diámetro por π ≈ 3,14: hay que calcular 3,14 × 60.',
              },
            },
            {
              text: {
                fr: '3,14 × 6 = 18,84, donc 3,14 × 60 = 188,4.',
                es: '3,14 × 6 = 18,84, así que 3,14 × 60 = 188,4.',
              },
            },
            {
              text: {
                fr: 'Le tour de la roue mesure environ **188,4 cm**. À chaque tour de roue, le vélo avance de presque 1,9 m.',
                es: 'El contorno de la rueda mide aproximadamente **188,4 cm**. En cada vuelta de la rueda, la bicicleta avanza casi 1,9 m.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Rayon ou diamètre ?', es: '¿Radio o diámetro?' },
          body: {
            fr: 'La formule π × diamètre demande le diamètre. Avec un rayon de 5 cm, le diamètre vaut 10 cm et le tour vaut 3,14 × 10 = 31,4 cm. Multiplier π par le rayon donne un tour deux fois trop court.',
            es: 'La fórmula π × diámetro pide el diámetro. Con un radio de 5 cm, el diámetro vale 10 cm y el contorno vale 3,14 × 10 = 31,4 cm. Multiplicar π por el radio da un contorno dos veces más corto de lo debido.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-cercle',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Une table ronde a un diamètre de 100 cm. Quelle est la longueur de son tour ? Prends π ≈ 3,14.',
              es: 'Una mesa redonda tiene un diámetro de 100 cm. ¿Cuál es la longitud de su contorno? Toma π ≈ 3,14.',
            },
            answers: ['314'],
            suffix: 'cm',
            hint: {
              fr: 'Longueur du cercle = π × diamètre.',
              es: 'Longitud de la circunferencia = π × diámetro.',
            },
            explanation: {
              fr: '3,14 × 100 = 314 : le tour mesure environ 314 cm, soit 3,14 m.',
              es: '3,14 × 100 = 314: el contorno mide aproximadamente 314 cm, es decir, 3,14 m.',
            },
          },
        },
      ],
    },
    {
      id: 'unites-aire',
      title: {
        fr: 'Passer d’une unité d’aire à une autre',
        es: 'Pasar de una unidad de área a otra',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Un **centimètre carré**, 1 cm², est l’aire d’un carré de 1 cm de côté : à peu près l’ongle de ton petit doigt. Un **décimètre carré**, 1 dm², est l’aire d’un carré de 1 dm de côté, donc de 10 cm de côté. Un **mètre carré**, 1 m², est l’aire d’un carré de 1 m de côté.\n\nDans un carré de 1 dm de côté, on range 10 rangées de 10 petits carrés de 1 cm². Cela fait 100 petits carrés.',
            es: 'Un **centímetro cuadrado**, 1 cm², es el área de un cuadrado de 1 cm de lado: más o menos la uña de tu dedo meñique. Un **decímetro cuadrado**, 1 dm², es el área de un cuadrado de 1 dm de lado, es decir, de 10 cm de lado. Un **metro cuadrado**, 1 m², es el área de un cuadrado de 1 m de lado.\n\nEn un cuadrado de 1 dm de lado caben 10 filas de 10 cuadraditos de 1 cm². Son 100 cuadraditos.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: '1 dm² contient 100 cm²',
            es: '1 dm² contiene 100 cm²',
          },
          visual: { kind: 'grid', rows: 10, cols: 10, filled: 1 },
          caption: {
            fr: 'Le grand carré mesure 1 dm de côté. Il contient 100 petits carrés de 1 cm de côté. Un seul est colorié : 1 cm².',
            es: 'El cuadrado grande mide 1 dm de lado. Contiene 100 cuadraditos de 1 cm de lado. Solo uno está coloreado: 1 cm².',
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: { fr: 'De cent en cent', es: 'De cien en cien' },
          body: {
            fr: '**1 dm² = 100 cm²** et **1 m² = 100 dm²**. D’une unité d’aire à la suivante, on multiplie ou on divise par 100.\n\nPour passer des m² aux cm², on multiplie deux fois par 100 : **1 m² = 10 000 cm²**.',
            es: '**1 dm² = 100 cm²** y **1 m² = 100 dm²**. De una unidad de área a la siguiente se multiplica o se divide por 100.\n\nPara pasar de m² a cm² se multiplica dos veces por 100: **1 m² = 10 000 cm²**.',
          },
        },
        {
          kind: 'steps',
          title: { fr: 'Deux conversions', es: 'Dos conversiones' },
          steps: [
            {
              text: {
                fr: 'Convertis 3,5 m² en dm². Un m² vaut 100 dm², donc on multiplie par 100.',
                es: 'Convierte 3,5 m² a dm². Un m² vale 100 dm², así que se multiplica por 100.',
              },
            },
            {
              text: {
                fr: '3,5 × 100 = 350. Donc **3,5 m² = 350 dm²**.',
                es: '3,5 × 100 = 350. Entonces **3,5 m² = 350 dm²**.',
              },
            },
            {
              text: {
                fr: 'Convertis 4 500 cm² en dm². Il faut 100 cm² pour faire 1 dm², donc on divise par 100.',
                es: 'Convierte 4 500 cm² a dm². Hacen falta 100 cm² para formar 1 dm², así que se divide por 100.',
              },
            },
            {
              text: {
                fr: '4 500 ÷ 100 = 45. Donc **4 500 cm² = 45 dm²**.',
                es: '4 500 ÷ 100 = 45. Entonces **4 500 cm² = 45 dm²**.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Les aires ne se convertissent pas comme les longueurs',
            es: 'Las áreas no se convierten como las longitudes',
          },
          body: {
            fr: 'Pour les longueurs, 1 m = 100 cm. Pour les aires, 1 m² = 10 000 cm² : le carré de 1 m de côté contient 100 rangées de 100 petits carrés.',
            es: 'Para las longitudes, 1 m = 100 cm. Para las áreas, 1 m² = 10 000 cm²: el cuadrado de 1 m de lado contiene 100 filas de 100 cuadraditos.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Le tableau de conversion des aires',
            es: 'La tabla de conversión de áreas',
          },
          lab: { id: 'unit-converter', quantity: 'aire' },
          caption: {
            fr: 'Chaque unité d’aire occupe deux colonnes. Tape une mesure et regarde la virgule glisser.',
            es: 'Cada unidad de área ocupa dos columnas. Escribe una medida y mira cómo se desliza la coma.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-conversion',
            kind: 'choice',
            prompt: {
              fr: 'Combien de cm² y a-t-il dans 2 dm² ?',
              es: '¿Cuántos cm² hay en 2 dm²?',
            },
            options: [
              { id: 'a', text: '200 cm²' },
              { id: 'b', text: '20 cm²' },
              { id: 'c', text: '2 000 cm²' },
              { id: 'd', text: '0,02 cm²' },
            ],
            answer: 'a',
            hint: {
              fr: 'Combien de cm² dans un seul dm² ?',
              es: '¿Cuántos cm² hay en un solo dm²?',
            },
            explanation: {
              fr: '1 dm² = 100 cm², donc 2 dm² = 2 × 100 = 200 cm². Multiplier par 10 est la règle des longueurs, pas celle des aires.',
              es: '1 dm² = 100 cm², así que 2 dm² = 2 × 100 = 200 cm². Multiplicar por 10 es la regla de las longitudes, no la de las áreas.',
            },
          },
        },
      ],
    },
    {
      id: 'formules',
      title: {
        fr: 'Calculer l’aire d’un rectangle avec la formule',
        es: 'Calcular el área de un rectángulo con la fórmula',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Dans le potager de 6 m sur 4 m, tu peux compter les carrés de 1 m² un par un. Tu peux aussi compter par rangées : 4 rangées de 6 carrés, soit 6 × 4 = 24. La formule dit la même chose en une ligne.',
            es: 'En la huerta de 6 m por 4 m puedes contar los cuadrados de 1 m² uno por uno. También puedes contar por filas: 4 filas de 6 cuadrados, es decir, 6 × 4 = 24. La fórmula dice lo mismo en una línea.',
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: { fr: 'Les deux formules', es: 'Las dos fórmulas' },
          body: {
            fr: '**Aire du rectangle = longueur × largeur.**\n\n**Aire du carré = côté × côté.**\n\nLes deux mesures sont dans la même unité. Des cm multipliés par des cm donnent des cm².',
            es: '**Área del rectángulo = largo × ancho.**\n\n**Área del cuadrado = lado × lado.**\n\nLas dos medidas están en la misma unidad. Centímetros multiplicados por centímetros dan cm².',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'La formule marche aussi quand les mesures ne sont pas entières. Un rectangle de 7 cm sur 3,5 cm a une aire de 7 × 3,5 = 24,5 cm². Compter des carreaux entiers ne suffirait plus.',
            es: 'La fórmula funciona también cuando las medidas no son enteras. Un rectángulo de 7 cm por 3,5 cm tiene un área de 7 × 3,5 = 24,5 cm². Contar cuadros enteros ya no alcanzaría.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'L’aire de la maison et de son garage',
            es: 'El área de la casa y de su garaje',
          },
          steps: [
            {
              text: {
                fr: 'Découpe la figure en morceaux dont tu connais la formule : ici un rectangle et un carré.',
                es: 'Divide la figura en partes de las que conoces la fórmula: aquí un rectángulo y un cuadrado.',
              },
            },
            {
              text: {
                fr: 'Maison : 9 × 6 = 54 m².',
                es: 'Casa: 9 × 6 = 54 m².',
              },
              visual: { kind: 'rectangle', width: 9, height: 6, unit: 'm' },
            },
            {
              text: {
                fr: 'Garage : 3 × 3 = 9 m².',
                es: 'Garaje: 3 × 3 = 9 m².',
              },
              visual: { kind: 'rectangle', width: 3, height: 3, unit: 'm' },
            },
            {
              text: {
                fr: 'Les aires s’additionnent : 54 + 9 = **63 m²**. Le mur commun ne change rien à l’aire.',
                es: 'Las áreas se suman: 54 + 9 = **63 m²**. La pared común no cambia el área.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'La même unité avant de multiplier',
            es: 'La misma unidad antes de multiplicar',
          },
          body: {
            fr: 'Une planche mesure 2 m sur 50 cm. Convertis d’abord : 50 cm = 0,5 m. Aire : 2 × 0,5 = 1 m². Le produit 2 × 50 = 100 mélange des mètres et des centimètres : il ne donne ni des m² ni des cm².',
            es: 'Una tabla mide 2 m por 50 cm. Primero convierte: 50 cm = 0,5 m. Área: 2 × 0,5 = 1 m². El producto 2 × 50 = 100 mezcla metros y centímetros: no da ni m² ni cm².',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Découpe une figure en L',
            es: 'Divide una figura en L',
          },
          lab: { id: 'area-grid', mode: 'compose' },
          caption: {
            fr: 'La figure en L est coupée en deux rectangles. Calcule chaque aire, puis additionne.',
            es: 'La figura en L está cortada en dos rectángulos. Calcula cada área y luego suma.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Le triangle et le disque',
            es: 'El triángulo y el círculo',
          },
          body: {
            fr: 'L’aire du triangle et celle du disque ont leurs propres formules. Tu les apprendras plus tard au collège. En sixième, tu découpes les figures en carrés et en rectangles.',
            es: 'El área del triángulo y la del círculo tienen sus propias fórmulas. Las aprenderás más adelante en el *collège* (los cuatro primeros años de secundaria). En *sixième* divides las figuras en cuadrados y rectángulos.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-aire',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Un tapis rectangulaire mesure 2,5 m sur 2 m. Quelle est son aire ?',
              es: 'Una alfombra rectangular mide 2,5 m por 2 m. ¿Cuál es su área?',
            },
            answers: ['5'],
            suffix: 'm²',
            hint: {
              fr: 'Aire du rectangle = longueur × largeur.',
              es: 'Área del rectángulo = largo × ancho.',
            },
            explanation: {
              fr: '2,5 × 2 = 5 : l’aire du tapis est 5 m².',
              es: '2,5 × 2 = 5: el área de la alfombra es 5 m².',
            },
          },
        },
      ],
    },
    {
      id: 'volume',
      title: {
        fr: 'Trouver un volume en comptant des cubes',
        es: 'Encontrar un volumen contando cubos',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une boîte se remplit de morceaux de sucre, un carton se remplit de livres. Le **volume** d’un solide mesure la place qu’il occupe dans l’espace.\n\nEn sixième, l’unité de volume est le **centimètre cube**, 1 cm³ : le volume d’un cube de 1 cm d’arête. Une **arête** est un bord du cube. Mesurer un volume, c’est chercher combien de ces petits cubes remplissent exactement le solide.',
            es: 'Una caja se llena de terrones de azúcar, un cartón se llena de libros. El **volumen** de un sólido mide el lugar que ocupa en el espacio.\n\nEn *sixième*, la unidad de volumen es el **centímetro cúbico**, 1 cm³: el volumen de un cubo de 1 cm de arista. Una *arête* (**arista**) es un borde del cubo. Medir un volumen es buscar cuántos de esos cubitos llenan exactamente el sólido.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Compter les cubes d’un pavé',
            es: 'Contar los cubos de un prisma rectangular',
          },
          steps: [
            {
              text: {
                fr: 'Ce pavé est fait de cubes de 1 cm³. Regarde d’abord la couche du bas : 4 cubes en longueur, 3 en largeur.',
                es: 'Este prisma rectangular (*pavé*) está hecho de cubos de 1 cm³. Mira primero la capa de abajo: 4 cubos de largo, 3 de ancho.',
              },
              visual: { kind: 'cubes', length: 4, width: 3, height: 1 },
            },
            {
              text: {
                fr: 'Une couche contient 4 × 3 = 12 cubes.',
                es: 'Una capa contiene 4 × 3 = 12 cubos.',
              },
            },
            {
              text: {
                fr: 'Le pavé a 2 couches identiques : 12 × 2 = 24 cubes.',
                es: 'El prisma tiene 2 capas idénticas: 12 × 2 = 24 cubos.',
              },
              visual: { kind: 'cubes', length: 4, width: 3, height: 2 },
            },
            {
              text: {
                fr: 'Son volume est **24 cm³**.',
                es: 'Su volumen es **24 cm³**.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: { fr: 'Compter par couches', es: 'Contar por capas' },
          body: {
            fr: 'En comptant les cubes un par un sur le dessin, on oublie ceux qui sont cachés derrière ou dessous. Compte une couche, puis multiplie par le nombre de couches : aucun cube n’est oublié.',
            es: 'Al contar los cubos uno por uno en el dibujo, se olvidan los que están escondidos detrás o debajo. Cuenta una capa y luego multiplica por el número de capas: no se olvida ningún cubo.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Construis un pavé de cubes',
            es: 'Construye un prisma de cubos',
          },
          lab: { id: 'volume-cubes' },
          caption: {
            fr: 'Change la longueur, la largeur et la hauteur, puis écarte les couches pour compter. Le calcul affiché, L × l × h, est le comptage par couches écrit en une ligne.',
            es: 'Cambia el largo, el ancho y la altura, y luego separa las capas para contar. El cálculo que aparece, L × l × h, es el conteo por capas escrito en una línea.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'Deux solides de formes différentes peuvent avoir le même volume. Avec 24 cubes, tu peux bâtir un pavé de 4 × 3 × 2 ou une tour de 2 × 2 × 6. Pour comparer deux volumes, compte les cubes de chacun.',
            es: 'Dos sólidos de formas diferentes pueden tener el mismo volumen. Con 24 cubos puedes construir un prisma de 4 × 3 × 2 o una torre de 2 × 2 × 6. Para comparar dos volúmenes, cuenta los cubos de cada uno.',
          },
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Jusqu’où va la sixième',
            es: 'Hasta dónde llega la sixième',
          },
          body: {
            fr: 'En sixième, tu comptes des cubes de 1 cm³ et tu compares des volumes. Les formules de volume des autres solides viennent plus tard au collège.',
            es: 'En *sixième* cuentas cubos de 1 cm³ y comparas volúmenes. Las fórmulas de volumen de los demás sólidos llegan más adelante en el *collège*.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-volume',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Ce pavé est fait de cubes de 1 cm³. Quel est son volume ?',
              es: 'Este prisma está hecho de cubos de 1 cm³. ¿Cuál es su volumen?',
            },
            visual: { kind: 'cubes', length: 3, width: 3, height: 2 },
            answers: ['18'],
            suffix: 'cm³',
            hint: {
              fr: 'Compte les cubes d’une couche, puis le nombre de couches.',
              es: 'Cuenta los cubos de una capa y luego el número de capas.',
            },
            explanation: {
              fr: 'Une couche contient 3 × 3 = 9 cubes. Il y a 2 couches : 9 × 2 = 18 cubes, donc 18 cm³.',
              es: 'Una capa contiene 3 × 3 = 9 cubos. Hay 2 capas: 9 × 2 = 18 cubos, es decir, 18 cm³.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: 'Le **périmètre** est la longueur du tour (m, cm). L’**aire** est la mesure de la surface (m², cm²).',
      es: 'El **perímetro** es la longitud del contorno (m, cm). El **área** es la medida de la superficie (m², cm²).',
    },
    {
      fr: 'Longueur d’un cercle = **π × diamètre**, avec π ≈ 3,14.',
      es: 'Longitud de una circunferencia = **π × diámetro**, con π ≈ 3,14.',
    },
    {
      fr: '**1 dm² = 100 cm²** et **1 m² = 100 dm²** : d’une unité d’aire à la suivante, on multiplie ou on divise par 100.',
      es: '**1 dm² = 100 cm²** y **1 m² = 100 dm²**: de una unidad de área a la siguiente se multiplica o se divide por 100.',
    },
    {
      fr: 'Aire du rectangle = **longueur × largeur**. Aire du carré = **côté × côté**. Une figure composée se découpe en rectangles.',
      es: 'Área del rectángulo = **largo × ancho**. Área del cuadrado = **lado × lado**. Una figura compuesta se divide en rectángulos.',
    },
    {
      fr: 'Un **volume** se mesure en cm³ : on compte les cubes de 1 cm d’arête, couche par couche.',
      es: 'Un **volumen** se mide en cm³: se cuentan los cubos de 1 cm de arista, capa por capa.',
    },
  ],
  terms: [
    {
      term: { fr: 'périmètre', es: 'périmètre (perímetro)' },
      definition: {
        fr: 'La longueur du tour d’une figure.',
        es: 'La longitud del contorno de una figura.',
      },
    },
    {
      term: { fr: 'aire', es: 'aire (área)' },
      definition: {
        fr: 'La mesure de la surface d’une figure, en cm², dm² ou m².',
        es: 'La medida de la superficie de una figura, en cm², dm² o m².',
      },
    },
    {
      term: { fr: 'figure composée', es: 'figure composée (figura compuesta)' },
      definition: {
        fr: 'Une figure faite de plusieurs figures simples collées.',
        es: 'Una figura hecha de varias figuras simples pegadas.',
      },
    },
    {
      term: 'π (pi)',
      definition: {
        fr: 'Le nombre par lequel on multiplie le diamètre d’un cercle pour obtenir sa longueur. Il vaut environ 3,14.',
        es: 'El número por el que se multiplica el diámetro de una circunferencia para obtener su longitud. Vale aproximadamente 3,14.',
      },
    },
    {
      term: { fr: 'mètre carré', es: 'mètre carré (metro cuadrado)' },
      definition: {
        fr: 'L’aire d’un carré de 1 m de côté. On écrit 1 m².',
        es: 'El área de un cuadrado de 1 m de lado. Se escribe 1 m².',
      },
    },
    {
      term: { fr: 'volume', es: 'volume (volumen)' },
      definition: {
        fr: 'La mesure de la place qu’un solide occupe dans l’espace.',
        es: 'La medida del lugar que ocupa un sólido en el espacio.',
      },
    },
    {
      term: {
        fr: 'centimètre cube',
        es: 'centimètre cube (centímetro cúbico)',
      },
      definition: {
        fr: 'Le volume d’un cube de 1 cm d’arête. On écrit 1 cm³.',
        es: 'El volumen de un cubo de 1 cm de arista. Se escribe 1 cm³.',
      },
    },
    {
      term: { fr: 'arête', es: 'arête (arista)' },
      definition: {
        fr: 'Un bord d’un solide, là où deux faces se rejoignent.',
        es: 'Un borde de un sólido, donde se juntan dos caras.',
      },
    },
  ],
  practice: [
    {
      id: 'quelle-grandeur',
      kind: 'classify',
      prompt: {
        fr: 'Que faut-il mesurer dans chaque situation ?',
        es: '¿Qué hay que medir en cada situación?',
      },
      categories: [
        { id: 'perimetre', label: { fr: 'Un périmètre', es: 'Un perímetro' } },
        { id: 'aire', label: { fr: 'Une aire', es: 'Un área' } },
        { id: 'volume', label: { fr: 'Un volume', es: 'Un volumen' } },
      ],
      items: [
        {
          id: 'cloture',
          text: {
            fr: 'la clôture autour d’un jardin',
            es: 'la cerca alrededor de un jardín',
          },
          category: 'perimetre',
        },
        {
          id: 'peinture',
          text: {
            fr: 'la peinture pour couvrir un mur',
            es: 'la pintura para cubrir una pared',
          },
          category: 'aire',
        },
        {
          id: 'ruban',
          text: {
            fr: 'le ruban autour d’un paquet plat',
            es: 'la cinta alrededor de un paquete plano',
          },
          category: 'perimetre',
        },
        {
          id: 'carrelage',
          text: {
            fr: 'le carrelage d’une cuisine',
            es: 'las baldosas de una cocina',
          },
          category: 'aire',
        },
        {
          id: 'sable',
          text: {
            fr: 'le sable qui remplit un bac',
            es: 'la arena que llena un cajón',
          },
          category: 'volume',
        },
        {
          id: 'cubes',
          text: {
            fr: 'les cubes rangés dans une boîte',
            es: 'los cubos guardados en una caja',
          },
          category: 'volume',
        },
      ],
      hint: {
        fr: 'Demande-toi si l’on suit un bord, si l’on couvre une surface ou si l’on remplit un espace.',
        es: 'Pregúntate si se sigue un borde, si se cubre una superficie o si se llena un espacio.',
      },
      explanation: {
        fr: 'La clôture et le ruban suivent un bord : périmètre. La peinture et le carrelage couvrent une surface : aire. Le sable et les cubes remplissent un espace : volume.',
        es: 'La cerca y la cinta siguen un borde: perímetro. La pintura y las baldosas cubren una superficie: área. La arena y los cubos llenan un espacio: volumen.',
      },
    },
    {
      id: 'quelle-unite',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque mesure à l’unité qui convient.',
        es: 'Une cada medida con la unidad adecuada.',
      },
      pairs: [
        {
          id: 'tour',
          left: {
            fr: 'le tour d’un terrain de football',
            es: 'el contorno de una cancha de fútbol',
          },
          right: 'm',
        },
        {
          id: 'carte',
          left: {
            fr: 'l’aire d’une carte à jouer',
            es: 'el área de una carta de juego',
          },
          right: 'cm²',
        },
        {
          id: 'classe',
          left: {
            fr: 'l’aire d’une salle de classe',
            es: 'el área de un aula',
          },
          right: 'm²',
        },
        {
          id: 'sucre',
          left: {
            fr: 'le volume d’un morceau de sucre',
            es: 'el volumen de un terrón de azúcar',
          },
          right: 'cm³',
        },
      ],
      hint: {
        fr: 'Le petit 2 va avec les aires, le petit 3 avec les volumes.',
        es: 'El 2 pequeño va con las áreas y el 3 pequeño con los volúmenes.',
      },
      explanation: {
        fr: 'Un tour est une longueur : m. Une aire s’écrit avec un petit 2 : cm² pour une carte, m² pour une salle. Un volume s’écrit avec un petit 3 : cm³.',
        es: 'Un contorno es una longitud: m. Un área se escribe con un 2 pequeño: cm² para una carta, m² para un aula. Un volumen se escribe con un 3 pequeño: cm³.',
      },
    },
    {
      id: 'perimetre-colle',
      kind: 'choice',
      prompt: {
        fr: 'Un rectangle de 6 cm sur 4 cm et un carré de 4 cm de côté sont collés le long d’un côté de 4 cm. Quel est le périmètre de la figure obtenue ?',
        es: 'Un rectángulo de 6 cm por 4 cm y un cuadrado de 4 cm de lado están pegados a lo largo de un lado de 4 cm. ¿Cuál es el perímetro de la figura obtenida?',
      },
      options: [
        { id: 'a', text: '28 cm' },
        { id: 'b', text: '36 cm' },
        { id: 'c', text: '32 cm' },
        { id: 'd', text: '40 cm' },
      ],
      answer: 'a',
      hint: {
        fr: 'Dessine la figure et fais-en le tour. Le côté collé est à l’intérieur.',
        es: 'Dibuja la figura y recorre su contorno. El lado pegado queda dentro.',
      },
      explanation: {
        fr: 'La figure obtenue est un rectangle de 10 cm sur 4 cm : 10 + 4 + 10 + 4 = 28 cm. 36 cm est la somme des deux périmètres, qui compte deux fois le côté collé. 40 est l’aire en cm².',
        es: 'La figura obtenida es un rectángulo de 10 cm por 4 cm: 10 + 4 + 10 + 4 = 28 cm. 36 cm es la suma de los dos perímetros, que cuenta dos veces el lado pegado. 40 es el área en cm².',
      },
    },
    {
      id: 'tour-de-roue',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Une roue a un diamètre de 50 cm. Quelle est la longueur de son tour ? Prends π ≈ 3,14.',
        es: 'Una rueda tiene un diámetro de 50 cm. ¿Cuál es la longitud de su contorno? Toma π ≈ 3,14.',
      },
      answers: ['157'],
      suffix: 'cm',
      hint: {
        fr: 'Multiplie le diamètre par 3,14.',
        es: 'Multiplica el diámetro por 3,14.',
      },
      explanation: {
        fr: '3,14 × 50 = 157 : le tour de la roue mesure environ 157 cm.',
        es: '3,14 × 50 = 157: el contorno de la rueda mide aproximadamente 157 cm.',
      },
    },
    {
      id: 'egalites-aires',
      kind: 'cloze',
      prompt: {
        fr: 'Complète les trois égalités.',
        es: 'Completa las tres igualdades.',
      },
      text: '1 dm² = {1} cm²     1 m² = {2} dm²     1 m² = {3} cm²',
      gaps: [
        { id: '1', options: ['10', '100', '1 000'], answer: 1 },
        { id: '2', options: ['10', '100', '1 000'], answer: 1 },
        { id: '3', options: ['100', '1 000', '10 000'], answer: 2 },
      ],
      hint: {
        fr: 'Pense au carré de 1 dm de côté : 10 rangées de 10 petits carrés.',
        es: 'Piensa en el cuadrado de 1 dm de lado: 10 filas de 10 cuadraditos.',
      },
      explanation: {
        fr: 'D’une unité d’aire à la suivante, on multiplie par 100. Des m² aux cm², on multiplie deux fois par 100 : 100 × 100 = 10 000.',
        es: 'De una unidad de área a la siguiente se multiplica por 100. De m² a cm² se multiplica dos veces por 100: 100 × 100 = 10 000.',
      },
    },
    {
      id: 'convertir-m2',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Convertis 2,5 m² en dm².',
        es: 'Convierte 2,5 m² a dm².',
      },
      answers: ['250'],
      suffix: 'dm²',
      hint: {
        fr: 'Un m² contient 100 dm².',
        es: 'Un m² contiene 100 dm².',
      },
      explanation: {
        fr: '2,5 × 100 = 250 : 2,5 m² = 250 dm².',
        es: '2,5 × 100 = 250: 2,5 m² = 250 dm².',
      },
    },
    {
      id: 'ranger-aires',
      kind: 'order',
      prompt: {
        fr: 'Range ces aires de la plus petite à la plus grande.',
        es: 'Ordena estas áreas de la menor a la mayor.',
      },
      items: [
        { id: 'a', text: '90 cm²' },
        { id: 'b', text: '1 dm²' },
        { id: 'c', text: '250 cm²' },
        { id: 'd', text: '3 dm²' },
        { id: 'e', text: '0,5 m²' },
      ],
      hint: {
        fr: 'Convertis tout en cm² avant de comparer.',
        es: 'Convierte todo a cm² antes de comparar.',
      },
      explanation: {
        fr: 'En cm² : 90 ; 100 ; 250 ; 300 ; 5 000. Donc 90 cm² < 1 dm² < 250 cm² < 3 dm² < 0,5 m².',
        es: 'En cm²: 90; 100; 250; 300; 5 000. Entonces 90 cm² < 1 dm² < 250 cm² < 3 dm² < 0,5 m².',
      },
    },
    {
      id: 'aire-rectangle',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Un rectangle mesure 8 cm sur 2,5 cm. Quelle est son aire ?',
        es: 'Un rectángulo mide 8 cm por 2,5 cm. ¿Cuál es su área?',
      },
      answers: ['20'],
      suffix: 'cm²',
      hint: {
        fr: 'Aire du rectangle = longueur × largeur.',
        es: 'Área del rectángulo = largo × ancho.',
      },
      explanation: {
        fr: '8 × 2,5 = 20 : l’aire est 20 cm².',
        es: '8 × 2,5 = 20: el área es 20 cm².',
      },
    },
    {
      id: 'aire-carre',
      kind: 'truefalse',
      prompt: {
        fr: 'Un carré de 5 m de côté a une aire de 20 m².',
        es: 'Un cuadrado de 5 m de lado tiene un área de 20 m².',
      },
      answer: false,
      hint: {
        fr: 'Aire du carré = côté × côté.',
        es: 'Área del cuadrado = lado × lado.',
      },
      explanation: {
        fr: 'Faux. 5 × 5 = 25 : l’aire est 25 m². Le nombre 20 est son périmètre en mètres : 4 × 5 = 20 m.',
        es: 'Falso. 5 × 5 = 25: el área es 25 m². El número 20 es su perímetro en metros: 4 × 5 = 20 m.',
      },
    },
    {
      id: 'volume-pave',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Ce pavé est fait de cubes de 1 cm³ : 5 en longueur, 2 en largeur, 3 en hauteur. Quel est son volume ?',
        es: 'Este prisma está hecho de cubos de 1 cm³: 5 de largo, 2 de ancho, 3 de alto. ¿Cuál es su volumen?',
      },
      visual: { kind: 'cubes', length: 5, width: 2, height: 3 },
      answers: ['30'],
      suffix: 'cm³',
      hint: {
        fr: 'Compte les cubes d’une couche, puis multiplie par le nombre de couches.',
        es: 'Cuenta los cubos de una capa y luego multiplica por el número de capas.',
      },
      explanation: {
        fr: 'Une couche contient 5 × 2 = 10 cubes. Il y a 3 couches : 10 × 3 = 30 cubes, donc 30 cm³.',
        es: 'Una capa contiene 5 × 2 = 10 cubos. Hay 3 capas: 10 × 3 = 30 cubos, es decir, 30 cm³.',
      },
    },
    {
      id: 'probleme-carrelage',
      kind: 'choice',
      prompt: {
        fr: 'Une salle rectangulaire mesure 4 m sur 3 m. On la couvre de carreaux carrés de 50 cm de côté. Combien de carreaux faut-il ?',
        es: 'Una sala rectangular mide 4 m por 3 m. Se cubre con baldosas cuadradas de 50 cm de lado. ¿Cuántas baldosas hacen falta?',
      },
      options: [
        { id: 'a', text: '48' },
        { id: 'b', text: '24' },
        { id: 'c', text: '12' },
        { id: 'd', text: '14' },
      ],
      answer: 'a',
      hint: {
        fr: 'Combien de carreaux places-tu le long de 1 m ? Et dans un carré de 1 m de côté ?',
        es: '¿Cuántas baldosas pones a lo largo de 1 m? ¿Y en un cuadrado de 1 m de lado?',
      },
      explanation: {
        fr: 'Le long de 1 m, on place 2 carreaux. Il en faut 8 sur la longueur et 6 sur la largeur : 8 × 6 = 48. L’aire de la salle est 12 m², et chaque m² contient 4 carreaux.',
        es: 'A lo largo de 1 m caben 2 baldosas. Hacen falta 8 en el largo y 6 en el ancho: 8 × 6 = 48. El área de la sala es 12 m², y cada m² contiene 4 baldosas.',
      },
    },
    {
      id: 'probleme-escalier',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Avec des cubes de 1 cm³, Kenji construit un escalier de 3 marches, large de 2 cubes. Chaque marche a 1 cube de profondeur. La première marche a 1 cube de haut, la deuxième 2, la troisième 3. Quel est le volume de l’escalier ?',
        es: 'Con cubos de 1 cm³, Kenji construye una escalera de 3 escalones, de 2 cubos de ancho. Cada escalón tiene 1 cubo de fondo. El primer escalón tiene 1 cubo de alto, el segundo 2 y el tercero 3. ¿Cuál es el volumen de la escalera?',
      },
      answers: ['12'],
      suffix: 'cm³',
      hint: {
        fr: 'Compte d’abord les cubes d’une seule tranche, vue de côté. Combien y a-t-il de tranches ?',
        es: 'Cuenta primero los cubos de una sola rebanada, vista de lado. ¿Cuántas rebanadas hay?',
      },
      explanation: {
        fr: 'Vue de côté, une tranche compte 1 + 2 + 3 = 6 cubes. L’escalier est large de 2 cubes : 6 × 2 = 12 cubes, donc 12 cm³.',
        es: 'Vista de lado, una rebanada tiene 1 + 2 + 3 = 6 cubos. La escalera tiene 2 cubos de ancho: 6 × 2 = 12 cubos, es decir, 12 cm³.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-grandeur',
      kind: 'choice',
      prompt: {
        fr: 'Pour savoir combien de mètres de guirlande il faut pour faire le tour d’une fenêtre, que calcule-t-on ?',
        es: 'Para saber cuántos metros de guirnalda hacen falta para rodear una ventana, ¿qué se calcula?',
      },
      options: [
        { id: 'perimetre', text: { fr: 'Son périmètre', es: 'Su perímetro' } },
        { id: 'aire', text: { fr: 'Son aire', es: 'Su área' } },
        { id: 'volume', text: { fr: 'Son volume', es: 'Su volumen' } },
      ],
      answer: 'perimetre',
      explanation: {
        fr: 'La guirlande suit le bord de la fenêtre : on calcule le périmètre, une longueur.',
        es: 'La guirnalda sigue el borde de la ventana: se calcula el perímetro, una longitud.',
      },
    },
    {
      id: 'quiz-perimetre-l',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'En faisant le tour d’une figure en L, on lit six côtés : 7 cm, 5 cm, 4 cm, 2 cm, 3 cm et 3 cm. Quel est son périmètre ?',
        es: 'Al recorrer el contorno de una figura en L se leen seis lados: 7 cm, 5 cm, 4 cm, 2 cm, 3 cm y 3 cm. ¿Cuál es su perímetro?',
      },
      answers: ['24'],
      suffix: 'cm',
      explanation: {
        fr: 'Le périmètre est la somme des côtés du bord : 7 + 5 + 4 + 2 + 3 + 3 = 24 cm.',
        es: 'El perímetro es la suma de los lados del borde: 7 + 5 + 4 + 2 + 3 + 3 = 24 cm.',
      },
    },
    {
      id: 'quiz-cercle',
      kind: 'choice',
      prompt: {
        fr: 'Un cercle a un rayon de 10 cm. Quelle est sa longueur ? Prends π ≈ 3,14.',
        es: 'Una circunferencia tiene un radio de 10 cm. ¿Cuál es su longitud? Toma π ≈ 3,14.',
      },
      options: [
        { id: 'a', text: '62,8 cm' },
        { id: 'b', text: '31,4 cm' },
        { id: 'c', text: '314 cm' },
        { id: 'd', text: '20 cm' },
      ],
      answer: 'a',
      explanation: {
        fr: 'Le diamètre vaut 2 × 10 = 20 cm. 3,14 × 20 = 62,8 cm. 31,4 cm est le résultat quand on oublie de doubler le rayon.',
        es: 'El diámetro vale 2 × 10 = 20 cm. 3,14 × 20 = 62,8 cm. 31,4 cm es el resultado cuando se olvida duplicar el radio.',
      },
    },
    {
      id: 'quiz-conversions',
      kind: 'cloze',
      prompt: {
        fr: 'Complète les deux conversions.',
        es: 'Completa las dos conversiones.',
      },
      text: '3 m² = {1} dm²     600 cm² = {2} dm²',
      gaps: [
        { id: '1', options: ['30', '300', '3 000'], answer: 1 },
        { id: '2', options: ['6', '60', '0,6'], answer: 0 },
      ],
      explanation: {
        fr: '1 m² = 100 dm², donc 3 m² = 300 dm². Il faut 100 cm² pour 1 dm², donc 600 cm² = 600 ÷ 100 = 6 dm².',
        es: '1 m² = 100 dm², así que 3 m² = 300 dm². Hacen falta 100 cm² para 1 dm², así que 600 cm² = 600 ÷ 100 = 6 dm².',
      },
    },
    {
      id: 'quiz-aire-composee',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Le plan d’une pièce est fait d’un rectangle de 5 m sur 4 m et d’un carré de 2 m de côté, collés l’un à l’autre. Quelle est l’aire de la pièce ?',
        es: 'El plano de una habitación está hecho de un rectángulo de 5 m por 4 m y de un cuadrado de 2 m de lado, pegados uno al otro. ¿Cuál es el área de la habitación?',
      },
      answers: ['24'],
      suffix: 'm²',
      explanation: {
        fr: 'Rectangle : 5 × 4 = 20 m². Carré : 2 × 2 = 4 m². Les aires s’additionnent : 20 + 4 = 24 m².',
        es: 'Rectángulo: 5 × 4 = 20 m². Cuadrado: 2 × 2 = 4 m². Las áreas se suman: 20 + 4 = 24 m².',
      },
    },
    {
      id: 'quiz-meme-aire',
      kind: 'truefalse',
      prompt: {
        fr: 'Deux rectangles qui ont la même aire ont toujours le même périmètre.',
        es: 'Dos rectángulos que tienen la misma área tienen siempre el mismo perímetro.',
      },
      answer: false,
      explanation: {
        fr: 'Faux. Un rectangle de 6 cm sur 4 cm et un rectangle de 12 cm sur 2 cm ont la même aire, 24 cm². Leurs périmètres sont 20 cm et 28 cm.',
        es: 'Falso. Un rectángulo de 6 cm por 4 cm y un rectángulo de 12 cm por 2 cm tienen la misma área, 24 cm². Sus perímetros son 20 cm y 28 cm.',
      },
    },
    {
      id: 'quiz-volume',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Un pavé est fait de cubes de 1 cm³ : 4 cubes en longueur, 2 en largeur et 3 en hauteur. Quel est son volume ?',
        es: 'Un prisma rectangular está hecho de cubos de 1 cm³: 4 cubos de largo, 2 de ancho y 3 de alto. ¿Cuál es su volumen?',
      },
      answers: ['24'],
      suffix: 'cm³',
      explanation: {
        fr: 'Une couche contient 4 × 2 = 8 cubes. Avec 3 couches : 8 × 3 = 24 cubes, donc 24 cm³.',
        es: 'Una capa contiene 4 × 2 = 8 cubos. Con 3 capas: 8 × 3 = 24 cubos, es decir, 24 cm³.',
      },
    },
    {
      id: 'quiz-comparer-volumes',
      kind: 'choice',
      prompt: {
        fr: 'Le solide A est un pavé de 2 × 2 × 5 cubes. Le solide B est un pavé de 4 × 3 × 2 cubes. Tous les cubes mesurent 1 cm³. Lequel a le plus grand volume ?',
        es: 'El sólido A es un prisma de 2 × 2 × 5 cubos. El sólido B es un prisma de 4 × 3 × 2 cubos. Todos los cubos miden 1 cm³. ¿Cuál tiene el mayor volumen?',
      },
      options: [
        { id: 'a', text: { fr: 'Le solide A', es: 'El sólido A' } },
        { id: 'b', text: { fr: 'Le solide B', es: 'El sólido B' } },
        {
          id: 'c',
          text: {
            fr: 'Ils ont le même volume.',
            es: 'Tienen el mismo volumen.',
          },
        },
      ],
      answer: 'b',
      explanation: {
        fr: 'A contient 2 × 2 × 5 = 20 cubes, soit 20 cm³. B contient 4 × 3 × 2 = 24 cubes, soit 24 cm³. B est plus grand, même si A est plus haut.',
        es: 'A contiene 2 × 2 × 5 = 20 cubos, es decir, 20 cm³. B contiene 4 × 3 × 2 = 24 cubos, es decir, 24 cm³. B es mayor, aunque A sea más alto.',
      },
    },
  ],
  flashcards: [
    {
      id: 'perimetre-aire',
      front: {
        fr: 'Quelle est la différence entre le périmètre et l’aire ?',
        es: '¿Cuál es la diferencia entre el perímetro y el área?',
      },
      back: {
        fr: 'Le périmètre est la longueur du tour. L’aire est la mesure de la surface.',
        es: 'El perímetro es la longitud del contorno. El área es la medida de la superficie.',
      },
    },
    {
      id: 'longueur-cercle',
      front: {
        fr: 'Comment calcule-t-on la longueur d’un cercle ?',
        es: '¿Cómo se calcula la longitud de una circunferencia?',
      },
      back: {
        fr: 'π × diamètre, avec π ≈ 3,14.',
        es: 'π × diámetro, con π ≈ 3,14.',
      },
    },
    {
      id: 'dm2-cm2',
      front: '1 dm² = ? cm²',
      back: '100 cm²',
    },
    {
      id: 'm2-cm2',
      front: '1 m² = ? cm²',
      back: '10 000 cm²',
    },
    {
      id: 'aire-rectangle',
      front: {
        fr: 'Quelle est la formule de l’aire du rectangle ?',
        es: '¿Cuál es la fórmula del área del rectángulo?',
      },
      back: {
        fr: 'Longueur × largeur, dans la même unité.',
        es: 'Largo × ancho, en la misma unidad.',
      },
    },
    {
      id: 'cm3',
      front: { fr: 'Qu’est-ce que 1 cm³ ?', es: '¿Qué es 1 cm³?' },
      back: {
        fr: 'Le volume d’un cube de 1 cm d’arête.',
        es: 'El volumen de un cubo de 1 cm de arista.',
      },
    },
    {
      id: 'couches',
      front: {
        fr: 'Comment compter les cubes d’un pavé sans en oublier ?',
        es: '¿Cómo se cuentan los cubos de un prisma sin olvidar ninguno?',
      },
      back: {
        fr: 'Compter une couche, puis multiplier par le nombre de couches.',
        es: 'Contar una capa y luego multiplicar por el número de capas.',
      },
    },
  ],
}
