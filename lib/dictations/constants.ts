import { L_ORAGE } from '@/lib/dictations/l-orage/constants'
import { LA_MAISON_DE_MA_GRAND_MERE } from '@/lib/dictations/la-maison-de-ma-grand-mere/constants'
import { LA_TRAVERSEE } from '@/lib/dictations/la-traversee/constants'
import { LA_VIE_DE_LA_RUCHE } from '@/lib/dictations/la-vie-de-la-ruche/constants'
import { LE_MARCHE_DU_SAMEDI } from '@/lib/dictations/le-marche-du-samedi/constants'
import { LE_MATCH_DE_FOOTBALL } from '@/lib/dictations/le-match-de-football/constants'
import { LE_PONT_DU_GEANT } from '@/lib/dictations/le-pont-du-geant/constants'
import { LE_REVEIL_DU_VOLCAN } from '@/lib/dictations/le-reveil-du-volcan/constants'
import { LE_VOYAGE_DE_L_EAU } from '@/lib/dictations/le-voyage-de-l-eau/constants'
import { LE_VOYAGE_EN_TRAIN } from '@/lib/dictations/le-voyage-en-train/constants'
import { LES_ANIMAUX_DE_LA_FERME } from '@/lib/dictations/les-animaux-de-la-ferme/constants'
import { MATIN_EN_FORET } from '@/lib/dictations/matin-en-foret/constants'
import type { Dictation, DictationPoint } from '@/lib/dictations/schema'
import { UNE_JOURNEE_EN_MONTAGNE } from '@/lib/dictations/une-journee-en-montagne/constants'
import { UNE_NUIT_SOUS_LES_ETOILES } from '@/lib/dictations/une-nuit-sous-les-etoiles/constants'
import type { L10n } from '@/lib/i18n/types'

/** Every dictation, easiest first inside each level. */
export const DICTATIONS: Dictation[] = [
  MATIN_EN_FORET,
  LE_MARCHE_DU_SAMEDI,
  LES_ANIMAUX_DE_LA_FERME,
  LE_MATCH_DE_FOOTBALL,
  LA_VIE_DE_LA_RUCHE,
  L_ORAGE,
  LA_MAISON_DE_MA_GRAND_MERE,
  LE_VOYAGE_DE_L_EAU,
  LE_VOYAGE_EN_TRAIN,
  LE_REVEIL_DU_VOLCAN,
  UNE_JOURNEE_EN_MONTAGNE,
  UNE_NUIT_SOUS_LES_ETOILES,
  LA_TRAVERSEE,
  LE_PONT_DU_GEANT,
]

export const DICTATION_LEVELS: {
  id: Dictation['level']
  label: string
  title: L10n
}[] = [
  { id: 'cm2', label: 'CM2', title: { fr: 'Pour le CM2', es: 'Para el CM2' } },
  { id: '6e', label: '6e', title: { fr: 'Pour la 6e', es: 'Para la 6e' } },
]

export const DICTATION_POINTS: Record<DictationPoint, L10n> = {
  'accord-groupe-nominal': {
    fr: 'Accord dans le groupe nominal',
    es: 'Concordancia en el grupo nominal',
  },
  'accord-sujet-verbe': {
    fr: 'Accord du verbe avec son sujet',
    es: 'Concordancia del verbo con su sujeto',
  },
  present: { fr: 'Présent', es: 'Presente' },
  imparfait: { fr: 'Imparfait', es: 'Imperfecto' },
  'passe-simple': { fr: 'Passé simple', es: 'Pretérito perfecto simple' },
  'participes-passes': { fr: 'Participes passés', es: 'Participios pasados' },
  'infinitif-participe': {
    fr: 'Infinitif en -er ou participe en -é',
    es: 'Infinitivo en -er o participio en -é',
  },
  conditionnel: { fr: 'Conditionnel', es: 'Condicional' },
  imperatif: { fr: 'Impératif', es: 'Imperativo' },
  'homophones-a': { fr: 'a ou à', es: 'a o à' },
  'homophones-et-est': { fr: 'et ou est', es: 'et o est' },
  'homophones-on-ont': { fr: 'on ou ont', es: 'on u ont' },
  'homophones-son-sont': { fr: 'son ou sont', es: 'son o sont' },
  'homophones-ou': { fr: 'ou ou où', es: 'ou u où' },
  'homophones-ce-se': { fr: 'ce ou se', es: 'ce o se' },
  'homophones-cest-sest': { fr: 'c’est ou s’est', es: 'c’est o s’est' },
  'homophones-la': { fr: 'la, l’a ou là', es: 'la, l’a o là' },
  'pluriels-en-x': { fr: 'Pluriels en -x', es: 'Plurales en -x' },
  'mots-invariables': { fr: 'Mots invariables', es: 'Palabras invariables' },
}

/** Special letters and signs offered under the text area. */
export const DICTATION_KEYS = ['é', 'è', 'ê', 'à', 'ù', 'ç', 'œ', '«', '»', '’']

/** How the device says a mark of punctuation when it dictates. */
export const SPOKEN_MARKS: Record<string, string> = {
  ',': 'virgule',
  '.': 'point',
  ';': 'point-virgule',
  ':': 'deux-points',
  '!': 'point d’exclamation',
  '?': 'point d’interrogation',
  '…': 'points de suspension',
  '«': 'ouvrez les guillemets',
  '»': 'fermez les guillemets',
}

export const DICTATION_PHASES = [
  'prepare',
  'write',
  'reread',
  'correct',
  'done',
]

export const DICTATION_STEPS: { id: string; label: L10n }[] = [
  { id: 'prepare', label: { fr: 'Préparer', es: 'Preparar' } },
  { id: 'write', label: { fr: 'Écrire', es: 'Escribir' } },
  { id: 'reread', label: { fr: 'Relire', es: 'Releer' } },
  { id: 'correct', label: { fr: 'Corriger', es: 'Corregir' } },
  { id: 'done', label: { fr: 'Note', es: 'Nota' } },
]

export const DICTATION_CHECKS: { id: string; label: L10n }[] = [
  {
    id: 'capitals',
    label: {
      fr: 'Chaque phrase commence par une majuscule et finit par un point.',
      es: 'Cada frase empieza con mayúscula y termina con punto.',
    },
  },
  {
    id: 'agreements',
    label: {
      fr: 'J’ai accordé les noms, les adjectifs et les verbes avec leur sujet.',
      es: 'Concordé los nombres, los adjetivos y los verbos con su sujeto.',
    },
  },
  {
    id: 'words',
    label: {
      fr: 'J’ai vérifié les mots appris avant la dictée.',
      es: 'Revisé las palabras aprendidas antes del dictado.',
    },
  },
  {
    id: 'pointing',
    label: {
      fr: 'J’ai relu chaque mot en le pointant : accents, traits d’union, lettres muettes.',
      es: 'Releí cada palabra señalándola: acentos, guiones, letras mudas.',
    },
  },
]

/** One message per band of marks: under 10, under 14, under 18, 18 and more. */
export const DICTATION_MESSAGES: L10n[] = [
  {
    fr: 'Cette dictée était difficile. Relis les corrections, puis recommence : chaque essai te fait avancer.',
    es: 'Este dictado fue difícil. Relee las correcciones y vuelve a empezar: cada intento te hace avanzar.',
  },
  {
    fr: 'Tu as écrit une bonne partie du texte. Regarde les mots appris que tu as manqués.',
    es: 'Escribiste una buena parte del texto. Mira las palabras aprendidas que fallaste.',
  },
  {
    fr: 'Beau travail. Il ne reste que peu d’erreurs à corriger.',
    es: 'Buen trabajo. Quedan pocos errores por corregir.',
  },
  {
    fr: 'Excellent travail : ton texte est presque parfait.',
    es: 'Excelente trabajo: tu texto está casi perfecto.',
  },
]

export const DICTATION_TEXT = {
  eyebrow: { fr: 'Dictées', es: 'Dictados' },
  title: { fr: 'Les dictées', es: 'Los dictados' },
  summary: {
    fr: 'Tu apprends quelques mots, tu écoutes, tu écris, puis tu corriges tes erreurs une par une. La note est gardée sur cet appareil.',
    es: 'Aprendes algunas palabras, escuchas, escribes y luego corriges tus errores uno por uno. La nota se guarda en este dispositivo.',
  },
  textIsFrench: {
    fr: 'Les textes sont en français. Le texte reste caché jusqu’à la correction.',
    es: 'Los textos están en francés. El texto queda oculto hasta la corrección.',
  },
  best: { fr: 'Meilleure note', es: 'Mejor nota' },
  notTried: { fr: 'Pas encore faite', es: 'Aún sin hacer' },
  triesOne: { fr: 'essai', es: 'intento' },
  triesMany: { fr: 'essais', es: 'intentos' },
  back: { fr: 'Toutes les dictées', es: 'Todos los dictados' },
  prepareTitle: { fr: 'Avant de commencer', es: 'Antes de empezar' },
  prepareIntro: {
    fr: 'Regarde ces mots du texte et la raison de leur orthographe. Le texte reste caché : tu l’entendras.',
    es: 'Mira estas palabras del texto y la razón de su ortografía. El texto queda oculto: lo vas a oír.',
  },
  wordsTitle: { fr: 'Les mots à retenir', es: 'Las palabras para recordar' },
  namesTitle: { fr: 'Les prénoms du texte', es: 'Los nombres del texto' },
  ruleTitle: { fr: 'La règle', es: 'La regla' },
  countTitle: { fr: 'Comment on corrige', es: 'Cómo se corrige' },
  countText: {
    fr: 'Chaque mot du texte compte, et chaque signe de ponctuation aussi (virgule, point, guillemets). On est strict sur les accents, les majuscules et les traits d’union. On ne retire rien pour une apostrophe droite ou courbe, pour des espaces en trop ou pour l’espace avant ; : ! ?. Un mot écrit en trop ne coûte rien. La note sur 20 est la part des mots et des signes du modèle écrits juste, arrondie au demi-point.',
    es: 'Cada palabra del texto cuenta, y cada signo de puntuación también (coma, punto, comillas). Se es estricto con los acentos, las mayúsculas y los guiones. No se quita nada por un apóstrofo recto o curvo, por espacios de más ni por el espacio antes de ; : ! ?. Una palabra escrita de más no cuesta nada. La nota sobre 20 es la parte de las palabras y los signos del modelo escritos correctamente, redondeada al medio punto.',
  },
  start: { fr: 'Je suis prêt, je commence', es: 'Estoy listo, empiezo' },
  writeTitle: { fr: 'Écoute et écris', es: 'Escucha y escribe' },
  writeHint: {
    fr: 'D’abord, écoute tout le texte sans écrire. Ensuite, écris groupe par groupe : chacun est lu deux fois. L’appareil dit aussi la ponctuation : « virgule », « point ».',
    es: 'Primero escucha todo el texto sin escribir. Después escribe grupo por grupo: cada uno se lee dos veces. El dispositivo dice también la puntuación: «virgule», «point».',
  },
  listenAll: {
    fr: 'Écouter le texte en entier',
    es: 'Escuchar el texto completo',
  },
  listenGroup: {
    fr: 'Écouter ce groupe (2 fois)',
    es: 'Escuchar este grupo (2 veces)',
  },
  stop: { fr: 'Arrêter', es: 'Detener' },
  group: { fr: 'Groupe', es: 'Grupo' },
  previous: { fr: 'Précédent', es: 'Anterior' },
  next: { fr: 'Suivant', es: 'Siguiente' },
  slow: { fr: 'Parler plus lentement', es: 'Hablar más despacio' },
  textLabel: { fr: 'Ton texte', es: 'Tu texto' },
  placeholder: {
    fr: 'Écris ici ce que tu entends.',
    es: 'Escribe aquí lo que oyes.',
  },
  keysLabel: {
    fr: 'Lettres et signes spéciaux',
    es: 'Letras y signos especiales',
  },
  finishWriting: { fr: 'J’ai fini d’écrire', es: 'Terminé de escribir' },
  noVoice: {
    fr: 'Cet appareil n’a pas de voix française. Un adulte peut dicter à la place.',
    es: 'Este dispositivo no tiene voz francesa. Un adulto puede dictar en su lugar.',
  },
  useAdult: {
    fr: 'Un adulte dicte',
    es: 'Un adulto dicta',
  },
  useDevice: {
    fr: 'Utiliser la voix de l’appareil',
    es: 'Usar la voz del dispositivo',
  },
  adultTitle: { fr: 'Un adulte dicte', es: 'Un adulto dicta' },
  adultHow: {
    fr: 'Lisez d’abord le texte en entier, une fois, sans dire la ponctuation. Puis dictez chaque groupe deux fois, lentement, en disant « virgule », « point », « point-virgule », « deux-points », « ouvrez les guillemets ». Laissez à l’enfant le temps d’écrire.',
    es: 'Lea primero el texto completo, una vez, sin decir la puntuación. Luego dicte cada grupo dos veces, despacio, diciendo «virgule», «point», «point-virgule», «deux-points», «ouvrez les guillemets». Deje a su hijo el tiempo de escribir.',
  },
  adultReveal: {
    fr: 'Afficher le texte (pour l’adulte seulement)',
    es: 'Mostrar el texto (solo para el adulto)',
  },
  rereadTitle: { fr: 'Relis-toi', es: 'Relee tu texto' },
  rereadIntro: {
    fr: 'Lis ton texte à voix basse en pointant chaque mot. Tu peux le corriger ici. Puis coche chaque ligne.',
    es: 'Lee tu texto en voz baja señalando cada palabra. Puedes corregirlo aquí. Luego marca cada línea.',
  },
  listenAgain: {
    fr: 'Écouter encore le texte',
    es: 'Escuchar el texto otra vez',
  },
  backToWrite: { fr: 'Retourner écrire', es: 'Volver a escribir' },
  toCorrect: { fr: 'Corriger ma dictée', es: 'Corregir mi dictado' },
  correctTitle: { fr: 'Correction', es: 'Corrección' },
  correctIntro: {
    fr: 'Ton texte est mis en face du modèle, mot après mot. Chaque différence est marquée à sa place.',
    es: 'Tu texto se pone frente al modelo, palabra por palabra. Cada diferencia se marca en su lugar.',
  },
  legendWrong: { fr: 'mot faux : tu as écrit', es: 'palabra mal: escribiste' },
  legendMissing: { fr: 'mot oublié', es: 'palabra olvidada' },
  legendExtra: { fr: 'mot en trop', es: 'palabra de más' },
  instead: { fr: 'au lieu de', es: 'en vez de' },
  perfect: {
    fr: 'Aucune différence : tout est juste.',
    es: 'Ninguna diferencia: todo está bien.',
  },
  missedTitle: {
    fr: 'Les mots appris qui t’ont échappé',
    es: 'Las palabras aprendidas que se te escaparon',
  },
  retypeTitle: {
    fr: 'Recopie les mots à corriger',
    es: 'Copia las palabras por corregir',
  },
  retypeHint: {
    fr: 'Écris chaque mot juste dans sa case, accents compris.',
    es: 'Escribe cada palabra correcta en su casilla, con los acentos.',
  },
  retypeRight: { fr: 'C’est juste', es: 'Está bien' },
  retypeLabel: { fr: 'Le mot juste', es: 'La palabra correcta' },
  seeMark: { fr: 'Voir ma note', es: 'Ver mi nota' },
  resultTitle: { fr: 'Ta note', es: 'Tu nota' },
  wordsRight: {
    fr: 'mots et signes justes sur',
    es: 'palabras y signos bien de',
  },
  saved: {
    fr: 'Ta note est gardée sur cet appareil.',
    es: 'Tu nota se guarda en este dispositivo.',
  },
  earlier: { fr: 'Tes notes d’avant', es: 'Tus notas anteriores' },
  again: { fr: 'Refaire cette dictée', es: 'Repetir este dictado' },
}

/** Tailwind classes of the correction, kept whole so the compiler sees them. */
export const DICTATION_STYLES = {
  gap: 'ml-1.5',
  ok: '',
  wrong: '',
  missing: 'rounded-md border border-dashed border-good/60 px-1',
  extra: '',
  struck: 'text-bad line-through decoration-2',
  fixed: 'font-semibold text-good no-underline',
}
