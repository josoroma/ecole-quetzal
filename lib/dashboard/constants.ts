import {
  QuillWrite01Icon,
  TestTube01Icon,
  Timer02Icon,
  VolumeHighIcon,
} from '@hugeicons/core-free-icons'
import type { IconSvgElement } from '@hugeicons/react'

import type {
  BackupState,
  NextLookKind,
  NoticeTone,
  ProfilePanel,
  ToolCardId,
} from '@/lib/dashboard/types'
import type { L10n, Locale } from '@/lib/i18n/types'
import type { Profile } from '@/lib/progress/schema'

/** As many pupils as `VaultSchema` lets one device keep. */
export const PROFILE_LIMIT = 8

/** The longest name `ProfileSchema` accepts. */
export const NAME_MAX = 24

/** A backup is a few hundred kilobytes at most; anything far larger is not one. */
export const BACKUP_MAX_BYTES = 5_000_000

export const BACKUP_FILE_PREFIX = 'quetzal-sauvegarde'

export const GRID_WEEKS = 5

/** Geometry of the activity grid, in SVG units. */
export const GRID_CELL = 36
export const GRID_GAP = 6
export const GRID_TOP = 22

/** Answers in a day from which a square gets one shade stronger. */
export const ACTIVITY_STEPS = [1, 10, 25, 50]

/** Fill of a square by level, from nothing to a very full day. */
export const ACTIVITY_FILL = [
  'fill-muted',
  'fill-primary/25',
  'fill-primary/50',
  'fill-primary/75',
  'fill-primary',
]

/** How many marks the line chart and the adult's lists show. */
export const MARKS_SHOWN = 8

/** Geometry of the marks chart, in SVG units. */
export const CHART_WIDTH = 320
export const CHART_HEIGHT = 218
export const CHART_LEFT = 34
export const CHART_RIGHT = 14
export const CHART_TOP = 34
export const CHART_BOTTOM = 46
export const CHART_INSET = 18
export const CHART_TICKS = [0, 5, 10, 15, 20]

export const PANEL_IDLE: ProfilePanel = { kind: 'idle' }

export const BACKUP_IDLE: BackupState = {
  step: 'idle',
  file: '',
  incoming: null,
}

export const NOTICE_STYLES: Record<NoticeTone, string> = {
  done: 'border-good/30 bg-good/10',
  problem: 'border-warn/40 bg-warn/10',
}

export const CHOICE_CLASS =
  'inline-flex min-h-10 items-center justify-center rounded-full border px-4 text-sm font-medium'

export const ACTION_CLASS =
  'min-h-10 rounded-full border px-4 text-sm font-medium hover:bg-muted'

/** Anchors of the page, in reading order. */
export const DASHBOARD_ANCHORS: { id: string; label: L10n }[] = [
  { id: 'eleve', label: { fr: 'Mes progrès', es: 'Mi progreso' } },
  {
    id: 'adulte',
    label: { fr: 'Pour l’adulte', es: 'Para el adulto' },
  },
  { id: 'eleves', label: { fr: 'Les élèves', es: 'Los alumnos' } },
  {
    id: 'sauvegarde',
    label: { fr: 'La sauvegarde', es: 'La copia de seguridad' },
  },
]

/** Singular and plural of the words counted on the page. */
export const DASHBOARD_WORDS = {
  day: { fr: ['jour', 'jours'], es: ['día', 'días'] },
  workDay: {
    fr: ['jour de travail', 'jours de travail'],
    es: ['día de trabajo', 'días de trabajo'],
  },
  question: {
    fr: ['question', 'questions'],
    es: ['pregunta', 'preguntas'],
  },
  answer: { fr: ['réponse', 'réponses'], es: ['respuesta', 'respuestas'] },
  right: { fr: ['juste', 'justes'], es: ['correcta', 'correctas'] },
  rightAnswer: {
    fr: ['réponse juste', 'réponses justes'],
    es: ['respuesta correcta', 'respuestas correctas'],
  },
  lesson: { fr: ['leçon', 'leçons'], es: ['lección', 'lecciones'] },
  star: { fr: ['étoile', 'étoiles'], es: ['estrella', 'estrellas'] },
  round: { fr: ['partie', 'parties'], es: ['partida', 'partidas'] },
  time: { fr: ['fois', 'fois'], es: ['vez', 'veces'] },
  dictation: {
    fr: ['dictée faite', 'dictées faites'],
    es: ['dictado hecho', 'dictados hechos'],
  },
  draft: {
    fr: ['texte commencé', 'textes commencés'],
    es: ['texto empezado', 'textos empezados'],
  },
  word: { fr: ['mot', 'mots'], es: ['palabra', 'palabras'] },
  experimentDone: {
    fr: ['expérience terminée', 'expériences terminées'],
    es: ['experimento terminado', 'experimentos terminados'],
  },
  experimentOpen: {
    fr: ['expérience en cours', 'expériences en cours'],
    es: ['experimento en curso', 'experimentos en curso'],
  },
  pupil: { fr: ['élève', 'élèves'], es: ['alumno', 'alumnos'] },
} satisfies Record<string, Record<Locale, [string, string]>>

/** The families of mental arithmetic, by the key their record is kept under. */
export const MENTAL_LABELS: Record<string, L10n> = {
  tables: { fr: 'Tables de multiplication', es: 'Tablas de multiplicar' },
  complements: { fr: 'Compléments', es: 'Complementos' },
  'doubles-moities': { fr: 'Doubles et moitiés', es: 'Dobles y mitades' },
  'fois-10-100-1000': {
    fr: 'Multiplier par 10, 100, 1 000',
    es: 'Multiplicar por 10, 100, 1 000',
  },
  additions: { fr: 'Additions', es: 'Sumas' },
  soustractions: { fr: 'Soustractions', es: 'Restas' },
  decimaux: { fr: 'Nombres décimaux', es: 'Números decimales' },
  fractions: { fr: 'Fractions', es: 'Fracciones' },
  pourcentages: { fr: 'Pourcentages', es: 'Porcentajes' },
}

/** The four practice tools the page reports on, with their first step. */
export const TOOL_CARDS: {
  id: ToolCardId
  path: string
  icon: IconSvgElement
  title: L10n
  empty: L10n
  link: L10n
}[] = [
  {
    id: 'mental',
    path: '/calcul-mental',
    icon: Timer02Icon,
    title: { fr: 'Calcul mental', es: 'Cálculo mental' },
    empty: {
      fr: 'Pas encore de record. Une partie dure une minute.',
      es: 'Todavía no hay récord. Una partida dura un minuto.',
    },
    link: { fr: 'Faire une partie', es: 'Hacer una partida' },
  },
  {
    id: 'dictations',
    path: '/dictees',
    icon: VolumeHighIcon,
    title: { fr: 'Dictées', es: 'Dictados' },
    empty: {
      fr: 'Pas encore de dictée. L’ordinateur dicte, tu écris, puis tu corriges.',
      es: 'Todavía no hay dictados. La computadora dicta, tú escribes y luego corriges.',
    },
    link: { fr: 'Faire une dictée', es: 'Hacer un dictado' },
  },
  {
    id: 'writings',
    path: '/redactions',
    icon: QuillWrite01Icon,
    title: { fr: 'Atelier d’écriture', es: 'Taller de escritura' },
    empty: {
      fr: 'Pas encore de texte. Choisis un sujet et écris tes premières phrases.',
      es: 'Todavía no hay textos. Elige un tema y escribe tus primeras frases.',
    },
    link: { fr: 'Choisir un sujet', es: 'Elegir un tema' },
  },
  {
    id: 'experiments',
    path: '/experiences',
    icon: TestTube01Icon,
    title: { fr: 'Expériences', es: 'Experimentos' },
    empty: {
      fr: 'Pas encore d’expérience. Choisis-en une à faire à la maison.',
      es: 'Todavía no hay experimentos. Elige uno para hacer en casa.',
    },
    link: { fr: 'Voir les expériences', es: 'Ver los experimentos' },
  },
]

/**
 * The four levels of the French periodic school report, matched to the stars
 * of a lesson: the report's wording first, then what it means in the course.
 */
export const SCALE_LEVELS: { stars: number; report: L10n; course: L10n }[] = [
  {
    stars: 0,
    report: { fr: 'Non atteints', es: 'No alcanzados' },
    course: { fr: 'pas commencées', es: 'sin empezar' },
  },
  {
    stars: 1,
    report: { fr: 'Partiellement atteints', es: 'Parcialmente alcanzados' },
    course: { fr: 'en cours', es: 'en curso' },
  },
  {
    stars: 2,
    report: { fr: 'Atteints', es: 'Alcanzados' },
    course: { fr: 'quiz réussi', es: 'quiz aprobado' },
  },
  {
    stars: 3,
    report: { fr: 'Dépassés', es: 'Superados' },
    course: { fr: 'maîtrisées', es: 'dominadas' },
  },
]

/** What the adult is told to do with the lesson picked for each subject. */
export const NEXT_ACTIONS: Record<NextLookKind, L10n> = {
  retry: { fr: 'à reprendre', es: 'para retomar' },
  start: { fr: 'à commencer', es: 'para empezar' },
  strengthen: { fr: 'à consolider', es: 'para afianzar' },
  none: { fr: 'tout est maîtrisé', es: 'todo está dominado' },
}

/** The two texts the adult's part relies on. Titles stay in their language. */
export const REPORT_SOURCES: { url: string; label: L10n }[] = [
  {
    url: 'https://eduscol.education.gouv.fr/sites/default/files/document/fichetechlsudirpe630051pdf-74706.pdf',
    label: {
      fr: 'Eduscol, fiche « Livret scolaire unique du CP à la 3e », septembre 2016',
      es: 'Eduscol, ficha «Livret scolaire unique du CP à la 3e», septiembre de 2016',
    },
  },
  {
    url: 'https://doi.org/10.1037/0033-2909.125.6.627',
    label: {
      fr: 'Deci, Koestner et Ryan (1999), Psychological Bulletin, 125(6), 627–668',
      es: 'Deci, Koestner y Ryan (1999), Psychological Bulletin, 125(6), 627–668',
    },
  },
]

export const AVATAR_NAMES: Record<Profile['avatar'], L10n> = {
  jade: { fr: 'Quetzal vert', es: 'Quetzal verde' },
  ruby: { fr: 'Quetzal rouge', es: 'Quetzal rojo' },
  sun: { fr: 'Quetzal jaune', es: 'Quetzal amarillo' },
  water: { fr: 'Quetzal bleu', es: 'Quetzal azul' },
  anglais: { fr: 'Quetzal violet', es: 'Quetzal violeta' },
}

/** Every sentence of the page. `{name}` and the like are filled in by `say()`. */
export const DASHBOARD_TEXT = {
  eyebrow: { fr: 'Mes progrès', es: 'Mi progreso' },
  title: {
    fr: 'Ce que tu as fait jusqu’ici',
    es: 'Lo que has hecho hasta ahora',
  },
  summary: {
    fr: 'Tes jours de travail, tes étoiles par matière et tes notes. Plus bas : une partie pour l’adulte qui t’accompagne, les élèves de cet appareil et la sauvegarde.',
    es: 'Tus días de trabajo, tus estrellas por materia y tus notas. Más abajo: una parte para el adulto que te acompaña, los alumnos de este dispositivo y la copia de seguridad.',
  },
  anchors: { fr: 'Sur cette page', es: 'En esta página' },
  loading: {
    fr: 'Lecture de ce qui est enregistré sur cet appareil…',
    es: 'Leyendo lo que está guardado en este dispositivo…',
  },

  greeting: { fr: 'Bonjour, {name}', es: 'Hola, {name}' },
  weekFull: {
    fr: 'Cette semaine, tu as travaillé {days} et répondu à {answers}, dont {right}.',
    es: 'Esta semana trabajaste {days} y respondiste {answers}, {right}.',
  },
  weekPlain: {
    fr: 'Cette semaine, tu as travaillé {days} et répondu à {answers}.',
    es: 'Esta semana trabajaste {days} y respondiste {answers}.',
  },
  weekLessons: {
    fr: 'Tu as avancé dans {lessons}.',
    es: 'Avanzaste en {lessons}.',
  },
  weekLessonsOnly: {
    fr: 'Cette semaine, tu as avancé dans {lessons}.',
    es: 'Esta semana avanzaste en {lessons}.',
  },
  weekEmpty: {
    fr: 'Tu n’as pas encore travaillé cette semaine. Ouvre une leçon ou fais une minute de calcul mental.',
    es: 'Todavía no has trabajado esta semana. Abre una lección o haz un minuto de cálculo mental.',
  },
  welcome: {
    fr: 'Cette page est encore vide, et c’est normal. Fais ta première leçon : tes jours de travail et tes étoiles s’afficheront ici.',
    es: 'Esta página todavía está vacía, y es normal. Haz tu primera lección: tus días de trabajo y tus estrellas aparecerán aquí.',
  },
  streakNone: {
    fr: 'Ta série de jours repart dès ta prochaine réponse.',
    es: 'Tu serie de días vuelve a empezar con tu próxima respuesta.',
  },
  nextLesson: { fr: 'Leçon suivante', es: 'Lección siguiente' },

  gridKind: { fr: 'Jours de travail', es: 'Días de trabajo' },
  gridTitle: {
    fr: 'Tes cinq dernières semaines',
    es: 'Tus últimas cinco semanas',
  },
  gridHelp: {
    fr: 'Un carré par jour. Plus sa couleur est forte, plus tu as répondu à des questions ce jour-là. Le carré entouré, c’est aujourd’hui.',
    es: 'Un cuadro por día. Cuanto más fuerte es su color, más preguntas respondiste ese día. El cuadro con borde es hoy.',
  },
  gridSummary: {
    fr: 'Sur ces cinq semaines : {days}, {answers}.',
    es: 'En estas cinco semanas: {days}, {answers}.',
  },
  gridEmpty: {
    fr: 'Tes jours de travail s’afficheront ici, un carré par jour. Réponds à une première question pour colorer le carré d’aujourd’hui.',
    es: 'Tus días de trabajo aparecerán aquí, un cuadro por día. Responde una primera pregunta para colorear el cuadro de hoy.',
  },
  gridCell: { fr: '{date} : {answers}', es: '{date}: {answers}' },
  gridToday: { fr: '{label} (aujourd’hui)', es: '{label} (hoy)' },
  gridLess: { fr: 'Moins', es: 'Menos' },
  gridMore: { fr: 'Plus', es: 'Más' },
  gridTable: {
    fr: 'Voir les jours en chiffres',
    es: 'Ver los días en números',
  },
  colDay: { fr: 'Jour', es: 'Día' },
  colAnswers: { fr: 'Réponses', es: 'Respuestas' },
  colRight: { fr: 'Justes', es: 'Correctas' },

  subjectsTitle: {
    fr: 'Tes matières en {level}',
    es: 'Tus materias de {level}',
  },
  subjectsHelp: {
    fr: 'La barre montre les leçons terminées. Chaque leçon peut donner jusqu’à trois étoiles.',
    es: 'La barra muestra las lecciones terminadas. Cada lección puede dar hasta tres estrellas.',
  },
  subjectsEmpty: {
    fr: 'Les leçons de ce niveau arrivent bientôt.',
    es: 'Las lecciones de este nivel llegarán pronto.',
  },
  starsOf: { fr: '{earned} sur {max}', es: '{earned} de {max}' },

  marksKind: { fr: 'Évaluations', es: 'Evaluaciones' },
  marksTitle: {
    fr: 'Tes dernières notes sur 20',
    es: 'Tus últimas notas sobre 20',
  },
  marksAxisY: { fr: 'Note sur 20', es: 'Nota sobre 20' },
  marksAxisX: { fr: 'Jour de l’évaluation', es: 'Día de la evaluación' },
  marksLabel: {
    fr: 'Notes sur 20, de la plus ancienne à la plus récente : {list}.',
    es: 'Notas sobre 20, de la más antigua a la más reciente: {list}.',
  },
  marksCaption: {
    fr: 'Dernière note : {last}. Ta meilleure note : {best}.',
    es: 'Última nota: {last}. Tu mejor nota: {best}.',
  },
  marksEmpty: {
    fr: 'Tu n’as pas encore fait d’évaluation. Choisis-en une quand une matière est bien avancée : ta première note s’affichera ici.',
    es: 'Todavía no has hecho ninguna evaluación. Elige una cuando una materia esté bien avanzada: tu primera nota aparecerá aquí.',
  },
  marksLink: { fr: 'Voir les évaluations', es: 'Ver las evaluaciones' },
  marksTable: {
    fr: 'Voir les notes en tableau',
    es: 'Ver las notas en una tabla',
  },
  colDate: { fr: 'Date', es: 'Fecha' },
  colMark: { fr: 'Note', es: 'Nota' },

  toolsTitle: {
    fr: 'Calcul mental, dictées, textes et expériences',
    es: 'Cálculo mental, dictados, textos y experimentos',
  },
  mentalRecord: {
    fr: '{skill} : record de {best} en une minute, {rounds}.',
    es: '{skill}: récord de {best} en un minuto, {rounds}.',
  },
  dictationSummary: {
    fr: '{count}. Dernière note : {last}. Meilleure note : {best}.',
    es: '{count}. Última nota: {last}. Mejor nota: {best}.',
  },
  markLine: { fr: '{date} : {mark}', es: '{date}: {mark}' },
  writingSummary: {
    fr: '{drafts}, {words} en tout.',
    es: '{drafts}, {words} en total.',
  },

  adultEyebrow: {
    fr: 'Pour l’adulte qui accompagne',
    es: 'Para el adulto que acompaña',
  },
  adultTitle: { fr: 'Où en est {name}', es: 'Cómo va {name}' },
  adultIntro: {
    fr: 'Cette partie s’adresse à vous. Elle range les leçons de {level} selon les quatre niveaux du bilan périodique de l’école française : objectifs « non atteints », « partiellement atteints », « atteints » et « dépassés ».',
    es: 'Esta parte es para usted. Ordena las lecciones de {level} según los cuatro niveles del boletín periódico de la escuela francesa: objetivos *non atteints* (no alcanzados), *partiellement atteints* (parcialmente alcanzados), *atteints* (alcanzados) y *dépassés* (superados).',
  },
  adultCaveat: {
    fr: 'Ce rangement vient seulement des quiz du cours : une étoile quand la leçon est commencée, deux quand le quiz atteint {pass} de réponses justes, trois à partir de {mastery}. Quetzal ne délivre pas de bulletin officiel. Une leçon pas encore ouverte compte dans « non atteints », ce qui est normal en cours d’année.',
    es: 'Este orden sale solo de los quiz del curso: una estrella cuando la lección está empezada, dos cuando el quiz llega a {pass} de respuestas correctas, tres a partir de {mastery}. Quetzal no entrega un boletín oficial. Una lección que todavía no se ha abierto cuenta en «no alcanzados», algo normal durante el año.',
  },
  scaleCaption: {
    fr: 'Nombre de leçons de {level} à chaque niveau',
    es: 'Número de lecciones de {level} en cada nivel',
  },
  nextTitle: { fr: 'À regarder ensuite', es: 'Qué mirar después' },
  nextTried: {
    fr: 'Quiz essayé {tries}, meilleur résultat : {best}.',
    es: 'Quiz intentado {tries}, mejor resultado: {best}.',
  },
  nextStarted: {
    fr: 'Leçon commencée, quiz pas encore fait.',
    es: 'Lección empezada, quiz todavía sin hacer.',
  },
  nextPassed: {
    fr: 'Quiz réussi à {best}, leçon pas encore maîtrisée.',
    es: 'Quiz aprobado con {best}, lección todavía sin dominar.',
  },
  nextTip: {
    fr: 'Pour une leçon à reprendre, demandez à l’enfant de vous l’expliquer avec ses mots avant de refaire le quiz.',
    es: 'Para una lección que hay que retomar, pídale al niño que se la explique con sus palabras antes de repetir el quiz.',
  },
  factsFull: {
    fr: 'Sur les cinq dernières semaines : {days}, {answers}, {share} de réponses justes.',
    es: 'En las últimas cinco semanas: {days}, {answers}, {share} de respuestas correctas.',
  },
  factsEmpty: {
    fr: 'Aucune réponse enregistrée sur les cinq dernières semaines.',
    es: 'No hay respuestas registradas en las últimas cinco semanas.',
  },
  adultMarks: { fr: 'Notes sur 20', es: 'Notas sobre 20' },
  adultNoMarks: {
    fr: 'Pas encore de note d’évaluation ni de dictée.',
    es: 'Todavía no hay notas de evaluación ni de dictado.',
  },
  adultWhy: {
    fr: 'Cette page compare l’élève à lui-même, sans classement ni récompense. Une méta-analyse de 128 études (Deci, Koestner et Ryan, 1999) conclut que les récompenses matérielles promises font baisser ensuite l’envie de refaire l’activité de soi-même, plus nettement chez les enfants que chez les étudiants.',
    es: 'Esta página compara al alumno consigo mismo, sin clasificación ni premios. Un metaanálisis de 128 estudios (Deci, Koestner y Ryan, 1999) concluye que los premios materiales prometidos reducen después las ganas de repetir la actividad por cuenta propia, de forma más marcada en los niños que en los estudiantes universitarios.',
  },
  print: { fr: 'Imprimer cette partie', es: 'Imprimir esta parte' },
  adultSources: { fr: 'Sources de cette partie', es: 'Fuentes de esta parte' },

  profilesTitle: {
    fr: 'Les élèves de cet appareil',
    es: 'Los alumnos de este dispositivo',
  },
  profilesIntro: {
    fr: 'Jusqu’à {max} élèves peuvent travailler sur cet appareil, chacun avec ses leçons et ses notes. Les prénoms restent ici : rien n’est envoyé sur Internet. Écrivez un prénom ou un surnom, jamais un nom de famille.',
    es: 'Hasta {max} alumnos pueden trabajar en este dispositivo, cada uno con sus lecciones y sus notas. Los nombres se quedan aquí: nada se envía por Internet. Escriba un nombre de pila o un apodo, nunca un apellido.',
  },
  profileActive: { fr: 'Profil actif', es: 'Perfil activo' },
  profileSwitch: { fr: 'Choisir', es: 'Elegir' },
  profileSwitchName: { fr: 'Choisir {name}', es: 'Elegir a {name}' },
  profileEdit: { fr: 'Modifier', es: 'Modificar' },
  profileEditName: { fr: 'Modifier {name}', es: 'Modificar a {name}' },
  profileRemove: { fr: 'Supprimer', es: 'Eliminar' },
  profileRemoveName: { fr: 'Supprimer {name}', es: 'Eliminar a {name}' },
  profileRemoveAsk: {
    fr: 'Supprimer {name} de cet appareil ? Ses leçons, ses notes et ses textes seront effacés pour de bon. Téléchargez d’abord une sauvegarde si vous voulez pouvoir revenir en arrière.',
    es: '¿Eliminar a {name} de este dispositivo? Sus lecciones, sus notas y sus textos se borrarán para siempre. Descargue antes una copia de seguridad si quiere poder volver atrás.',
  },
  profileRemoveYes: {
    fr: 'Oui, supprimer {name}',
    es: 'Sí, eliminar a {name}',
  },
  profileLast: {
    fr: 'Le dernier élève ne peut pas être supprimé. Pour repartir de zéro, utilisez « Tout recommencer » plus bas.',
    es: 'El último alumno no se puede eliminar. Para empezar de cero, use «Empezar de nuevo» más abajo.',
  },
  profileAdd: { fr: 'Ajouter un élève', es: 'Añadir un alumno' },
  profileFull: {
    fr: 'Les {max} places sont prises. Supprimez un élève pour en ajouter un autre.',
    es: 'Los {max} lugares están ocupados. Elimine un alumno para añadir otro.',
  },
  formAdd: { fr: 'Nouvel élève', es: 'Nuevo alumno' },
  formName: { fr: 'Prénom ou surnom', es: 'Nombre o apodo' },
  formNameHelp: {
    fr: '{max} caractères au plus. Pas de nom de famille.',
    es: 'Máximo {max} caracteres. Sin apellido.',
  },
  formAvatar: { fr: 'Couleur du quetzal', es: 'Color del quetzal' },
  formLevel: { fr: 'Niveau', es: 'Nivel' },
  formSave: { fr: 'Enregistrer', es: 'Guardar' },
  formCreate: { fr: 'Ajouter', es: 'Añadir' },
  cancel: { fr: 'Annuler', es: 'Cancelar' },

  backupTitle: { fr: 'La sauvegarde', es: 'La copia de seguridad' },
  backupWhy: {
    fr: 'Tout le travail des élèves est enregistré dans ce navigateur, sur cet appareil, et nulle part ailleurs. Si quelqu’un efface les données du navigateur, tout disparaît : téléchargez un fichier de sauvegarde de temps en temps et rangez-le en lieu sûr.',
    es: 'Todo el trabajo de los alumnos se guarda en este navegador, en este dispositivo, y en ningún otro lugar. Si alguien borra los datos del navegador, todo desaparece: descargue un archivo de copia de seguridad de vez en cuando y guárdelo en un lugar seguro.',
  },
  backupDownload: {
    fr: 'Télécharger la sauvegarde',
    es: 'Descargar la copia',
  },
  backupDownloaded: {
    fr: 'Fichier créé : {file}. Il contient {pupils}.',
    es: 'Archivo creado: {file}. Contiene {pupils}.',
  },
  backupRestore: {
    fr: 'Restaurer depuis un fichier',
    es: 'Restaurar desde un archivo',
  },
  backupRestoreHelp: {
    fr: 'Pour restaurer, choisissez un fichier « quetzal-sauvegarde » téléchargé depuis cette page. Rien ne change avant votre confirmation.',
    es: 'Para restaurar, elija un archivo «quetzal-sauvegarde» descargado desde esta página. Nada cambia antes de su confirmación.',
  },
  backupInvalid: {
    fr: 'Ce fichier n’est pas une sauvegarde Quetzal lisible. Rien n’a été modifié sur cet appareil.',
    es: 'Este archivo no es una copia de seguridad de Quetzal legible. No se cambió nada en este dispositivo.',
  },
  backupRestoreAsk: {
    fr: 'Le fichier contient {incoming} : {names}. Le restaurer remplace tout ce qui est sur cet appareil ({current} : {currentNames}).',
    es: 'El archivo contiene {incoming}: {names}. Restaurarlo reemplaza todo lo que hay en este dispositivo ({current}: {currentNames}).',
  },
  backupRestoreYes: {
    fr: 'Oui, remplacer les données',
    es: 'Sí, reemplazar los datos',
  },
  backupRestored: {
    fr: 'Sauvegarde restaurée : {pupils}.',
    es: 'Copia restaurada: {pupils}.',
  },
  resetTitle: {
    fr: 'Tout recommencer pour {name}',
    es: 'Empezar de nuevo para {name}',
  },
  resetHelp: {
    fr: 'Cette action efface les leçons, les notes, les textes et les jours de travail de {name}. Le profil reste et les autres élèves ne changent pas.',
    es: 'Esta acción borra las lecciones, las notas, los textos y los días de trabajo de {name}. El perfil se queda y los demás alumnos no cambian.',
  },
  reset: { fr: 'Tout recommencer', es: 'Empezar de nuevo' },
  resetAsk: {
    fr: 'Effacer tout le travail de {name} ? Seul un fichier de sauvegarde permet ensuite de le retrouver.',
    es: '¿Borrar todo el trabajo de {name}? Después, solo un archivo de copia de seguridad permite recuperarlo.',
  },
  resetYes: {
    fr: 'Oui, tout effacer pour {name}',
    es: 'Sí, borrar todo para {name}',
  },
  resetDone: {
    fr: 'Le travail de {name} est remis à zéro.',
    es: 'El trabajo de {name} volvió a cero.',
  },
} satisfies Record<string, L10n>
