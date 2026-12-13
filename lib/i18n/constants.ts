import type { L10n, Locale } from '@/lib/i18n/types'

export const LOCALES: Locale[] = ['fr', 'es']

export const DEFAULT_LOCALE: Locale = 'fr'

/** French keeps the root; every Spanish URL starts with /es. */
export const SPANISH_PREFIX = '/es'

export const HTML_LANG: Record<Locale, string> = { fr: 'fr', es: 'es' }

/** BCP 47 tags for speech synthesis and number formatting. */
export const SPEECH_LANG: Record<'fr' | 'es' | 'en', string> = {
  fr: 'fr-FR',
  es: 'es-MX',
  en: 'en-GB',
}

export const LANGUAGE_NAMES: Record<Locale, { short: string; name: string }> = {
  fr: { short: 'FR', name: 'Français' },
  es: { short: 'ES', name: 'Español' },
}

/** The fixed words of the shared kit: navigation, lesson frame, exercises. */
export const UI = {
  skipToContent: { fr: 'Aller au contenu', es: 'Ir al contenido' },
  openMenu: { fr: 'Ouvrir le menu', es: 'Abrir el menú' },
  menuTitle: { fr: 'Menu', es: 'Menú' },
  menuDescription: {
    fr: 'Toutes les matières et les activités.',
    es: 'Todas las materias y actividades.',
  },
  mainNav: { fr: 'Navigation principale', es: 'Navegación principal' },
  switchTheme: {
    fr: 'Passer du thème clair au thème sombre',
    es: 'Cambiar entre tema claro y oscuro',
  },
  language: { fr: 'Langue', es: 'Idioma' },
  home: { fr: 'Accueil', es: 'Inicio' },
  learn: { fr: 'Apprendre', es: 'Aprender' },
  practise: { fr: "S'entraîner", es: 'Practicar' },
  follow: { fr: 'Mon suivi', es: 'Mi seguimiento' },
  family: { fr: 'Famille', es: 'Familia' },
  lesson: { fr: 'Leçon', es: 'Lección' },
  lessons: { fr: 'leçons', es: 'lecciones' },
  lessonOne: { fr: 'leçon', es: 'lección' },
  chapter: { fr: 'Chapitre', es: 'Capítulo' },
  minutes: { fr: 'min', es: 'min' },
  previous: { fr: 'Précédente', es: 'Anterior' },
  next: { fr: 'Suivante', es: 'Siguiente' },
  pager: {
    fr: 'Leçon précédente et suivante',
    es: 'Lección anterior y siguiente',
  },
  onThisPage: { fr: 'Dans cette leçon', es: 'En esta lección' },
  objectives: { fr: 'À la fin, tu sauras', es: 'Al terminar, sabrás' },
  keyPoints: { fr: 'Je retiens', es: 'Lo que retengo' },
  vocabulary: { fr: 'Les mots de la leçon', es: 'Las palabras de la lección' },
  practice: { fr: "Je m'entraîne", es: 'Practico' },
  practiceKind: { fr: 'Entraînement', es: 'Práctica' },
  quiz: { fr: 'Je fais le point', es: 'Compruebo lo que sé' },
  quizKind: { fr: 'Quiz', es: 'Quiz' },
  labKind: { fr: 'Laboratoire', es: 'Laboratorio' },
  figureKind: { fr: 'Schéma', es: 'Esquema' },
  exampleKind: { fr: 'Exemple guidé', es: 'Ejemplo guiado' },
  readingKind: { fr: 'Lecture', es: 'Lectura' },
  checkKind: { fr: 'À toi', es: 'Te toca' },
  check: { fr: 'Vérifier', es: 'Comprobar' },
  continue: { fr: 'Continuer', es: 'Continuar' },
  retry: { fr: 'Recommencer', es: 'Volver a empezar' },
  tryAgain: { fr: 'Réessayer', es: 'Intentar otra vez' },
  hint: { fr: 'Un indice', es: 'Una pista' },
  correct: { fr: 'Bravo, c’est juste.', es: 'Muy bien, es correcto.' },
  wrong: { fr: 'Pas encore.', es: 'Todavía no.' },
  answerWas: { fr: 'La bonne réponse :', es: 'La respuesta correcta:' },
  yourAnswer: { fr: 'Ta réponse', es: 'Tu respuesta' },
  true: { fr: 'Vrai', es: 'Verdadero' },
  false: { fr: 'Faux', es: 'Falso' },
  question: { fr: 'Question', es: 'Pregunta' },
  of: { fr: 'sur', es: 'de' },
  score: { fr: 'Note', es: 'Nota' },
  start: { fr: 'Commencer', es: 'Empezar' },
  resume: { fr: 'Reprendre', es: 'Retomar' },
  finish: { fr: 'Terminer', es: 'Terminar' },
  nextStep: { fr: 'Étape suivante', es: 'Paso siguiente' },
  restart: { fr: 'Revoir depuis le début', es: 'Ver desde el principio' },
  reset: { fr: 'Remettre à zéro', es: 'Reiniciar' },
  listen: { fr: 'Écouter', es: 'Escuchar' },
  stop: { fr: 'Arrêter', es: 'Detener' },
  slower: { fr: 'Plus lentement', es: 'Más despacio' },
  noVoice: {
    fr: 'Cet appareil n’a pas de voix installée pour cette langue. Demande à un adulte de lire le texte à voix haute.',
    es: 'Este dispositivo no tiene una voz instalada para este idioma. Pide a un adulto que lea el texto en voz alta.',
  },
  markDone: { fr: 'J’ai terminé cette leçon', es: 'Terminé esta lección' },
  lessonDone: { fr: 'Leçon terminée', es: 'Lección terminada' },
  progressNote: {
    fr: 'Ta progression est gardée sur cet appareil.',
    es: 'Tu progreso se guarda en este dispositivo.',
  },
  selectAll: {
    fr: 'Plusieurs réponses sont possibles.',
    es: 'Puede haber varias respuestas.',
  },
  orderHelp: {
    fr: 'Range les étiquettes avec les flèches.',
    es: 'Ordena las etiquetas con las flechas.',
  },
  lineHelp: {
    fr: 'Touche les étiquettes dans l’ordre. Touche-en une déjà placée pour la retirer.',
    es: 'Toca las etiquetas en orden. Toca una ya colocada para quitarla.',
  },
  matchHelp: {
    fr: 'Touche une étiquette à gauche, puis celle qui va avec à droite.',
    es: 'Toca una etiqueta a la izquierda y luego la que le corresponde a la derecha.',
  },
  classifyHelp: {
    fr: 'Touche une étiquette, puis la boîte où elle va.',
    es: 'Toca una etiqueta y luego la caja donde va.',
  },
  moveUp: { fr: 'Monter', es: 'Subir' },
  moveDown: { fr: 'Descendre', es: 'Bajar' },
  typeAnswer: { fr: 'Écris ta réponse', es: 'Escribe tu respuesta' },
  choose: { fr: 'Choisis', es: 'Elige' },
  programme: { fr: 'Programme officiel', es: 'Programa oficial' },
  stars: { fr: 'étoiles', es: 'estrellas' },
  notStarted: { fr: 'Pas commencée', es: 'Sin empezar' },
  inProgress: { fr: 'En cours', es: 'En curso' },
  mastered: { fr: 'Maîtrisée', es: 'Dominada' },
  seeAll: { fr: 'Tout voir', es: 'Ver todo' },
  open: { fr: 'Ouvrir', es: 'Abrir' },
  print: { fr: 'Imprimer', es: 'Imprimir' },
  footerNote: {
    fr: 'est un cours gratuit qui suit les programmes officiels français du cycle 3. Il n’est lié à aucun établissement et ne remplace ni une inscription scolaire ni l’avis d’un enseignant.',
    es: 'es un curso gratuito que sigue los programas oficiales franceses del ciclo 3. No está vinculado a ningún centro educativo y no sustituye una matrícula escolar ni la opinión de un docente.',
  },
  footerPrivacy: {
    fr: 'Rien de ce que tu écris ne quitte cet appareil : ni compte, ni publicité, ni traceur.',
    es: 'Nada de lo que escribes sale de este dispositivo: sin cuenta, sin publicidad, sin rastreadores.',
  },
  footerReviewed: {
    fr: 'Programmes vérifiés le',
    es: 'Programas verificados el',
  },
  madeBy: { fr: 'Fait par', es: 'Hecho por' },
  quizRule: {
    fr: 'Une seule réponse par question, sans indice. Ta meilleure note est gardée.',
    es: 'Una sola respuesta por pregunta, sin pistas. Se guarda tu mejor nota.',
  },
  questions: { fr: 'questions', es: 'preguntas' },
  lookAgain: {
    fr: 'Regarde bien et essaie encore une fois.',
    es: 'Mira bien e inténtalo una vez más.',
  },
  rightAnswers: { fr: 'réponses justes', es: 'respuestas correctas' },
  seeResult: { fr: 'Voir le résultat', es: 'Ver el resultado' },
  steps: { fr: 'Avancement', es: 'Avance' },
  glossary: { fr: 'Mots du texte', es: 'Palabras del texto' },
  sourcesTitle: {
    fr: 'Textes officiels suivis',
    es: 'Textos oficiales seguidos',
  },
  backToSubject: { fr: 'Retour à la matière', es: 'Volver a la materia' },
  level: { fr: 'Niveau', es: 'Nivel' },
  subject: { fr: 'Matière', es: 'Materia' },
  comingSoon: {
    fr: 'Ce laboratoire arrive bientôt.',
    es: 'Este laboratorio llegará pronto.',
  },
  doneCount: { fr: 'leçons terminées', es: 'lecciones terminadas' },
  notFoundTitle: { fr: 'Cette page n’existe pas', es: 'Esta página no existe' },
  notFoundBody: {
    fr: 'L’adresse a peut-être changé. Reviens à l’accueil pour retrouver tes leçons.',
    es: 'Puede que la dirección haya cambiado. Vuelve al inicio para encontrar tus lecciones.',
  },
  backHome: { fr: 'Retour à l’accueil', es: 'Volver al inicio' },
  continueLesson: { fr: 'Continuer', es: 'Continuar' },
  startHere: { fr: 'Commencer ici', es: 'Empezar aquí' },
  allDone: {
    fr: 'Toutes les leçons de ton niveau sont terminées. Passe aux révisions pour ne rien oublier.',
    es: 'Todas las lecciones de tu nivel están terminadas. Pasa a los repasos para no olvidar nada.',
  },
  streak: { fr: 'jours de suite', es: 'días seguidos' },
  streakOne: { fr: 'jour de suite', es: 'día seguido' },
  hello: { fr: 'Bonjour', es: 'Hola' },
  chooseLevel: { fr: 'Choisis ton niveau', es: 'Elige tu nivel' },
  tools: { fr: 'Pour s’entraîner', es: 'Para practicar' },
  followUp: { fr: 'Pour suivre et accompagner', es: 'Para seguir y acompañar' },
  subjects: { fr: 'Matières', es: 'Materias' },
  chapters: { fr: 'Chapitres', es: 'Capítulos' },
  noLessons: {
    fr: 'Les leçons de cette matière sont en préparation.',
    es: 'Las lecciones de esta materia están en preparación.',
  },
  howItWorks: { fr: 'Comment ça marche', es: 'Cómo funciona' },
} satisfies Record<string, L10n>
