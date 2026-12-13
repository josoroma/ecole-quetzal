import type { Lesson } from '@/lib/content/schema'

export const CM2_MATHS_DUREES: Lesson = {
  slug: 'durees',
  title: {
    fr: 'Lire l’heure et calculer des durées',
    es: 'Leer la hora y calcular duraciones',
  },
  summary: {
    fr: 'Tu vas lire une horloge à aiguilles, passer des heures aux minutes et aux secondes, puis trouver une durée, une heure de début ou une heure de fin.',
    es: 'Vas a leer un reloj de agujas, pasar de las horas a los minutos y a los segundos, y luego encontrar una duración, una hora de inicio o una hora de fin.',
  },
  minutes: 45,
  objectives: [
    {
      fr: 'Je sais que 1 h = 60 min et 1 min = 60 s, et je m’en sers pour convertir.',
      es: 'Sé que 1 h = 60 min y 1 min = 60 s, y lo uso para convertir.',
    },
    {
      fr: 'Je sais lire l’heure sur une horloge à aiguilles, le matin comme l’après-midi.',
      es: 'Sé leer la hora en un reloj de agujas, tanto en la mañana como en la tarde.',
    },
    {
      fr: 'Je sais calculer la durée entre deux horaires.',
      es: 'Sé calcular la duración entre dos horas.',
    },
    {
      fr: 'Je sais trouver l’heure de fin ou l’heure de début quand je connais la durée.',
      es: 'Sé encontrar la hora de fin o la hora de inicio cuando conozco la duración.',
    },
    {
      fr: 'Je sais lire un tableau d’horaires.',
      es: 'Sé leer una tabla de horarios.',
    },
  ],
  programme: ['maths-cycle3-2025'],
  sections: [
    {
      id: 'compter-par-soixante',
      title: {
        fr: 'Heures, minutes, secondes : compter par 60',
        es: 'Horas, minutos, segundos: contar de 60 en 60',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Une course de 100 m dure quelques **secondes**. Une récréation dure quelques **minutes**. Un voyage en bus entre deux villes dure plusieurs **heures**.\n\nCes unités de durée vont par paquets de 60. Il faut 60 secondes pour faire une minute et 60 minutes pour faire une heure.',
            es: 'Una carrera de 100 m dura unos **segundos**. Un recreo dura unos **minutos**. Un viaje en bus entre dos ciudades dura varias **horas**.\n\nEstas unidades de duración van en grupos de 60. Hacen falta 60 segundos para formar un minuto y 60 minutos para formar una hora.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Les unités de durée',
            es: 'Las unidades de duración',
          },
          headers: [
            { fr: 'Unité', es: 'Unidad' },
            { fr: 'Symbole', es: 'Símbolo' },
            { fr: 'À savoir', es: 'Para recordar' },
          ],
          rows: [
            [{ fr: 'heure', es: 'hora' }, 'h', '1 h = 60 min'],
            [{ fr: 'minute', es: 'minuto' }, 'min', '1 min = 60 s'],
            [{ fr: 'seconde', es: 'segundo' }, 's', '1 h = 3 600 s'],
            [
              { fr: 'jour', es: 'día' },
              { fr: 'j', es: 'd' },
              { fr: '1 jour = 24 h', es: '1 día = 24 h' },
            ],
          ],
        },
        {
          kind: 'steps',
          title: {
            fr: 'Écrire 135 min en heures et minutes',
            es: 'Escribir 135 min en horas y minutos',
          },
          steps: [
            {
              text: {
                fr: 'Dans 135 min, cherche les paquets de 60 min. 60 + 60 = 120 : cela fait **2 heures**.',
                es: 'En 135 min, busca los grupos de 60 min. 60 + 60 = 120: son **2 horas**.',
              },
            },
            {
              text: {
                fr: 'Il reste 135 − 120 = 15 min. Ce reste est plus petit que 60, on s’arrête.',
                es: 'Quedan 135 − 120 = 15 min. Ese resto es menor que 60, así que ahí se termina.',
              },
            },
            {
              text: {
                fr: 'Donc **135 min = 2 h 15 min**.',
                es: 'Entonces **135 min = 2 h 15 min**.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Une heure ne vaut pas 100 minutes',
            es: 'Una hora no vale 100 minutos',
          },
          body: {
            fr: '1 h 30 min, c’est 60 min + 30 min = **90 min**, et non 130 min. De même, une demi-heure dure 30 min et un quart d’heure 15 min.',
            es: '1 h 30 min son 60 min + 30 min = **90 min**, y no 130 min. Del mismo modo, media hora dura 30 min y un cuarto de hora 15 min.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-minutes',
            kind: 'input',
            mode: 'number',
            prompt: {
              fr: 'Combien de minutes y a-t-il dans 2 h 20 min ?',
              es: '¿Cuántos minutos hay en 2 h 20 min?',
            },
            answers: ['140'],
            suffix: 'min',
            hint: {
              fr: 'Convertis d’abord les 2 heures en minutes.',
              es: 'Convierte primero las 2 horas en minutos.',
            },
            explanation: {
              fr: '2 h = 2 × 60 = 120 min. 120 + 20 = 140 min.',
              es: '2 h = 2 × 60 = 120 min. 120 + 20 = 140 min.',
            },
          },
        },
      ],
    },
    {
      id: 'lire-l-horloge',
      title: {
        fr: 'Lire une horloge à aiguilles',
        es: 'Leer un reloj de agujas',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Sur le cadran, la **petite aiguille** montre les heures et la **grande aiguille** montre les minutes. Une troisième aiguille, très fine, fait un tour complet en une minute : la **trotteuse** compte les secondes.\n\nLa grande aiguille met 5 minutes pour aller d’un nombre au suivant. Quand elle est sur le 3, il s’est écoulé 3 × 5 = 15 minutes depuis l’heure ronde.',
            es: 'En la carátula, la **aguja pequeña** muestra las horas y la **aguja grande** muestra los minutos. Una tercera aguja, muy fina, da una vuelta completa en un minuto: el **segundero** (en francés, la *trotteuse*) cuenta los segundos.\n\nLa aguja grande tarda 5 minutos en ir de un número al siguiente. Cuando está en el 3, han pasado 3 × 5 = 15 minutos desde la hora en punto.',
          },
        },
        {
          kind: 'visual',
          title: { fr: 'Il est 8 h 15', es: 'Son las 8:15' },
          visual: { kind: 'clock', hour: 8, minute: 15 },
          caption: {
            fr: 'La petite aiguille vient de dépasser le 8. La grande aiguille est sur le 3 : 3 × 5 = 15 minutes.',
            es: 'La aguja pequeña acaba de pasar el 8. La aguja grande está en el 3: 3 × 5 = 15 minutos. En francés, esta hora se escribe « 8 h 15 ».',
          },
        },
        {
          kind: 'text',
          body: {
            fr: 'La petite aiguille fait deux tours de cadran par jour. Le même dessin montre donc 8 h 15 le matin et 20 h 15 le soir.\n\nPour l’après-midi et le soir, on ajoute 12 à l’heure lue : 3 heures de l’après-midi, c’est 15 h. Entre midi et 13 h, l’heure lue est déjà 12 : on n’ajoute rien.',
            es: 'La aguja pequeña da dos vueltas a la carátula cada día. El mismo dibujo muestra entonces las 8:15 de la mañana y las 20:15 de la noche.\n\nPara la tarde y la noche se suma 12 a la hora leída: las 3 de la tarde son las 15:00. Entre el mediodía y la 1 de la tarde, la hora leída ya es 12: no se suma nada.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Lis l’heure et règle les aiguilles',
            es: 'Lee la hora y mueve las agujas',
          },
          lab: { id: 'clock', mode: 'lire' },
          caption: {
            fr: 'Regarde d’abord la petite aiguille, puis compte de 5 en 5 jusqu’à la grande.',
            es: 'Mira primero la aguja pequeña y luego cuenta de 5 en 5 hasta la grande. El laboratorio escribe la hora en francés.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Presque 9 heures', es: 'Casi las 9' },
          body: {
            fr: 'À 8 h 50, la petite aiguille est presque arrivée sur le 9. On lit pourtant encore 8 h. L’heure change au moment où la grande aiguille repasse sur le 12.',
            es: 'A las 8:50, la aguja pequeña casi llega al 9. Sin embargo, todavía se lee 8. La hora cambia en el momento en que la aguja grande vuelve a pasar por el 12.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-lecture',
            kind: 'choice',
            prompt: {
              fr: 'Quelle heure est-il, l’après-midi ?',
              es: '¿Qué hora es, en la tarde?',
            },
            visual: { kind: 'clock', hour: 16, minute: 40 },
            options: [
              { id: 'a', text: { fr: '16 h 40', es: '16:40' } },
              { id: 'b', text: { fr: '17 h 40', es: '17:40' } },
              { id: 'c', text: { fr: '16 h 08', es: '16:08' } },
              { id: 'd', text: { fr: '8 h 20', es: '8:20' } },
            ],
            answer: 'a',
            hint: {
              fr: 'La petite aiguille a-t-elle déjà atteint le 5 ? Pour les minutes, compte de 5 en 5.',
              es: '¿La aguja pequeña ya llegó al 5? Para los minutos, cuenta de 5 en 5.',
            },
            explanation: {
              fr: 'La petite aiguille est entre le 4 et le 5 : il est 4 h passées, soit 16 h l’après-midi. La grande est sur le 8 : 8 × 5 = 40 minutes.',
              es: 'La aguja pequeña está entre el 4 y el 5: son las 4 pasadas, es decir, las 16 de la tarde. La grande está en el 8: 8 × 5 = 40 minutos.',
            },
          },
        },
      ],
    },
    {
      id: 'duree-entre-deux-horaires',
      title: {
        fr: 'Calculer la durée entre deux horaires',
        es: 'Calcular la duración entre dos horas',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Le bus de Thiago part à 8 h 45 et arrive à 11 h 15. Combien de temps dure le trajet ? Une **durée** est le temps qui s’écoule entre deux horaires.\n\nPour la trouver, avance du départ vers l’arrivée en t’arrêtant sur les heures rondes, comme on traverse une rivière de pierre en pierre.',
            es: 'El bus de Thiago sale a las 8:45 y llega a las 11:15. ¿Cuánto dura el viaje? Una *durée* (**duración**) es el tiempo que pasa entre dos horas.\n\nPara encontrarla, avanza desde la salida hasta la llegada y detente en las horas en punto, como se cruza un río de piedra en piedra.',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Le trajet sur une ligne du temps',
            es: 'El viaje en una línea del tiempo',
          },
          visual: {
            kind: 'number-line',
            min: 8,
            max: 12,
            step: 0.25,
            labelEvery: 4,
            marks: [{ value: 8.75 }, { value: 11.25 }],
          },
          caption: {
            fr: 'Les nombres sont les heures et chaque graduation vaut un quart d’heure. Les flèches montrent le départ, à 8 h 45, et l’arrivée, à 11 h 15.',
            es: 'Los números son las horas y cada marca vale un cuarto de hora. Las flechas señalan la salida, a las 8:45, y la llegada, a las 11:15.',
          },
        },
        {
          kind: 'steps',
          title: { fr: 'De 8 h 45 à 11 h 15', es: 'De las 8:45 a las 11:15' },
          steps: [
            {
              text: {
                fr: 'De 8 h 45 à 9 h, il y a **15 min**.',
                es: 'De las 8:45 a las 9:00 hay **15 min**.',
              },
            },
            {
              text: {
                fr: 'De 9 h à 11 h, il y a **2 h**.',
                es: 'De las 9:00 a las 11:00 hay **2 h**.',
              },
            },
            {
              text: {
                fr: 'De 11 h à 11 h 15, il y a **15 min**.',
                es: 'De las 11:00 a las 11:15 hay **15 min**.',
              },
            },
            {
              text: {
                fr: 'On additionne les trois sauts : 15 min + 2 h + 15 min = **2 h 30 min**.',
                es: 'Se suman los tres saltos: 15 min + 2 h + 15 min = **2 h 30 min**.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: {
            fr: 'Les minutes s’arrêtent à 60',
            es: 'Los minutos terminan en 60',
          },
          body: {
            fr: 'Calculer 11,15 − 8,45 comme avec des nombres décimaux donne 2,70. Ce résultat n’est pas une durée : après 59 minutes, on change d’heure. Avance par étapes.',
            es: 'Calcular 11,15 − 8,45 como con números decimales da 2,70. Ese resultado no es una duración: después de 59 minutos se cambia de hora. Avanza por etapas.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Mesure une durée sur l’horloge',
            es: 'Mide una duración en el reloj',
          },
          lab: { id: 'clock', mode: 'duree' },
          caption: {
            fr: 'Fais avancer les aiguilles du premier horaire au second et compte les sauts.',
            es: 'Haz avanzar las agujas de la primera hora a la segunda y cuenta los saltos.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-duree-film',
            kind: 'choice',
            prompt: {
              fr: 'Un film commence à 14 h 40 et finit à 16 h 10. Combien de temps dure-t-il ?',
              es: 'Una película empieza a las 14:40 y termina a las 16:10. ¿Cuánto dura?',
            },
            options: [
              { id: 'a', text: '1 h 30 min' },
              { id: 'b', text: '1 h 70 min' },
              { id: 'c', text: '2 h 30 min' },
              { id: 'd', text: '1 h 50 min' },
            ],
            answer: 'a',
            hint: {
              fr: 'Arrête-toi à 15 h, puis à 16 h.',
              es: 'Detente a las 15:00 y luego a las 16:00.',
            },
            explanation: {
              fr: 'De 14 h 40 à 15 h : 20 min. De 15 h à 16 h : 1 h. De 16 h à 16 h 10 : 10 min. En tout, 1 h 30 min.',
              es: 'De las 14:40 a las 15:00: 20 min. De las 15:00 a las 16:00: 1 h. De las 16:00 a las 16:10: 10 min. En total, 1 h 30 min.',
            },
          },
        },
      ],
    },
    {
      id: 'heure-de-fin-ou-de-debut',
      title: {
        fr: 'Trouver l’heure de fin ou l’heure de début',
        es: 'Encontrar la hora de fin o la hora de inicio',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'Quand tu connais le début et la durée, tu **avances** pour trouver la fin. Quand tu connais la fin et la durée, tu **recules** pour trouver le début.\n\nDans les deux cas, déplace-toi d’abord des heures entières, puis des minutes.',
            es: 'Cuando conoces el inicio y la duración, **avanzas** para encontrar el fin. Cuando conoces el fin y la duración, **retrocedes** para encontrar el inicio.\n\nEn los dos casos, muévete primero las horas enteras y después los minutos.',
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Une séance commence à 15 h 50 et dure 1 h 35 min',
            es: 'Una función empieza a las 15:50 y dura 1 h 35 min',
          },
          steps: [
            {
              text: {
                fr: 'Avance d’abord de 1 h : de 15 h 50, on arrive à 16 h 50.',
                es: 'Avanza primero 1 h: de las 15:50 se llega a las 16:50.',
              },
            },
            {
              text: {
                fr: 'Il reste 35 min à ajouter. De 16 h 50 à 17 h, il y a 10 min.',
                es: 'Faltan 35 min por sumar. De las 16:50 a las 17:00 hay 10 min.',
              },
            },
            {
              text: {
                fr: '35 − 10 = 25. Il reste 25 min à ajouter après 17 h.',
                es: '35 − 10 = 25. Faltan 25 min por sumar después de las 17:00.',
              },
            },
            {
              text: {
                fr: 'La séance finit à **17 h 25**.',
                es: 'La función termina a las **17:25**.',
              },
              visual: { kind: 'clock', hour: 17, minute: 25 },
            },
          ],
        },
        {
          kind: 'steps',
          title: {
            fr: 'Arriver à 7 h 30 après 45 min de trajet',
            es: 'Llegar a las 7:30 después de 45 min de viaje',
          },
          steps: [
            {
              text: {
                fr: 'On connaît la fin et la durée : on recule de 45 min à partir de 7 h 30.',
                es: 'Se conocen el fin y la duración: se retrocede 45 min desde las 7:30.',
              },
            },
            {
              text: {
                fr: 'Recule d’abord de 30 min : on arrive à 7 h.',
                es: 'Retrocede primero 30 min: se llega a las 7:00.',
              },
            },
            {
              text: {
                fr: 'Il reste 45 − 30 = 15 min à enlever. Un quart d’heure avant 7 h, il est 6 h 45.',
                es: 'Faltan 45 − 30 = 15 min por quitar. Un cuarto de hora antes de las 7:00 son las 6:45.',
              },
            },
            {
              text: {
                fr: 'Il faut partir à **6 h 45**.',
                es: 'Hay que salir a las **6:45**.',
              },
              visual: { kind: 'clock', hour: 6, minute: 45 },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: {
            fr: 'Refais le chemin à l’envers',
            es: 'Recorre el camino al revés',
          },
          body: {
            fr: 'Pour vérifier une heure de début, ajoute la durée : 6 h 45 + 45 min doit redonner 7 h 30. Pour vérifier une heure de fin, enlève la durée.',
            es: 'Para comprobar una hora de inicio, suma la duración: 6:45 + 45 min debe dar otra vez 7:30. Para comprobar una hora de fin, quita la duración.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-gateau',
            kind: 'choice',
            prompt: {
              fr: 'Nour met un gâteau au four à 16 h 35. Il doit cuire 40 min. À quelle heure faut-il le sortir ?',
              es: 'Nour mete un pastel al horno a las 16:35. Debe hornearse 40 min. ¿A qué hora hay que sacarlo?',
            },
            options: [
              { id: 'a', text: { fr: '17 h 15', es: '17:15' } },
              { id: 'b', text: { fr: '16 h 75', es: '16:75' } },
              { id: 'c', text: { fr: '17 h 05', es: '17:05' } },
              { id: 'd', text: { fr: '17 h 25', es: '17:25' } },
            ],
            answer: 'a',
            hint: {
              fr: 'Combien de minutes faut-il pour aller de 16 h 35 à 17 h ?',
              es: '¿Cuántos minutos hacen falta para ir de las 16:35 a las 17:00?',
            },
            explanation: {
              fr: 'De 16 h 35 à 17 h, il y a 25 min. Il reste 40 − 25 = 15 min : le gâteau sort à 17 h 15. L’heure « 16 h 75 » n’existe pas.',
              es: 'De las 16:35 a las 17:00 hay 25 min. Quedan 40 − 25 = 15 min: el pastel sale a las 17:15. La hora «16:75» no existe.',
            },
          },
        },
      ],
    },
    {
      id: 'tableau-d-horaires',
      title: {
        fr: 'Lire un tableau d’horaires',
        es: 'Leer una tabla de horarios',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: 'À l’arrêt de bus, les horaires sont rangés dans un tableau. Chaque ligne est un arrêt et chaque colonne est un bus. Descends dans une colonne pour suivre le même bus d’arrêt en arrêt.',
            es: 'En la parada de bus, los horarios están ordenados en una tabla. Cada fila es una parada y cada columna es un bus. Baja por una columna para seguir el mismo bus de parada en parada.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Horaires de la ligne du marché',
            es: 'Horarios de la línea del mercado',
          },
          headers: [{ fr: 'Arrêt', es: 'Parada' }, 'Bus 1', 'Bus 2', 'Bus 3'],
          rows: [
            [
              { fr: 'Gare', es: 'Estación' },
              { fr: '7 h 10', es: '7:10' },
              { fr: '8 h 40', es: '8:40' },
              { fr: '12 h 05', es: '12:05' },
            ],
            [
              { fr: 'Marché', es: 'Mercado' },
              { fr: '7 h 25', es: '7:25' },
              { fr: '8 h 55', es: '8:55' },
              { fr: '12 h 20', es: '12:20' },
            ],
            [
              { fr: 'École', es: 'Escuela' },
              { fr: '7 h 42', es: '7:42' },
              { fr: '9 h 12', es: '9:12' },
              { fr: '12 h 37', es: '12:37' },
            ],
            [
              { fr: 'Stade', es: 'Estadio' },
              { fr: '7 h 58', es: '7:58' },
              { fr: '9 h 28', es: '9:28' },
              { fr: '12 h 53', es: '12:53' },
            ],
          ],
        },
        {
          kind: 'steps',
          title: {
            fr: 'Combien de temps met le bus 2 de la Gare au Stade ?',
            es: '¿Cuánto tarda el bus 2 de la Estación al Estadio?',
          },
          steps: [
            {
              text: {
                fr: 'Dans la colonne du bus 2, lis l’horaire de la Gare, 8 h 40, puis celui du Stade, 9 h 28.',
                es: 'En la columna del bus 2, lee la hora de la Estación, 8:40, y luego la del Estadio, 9:28.',
              },
            },
            {
              text: {
                fr: 'De 8 h 40 à 9 h, il y a 20 min. De 9 h à 9 h 28, il y a 28 min.',
                es: 'De las 8:40 a las 9:00 hay 20 min. De las 9:00 a las 9:28 hay 28 min.',
              },
            },
            {
              text: {
                fr: 'Le trajet dure 20 + 28 = **48 min**.',
                es: 'El viaje dura 20 + 28 = **48 min**.',
              },
            },
          ],
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-tableau',
            kind: 'choice',
            prompt: {
              fr: 'Avec le bus 1, combien de temps dure le trajet du Marché au Stade ?',
              es: 'Con el bus 1, ¿cuánto dura el viaje del Mercado al Estadio?',
            },
            options: [
              { id: 'a', text: '33 min' },
              { id: 'b', text: '48 min' },
              { id: 'c', text: '16 min' },
              { id: 'd', text: '23 min' },
            ],
            answer: 'a',
            hint: {
              fr: 'Lis deux horaires dans la colonne du bus 1 : celui du Marché et celui du Stade.',
              es: 'Lee dos horas en la columna del bus 1: la del Mercado y la del Estadio.',
            },
            explanation: {
              fr: 'Le bus 1 passe au Marché à 7 h 25 et au Stade à 7 h 58. Les deux horaires sont dans la même heure : 58 − 25 = 33 min.',
              es: 'El bus 1 pasa por el Mercado a las 7:25 y por el Estadio a las 7:58. Las dos horas están dentro de la misma hora: 58 − 25 = 33 min.',
            },
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: '**1 h = 60 min**, **1 min = 60 s** et un jour dure 24 h. Les durées se comptent par 60.',
      es: '**1 h = 60 min**, **1 min = 60 s** y un día dura 24 h. Las duraciones se cuentan de 60 en 60.',
    },
    {
      fr: 'La petite aiguille montre les heures, la grande les minutes. L’après-midi, on ajoute 12 à l’heure lue.',
      es: 'La aguja pequeña muestra las horas y la grande los minutos. En la tarde se suma 12 a la hora leída.',
    },
    {
      fr: 'Pour calculer une **durée**, on avance d’un horaire à l’autre en s’arrêtant sur les heures rondes.',
      es: 'Para calcular una **duración**, se avanza de una hora a la otra deteniéndose en las horas en punto.',
    },
    {
      fr: 'On avance pour trouver l’heure de fin, on recule pour trouver l’heure de début.',
      es: 'Se avanza para encontrar la hora de fin y se retrocede para encontrar la hora de inicio.',
    },
    {
      fr: 'Dans un tableau d’horaires, une colonne suit le même bus d’arrêt en arrêt.',
      es: 'En una tabla de horarios, una columna sigue el mismo bus de parada en parada.',
    },
  ],
  terms: [
    {
      term: { fr: 'durée', es: 'durée (duración)' },
      definition: {
        fr: 'Le temps qui s’écoule entre un début et une fin : 2 h 30 min.',
        es: 'El tiempo que pasa entre un inicio y un fin: 2 h 30 min.',
      },
    },
    {
      term: { fr: 'horaire', es: 'horaire (hora, horario)' },
      definition: {
        fr: 'L’heure précise à laquelle quelque chose se passe : le bus part à 8 h 45.',
        es: 'La hora exacta en que algo ocurre: el bus sale a las 8:45.',
      },
    },
    {
      term: { fr: 'seconde', es: 'seconde (segundo)' },
      definition: {
        fr: 'Une petite unité de durée. Il en faut 60 pour faire une minute.',
        es: 'Una unidad pequeña de duración. Hacen falta 60 para formar un minuto.',
      },
    },
    {
      term: { fr: 'trotteuse', es: 'trotteuse (segundero)' },
      definition: {
        fr: 'L’aiguille fine qui compte les secondes. Elle fait un tour par minute.',
        es: 'La aguja fina que cuenta los segundos. Da una vuelta por minuto.',
      },
    },
    {
      term: { fr: 'heure ronde', es: 'heure ronde (hora en punto)' },
      definition: {
        fr: 'Une heure sans minutes, comme 9 h ou 15 h. On s’y arrête pour calculer une durée.',
        es: 'Una hora sin minutos, como las 9:00 o las 15:00. Uno se detiene en ella para calcular una duración.',
      },
    },
  ],
  practice: [
    {
      id: 'relations-durees',
      kind: 'cloze',
      prompt: {
        fr: 'Complète chaque relation.',
        es: 'Completa cada relación.',
      },
      text: {
        fr: '1 h = {1} min     1 min = {2} s     1 jour = {3} h',
        es: '1 h = {1} min     1 min = {2} s     1 día = {3} h',
      },
      gaps: [
        { id: '1', options: ['60', '100', '24'], answer: 0 },
        { id: '2', options: ['100', '60', '10'], answer: 1 },
        { id: '3', options: ['12', '60', '24'], answer: 2 },
      ],
      hint: {
        fr: 'Pense au tour de cadran de la grande aiguille, puis à la longueur d’une journée entière.',
        es: 'Piensa en la vuelta completa de la aguja grande y luego en lo que dura un día entero.',
      },
      explanation: {
        fr: '1 h = 60 min, 1 min = 60 s et un jour dure 24 h.',
        es: '1 h = 60 min, 1 min = 60 s y un día dura 24 h.',
      },
    },
    {
      id: 'lire-matin',
      kind: 'choice',
      prompt: {
        fr: 'Quelle heure est-il, le matin ?',
        es: '¿Qué hora es, en la mañana?',
      },
      visual: { kind: 'clock', hour: 7, minute: 35 },
      options: [
        { id: 'a', text: { fr: '7 h 35', es: '7:35' } },
        { id: 'b', text: { fr: '8 h 35', es: '8:35' } },
        { id: 'c', text: { fr: '7 h 07', es: '7:07' } },
        { id: 'd', text: { fr: '7 h 25', es: '7:25' } },
      ],
      answer: 'a',
      hint: {
        fr: 'La petite aiguille a-t-elle déjà atteint le 8 ? Pour la grande, compte de 5 en 5.',
        es: '¿La aguja pequeña ya llegó al 8? Para la grande, cuenta de 5 en 5.',
      },
      explanation: {
        fr: 'La petite aiguille est entre le 7 et le 8 : il est 7 h passées. La grande est sur le 7 : 7 × 5 = 35 minutes.',
        es: 'La aguja pequeña está entre el 7 y el 8: son las 7 pasadas. La grande está en el 7: 7 × 5 = 35 minutos.',
      },
    },
    {
      id: 'apres-midi',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque moment à son écriture sur 24 heures.',
        es: 'Une cada momento con su escritura en 24 horas.',
      },
      pairs: [
        {
          id: 'trois',
          left: {
            fr: '3 heures de l’après-midi',
            es: 'las 3 de la tarde',
          },
          right: { fr: '15 h', es: '15:00' },
        },
        {
          id: 'huit',
          left: { fr: '8 heures du soir', es: 'las 8 de la noche' },
          right: { fr: '20 h', es: '20:00' },
        },
        {
          id: 'midi',
          left: { fr: 'midi', es: 'el mediodía' },
          right: { fr: '12 h', es: '12:00' },
        },
        {
          id: 'minuit',
          left: { fr: 'minuit', es: 'la medianoche' },
          right: { fr: '0 h', es: '0:00' },
        },
        {
          id: 'six-et-demie',
          left: {
            fr: '6 heures et demie du soir',
            es: 'las 6 y media de la tarde',
          },
          right: { fr: '18 h 30', es: '18:30' },
        },
      ],
      hint: {
        fr: 'L’après-midi et le soir, ajoute 12 à l’heure dite.',
        es: 'En la tarde y en la noche, suma 12 a la hora que se dice.',
      },
      explanation: {
        fr: '3 + 12 = 15, 8 + 12 = 20 et 6 + 12 = 18. Midi s’écrit 12 h et minuit 0 h.',
        es: '3 + 12 = 15, 8 + 12 = 20 y 6 + 12 = 18. El mediodía se escribe 12:00 y la medianoche 0:00.',
      },
    },
    {
      id: 'minutes-en-heures',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: '200 min = 3 h et combien de minutes ?',
        es: '200 min = 3 h y ¿cuántos minutos?',
      },
      answers: ['20'],
      suffix: 'min',
      hint: {
        fr: 'Combien de minutes y a-t-il dans 3 h ?',
        es: '¿Cuántos minutos hay en 3 h?',
      },
      explanation: {
        fr: '3 h = 3 × 60 = 180 min. 200 − 180 = 20. Donc 200 min = 3 h 20 min.',
        es: '3 h = 3 × 60 = 180 min. 200 − 180 = 20. Entonces 200 min = 3 h 20 min.',
      },
    },
    {
      id: 'secondes',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Combien de secondes y a-t-il dans 3 min 15 s ?',
        es: '¿Cuántos segundos hay en 3 min 15 s?',
      },
      answers: ['195'],
      suffix: 's',
      hint: {
        fr: 'Convertis d’abord les 3 minutes en secondes.',
        es: 'Convierte primero los 3 minutos en segundos.',
      },
      explanation: {
        fr: '3 min = 3 × 60 = 180 s. 180 + 15 = 195 s.',
        es: '3 min = 3 × 60 = 180 s. 180 + 15 = 195 s.',
      },
    },
    {
      id: 'egales-a-une-heure-et-demie',
      kind: 'multi',
      prompt: {
        fr: 'Quelles durées sont égales à 1 h 30 min ?',
        es: '¿Qué duraciones son iguales a 1 h 30 min?',
      },
      options: [
        { id: 'a', text: '90 min' },
        { id: 'b', text: '130 min' },
        { id: 'c', text: { fr: 'une heure et demie', es: 'una hora y media' } },
        { id: 'd', text: '1 h 50 min' },
        { id: 'e', text: '5 400 s' },
      ],
      answers: ['a', 'c', 'e'],
      hint: {
        fr: 'Écris 1 h 30 min en minutes, puis en secondes.',
        es: 'Escribe 1 h 30 min en minutos y luego en segundos.',
      },
      explanation: {
        fr: '1 h 30 min = 60 + 30 = 90 min, soit une heure et demie. En secondes : 90 × 60 = 5 400 s.',
        es: '1 h 30 min = 60 + 30 = 90 min, es decir, una hora y media. En segundos: 90 × 60 = 5 400 s.',
      },
    },
    {
      id: 'choisir-unite',
      kind: 'classify',
      prompt: {
        fr: 'Dans quelle unité mesurer chaque durée ?',
        es: '¿En qué unidad se mide cada duración?',
      },
      categories: [
        { id: 'secondes', label: { fr: 'En secondes', es: 'En segundos' } },
        { id: 'minutes', label: { fr: 'En minutes', es: 'En minutos' } },
        { id: 'heures', label: { fr: 'En heures', es: 'En horas' } },
      ],
      items: [
        {
          id: 'eternuement',
          text: { fr: 'un éternuement', es: 'un estornudo' },
          category: 'secondes',
        },
        {
          id: 'recreation',
          text: { fr: 'une récréation', es: 'un recreo' },
          category: 'minutes',
        },
        {
          id: 'nuit',
          text: { fr: 'une nuit de sommeil', es: 'una noche de sueño' },
          category: 'heures',
        },
        {
          id: 'mains',
          text: { fr: 'se laver les mains', es: 'lavarse las manos' },
          category: 'secondes',
        },
        {
          id: 'riz',
          text: { fr: 'faire cuire du riz', es: 'cocinar arroz' },
          category: 'minutes',
        },
        {
          id: 'vol',
          text: {
            fr: 'un vol entre deux continents',
            es: 'un vuelo entre dos continentes',
          },
          category: 'heures',
        },
      ],
      hint: {
        fr: 'Imagine la durée, puis choisis l’unité qui donne un petit nombre.',
        es: 'Imagina la duración y luego elige la unidad que da un número pequeño.',
      },
      explanation: {
        fr: 'Un éternuement et un lavage de mains durent quelques secondes. Une récréation et une cuisson se comptent en minutes. Une nuit et un long vol se comptent en heures.',
        es: 'Un estornudo y un lavado de manos duran unos segundos. Un recreo y una cocción se cuentan en minutos. Una noche y un vuelo largo se cuentan en horas.',
      },
    },
    {
      id: 'ranger-durees',
      kind: 'order',
      prompt: {
        fr: 'Range ces durées de la plus courte à la plus longue.',
        es: 'Ordena estas duraciones de la más corta a la más larga.',
      },
      items: [
        { id: 'a', text: '90 s' },
        { id: 'b', text: '2 min' },
        { id: 'c', text: '75 min' },
        { id: 'd', text: '1 h 30 min' },
      ],
      hint: {
        fr: 'Écris les deux premières en secondes et les deux dernières en minutes.',
        es: 'Escribe las dos primeras en segundos y las dos últimas en minutos.',
      },
      explanation: {
        fr: '90 s est plus court que 2 min, qui font 120 s. 75 min est plus court que 1 h 30 min, qui font 90 min.',
        es: '90 s es más corto que 2 min, que son 120 s. 75 min es más corto que 1 h 30 min, que son 90 min.',
      },
    },
    {
      id: 'duree-natation',
      kind: 'choice',
      prompt: {
        fr: 'L’entraînement de natation de Kenji commence à 17 h 15 et finit à 18 h 05. Combien de temps dure-t-il ?',
        es: 'El entrenamiento de natación de Kenji empieza a las 17:15 y termina a las 18:05. ¿Cuánto dura?',
      },
      options: [
        { id: 'a', text: '50 min' },
        { id: 'b', text: '90 min' },
        { id: 'c', text: '1 h 10 min' },
        { id: 'd', text: '40 min' },
      ],
      answer: 'a',
      hint: {
        fr: 'Va d’abord de 17 h 15 à 18 h, puis de 18 h à 18 h 05.',
        es: 'Ve primero de las 17:15 a las 18:00 y luego de las 18:00 a las 18:05.',
      },
      explanation: {
        fr: 'De 17 h 15 à 18 h : 45 min. De 18 h à 18 h 05 : 5 min. 45 + 5 = 50 min.',
        es: 'De las 17:15 a las 18:00: 45 min. De las 18:00 a las 18:05: 5 min. 45 + 5 = 50 min.',
      },
    },
    {
      id: 'vrai-faux-duree',
      kind: 'truefalse',
      prompt: {
        fr: 'De 9 h 50 à 10 h 20, il s’écoule 30 minutes.',
        es: 'De las 9:50 a las 10:20 pasan 30 minutos.',
      },
      answer: true,
      hint: {
        fr: 'Arrête-toi à 10 h.',
        es: 'Detente a las 10:00.',
      },
      explanation: {
        fr: 'Vrai : 10 min jusqu’à 10 h, puis 20 min. 10 + 20 = 30 min.',
        es: 'Verdadero: 10 min hasta las 10:00 y luego 20 min. 10 + 20 = 30 min.',
      },
    },
    {
      id: 'probleme-spectacle',
      kind: 'choice',
      prompt: {
        fr: 'Le spectacle d’Inès commence à 19 h 30. Le trajet dure 50 min et elle veut arriver 15 min en avance. À quelle heure doit-elle partir ?',
        es: 'El espectáculo de Inés empieza a las 19:30. El viaje dura 50 min y ella quiere llegar 15 min antes. ¿A qué hora debe salir?',
      },
      options: [
        { id: 'a', text: { fr: '18 h 25', es: '18:25' } },
        { id: 'b', text: { fr: '18 h 40', es: '18:40' } },
        { id: 'c', text: { fr: '18 h 55', es: '18:55' } },
        { id: 'd', text: { fr: '20 h 35', es: '20:35' } },
      ],
      answer: 'a',
      hint: {
        fr: 'Trouve d’abord l’heure à laquelle elle veut arriver, puis recule de la durée du trajet.',
        es: 'Encuentra primero la hora a la que quiere llegar y luego retrocede la duración del viaje.',
      },
      explanation: {
        fr: 'Elle veut arriver à 19 h 15. On recule de 50 min : 15 min jusqu’à 19 h, puis encore 35 min. Elle part à 18 h 25.',
        es: 'Quiere llegar a las 19:15. Se retrocede 50 min: 15 min hasta las 19:00 y luego otros 35 min. Sale a las 18:25.',
      },
    },
    {
      id: 'probleme-cuisine',
      kind: 'choice',
      prompt: {
        fr: 'Amadou commence à cuisiner à 10 h 30. Il épluche les légumes pendant 25 min, les fait cuire 1 h 10 min, puis le plat repose 20 min. À quelle heure le plat est-il prêt ?',
        es: 'Amadou empieza a cocinar a las 10:30. Pela las verduras durante 25 min, las cocina 1 h 10 min y luego el plato reposa 20 min. ¿A qué hora está listo el plato?',
      },
      options: [
        { id: 'a', text: { fr: '12 h 25', es: '12:25' } },
        { id: 'b', text: { fr: '12 h 05', es: '12:05' } },
        { id: 'c', text: { fr: '11 h 85', es: '11:85' } },
        { id: 'd', text: { fr: '11 h 40', es: '11:40' } },
      ],
      answer: 'a',
      hint: {
        fr: 'Additionne d’abord les trois durées, puis avance à partir de 10 h 30.',
        es: 'Suma primero las tres duraciones y luego avanza desde las 10:30.',
      },
      explanation: {
        fr: '25 min + 1 h 10 min + 20 min = 1 h 55 min. De 10 h 30, on avance de 1 h : 11 h 30. Puis de 55 min : 12 h 25.',
        es: '25 min + 1 h 10 min + 20 min = 1 h 55 min. Desde las 10:30 se avanza 1 h: 11:30. Luego 55 min: 12:25.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-minutes',
      kind: 'input',
      mode: 'number',
      prompt: {
        fr: 'Combien de minutes y a-t-il dans 1 h 45 min ?',
        es: '¿Cuántos minutos hay en 1 h 45 min?',
      },
      answers: ['105'],
      suffix: 'min',
      explanation: {
        fr: '1 h = 60 min. 60 + 45 = 105 min.',
        es: '1 h = 60 min. 60 + 45 = 105 min.',
      },
    },
    {
      id: 'quiz-secondes',
      kind: 'choice',
      prompt: {
        fr: '2 min 30 s, cela fait combien de secondes ?',
        es: '2 min 30 s, ¿cuántos segundos son?',
      },
      options: [
        { id: 'a', text: '150 s' },
        { id: 'b', text: '230 s' },
        { id: 'c', text: '120 s' },
        { id: 'd', text: '90 s' },
      ],
      answer: 'a',
      explanation: {
        fr: '2 min = 2 × 60 = 120 s. 120 + 30 = 150 s.',
        es: '2 min = 2 × 60 = 120 s. 120 + 30 = 150 s.',
      },
    },
    {
      id: 'quiz-lecture',
      kind: 'choice',
      prompt: {
        fr: 'Quelle heure est-il, l’après-midi ?',
        es: '¿Qué hora es, en la tarde?',
      },
      visual: { kind: 'clock', hour: 14, minute: 50 },
      options: [
        { id: 'a', text: { fr: '14 h 50', es: '14:50' } },
        { id: 'b', text: { fr: '15 h 50', es: '15:50' } },
        { id: 'c', text: { fr: '14 h 10', es: '14:10' } },
        { id: 'd', text: { fr: '10 h 15', es: '10:15' } },
      ],
      answer: 'a',
      explanation: {
        fr: 'La petite aiguille n’a pas encore atteint le 3 : il est 2 h passées, soit 14 h l’après-midi. La grande est sur le 10 : 10 × 5 = 50 minutes.',
        es: 'La aguja pequeña todavía no llega al 3: son las 2 pasadas, es decir, las 14 de la tarde. La grande está en el 10: 10 × 5 = 50 minutos.',
      },
    },
    {
      id: 'quiz-duree',
      kind: 'choice',
      prompt: {
        fr: 'Un train part à 9 h 35 et arrive à 12 h 10. Combien de temps dure le voyage ?',
        es: 'Un tren sale a las 9:35 y llega a las 12:10. ¿Cuánto dura el viaje?',
      },
      options: [
        { id: 'a', text: '2 h 35 min' },
        { id: 'b', text: '3 h 25 min' },
        { id: 'c', text: '2 h 75 min' },
        { id: 'd', text: '2 h 45 min' },
      ],
      answer: 'a',
      explanation: {
        fr: 'De 9 h 35 à 10 h : 25 min. De 10 h à 12 h : 2 h. De 12 h à 12 h 10 : 10 min. En tout, 2 h 35 min.',
        es: 'De las 9:35 a las 10:00: 25 min. De las 10:00 a las 12:00: 2 h. De las 12:00 a las 12:10: 10 min. En total, 2 h 35 min.',
      },
    },
    {
      id: 'quiz-fin',
      kind: 'cloze',
      prompt: {
        fr: 'Complète l’heure de fin.',
        es: 'Completa la hora de fin.',
      },
      text: {
        fr: 'Un film commence à 20 h 45 et dure 1 h 40 min. Il finit à {1} h {2}.',
        es: 'Una película empieza a las 20:45 y dura 1 h 40 min. Termina a las {1}:{2}.',
      },
      gaps: [
        { id: '1', options: ['21', '22', '23'], answer: 1 },
        { id: '2', options: ['25', '85', '05'], answer: 0 },
      ],
      explanation: {
        fr: '20 h 45 + 1 h = 21 h 45. Il reste 40 min : 15 min jusqu’à 22 h, puis 25 min. Le film finit à 22 h 25.',
        es: '20:45 + 1 h = 21:45. Quedan 40 min: 15 min hasta las 22:00 y luego 25 min. La película termina a las 22:25.',
      },
    },
    {
      id: 'quiz-debut',
      kind: 'choice',
      prompt: {
        fr: 'Le cours de musique finit à 18 h 10 et dure 45 min. À quelle heure a-t-il commencé ?',
        es: 'La clase de música termina a las 18:10 y dura 45 min. ¿A qué hora empezó?',
      },
      options: [
        { id: 'a', text: { fr: '17 h 25', es: '17:25' } },
        { id: 'b', text: { fr: '17 h 35', es: '17:35' } },
        { id: 'c', text: { fr: '18 h 55', es: '18:55' } },
        { id: 'd', text: { fr: '17 h 65', es: '17:65' } },
      ],
      answer: 'a',
      explanation: {
        fr: 'On recule de 45 min à partir de 18 h 10 : 10 min jusqu’à 18 h, puis encore 35 min. Le cours a commencé à 17 h 25.',
        es: 'Se retrocede 45 min desde las 18:10: 10 min hasta las 18:00 y luego otros 35 min. La clase empezó a las 17:25.',
      },
    },
    {
      id: 'quiz-tableau',
      kind: 'choice',
      prompt: {
        fr: 'Avec le car B, combien de temps dure le trajet de Rivière à Colline ?',
        es: 'Con el bus B, ¿cuánto dura el viaje de Río a Colina?',
      },
      visual: {
        kind: 'table',
        headers: [
          { fr: 'Arrêt', es: 'Parada' },
          { fr: 'Car A', es: 'Bus A' },
          { fr: 'Car B', es: 'Bus B' },
        ],
        rows: [
          [
            { fr: 'Port', es: 'Puerto' },
            { fr: '6 h 50', es: '6:50' },
            { fr: '14 h 20', es: '14:20' },
          ],
          [
            { fr: 'Rivière', es: 'Río' },
            { fr: '7 h 15', es: '7:15' },
            { fr: '14 h 45', es: '14:45' },
          ],
          [
            { fr: 'Colline', es: 'Colina' },
            { fr: '8 h 05', es: '8:05' },
            { fr: '15 h 35', es: '15:35' },
          ],
        ],
      },
      options: [
        { id: 'a', text: '50 min' },
        { id: 'b', text: '90 min' },
        { id: 'c', text: '1 h 15 min' },
        { id: 'd', text: '25 min' },
      ],
      answer: 'a',
      explanation: {
        fr: 'Le car B passe à Rivière à 14 h 45 et à Colline à 15 h 35. De 14 h 45 à 15 h : 15 min. De 15 h à 15 h 35 : 35 min. 15 + 35 = 50 min.',
        es: 'El bus B pasa por Río a las 14:45 y por Colina a las 15:35. De las 14:45 a las 15:00: 15 min. De las 15:00 a las 15:35: 35 min. 15 + 35 = 50 min.',
      },
    },
    {
      id: 'quiz-vrai-faux',
      kind: 'truefalse',
      prompt: {
        fr: '1 h 20 min, c’est 120 minutes.',
        es: '1 h 20 min son 120 minutos.',
      },
      answer: false,
      explanation: {
        fr: 'Faux : 1 h = 60 min, donc 1 h 20 min = 60 + 20 = 80 min. 120 min font 2 h.',
        es: 'Falso: 1 h = 60 min, así que 1 h 20 min = 60 + 20 = 80 min. 120 min son 2 h.',
      },
    },
  ],
  flashcards: [
    {
      id: 'minutes-dans-une-heure',
      front: {
        fr: 'Combien de minutes y a-t-il dans une heure ?',
        es: '¿Cuántos minutos hay en una hora?',
      },
      back: { fr: '60 minutes.', es: '60 minutos.' },
    },
    {
      id: 'secondes-dans-une-minute',
      front: {
        fr: 'Combien de secondes y a-t-il dans une minute ?',
        es: '¿Cuántos segundos hay en un minuto?',
      },
      back: { fr: '60 secondes.', es: '60 segundos.' },
    },
    {
      id: 'secondes-dans-une-heure',
      front: {
        fr: 'Combien de secondes y a-t-il dans une heure ?',
        es: '¿Cuántos segundos hay en una hora?',
      },
      back: {
        fr: '3 600 s, car 60 × 60 = 3 600.',
        es: '3 600 s, porque 60 × 60 = 3 600.',
      },
    },
    {
      id: 'aiguilles',
      front: {
        fr: 'Que montre la petite aiguille ? Et la grande ?',
        es: '¿Qué muestra la aguja pequeña? ¿Y la grande?',
      },
      back: {
        fr: 'La petite montre les heures, la grande les minutes.',
        es: 'La pequeña muestra las horas y la grande los minutos.',
      },
    },
    {
      id: 'dix-sept-heures',
      front: {
        fr: 'Comment écrit-on 5 heures de l’après-midi sur 24 heures ?',
        es: '¿Cómo se escriben las 5 de la tarde en 24 horas?',
      },
      back: {
        fr: '17 h : on ajoute 12.',
        es: '17:00: se suma 12.',
      },
    },
    {
      id: 'une-heure-trente',
      front: {
        fr: 'Combien de minutes y a-t-il dans 1 h 30 min ?',
        es: '¿Cuántos minutos hay en 1 h 30 min?',
      },
      back: { fr: '90 minutes.', es: '90 minutos.' },
    },
    {
      id: 'methode-duree',
      front: {
        fr: 'Comment trouver la durée de 8 h 45 à 11 h 15 ?',
        es: '¿Cómo se encuentra la duración de las 8:45 a las 11:15?',
      },
      back: {
        fr: 'On avance par étapes : 15 min, puis 2 h, puis 15 min. Cela fait 2 h 30 min.',
        es: 'Se avanza por etapas: 15 min, luego 2 h, luego 15 min. Son 2 h 30 min.',
      },
    },
  ],
}
