import type { Lesson } from '@/lib/content/schema'

export const SIXIEME_ANGLAIS_SCHOOL_LIFE: Lesson = {
  slug: 'school-life',
  title: {
    fr: "School life : raconter ta journée d'école",
    es: 'School life: contar tu día de escuela',
  },
  summary: {
    fr: "Tu vas nommer les matières, dire l'heure et raconter ce que tu fais chaque jour au présent simple. Tu compareras aussi une journée d'école en Angleterre et en France.",
    es: 'Vas a nombrar las materias, decir la hora y contar lo que haces cada día en presente simple. También vas a comparar un día de escuela en Inglaterra y en Francia.',
  },
  minutes: 55,
  objectives: [
    {
      fr: 'Je sais nommer les matières et lire un emploi du temps en anglais.',
      es: 'Sé nombrar las materias y leer un horario en inglés.',
    },
    {
      fr: "Je sais demander et dire l'heure.",
      es: 'Sé preguntar y decir la hora.',
    },
    {
      fr: 'Je sais employer le présent simple : affirmation avec le -s de la troisième personne, négation et question.',
      es: 'Sé usar el presente simple: afirmación con la -s de la tercera persona, negación y pregunta.',
    },
    {
      fr: 'Je sais placer always, usually, often, sometimes et never dans une phrase.',
      es: 'Sé colocar always, usually, often, sometimes y never en una frase.',
    },
    {
      fr: "Je sais comparer une journée d'école en Angleterre avec celle d'un collège français.",
      es: 'Sé comparar un día de escuela en Inglaterra con el de un collège francés.',
    },
  ],
  programme: ['anglais-college-2025'],
  sections: [
    {
      id: 'subjects',
      title: {
        fr: "Les matières et l'emploi du temps",
        es: 'Las materias y el horario',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Maya a onze ans. Elle est en *Year 7* dans une école de Bristol, en Angleterre. Le dimanche soir, elle regarde son **timetable**, son emploi du temps, pour préparer son sac. Chaque case porte le nom d'une matière : un **subject**.\n\nBeaucoup de noms de matières ressemblent au français. Méfie-toi de la prononciation : *science* se dit « saï-ens », et *history* commence par un h soufflé.",
            es: 'Maya tiene once años. Está en *Year 7* en una escuela de Bristol, en Inglaterra. El domingo por la noche mira su **timetable**, su horario, para preparar la mochila. Cada casilla lleva el nombre de una materia: un **subject**.\n\nMuchos nombres de materias se parecen al español. Cuidado con la pronunciación: *science* se dice «sái-ens», y la h de *history* se sopla como una jota muy suave.',
          },
        },
        {
          kind: 'lab',
          title: {
            fr: "Les mots de l'emploi du temps",
            es: 'Las palabras del horario',
          },
          lab: {
            id: 'vocab-cards',
            language: 'en',
            cards: [
              {
                word: 'maths',
                translation: {
                  fr: 'les mathématiques (math aux États-Unis)',
                  es: 'matemáticas (math en Estados Unidos)',
                },
                picture: '🔢',
              },
              {
                word: 'English',
                translation: { fr: "l'anglais", es: 'inglés' },
                picture: '📖',
              },
              {
                word: 'science',
                translation: { fr: 'les sciences', es: 'ciencias' },
                picture: '🔬',
              },
              {
                word: 'history',
                translation: { fr: "l'histoire", es: 'historia' },
                picture: '🏰',
              },
              {
                word: 'geography',
                translation: { fr: 'la géographie', es: 'geografía' },
                picture: '🌍',
              },
              {
                word: 'French',
                translation: { fr: 'le français', es: 'francés' },
                picture: '🇫🇷',
              },
              {
                word: 'art',
                translation: {
                  fr: 'les arts plastiques',
                  es: 'artes plásticas',
                },
                picture: '🎨',
              },
              {
                word: 'music',
                translation: { fr: 'la musique', es: 'música' },
                picture: '🎵',
              },
              {
                word: 'PE',
                translation: {
                  fr: 'le sport, pour physical education',
                  es: 'educación física, de physical education',
                },
                picture: '⚽',
              },
              {
                word: 'computing',
                translation: { fr: "l'informatique", es: 'informática' },
                picture: '💻',
              },
              {
                word: 'drama',
                translation: { fr: 'le théâtre', es: 'teatro' },
                picture: '🎭',
              },
              {
                word: 'break',
                translation: {
                  fr: 'la récréation (recess aux États-Unis)',
                  es: 'el recreo (recess en Estados Unidos)',
                },
                picture: '🔔',
              },
              {
                word: 'lunch',
                translation: { fr: 'le déjeuner', es: 'el almuerzo' },
                picture: '🥪',
              },
            ],
          },
          caption: {
            fr: 'Dis chaque mot à voix haute avant de regarder sa traduction.',
            es: 'Di cada palabra en voz alta antes de mirar su traducción.',
          },
        },
        {
          kind: 'table',
          caption: { fr: 'Le lundi de Maya', es: 'El lunes de Maya' },
          headers: [{ fr: 'Heure', es: 'Hora' }, 'Monday'],
          rows: [
            ['8:50', 'registration'],
            ['9:00', 'maths'],
            ['10:00', 'English'],
            ['11:00', 'break'],
            ['11:20', 'science'],
            ['12:20', 'lunch'],
            ['1:20', 'history'],
            ['2:20', 'PE'],
            ['3:20', 'home time'],
          ],
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Le piège', es: 'La trampa' },
          body: {
            fr: "Les jours de la semaine prennent une **majuscule** en anglais : *Monday*, *Tuesday*, *Wednesday*. Devant un jour, on met **on** : *on Monday* (lundi, le lundi). Devant une heure, on met **at** : *at nine o'clock*.\n\n*History* est la matière. Une histoire qu'on raconte se dit *a story*.",
            es: "Los días de la semana llevan **mayúscula** en inglés: *Monday*, *Tuesday*, *Wednesday*. Delante de un día va **on**, sin artículo: *on Monday* (el lunes, los lunes). Delante de una hora va **at**: *at nine o'clock*.\n\n*History* es la materia. Una historia que se cuenta es *a story*. Y en *school*, *science* o *Spanish* no se pone una «e» delante de la s.",
          },
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: {
            fr: "De l'autre côté de l'Atlantique",
            es: 'Al otro lado del Atlántico',
          },
          body: {
            fr: "Aux États-Unis, *maths* se dit *math*, *timetable* se dit *schedule* et *break* se dit *recess*. La classe de Maya, *Year 7*, s'y appelle *sixth grade*.",
            es: 'En Estados Unidos, *maths* se dice *math*, *timetable* se dice *schedule* y *break* se dice *recess*. El curso de Maya, *Year 7*, se llama allá *sixth grade*.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-on-at',
            kind: 'choice',
            prompt: {
              fr: 'Quelle phrase est correcte ?',
              es: '¿Qué frase es correcta?',
            },
            options: [
              { id: 'a', text: "I have maths on Monday at nine o'clock." },
              { id: 'b', text: "I have maths in Monday at nine o'clock." },
              { id: 'c', text: "I have maths on monday at nine o'clock." },
              { id: 'd', text: "I have maths the Monday at nine o'clock." },
            ],
            answer: 'a',
            hint: {
              fr: 'Regarde le petit mot devant le jour, puis la première lettre du jour.',
              es: 'Mira la palabrita delante del día y después la primera letra del día.',
            },
            explanation: {
              fr: "Devant un jour : on. Devant une heure : at. Les jours prennent une majuscule : « on Monday at nine o'clock ».",
              es: "Delante de un día: on. Delante de una hora: at. Los días llevan mayúscula: «on Monday at nine o'clock».",
            },
          },
        },
      ],
    },
    {
      id: 'time',
      title: { fr: "Dire l'heure", es: 'Decir la hora' },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Pour demander l'heure, tu dis *What time is it?* La réponse commence toujours par **It's**.\n\nL'anglais annonce d'abord les **minutes**, ensuite l'**heure**. Jusqu'à la demie, on dit combien de minutes sont passées : **past**. Après la demie, on dit combien de minutes il manque avant l'heure suivante : **to**.",
            es: "Para preguntar la hora dices *What time is it?* La respuesta empieza siempre por **It's**.\n\nEl inglés dice primero los **minutos** y después la **hora**. Hasta la media, se dice cuántos minutos han pasado: **past**. Después de la media, se dice cuántos minutos faltan para la hora siguiente: **to**.",
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'De neuf heures à dix heures',
            es: 'De las nueve a las diez',
          },
          steps: [
            {
              text: {
                fr: "La grande aiguille est sur le 12 : l'heure est pile. **It's nine o'clock.** Le mot *o'clock* ne sert que pour les heures pile.",
                es: "La aguja larga está en el 12: es la hora en punto. **It's nine o'clock.** La palabra *o'clock* solo sirve para las horas en punto.",
              },
              visual: { kind: 'clock', hour: 9, minute: 0 },
            },
            {
              text: {
                fr: "Un quart d'heure est passé : **It's quarter past nine.**",
                es: "Ha pasado un cuarto de hora: **It's quarter past nine.**",
              },
              visual: { kind: 'clock', hour: 9, minute: 15 },
            },
            {
              text: {
                fr: "Une demi-heure est passée : **It's half past nine.**",
                es: "Ha pasado media hora: **It's half past nine.**",
              },
              visual: { kind: 'clock', hour: 9, minute: 30 },
            },
            {
              text: {
                fr: "Il manque un quart d'heure avant dix heures : **It's quarter to ten.** On nomme l'heure qui arrive.",
                es: "Falta un cuarto de hora para las diez: **It's quarter to ten.** Se nombra la hora que viene.",
              },
              visual: { kind: 'clock', hour: 9, minute: 45 },
            },
            {
              text: {
                fr: "Avec d'autres minutes, la logique est la même. 9 h 10 : **ten past nine**. 9 h 50 : **ten to ten**.",
                es: 'Con otros minutos la lógica es la misma. 9:10: **ten past nine**. 9:50: **ten to ten**.',
              },
              visual: { kind: 'clock', hour: 9, minute: 50 },
            },
          ],
        },
        {
          kind: 'lab',
          title: {
            fr: "Lis l'heure sur l'horloge",
            es: 'Lee la hora en el reloj',
          },
          lab: { id: 'clock', mode: 'lire', language: 'en' },
          caption: {
            fr: 'Dis chaque heure à voix haute, en anglais, avant de vérifier.',
            es: 'Di cada hora en voz alta, en inglés, antes de comprobar.',
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: { fr: 'Lire les chiffres', es: 'Leer los números' },
          body: {
            fr: "Tu peux aussi lire l'heure comme sur un écran : 9 h 15 se dit *nine fifteen*, 9 h 30 *nine thirty*. Tout le monde comprend.\n\nPour distinguer le matin de l'après-midi, on ajoute **a.m.** ou **p.m.** : *School finishes at 3:20 p.m.*",
            es: 'También puedes leer la hora como en una pantalla: 9:15 se dice *nine fifteen* y 9:30 *nine thirty*. Todo el mundo lo entiende.\n\nPara distinguir la mañana de la tarde se añade **a.m.** o **p.m.**, igual que en español: *School finishes at 3:20 p.m.*',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Le piège', es: 'La trampa' },
          body: {
            fr: "« Il est trois heures » ne se traduit pas mot à mot. Le mot *hours* ne sert pas à dire l'heure : on dit *It's three o'clock*, jamais *It's three hours*.\n\n« Quinze heures vingt » n'existe pas à l'oral en anglais. On dit *twenty past three*, et on ajoute *in the afternoon* si un doute est possible.",
            es: "En español dices «Son las tres»: verbo en plural y sin sujeto. En inglés la frase empieza siempre por **It's**, en singular: *It's three o'clock*, nunca *Are the three*.\n\n«Las tres y media» se dice *half past three*: primero *half past*, después la hora. La frase *three and half* es incorrecta.",
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-quarter-to',
            kind: 'choice',
            prompt: 'What time is it?',
            visual: { kind: 'clock', hour: 3, minute: 45 },
            options: [
              { id: 'a', text: "It's quarter to four." },
              { id: 'b', text: "It's quarter to three." },
              { id: 'c', text: "It's quarter past four." },
              { id: 'd', text: "It's three and three quarters." },
            ],
            answer: 'a',
            hint: {
              fr: "La grande aiguille a dépassé la demie : compte ce qui manque avant l'heure suivante.",
              es: 'La aguja larga ya pasó la media: cuenta lo que falta para la hora siguiente.',
            },
            explanation: {
              fr: "Il est 3 h 45. Il manque un quart d'heure avant quatre heures : « quarter to four ». On nomme l'heure qui arrive, pas celle qui est passée.",
              es: 'Son las 3:45. Falta un cuarto de hora para las cuatro: «quarter to four». Se nombra la hora que viene, no la que pasó.',
            },
          },
        },
      ],
    },
    {
      id: 'present-simple',
      title: {
        fr: 'Raconter tes habitudes au présent simple',
        es: 'Contar tus costumbres en presente simple',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Ce que Maya fait chaque jour d'école, elle le raconte au **présent simple** : *I get up at seven. I walk to school. I start at ten to nine.* Le verbe garde la forme du dictionnaire.\n\nQuand le sujet est *he*, *she*, *it* ou un nom au singulier, le verbe prend un **-s** : *Maya gets up at seven. She walks to school. School starts at ten to nine.*",
            es: 'Lo que Maya hace cada día de escuela lo cuenta en **presente simple**: *I get up at seven. I walk to school. I start at ten to nine.* El verbo conserva la forma del diccionario.\n\nCuando el sujeto es *he*, *she*, *it* o un sustantivo en singular, el verbo lleva una **-s**: *Maya gets up at seven. She walks to school. School starts at ten to nine.*',
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'start au présent simple',
            es: 'start en presente simple',
          },
          visual: {
            kind: 'conjugation',
            verb: 'start',
            tense: { fr: 'présent simple', es: 'presente simple' },
            forms: [
              { pronoun: 'I', stem: 'start', ending: '' },
              { pronoun: 'you', stem: 'start', ending: '' },
              { pronoun: 'he', stem: 'start', ending: 's' },
              { pronoun: 'she', stem: 'start', ending: 's' },
              { pronoun: 'it', stem: 'start', ending: 's' },
              { pronoun: 'we', stem: 'start', ending: '' },
              { pronoun: 'they', stem: 'start', ending: '' },
            ],
          },
          caption: {
            fr: 'Une seule terminaison à retenir : le -s de he, she, it.',
            es: 'Una sola terminación que recordar: la -s de he, she, it.',
          },
        },
        {
          kind: 'table',
          caption: {
            fr: 'Écrire le -s de la troisième personne',
            es: 'Escribir la -s de la tercera persona',
          },
          headers: [
            { fr: 'Le verbe…', es: 'El verbo…' },
            { fr: 'On écrit', es: 'Se escribe' },
            { fr: 'Exemples', es: 'Ejemplos' },
          ],
          rows: [
            [
              { fr: 'cas général', es: 'caso general' },
              '-s',
              'walk → walks, play → plays',
            ],
            [
              {
                fr: 'finit par -ch, -sh, -ss, -x ou -o',
                es: 'termina en -ch, -sh, -ss, -x u -o',
              },
              '-es',
              'watch → watches, finish → finishes, go → goes',
            ],
            [
              {
                fr: 'finit par consonne + y',
                es: 'termina en consonante + y',
              },
              '-ies',
              'study → studies',
            ],
            ['have', 'has', 'She has lunch at twelve.'],
          ],
        },
        {
          kind: 'callout',
          tone: 'idee',
          title: { fr: 'have sans got', es: 'have sin got' },
          body: {
            fr: 'Pour un cours ou un repas, on emploie *have* tout seul, sans *got* : *I have maths on Monday. She has lunch at twelve.*',
            es: 'Para una clase o una comida se usa *have* solo, sin *got*: *I have maths on Monday. She has lunch at twelve.*',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Le piège', es: 'La trampa' },
          body: {
            fr: 'En français, le -s final ne s’entend pas : « tu parles » se prononce comme « il parle ». En anglais, ce **-s s’entend toujours** : *she walks*, *he plays*. Après -ch, -sh, -ss et -x, il ajoute une syllabe : *watches* se dit « wotch-iz ».\n\nRelis chaque verbe dont le sujet est *he*, *she*, *it* ou un prénom : a-t-il son -s ?',
            es: 'En español cada persona tiene su terminación y por eso puedes omitir el sujeto: «camina», «caminamos». En inglés el verbo casi no cambia, así que el sujeto va **siempre**: *She walks to school*, nunca *Walks to school*.\n\nLa única terminación es la **-s** de *he*, *she*, *it*, y se pronuncia siempre: *she walks*, *he plays*. Después de -ch, -sh, -ss y -x forma una sílaba más: *watches* se dice «uóch-is».',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-third-person',
            kind: 'cloze',
            prompt: {
              fr: 'Choisis la bonne forme du verbe.',
              es: 'Elige la forma correcta del verbo.',
            },
            text: 'Maya {1} to school with Zara. They {2} at ten to nine. Zara {3} lunch in the canteen.',
            gaps: [
              { id: '1', options: ['walk', 'walks'], answer: 1 },
              { id: '2', options: ['start', 'starts'], answer: 0 },
              { id: '3', options: ['have', 'has', 'haves'], answer: 1 },
            ],
            hint: {
              fr: 'Le sujet est-il une seule personne ou plusieurs ?',
              es: '¿El sujeto es una sola persona o son varias?',
            },
            explanation: {
              fr: '« Maya » et « Zara » sont chacune une seule personne : walks, has. « They » désigne les deux : start, sans -s. Le verbe have devient has.',
              es: '«Maya» y «Zara» son cada una una sola persona: walks, has. «They» son las dos: start, sin -s. El verbo have se vuelve has.',
            },
          },
        },
      ],
    },
    {
      id: 'do-does',
      title: {
        fr: 'Dire non et poser une question avec do et does',
        es: 'Decir que no y preguntar con do y does',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Pour dire non ou poser une question, le présent simple appelle un verbe d'aide : **do**. Il ne se traduit pas. Il porte la négation (*don't*) ou ouvre la question (*Do you…?*).\n\nAvec *he*, *she*, *it*, l'aide s'appelle **does**. Le -s est déjà dans *does* : le verbe qui suit le perd.",
            es: "Para decir que no o hacer una pregunta, el presente simple llama a un verbo de ayuda: **do**. No se traduce. Lleva la negación (*don't*) o abre la pregunta (*Do you…?*).\n\nCon *he*, *she*, *it*, la ayuda se llama **does**. La -s ya está en *does*: el verbo que sigue la pierde.",
          },
        },
        {
          kind: 'steps',
          title: {
            fr: 'Transformer « She likes maths. »',
            es: 'Transformar «She likes maths.»',
          },
          steps: [
            {
              text: {
                fr: 'Phrase de départ : **She likes maths.** Le verbe *like* porte le -s.',
                es: 'Frase de partida: **She likes maths.** El verbo *like* lleva la -s.',
              },
              visual: {
                kind: 'sentence',
                parts: [
                  { text: 'She', tag: 'sujet' },
                  { text: 'likes', tag: 'verbe' },
                  { text: 'maths.' },
                ],
              },
            },
            {
              text: {
                fr: "Négation : *doesn't* se place devant le verbe, qui redevient *like*. **She doesn't like maths.**",
                es: "Negación: *doesn't* va delante del verbo, que vuelve a ser *like*. **She doesn't like maths.**",
              },
              visual: {
                kind: 'sentence',
                parts: [
                  { text: 'She', tag: 'sujet' },
                  { text: "doesn't" },
                  { text: 'like', tag: 'verbe' },
                  { text: 'maths.' },
                ],
              },
            },
            {
              text: {
                fr: 'Question : *Does* passe en tête, puis le sujet, puis le verbe sans -s. **Does she like maths?**',
                es: 'Pregunta: *Does* va al principio, luego el sujeto y luego el verbo sin -s. **Does she like maths?**',
              },
              visual: {
                kind: 'sentence',
                parts: [
                  { text: 'Does' },
                  { text: 'she', tag: 'sujet' },
                  { text: 'like', tag: 'verbe' },
                  { text: 'maths?' },
                ],
              },
            },
            {
              text: {
                fr: "Réponse courte : on reprend *does*, pas le verbe. **Yes, she does.** ou **No, she doesn't.**",
                es: "Respuesta corta: se repite *does*, no el verbo. **Yes, she does.** o **No, she doesn't.**",
              },
            },
            {
              text: {
                fr: "Avec *I*, *you*, *we*, *they*, même construction avec *do* : **I don't like maths. Do you like maths? Yes, I do.**",
                es: "Con *I*, *you*, *we*, *they*, la misma construcción con *do*: **I don't like maths. Do you like maths? Yes, I do.**",
              },
            },
          ],
        },
        {
          kind: 'text',
          body: {
            fr: 'Un mot interrogatif se place tout au début, devant *do* ou *does* : *What time do you start? Where does Zara eat?*',
            es: 'Una palabra interrogativa va al principio de todo, delante de *do* o *does*: *What time do you start? Where does Zara eat?*',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Le piège', es: 'La trampa' },
          body: {
            fr: "« Tu aimes les maths ? » : en français, la voix qui monte suffit. En anglais, une vraie question commence par **Do** ou **Does** : *Do you like maths?*\n\nEn français, « ne… pas » entoure le verbe. En anglais, la négation se place **devant** le verbe : *I don't like*, jamais *I like not*.",
            es: "«No me gusta la geografía»: en español basta con «no». En inglés *no* no puede negar un verbo: *I no like geography* es incorrecto. Se dice *I don't like geography*.\n\nLos signos «¿ ?» no existen en inglés. La pregunta se marca con **Do** o **Does** al principio, seguido del sujeto: *Do you like maths?*, nunca *Like you maths?*",
          },
        },
        {
          kind: 'lab',
          title: {
            fr: 'Hugo et Maya comparent leurs écoles',
            es: 'Hugo y Maya comparan sus escuelas',
          },
          lab: {
            id: 'dialogue',
            language: 'en',
            lines: [
              {
                speaker: 'Hugo',
                text: 'What time do you start school, Maya?',
                translation: {
                  fr: "À quelle heure commences-tu l'école, Maya ?",
                  es: '¿A qué hora empiezas la escuela, Maya?',
                },
              },
              {
                speaker: 'Maya',
                text: 'I start at ten to nine. Lessons finish at twenty past three.',
                translation: {
                  fr: 'Je commence à neuf heures moins dix. Les cours finissent à trois heures vingt.',
                  es: 'Empiezo a las nueve menos diez. Las clases terminan a las tres y veinte.',
                },
              },
              {
                speaker: 'Hugo',
                text: "Lucky you! I often finish at five o'clock.",
                translation: {
                  fr: 'Tu as de la chance ! Moi, je finis souvent à cinq heures.',
                  es: '¡Qué suerte! Yo termino a menudo a las cinco.',
                },
              },
              {
                speaker: 'Maya',
                text: 'Do you wear a uniform?',
                translation: {
                  fr: 'Est-ce que tu portes un uniforme ?',
                  es: '¿Usas uniforme?',
                },
              },
              {
                speaker: 'Hugo',
                text: "No, I don't. Do you?",
                translation: { fr: 'Non. Et toi ?', es: 'No. ¿Y tú?' },
              },
              {
                speaker: 'Maya',
                text: 'Yes, I do. I always wear a blue jumper and a tie.',
                translation: {
                  fr: 'Oui. Je porte toujours un pull bleu et une cravate.',
                  es: 'Sí. Siempre llevo un suéter azul y una corbata.',
                },
              },
              {
                speaker: 'Maya',
                text: 'Do you go to school on Wednesday afternoon?',
                translation: {
                  fr: "Est-ce que tu vas à l'école le mercredi après-midi ?",
                  es: '¿Vas a la escuela los miércoles por la tarde?',
                },
              },
              {
                speaker: 'Hugo',
                text: "No, I don't. I usually play football.",
                translation: {
                  fr: "Non. D'habitude, je joue au foot.",
                  es: 'No. Normalmente juego al fútbol.',
                },
              },
              {
                speaker: 'Maya',
                text: 'My brother plays football too. He never misses a match.',
                translation: {
                  fr: 'Mon frère joue au foot aussi. Il ne rate jamais un match.',
                  es: 'Mi hermano también juega al fútbol. Nunca se pierde un partido.',
                },
              },
              {
                speaker: 'Hugo',
                text: 'Does he play for the school team?',
                translation: {
                  fr: "Est-ce qu'il joue dans l'équipe de l'école ?",
                  es: '¿Juega en el equipo de la escuela?',
                },
              },
              {
                speaker: 'Maya',
                text: 'Yes, he does.',
                translation: { fr: 'Oui.', es: 'Sí.' },
              },
            ],
          },
          caption: {
            fr: 'Écoute et répète chaque réplique. Rejoue ensuite la scène en donnant tes propres réponses. Aux États-Unis, « jumper » se dit « sweater » et « football » se dit « soccer ».',
            es: 'Escucha y repite cada réplica. Después representa la escena con tus propias respuestas. En Estados Unidos, «jumper» se dice «sweater» y «football» se dice «soccer».',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-does-question',
            kind: 'choice',
            prompt: {
              fr: 'Quelle question est correcte ?',
              es: '¿Qué pregunta es correcta?',
            },
            options: [
              { id: 'a', text: 'Does Hugo wear a uniform?' },
              { id: 'b', text: 'Does Hugo wears a uniform?' },
              { id: 'c', text: 'Do Hugo wear a uniform?' },
              { id: 'd', text: 'Wears Hugo a uniform?' },
            ],
            answer: 'a',
            hint: {
              fr: "Hugo est une seule personne. Où va le -s : dans l'aide ou dans le verbe ?",
              es: 'Hugo es una sola persona. ¿Dónde va la -s: en la ayuda o en el verbo?',
            },
            explanation: {
              fr: 'Avec une seule personne, la question commence par Does. Le -s est dans Does : le verbe reste « wear ».',
              es: 'Con una sola persona, la pregunta empieza por Does. La -s está en Does: el verbo queda «wear».',
            },
          },
        },
      ],
    },
    {
      id: 'frequency',
      title: {
        fr: "Dire si c'est toujours, souvent ou jamais",
        es: 'Decir si es siempre, a menudo o nunca',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Maya porte son uniforme tous les jours d'école. Elle va au club de théâtre certains jours seulement. Elle n'arrive jamais en retard. Cinq adverbes disent à quelle fréquence on fait quelque chose : **always** (toujours), **usually** (d'habitude), **often** (souvent), **sometimes** (parfois) et **never** (jamais).",
            es: 'Maya lleva su uniforme todos los días de escuela. Va al club de teatro solo algunos días. Nunca llega tarde. Cinco adverbios dicen con qué frecuencia se hace algo: **always** (siempre), **usually** (normalmente), **often** (a menudo), **sometimes** (a veces) y **never** (nunca).',
          },
        },
        {
          kind: 'visual',
          title: { fr: 'De toujours à jamais', es: 'De siempre a nunca' },
          visual: {
            kind: 'bars',
            unit: { fr: 'jours sur 10', es: 'días de cada 10' },
            data: [
              { label: 'always', value: 10 },
              { label: 'usually', value: 8 },
              { label: 'often', value: 6 },
              { label: 'sometimes', value: 3 },
              { label: 'never', value: 0 },
            ],
          },
          caption: {
            fr: "Les nombres donnent un ordre d'idée, pas une mesure exacte.",
            es: 'Los números dan una idea aproximada, no una medida exacta.',
          },
        },
        {
          kind: 'text',
          body: {
            fr: "L'adverbe de fréquence se place **devant le verbe** : *I always wear a uniform. She never eats in the canteen.* Avec le verbe *be*, il se place **après** : *I'm never late. Maths is always on Monday.*",
            es: "El adverbio de frecuencia va **delante del verbo**: *I always wear a uniform. She never eats in the canteen.* Con el verbo *be* va **después**: *I'm never late. Maths is always on Monday.*",
          },
        },
        {
          kind: 'visual',
          title: {
            fr: 'Avec un verbe ordinaire',
            es: 'Con un verbo corriente',
          },
          visual: {
            kind: 'sentence',
            parts: [
              { text: 'Maya', tag: 'sujet' },
              { text: 'usually', tag: 'adverbe' },
              { text: 'brings', tag: 'verbe' },
              { text: 'a packed lunch.' },
            ],
          },
          caption: {
            fr: 'Sujet, adverbe, verbe : rien ne se glisse entre le verbe et la suite.',
            es: 'Sujeto, adverbio, verbo: nada se mete entre el verbo y lo que sigue.',
          },
        },
        {
          kind: 'visual',
          title: { fr: 'Avec be', es: 'Con be' },
          visual: {
            kind: 'sentence',
            parts: [
              { text: 'She', tag: 'sujet' },
              { text: 'is', tag: 'verbe' },
              { text: 'never', tag: 'adverbe' },
              { text: 'late.' },
            ],
          },
          caption: {
            fr: 'Sujet, be, adverbe.',
            es: 'Sujeto, be, adverbio.',
          },
        },
        {
          kind: 'callout',
          tone: 'attention',
          title: { fr: 'Le piège', es: 'La trampa' },
          body: {
            fr: "En français, l'adverbe suit le verbe : « Je joue **souvent** au foot ». En anglais, il passe **devant** : *I often play football.* La phrase *I play often football* est fausse.\n\nAvec *never*, pas d'autre négation. « Je ne suis jamais en retard » se dit *I'm never late*, sans *not*.",
            es: "En español el adverbio se mueve con libertad: «Juego a menudo al fútbol», «A menudo juego al fútbol». En inglés tiene un lugar fijo, **delante** del verbo: *I often play football.* La frase *I play often football* es incorrecta.\n\nCon *never* no se añade otra negación. «No llego nunca tarde» se dice *I'm never late*, sin *not*.",
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-adverb-order',
            kind: 'order',
            layout: 'ligne',
            prompt: {
              fr: "Remets les mots dans l'ordre.",
              es: 'Ordena las palabras.',
            },
            items: [
              { id: 'a', text: 'My friend' },
              { id: 'b', text: 'always' },
              { id: 'c', text: 'has' },
              { id: 'd', text: 'pizza' },
              { id: 'e', text: 'on Friday.' },
            ],
            hint: {
              fr: "Le verbe est « has », un verbe ordinaire : où va l'adverbe ?",
              es: 'El verbo es «has», un verbo corriente: ¿dónde va el adverbio?',
            },
            explanation: {
              fr: "« My friend always has pizza on Friday. » L'adverbe always se place devant le verbe has.",
              es: '«My friend always has pizza on Friday.» El adverbio always va delante del verbo has.',
            },
          },
        },
      ],
    },
    {
      id: 'two-schools',
      title: {
        fr: "Comparer deux journées d'école",
        es: 'Comparar dos días de escuela',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            fr: "Maya écrit à Hugo pour lui raconter une journée ordinaire. Lis son message une première fois sans t'arrêter aux mots inconnus. Relis-le ensuite avec le lexique.",
            es: 'Maya le escribe a Hugo para contarle un día cualquiera. Lee su mensaje una primera vez sin detenerte en las palabras desconocidas. Después vuelve a leerlo con el glosario.',
          },
        },
        {
          kind: 'reading',
          language: 'en',
          title: "Maya's school day",
          paragraphs: [
            "Hi Hugo! I'm in Year 7 at a secondary school in Bristol. I get up at seven o'clock and I walk to school with my friend Zara. We wear a uniform: a white shirt, a blue jumper and a tie.",
            "School starts at ten to nine. First, our form tutor takes the register. Then we have five lessons a day. My favourite subjects are science and art. I don't like geography very much.",
            'We have lunch at twenty past twelve. I usually bring a packed lunch, but Zara eats in the canteen. She always has pizza on Friday.',
            'Lessons finish at twenty past three. After school, I sometimes go to drama club. What about you? What time does your school finish?',
          ],
          glossary: [
            {
              word: 'secondary school',
              meaning: {
                fr: 'école du secondaire, de 11 à 16 ou 18 ans',
                es: 'escuela secundaria, de los 11 a los 16 o 18 años',
              },
            },
            {
              word: 'I get up',
              meaning: { fr: 'je me lève', es: 'me levanto' },
            },
            {
              word: 'jumper',
              meaning: {
                fr: 'pull (sweater aux États-Unis)',
                es: 'suéter (sweater en Estados Unidos)',
              },
            },
            {
              word: 'form tutor',
              meaning: {
                fr: 'professeur responsable de la classe',
                es: 'profesor encargado del grupo',
              },
            },
            {
              word: 'takes the register',
              meaning: { fr: "fait l'appel", es: 'pasa lista' },
            },
            {
              word: 'packed lunch',
              meaning: {
                fr: 'repas apporté de la maison',
                es: 'almuerzo traído de casa',
              },
            },
            {
              word: 'canteen',
              meaning: {
                fr: 'cantine (cafeteria aux États-Unis)',
                es: 'comedor (cafeteria en Estados Unidos)',
              },
            },
            {
              word: 'drama club',
              meaning: { fr: 'club de théâtre', es: 'club de teatro' },
            },
          ],
        },
        {
          kind: 'table',
          caption: {
            fr: 'Maya à Bristol, Hugo à Lyon',
            es: 'Maya en Bristol, Hugo en Lyon',
          },
          headers: [{ fr: 'Question', es: 'Pregunta' }, 'Maya', 'Hugo'],
          rows: [
            [
              { fr: 'classe', es: 'curso' },
              'Year 7',
              { fr: 'sixième', es: 'sixième (primer año del collège)' },
            ],
            [
              { fr: 'début des cours', es: 'inicio de clases' },
              { fr: '8 h 50', es: '8:50' },
              { fr: '8 h', es: '8:00' },
            ],
            [
              { fr: 'fin des cours', es: 'fin de clases' },
              { fr: '15 h 20', es: '3:20 p.m.' },
              { fr: 'souvent 17 h', es: 'a menudo 5:00 p.m.' },
            ],
            [
              { fr: 'uniforme', es: 'uniforme' },
              { fr: 'oui', es: 'sí' },
              { fr: 'non', es: 'no' },
            ],
            [
              { fr: 'mercredi après-midi', es: 'miércoles por la tarde' },
              { fr: 'cours', es: 'clases' },
              { fr: 'libre', es: 'libre' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'culture',
          title: {
            fr: 'Une journée de Year 7 en Angleterre',
            es: 'Un día de Year 7 en Inglaterra',
          },
          body: {
            fr: "En Angleterre, on entre à la *secondary school* à 11 ans, en *Year 7* : c'est l'âge de la sixième. La plupart des écoles ont un **uniforme**, souvent avec une cravate et le blason de l'école. La journée commence par l'appel avec le *form tutor* et se termine en général vers 15 h ou 15 h 30.\n\nDans un collège français, il n'y a le plus souvent pas d'uniforme. Les cours peuvent finir vers 16 h ou 17 h, et le mercredi après-midi est en général libre.",
            es: 'En Inglaterra se entra a la *secondary school* a los 11 años, en *Year 7*: es la edad de la *sixième* francesa, el primer año del *collège*. La mayoría de las escuelas tiene **uniforme**, muchas veces con corbata y el escudo de la escuela. El día empieza cuando el *form tutor* pasa lista y termina por lo general hacia las 3:00 o las 3:30 de la tarde.\n\nEn un *collège* francés casi nunca hay uniforme. Las clases pueden terminar hacia las 4:00 o las 5:00 de la tarde, y el miércoles por la tarde suele quedar libre.',
          },
        },
        {
          kind: 'check',
          exercise: {
            id: 'check-uniform',
            kind: 'cloze',
            prompt: {
              fr: "Complète à l'aide du tableau.",
              es: 'Completa con ayuda de la tabla.',
            },
            text: 'Maya {1} a uniform. Hugo {2} a uniform.',
            gaps: [
              {
                id: '1',
                options: ['wear', 'wears', "doesn't wear"],
                answer: 1,
              },
              {
                id: '2',
                options: ['wears', "don't wear", "doesn't wear"],
                answer: 2,
              },
            ],
            hint: {
              fr: 'Une seule personne : le verbe ou son aide porte le -s.',
              es: 'Una sola persona: el verbo o su ayuda lleva la -s.',
            },
            explanation: {
              fr: "Maya porte un uniforme : « wears », avec le -s. Hugo n'en porte pas : « doesn't wear », le -s est dans does.",
              es: "Maya lleva uniforme: «wears», con la -s. Hugo no lleva: «doesn't wear», la -s está en does.",
            },
          },
        },
        {
          kind: 'callout',
          tone: 'astuce',
          title: { fr: 'À toi de parler', es: 'Te toca hablar' },
          body: {
            fr: "Raconte ta journée à voix haute à quelqu'un de ta famille, en cinq phrases : l'heure où tu te lèves, l'heure où tu commences à travailler, ta matière préférée, une chose que tu fais toujours, une chose que tu ne fais jamais.\n\n*I get up at… I start at… My favourite subject is… I always… I never…*",
            es: 'Cuéntale tu día en voz alta a alguien de tu familia, con cinco frases: la hora a la que te levantas, la hora a la que empiezas a trabajar, tu materia favorita, algo que haces siempre y algo que no haces nunca.\n\n*I get up at… I start at… My favourite subject is… I always… I never…*',
          },
        },
        {
          kind: 'callout',
          tone: 'methode',
          title: { fr: "À toi d'écrire", es: 'Te toca escribir' },
          body: {
            fr: "Réponds au message de Maya dans ton cahier. Écris six phrases sur ta journée, avec au moins une heure, une négation (*I don't…*) et deux adverbes de fréquence. Termine par une question pour elle.",
            es: "Responde al mensaje de Maya en tu cuaderno. Escribe seis frases sobre tu día, con al menos una hora, una negación (*I don't…*) y dos adverbios de frecuencia. Termina con una pregunta para ella.",
          },
        },
      ],
    },
  ],
  keyPoints: [
    {
      fr: "Pour l'heure, on dit les minutes puis l'heure. **Past** jusqu'à la demie, **to** ensuite : *ten past nine*, *half past nine*, *quarter to ten*.",
      es: 'Para la hora se dicen los minutos y después la hora. **Past** hasta la media, **to** después: *ten past nine*, *half past nine*, *quarter to ten*.',
    },
    {
      fr: 'Au présent simple, le verbe prend un **-s** avec *he*, *she*, *it* : *She walks to school.*',
      es: 'En presente simple, el verbo lleva una **-s** con *he*, *she*, *it*: *She walks to school.*',
    },
    {
      fr: "La négation et la question se construisent avec **do** ou **does**, et le verbe perd son -s : *She doesn't like maths. Does she like maths?*",
      es: "La negación y la pregunta se construyen con **do** o **does**, y el verbo pierde su -s: *She doesn't like maths. Does she like maths?*",
    },
    {
      fr: '*always*, *usually*, *often*, *sometimes* et *never* se placent devant le verbe, mais après *be*.',
      es: '*always*, *usually*, *often*, *sometimes* y *never* van delante del verbo, pero después de *be*.',
    },
    {
      fr: "**on** devant un jour, **at** devant une heure : *on Monday at nine o'clock*.",
      es: "**on** delante de un día, **at** delante de una hora: *on Monday at nine o'clock*.",
    },
  ],
  terms: [
    {
      term: 'timetable',
      definition: {
        fr: "L'emploi du temps. Aux États-Unis : schedule.",
        es: 'El horario. En Estados Unidos: schedule.',
      },
    },
    {
      term: 'subject',
      definition: {
        fr: 'Une matière scolaire : maths, history, art.',
        es: 'Una materia escolar: maths, history, art.',
      },
    },
    {
      term: "o'clock",
      definition: {
        fr: "Le mot qui suit une heure pile : nine o'clock, neuf heures.",
        es: "La palabra que sigue a una hora en punto: nine o'clock, las nueve.",
      },
    },
    {
      term: 'half past',
      definition: {
        fr: 'Et demie : half past nine, neuf heures et demie.',
        es: 'Y media: half past nine, las nueve y media.',
      },
    },
    {
      term: {
        fr: 'présent simple (present simple)',
        es: 'presente simple (present simple)',
      },
      definition: {
        fr: 'Le temps des habitudes et des faits : I walk to school every day.',
        es: 'El tiempo de las costumbres y de los hechos: I walk to school every day.',
      },
    },
    {
      term: {
        fr: 'adverbe de fréquence',
        es: 'adverbio de frecuencia',
      },
      definition: {
        fr: 'Un mot qui dit si une action arrive toujours, souvent ou jamais : always, often, never.',
        es: 'Una palabra que dice si una acción pasa siempre, a menudo o nunca: always, often, never.',
      },
    },
  ],
  practice: [
    {
      id: 'match-subjects',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque mot anglais à sa traduction.',
        es: 'Une cada palabra inglesa con su traducción.',
      },
      pairs: [
        {
          id: 'maths',
          left: 'maths',
          right: { fr: 'les mathématiques', es: 'matemáticas' },
        },
        {
          id: 'history',
          left: 'history',
          right: { fr: "l'histoire", es: 'historia' },
        },
        {
          id: 'pe',
          left: 'PE',
          right: { fr: 'le sport', es: 'educación física' },
        },
        {
          id: 'art',
          left: 'art',
          right: { fr: 'les arts plastiques', es: 'artes plásticas' },
        },
        {
          id: 'break',
          left: 'break',
          right: { fr: 'la récréation', es: 'el recreo' },
        },
        {
          id: 'timetable',
          left: 'timetable',
          right: { fr: "l'emploi du temps", es: 'el horario' },
        },
      ],
      hint: {
        fr: 'Commence par les mots qui ressemblent au français.',
        es: 'Empieza por las palabras que se parecen al español.',
      },
      explanation: {
        fr: '« PE » vient de « physical education ». « Break » est la récréation et « timetable » le tableau des heures de cours.',
        es: '«PE» viene de «physical education». «Break» es el recreo y «timetable» es la tabla de las horas de clase.',
      },
    },
    {
      id: 'clock-half-past',
      kind: 'choice',
      prompt: 'What time is it?',
      visual: { kind: 'clock', hour: 7, minute: 30 },
      options: [
        { id: 'a', text: "It's half past seven." },
        { id: 'b', text: "It's half past eight." },
        { id: 'c', text: "It's seven and half." },
        { id: 'd', text: "It's half seven o'clock." },
      ],
      answer: 'a',
      hint: {
        fr: "La demie d'abord, puis l'heure qui vient de passer.",
        es: 'Primero la media y después la hora que acaba de pasar.',
      },
      explanation: {
        fr: "Il est 7 h 30 : « half past seven », une demi-heure après sept heures. Le mot « o'clock » ne sert que pour les heures pile.",
        es: "Son las 7:30: «half past seven», media hora después de las siete. La palabra «o'clock» solo sirve para las horas en punto.",
      },
    },
    {
      id: 'match-times',
      kind: 'match',
      prompt: {
        fr: 'Relie chaque heure à sa lecture en anglais.',
        es: 'Une cada hora con su lectura en inglés.',
      },
      pairs: [
        { id: 't1', left: '6:00', right: "six o'clock" },
        { id: 't2', left: '6:15', right: 'quarter past six' },
        { id: 't3', left: '6:30', right: 'half past six' },
        { id: 't4', left: '6:40', right: 'twenty to seven' },
        { id: 't5', left: '6:55', right: 'five to seven' },
      ],
      hint: {
        fr: "Après la demie, on compte les minutes qui manquent avant l'heure suivante.",
        es: 'Después de la media se cuentan los minutos que faltan para la hora siguiente.',
      },
      explanation: {
        fr: 'À 6 h 40, il manque vingt minutes avant sept heures : « twenty to seven ». À 6 h 55, il en manque cinq : « five to seven ».',
        es: 'A las 6:40 faltan veinte minutos para las siete: «twenty to seven». A las 6:55 faltan cinco: «five to seven».',
      },
    },
    {
      id: 'clock-quarter-to',
      kind: 'input',
      mode: 'text',
      prompt: {
        fr: "Écris l'heure en toutes lettres, avec « past » ou « to » : It's…",
        es: "Escribe la hora con letras, con «past» o «to»: It's…",
      },
      visual: { kind: 'clock', hour: 8, minute: 45 },
      answers: [
        "It's quarter to nine",
        "It's a quarter to nine",
        'It is quarter to nine',
        'It is a quarter to nine',
        'quarter to nine',
        'a quarter to nine',
      ],
      hint: {
        fr: "Combien de temps manque-t-il avant l'heure suivante ?",
        es: '¿Cuánto falta para la hora siguiente?',
      },
      explanation: {
        fr: "Il est 8 h 45. Il manque un quart d'heure avant neuf heures : « It's quarter to nine. »",
        es: "Son las 8:45. Falta un cuarto de hora para las nueve: «It's quarter to nine.»",
      },
    },
    {
      id: 'classify-s',
      kind: 'classify',
      prompt: {
        fr: 'Quel sujet va avec « start », quel sujet va avec « starts » ?',
        es: '¿Qué sujeto va con «start» y cuál con «starts»?',
      },
      categories: [
        { id: 'start', label: '… start at nine.' },
        { id: 'starts', label: '… starts at nine.' },
      ],
      items: [
        { id: 's1', text: 'I', category: 'start' },
        { id: 's2', text: 'She', category: 'starts' },
        { id: 's3', text: 'We', category: 'start' },
        { id: 's4', text: 'My brother', category: 'starts' },
        { id: 's5', text: 'They', category: 'start' },
        { id: 's6', text: 'Maya', category: 'starts' },
        { id: 's7', text: 'You', category: 'start' },
        { id: 's8', text: 'The lesson', category: 'starts' },
      ],
      hint: {
        fr: 'Peux-tu remplacer le sujet par he, she ou it ?',
        es: '¿Puedes reemplazar el sujeto por he, she o it?',
      },
      explanation: {
        fr: '« She », « my brother », « Maya » et « the lesson » se remplacent par he, she ou it : le verbe prend un -s. Avec I, you, we, they, il reste « start ».',
        es: '«She», «my brother», «Maya» y «the lesson» se reemplazan por he, she o it: el verbo lleva -s. Con I, you, we, they, queda «start».',
      },
    },
    {
      id: 'cloze-third-person',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis la forme bien écrite.',
        es: 'Elige la forma bien escrita.',
      },
      text: 'Hugo {1} in Lyon. He {2} to school by bus. After school, he {3} his homework and {4} TV.',
      gaps: [
        { id: '1', options: ['live', 'lives'], answer: 1 },
        { id: '2', options: ['go', 'gos', 'goes'], answer: 2 },
        { id: '3', options: ['do', 'dos', 'does'], answer: 2 },
        { id: '4', options: ['watch', 'watchs', 'watches'], answer: 2 },
      ],
      hint: {
        fr: "Le sujet est he. Vérifie aussi l'orthographe après -o et -ch.",
        es: 'El sujeto es he. Revisa también la ortografía después de -o y -ch.',
      },
      explanation: {
        fr: 'Avec he, le verbe prend un -s : lives. Après -o et -ch, on écrit -es : goes, does, watches.',
        es: 'Con he, el verbo lleva -s: lives. Después de -o y -ch se escribe -es: goes, does, watches.',
      },
    },
    {
      id: 'choice-negative',
      kind: 'choice',
      prompt: {
        fr: "Maya n'aime pas la géographie. Quelle phrase est correcte ?",
        es: 'A Maya no le gusta la geografía. ¿Qué frase es correcta?',
      },
      options: [
        { id: 'a', text: "She doesn't like geography." },
        { id: 'b', text: "She doesn't likes geography." },
        { id: 'c', text: "She don't like geography." },
        { id: 'd', text: 'She no like geography.' },
      ],
      answer: 'a',
      hint: {
        fr: "Avec she, quelle aide choisis-tu ? Et que devient le verbe après l'aide ?",
        es: 'Con she, ¿qué ayuda eliges? ¿Y cómo queda el verbo después de la ayuda?',
      },
      explanation: {
        fr: "Avec she, l'aide est does : « doesn't ». Le -s est déjà dans does, donc le verbe reste « like ».",
        es: "Con she, la ayuda es does: «doesn't». La -s ya está en does, así que el verbo queda «like».",
      },
    },
    {
      id: 'order-question',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: "Remets les mots dans l'ordre pour poser une question.",
        es: 'Ordena las palabras para hacer una pregunta.',
      },
      items: [
        { id: 'a', text: 'What time' },
        { id: 'b', text: 'does' },
        { id: 'c', text: 'your school' },
        { id: 'd', text: 'finish' },
        { id: 'e', text: '?' },
      ],
      hint: {
        fr: "Le mot interrogatif d'abord, puis l'aide, puis le sujet.",
        es: 'Primero la palabra interrogativa, luego la ayuda y luego el sujeto.',
      },
      explanation: {
        fr: '« What time does your school finish? » Mot interrogatif, does, sujet, verbe sans -s.',
        es: '«What time does your school finish?» Palabra interrogativa, does, sujeto, verbo sin -s.',
      },
    },
    {
      id: 'choice-short-answer',
      kind: 'choice',
      prompt: {
        fr: 'Choisis la réponse courte correcte à « Does Maya wear a uniform? ».',
        es: 'Elige la respuesta corta correcta a «Does Maya wear a uniform?».',
      },
      options: [
        { id: 'a', text: 'Yes, she does.' },
        { id: 'b', text: 'Yes, she wears.' },
        { id: 'c', text: 'Yes, she do.' },
        { id: 'd', text: 'Yes, she is.' },
      ],
      answer: 'a',
      hint: {
        fr: "La réponse courte reprend l'aide de la question.",
        es: 'La respuesta corta repite la ayuda de la pregunta.',
      },
      explanation: {
        fr: 'La question commence par Does : la réponse courte reprend does. « Yes, she does. »',
        es: 'La pregunta empieza por Does: la respuesta corta repite does. «Yes, she does.»',
      },
    },
    {
      id: 'order-adverb',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: "Remets les mots dans l'ordre.",
        es: 'Ordena las palabras.',
      },
      items: [
        { id: 'a', text: 'I' },
        { id: 'b', text: 'never' },
        { id: 'c', text: 'go' },
        { id: 'd', text: 'to school' },
        { id: 'e', text: 'on Sunday.' },
      ],
      hint: {
        fr: "Où se place l'adverbe par rapport au verbe go ?",
        es: '¿Dónde va el adverbio con respecto al verbo go?',
      },
      explanation: {
        fr: "« I never go to school on Sunday. » L'adverbe never se place devant le verbe go.",
        es: '«I never go to school on Sunday.» El adverbio never va delante del verbo go.',
      },
    },
    {
      id: 'tf-adverb-be',
      kind: 'truefalse',
      prompt: {
        fr: "Dans « Hugo is often late », l'adverbe est à la bonne place.",
        es: 'En «Hugo is often late», el adverbio está en el lugar correcto.',
      },
      answer: true,
      hint: {
        fr: 'Quel est le verbe de la phrase ? Est-ce be ?',
        es: '¿Cuál es el verbo de la frase? ¿Es be?',
      },
      explanation: {
        fr: "Vrai. Le verbe est be : l'adverbe se place après. Avec un autre verbe, il passerait devant : « Hugo often arrives late. »",
        es: 'Verdadero. El verbo es be: el adverbio va después. Con otro verbo iría delante: «Hugo often arrives late.»',
      },
    },
    {
      id: 'multi-timetable',
      kind: 'multi',
      prompt: {
        fr: 'Voici le mardi de Zara : « 9:00 French, 10:00 PE, 11:20 maths, 1:20 art, 2:20 music ». Quelles phrases sont vraies ?',
        es: 'Este es el martes de Zara: «9:00 French, 10:00 PE, 11:20 maths, 1:20 art, 2:20 music». ¿Qué frases son verdaderas?',
      },
      options: [
        { id: 'a', text: "Zara has French at nine o'clock on Tuesday." },
        { id: 'b', text: 'She has art at twenty past one.' },
        { id: 'c', text: 'She has maths at twenty to eleven.' },
        { id: 'd', text: "She doesn't have PE on Tuesday." },
        { id: 'e', text: 'Music starts at twenty past two.' },
      ],
      answers: ['a', 'b', 'e'],
      hint: {
        fr: "Lis chaque heure à voix haute en anglais avant de comparer avec l'emploi du temps.",
        es: 'Lee cada hora en voz alta en inglés antes de comparar con el horario.',
      },
      explanation: {
        fr: "9:00 se lit « nine o'clock », 1:20 « twenty past one » et 2:20 « twenty past two ». Les maths sont à 11:20, « twenty past eleven », pas « twenty to eleven ». Et Zara a bien PE à 10:00.",
        es: "9:00 se lee «nine o'clock», 1:20 «twenty past one» y 2:20 «twenty past two». Matemáticas es a las 11:20, «twenty past eleven», no «twenty to eleven». Y Zara sí tiene PE a las 10:00.",
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-clock',
      kind: 'choice',
      prompt: 'What time is it?',
      visual: { kind: 'clock', hour: 10, minute: 15 },
      options: [
        { id: 'a', text: "It's quarter past ten." },
        { id: 'b', text: "It's quarter to ten." },
        { id: 'c', text: "It's quarter to eleven." },
        { id: 'd', text: "It's ten and quarter." },
      ],
      answer: 'a',
      explanation: {
        fr: "Il est 10 h 15 : un quart d'heure est passé depuis dix heures. « It's quarter past ten. »",
        es: "Son las 10:15: ha pasado un cuarto de hora desde las diez. «It's quarter past ten.»",
      },
    },
    {
      id: 'quiz-time-to',
      kind: 'choice',
      prompt: {
        fr: 'Comment lit-on 4:50 en anglais ?',
        es: '¿Cómo se lee 4:50 en inglés?',
      },
      options: [
        { id: 'a', text: 'ten to five' },
        { id: 'b', text: 'ten to four' },
        { id: 'c', text: 'ten past five' },
        { id: 'd', text: 'fifty past four' },
      ],
      answer: 'a',
      explanation: {
        fr: 'À 4 h 50, il manque dix minutes avant cinq heures : « ten to five ». On nomme l’heure qui arrive.',
        es: 'A las 4:50 faltan diez minutos para las cinco: «ten to five». Se nombra la hora que viene.',
      },
    },
    {
      id: 'quiz-subjects',
      kind: 'cloze',
      prompt: {
        fr: 'Complète avec la bonne matière.',
        es: 'Completa con la materia correcta.',
      },
      text: 'In {1}, we count and calculate. In {2}, we run and play football. In {3}, we paint and draw.',
      gaps: [
        { id: '1', options: ['maths', 'history', 'music'], answer: 0 },
        { id: '2', options: ['art', 'PE', 'English'], answer: 1 },
        { id: '3', options: ['science', 'geography', 'art'], answer: 2 },
      ],
      explanation: {
        fr: 'On compte en « maths », on court en « PE » (physical education) et on peint en « art ».',
        es: 'Se cuenta en «maths», se corre en «PE» (physical education) y se pinta en «art».',
      },
    },
    {
      id: 'quiz-third-person',
      kind: 'cloze',
      prompt: {
        fr: 'Choisis la bonne forme du verbe.',
        es: 'Elige la forma correcta del verbo.',
      },
      text: 'Zara {1} in the canteen. Maya and Zara {2} to school. Maya {3} art on Thursday.',
      gaps: [
        { id: '1', options: ['eat', 'eats'], answer: 1 },
        { id: '2', options: ['walk', 'walks'], answer: 0 },
        { id: '3', options: ['have', 'has'], answer: 1 },
      ],
      explanation: {
        fr: 'Une seule personne : eats, has. Deux personnes, « Maya and Zara » : walk, sans -s.',
        es: 'Una sola persona: eats, has. Dos personas, «Maya and Zara»: walk, sin -s.',
      },
    },
    {
      id: 'quiz-negative',
      kind: 'choice',
      prompt: {
        fr: "Hugo ne porte pas d'uniforme. Complète : « Hugo … a uniform. »",
        es: 'Hugo no lleva uniforme. Completa: «Hugo … a uniform.»',
      },
      options: [
        { id: 'a', text: "doesn't wear" },
        { id: 'b', text: "doesn't wears" },
        { id: 'c', text: "don't wear" },
        { id: 'd', text: "isn't wear" },
      ],
      answer: 'a',
      explanation: {
        fr: "Hugo est une seule personne : l'aide est does. Après « doesn't », le verbe n'a pas de -s : « Hugo doesn't wear a uniform. »",
        es: "Hugo es una sola persona: la ayuda es does. Después de «doesn't», el verbo no lleva -s: «Hugo doesn't wear a uniform.»",
      },
    },
    {
      id: 'quiz-question',
      kind: 'order',
      layout: 'ligne',
      prompt: {
        fr: "Remets les mots dans l'ordre pour poser une question.",
        es: 'Ordena las palabras para hacer una pregunta.',
      },
      items: [
        { id: 'a', text: 'Do' },
        { id: 'b', text: 'you' },
        { id: 'c', text: 'like' },
        { id: 'd', text: 'science' },
        { id: 'e', text: '?' },
      ],
      explanation: {
        fr: "« Do you like science? » L'aide do ouvre la question, puis viennent le sujet et le verbe.",
        es: '«Do you like science?» La ayuda do abre la pregunta, y luego van el sujeto y el verbo.',
      },
    },
    {
      id: 'quiz-adverb',
      kind: 'choice',
      prompt: {
        fr: 'Quelle phrase est correcte ?',
        es: '¿Qué frase es correcta?',
      },
      options: [
        { id: 'a', text: 'Maya usually walks to school.' },
        { id: 'b', text: 'Maya walks usually to school.' },
        { id: 'c', text: 'Usually walks Maya to school.' },
        { id: 'd', text: 'Maya usually walk to school.' },
      ],
      answer: 'a',
      explanation: {
        fr: "L'adverbe de fréquence se place devant le verbe, et le verbe garde son -s avec Maya : « Maya usually walks to school. »",
        es: 'El adverbio de frecuencia va delante del verbo, y el verbo conserva su -s con Maya: «Maya usually walks to school.»',
      },
    },
    {
      id: 'quiz-culture',
      kind: 'truefalse',
      prompt: {
        fr: 'En Angleterre, la plupart des élèves de Year 7 portent un uniforme.',
        es: 'En Inglaterra, la mayoría de los alumnos de Year 7 lleva uniforme.',
      },
      answer: true,
      explanation: {
        fr: "Vrai. La plupart des écoles secondaires anglaises ont un uniforme. Dans un collège français, il n'y en a le plus souvent pas.",
        es: 'Verdadero. La mayoría de las escuelas secundarias inglesas tiene uniforme. En un collège francés casi nunca hay.',
      },
    },
  ],
  flashcards: [
    {
      id: 'half-past',
      front: {
        fr: 'Comment dit-on 9 h 30 en anglais ?',
        es: '¿Cómo se dice 9:30 en inglés?',
      },
      back: 'half past nine',
    },
    {
      id: 'quarter-to',
      front: {
        fr: 'Comment dit-on 9 h 45 en anglais ?',
        es: '¿Cómo se dice 9:45 en inglés?',
      },
      back: 'quarter to ten',
    },
    {
      id: 'third-person-s',
      front: {
        fr: 'Quand le verbe prend-il un -s au présent simple ?',
        es: '¿Cuándo lleva -s el verbo en presente simple?',
      },
      back: {
        fr: 'Avec he, she, it ou un nom au singulier : She walks to school.',
        es: 'Con he, she, it o un sustantivo en singular: She walks to school.',
      },
    },
    {
      id: 'negative',
      front: {
        fr: 'Mets à la forme négative : « She likes maths. »',
        es: 'Pon en forma negativa: «She likes maths.»',
      },
      back: "She doesn't like maths.",
    },
    {
      id: 'question',
      front: {
        fr: 'Transforme en question : « You like art. »',
        es: 'Transforma en pregunta: «You like art.»',
      },
      back: "Do you like art? Yes, I do. / No, I don't.",
    },
    {
      id: 'adverb-place',
      front: {
        fr: 'Où se place always dans la phrase ?',
        es: '¿Dónde va always en la frase?',
      },
      back: {
        fr: "Devant le verbe : I always walk. Après be : I'm always early.",
        es: "Delante del verbo: I always walk. Después de be: I'm always early.",
      },
    },
    {
      id: 'on-at',
      front: {
        fr: 'on ou at : devant un jour ? devant une heure ?',
        es: 'on o at: ¿delante de un día? ¿delante de una hora?',
      },
      back: "on Monday, at nine o'clock",
    },
    {
      id: 'school-words',
      front: {
        fr: 'Que veulent dire timetable, subject et break ?',
        es: '¿Qué significan timetable, subject y break?',
      },
      back: {
        fr: 'emploi du temps, matière, récréation',
        es: 'horario, materia, recreo',
      },
    },
  ],
}
