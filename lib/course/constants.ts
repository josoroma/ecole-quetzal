import {
  Analytics01Icon,
  Book02Icon,
  Brain02Icon,
  Calculator01Icon,
  Calendar03Icon,
  Compass01Icon,
  Globe02Icon,
  Home01Icon,
  LanguageSquareIcon,
  MicroscopeIcon,
  Mortarboard01Icon,
  PencilEdit02Icon,
  QuillWrite01Icon,
  RepeatIcon,
  Target02Icon,
  TestTube01Icon,
  Timer02Icon,
  UserGroupIcon,
  VolumeHighIcon,
} from '@hugeicons/core-free-icons'

import type {
  Level,
  LevelId,
  NavGroup,
  Subject,
  SubjectId,
  SubjectStyle,
} from '@/lib/course/types'
import type { L10n } from '@/lib/i18n/types'

export const COURSE_TITLE = 'Quetzal'

export const COURSE_TAGLINE: L10n = {
  fr: 'Le CM2 et la 6e à la maison, en français et en espagnol',
  es: 'CM2 y 6e en casa, en francés y en español',
}

export const COURSE_DESCRIPTION: L10n = {
  fr: 'Un cours gratuit et interactif qui suit les programmes français du CM2 et de la 6e : leçons animées, laboratoires, expériences, dictées, évaluations et suivi des progrès, pour les enfants qui étudient à la maison, partout dans le monde.',
  es: 'Un curso gratuito e interactivo que sigue los programas franceses de CM2 y 6e: lecciones animadas, laboratorios, experimentos, dictados, evaluaciones y seguimiento del progreso, para niños que estudian en casa en cualquier lugar del mundo.',
}

/** The day the official programmes cited in the course were last checked (ISO). */
export const COURSE_REVIEWED = '2026-12-12'

export const REPOSITORY_URL = 'https://github.com/josoroma/ecole-quetzal'

export const LEVEL_IDS: LevelId[] = ['cm2', '6e']

export const LEVELS: Record<LevelId, Level> = {
  cm2: {
    id: 'cm2',
    label: 'CM2',
    title: { fr: 'Cours moyen 2e année', es: 'Curso medio, 2.º año' },
    age: { fr: '10–11 ans', es: '10–11 años' },
    summary: {
      fr: 'La dernière année de l’école élémentaire. On consolide les nombres, la langue et les méthodes de travail avant le collège.',
      es: 'El último año de la primaria francesa. Se afianzan los números, la lengua y los métodos de trabajo antes del colegio.',
    },
  },
  '6e': {
    id: '6e',
    label: '6e',
    title: { fr: 'Sixième', es: 'Sixième (primer año de colegio)' },
    age: { fr: '11–12 ans', es: '11–12 años' },
    summary: {
      fr: 'La première année du collège. Mêmes matières, plusieurs professeurs, et plus d’autonomie.',
      es: 'El primer año del colegio francés. Las mismas materias, varios profesores y más autonomía.',
    },
  },
}

export const SUBJECT_IDS: SubjectId[] = [
  'mathematiques',
  'francais',
  'histoire-geo',
  'sciences',
  'anglais',
  'methodologie',
]

export const SUBJECTS: Record<SubjectId, Subject> = {
  mathematiques: {
    id: 'mathematiques',
    title: { fr: 'Mathématiques', es: 'Matemáticas' },
    short: { fr: 'Maths', es: 'Mate' },
    summary: {
      fr: 'Nombres, calcul, grandeurs, géométrie et problèmes.',
      es: 'Números, cálculo, magnitudes, geometría y problemas.',
    },
    icon: Calculator01Icon,
  },
  francais: {
    id: 'francais',
    title: { fr: 'Français', es: 'Francés' },
    short: { fr: 'Français', es: 'Francés' },
    summary: {
      fr: 'Grammaire, conjugaison, orthographe, vocabulaire, lecture et écriture.',
      es: 'Gramática, conjugación, ortografía, vocabulario, lectura y escritura.',
    },
    icon: Book02Icon,
  },
  'histoire-geo': {
    id: 'histoire-geo',
    title: {
      fr: 'Histoire, géographie et EMC',
      es: 'Historia, geografía y educación cívica',
    },
    short: { fr: 'Histoire-géo', es: 'Historia-geo' },
    summary: {
      fr: 'Le passé, les territoires et la vie en République.',
      es: 'El pasado, los territorios y la vida en la República.',
    },
    icon: Globe02Icon,
  },
  sciences: {
    id: 'sciences',
    title: { fr: 'Sciences et technologie', es: 'Ciencias y tecnología' },
    short: { fr: 'Sciences', es: 'Ciencias' },
    summary: {
      fr: 'La matière, l’énergie, le vivant, la Terre et les objets techniques.',
      es: 'La materia, la energía, los seres vivos, la Tierra y los objetos técnicos.',
    },
    icon: MicroscopeIcon,
  },
  anglais: {
    id: 'anglais',
    title: { fr: 'Anglais', es: 'Inglés' },
    short: { fr: 'Anglais', es: 'Inglés' },
    summary: {
      fr: 'Comprendre, parler et écrire en anglais au quotidien.',
      es: 'Comprender, hablar y escribir en inglés en la vida diaria.',
    },
    icon: LanguageSquareIcon,
  },
  methodologie: {
    id: 'methodologie',
    title: { fr: 'Apprendre à apprendre', es: 'Aprender a aprender' },
    short: { fr: 'Méthode', es: 'Método' },
    summary: {
      fr: 'S’organiser, mémoriser et se préparer au collège.',
      es: 'Organizarse, memorizar y prepararse para el colegio.',
    },
    icon: Compass01Icon,
  },
}

export const SUBJECT_STYLES: Record<SubjectId, SubjectStyle> = {
  mathematiques: {
    text: 'text-maths',
    bg: 'bg-maths',
    soft: 'bg-maths/10',
    border: 'border-maths/30',
    fill: 'fill-maths',
    stroke: 'stroke-maths',
    ring: 'ring-maths/30',
  },
  francais: {
    text: 'text-francais',
    bg: 'bg-francais',
    soft: 'bg-francais/10',
    border: 'border-francais/30',
    fill: 'fill-francais',
    stroke: 'stroke-francais',
    ring: 'ring-francais/30',
  },
  'histoire-geo': {
    text: 'text-histoire',
    bg: 'bg-histoire',
    soft: 'bg-histoire/10',
    border: 'border-histoire/30',
    fill: 'fill-histoire',
    stroke: 'stroke-histoire',
    ring: 'ring-histoire/30',
  },
  sciences: {
    text: 'text-sciences',
    bg: 'bg-sciences',
    soft: 'bg-sciences/10',
    border: 'border-sciences/30',
    fill: 'fill-sciences',
    stroke: 'stroke-sciences',
    ring: 'ring-sciences/30',
  },
  anglais: {
    text: 'text-anglais',
    bg: 'bg-anglais',
    soft: 'bg-anglais/10',
    border: 'border-anglais/30',
    fill: 'fill-anglais',
    stroke: 'stroke-anglais',
    ring: 'ring-anglais/30',
  },
  methodologie: {
    text: 'text-methodo',
    bg: 'bg-methodo',
    soft: 'bg-methodo/10',
    border: 'border-methodo/30',
    fill: 'fill-methodo',
    stroke: 'stroke-methodo',
    ring: 'ring-methodo/30',
  },
}

/** The sidebar. Paths are French; the Spanish edition prefixes them with /es. */
export const NAV_GROUPS: NavGroup[] = [
  {
    id: 'apprendre',
    title: { fr: 'Apprendre', es: 'Aprender' },
    items: [
      {
        id: 'accueil',
        path: '/',
        title: { fr: 'Accueil', es: 'Inicio' },
        icon: Home01Icon,
      },
      {
        id: 'cm2',
        path: '/cm2',
        title: { fr: 'CM2', es: 'CM2' },
        icon: Book02Icon,
      },
      {
        id: '6e',
        path: '/6e',
        title: { fr: '6e', es: '6e' },
        icon: Mortarboard01Icon,
      },
    ],
  },
  {
    id: 'entrainer',
    title: { fr: 'S’entraîner', es: 'Practicar' },
    items: [
      {
        id: 'calcul-mental',
        path: '/calcul-mental',
        title: { fr: 'Calcul mental', es: 'Cálculo mental' },
        icon: Timer02Icon,
      },
      {
        id: 'dictees',
        path: '/dictees',
        title: { fr: 'Dictées', es: 'Dictados' },
        icon: VolumeHighIcon,
      },
      {
        id: 'redactions',
        path: '/redactions',
        title: { fr: 'Atelier d’écriture', es: 'Taller de escritura' },
        icon: QuillWrite01Icon,
      },
      {
        id: 'experiences',
        path: '/experiences',
        title: { fr: 'Expériences', es: 'Experimentos' },
        icon: TestTube01Icon,
      },
      {
        id: 'laboratoire',
        path: '/laboratoire',
        title: { fr: 'Le labo', es: 'El laboratorio' },
        icon: Brain02Icon,
      },
      {
        id: 'evaluations',
        path: '/evaluations',
        title: { fr: 'Évaluations', es: 'Evaluaciones' },
        icon: Target02Icon,
      },
      {
        id: 'revisions',
        path: '/revisions',
        title: { fr: 'Révisions', es: 'Repasos' },
        icon: RepeatIcon,
      },
    ],
  },
  {
    id: 'suivi',
    title: { fr: 'Mon suivi', es: 'Mi seguimiento' },
    items: [
      {
        id: 'plan',
        path: '/plan',
        title: { fr: 'Mon plan de travail', es: 'Mi plan de trabajo' },
        icon: Calendar03Icon,
      },
      {
        id: 'progres',
        path: '/progres',
        title: { fr: 'Mes progrès', es: 'Mi progreso' },
        icon: Analytics01Icon,
      },
    ],
  },
  {
    id: 'famille',
    title: { fr: 'Famille', es: 'Familia' },
    items: [
      {
        id: 'parents',
        path: '/parents',
        title: { fr: 'Espace parents', es: 'Espacio para padres' },
        icon: UserGroupIcon,
      },
      {
        id: 'sources',
        path: '/sources',
        title: { fr: 'Sources officielles', es: 'Fuentes oficiales' },
        icon: PencilEdit02Icon,
      },
    ],
  },
]

/** Lets the section rail mark the section on screen. */
export const SECTION_OBSERVER_MARGIN = '-20% 0px -65% 0px'

/** One line under each tool on the home page, by navigation id. */
export const TOOL_NOTES: Record<string, L10n> = {
  'calcul-mental': {
    fr: 'Une minute de calcul chaque jour : tables, compléments, doubles, décimaux.',
    es: 'Un minuto de cálculo cada día: tablas, complementos, dobles, decimales.',
  },
  dictees: {
    fr: 'L’ordinateur dicte, tu écris, puis tu corriges tes erreurs une par une.',
    es: 'El computador dicta, tú escribes y luego corriges tus errores uno por uno.',
  },
  redactions: {
    fr: 'Des sujets, un plan pour démarrer et une grille pour te relire.',
    es: 'Temas, un plan para empezar y una lista para revisar tu texto.',
  },
  experiences: {
    fr: 'Des expériences à faire à la maison avec ce qu’il y a dans la cuisine.',
    es: 'Experimentos para hacer en casa con lo que hay en la cocina.',
  },
  laboratoire: {
    fr: 'Tous les laboratoires du cours, à manipuler librement.',
    es: 'Todos los laboratorios del curso, para manipular libremente.',
  },
  evaluations: {
    fr: 'Des contrôles notés sur 20, comme au collège, à refaire autant que tu veux.',
    es: 'Pruebas con nota sobre 20, como en el colegio, que puedes repetir cuando quieras.',
  },
  revisions: {
    fr: 'Les cartes des leçons déjà vues reviennent juste avant que tu les oublies.',
    es: 'Las tarjetas de las lecciones ya vistas vuelven justo antes de que las olvides.',
  },
  plan: {
    fr: 'Les 36 semaines de l’année, avec ce qu’il y a à faire cette semaine.',
    es: 'Las 36 semanas del año, con lo que toca hacer esta semana.',
  },
  progres: {
    fr: 'Tes étoiles par matière, tes jours de travail et la sauvegarde.',
    es: 'Tus estrellas por materia, tus días de trabajo y la copia de seguridad.',
  },
  parents: {
    fr: 'Le guide des adultes : organiser l’année, accompagner sans faire à la place, préparer la 6e.',
    es: 'La guía de los adultos: organizar el año, acompañar sin hacer el trabajo, preparar el paso a 6e.',
  },
  sources: {
    fr: 'Les programmes officiels et les études sur lesquels le cours s’appuie.',
    es: 'Los programas oficiales y los estudios en los que se apoya el curso.',
  },
}
