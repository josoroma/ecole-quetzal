import type { Tense } from '@/lib/grammar/schema'
import type { L10n } from '@/lib/i18n/types'
import type {
  Agreement,
  DerivedVerb,
  FormRole,
  IrregularVerb,
  PastSimpleType,
  RowState,
  SegmentKind,
  SimpleTense,
  Subject,
} from '@/lib/labs/conjugator/types'

/** The six persons as a conjugation table lists them. */
export const PRONOUNS: readonly string[] = [
  'je',
  'tu',
  'il/elle',
  'nous',
  'vous',
  'ils/elles',
]

/** One pronoun per person for the voice, which cannot read "il/elle". */
export const SPOKEN_PRONOUNS: readonly string[] = [
  'je',
  'tu',
  'il',
  'nous',
  'vous',
  'ils',
]

/** The imperative only has tu, nous and vous. */
export const IMPERATIVE_PERSONS: readonly number[] = [1, 3, 4]

export const SUBJECTS: Record<
  Subject,
  { person: number; agreement: Agreement }
> = {
  je: { person: 0, agreement: 'x' },
  tu: { person: 1, agreement: 'x' },
  il: { person: 2, agreement: 'm' },
  elle: { person: 2, agreement: 'f' },
  nous: { person: 3, agreement: 'xp' },
  vous: { person: 4, agreement: 'xp' },
  ils: { person: 5, agreement: 'mp' },
  elles: { person: 5, agreement: 'fp' },
}

export const SIMPLE_TENSES: readonly SimpleTense[] = [
  'present',
  'imparfait',
  'futur',
  'passe-simple',
  'conditionnel',
]

/** The tense of the auxiliary inside each compound tense. */
export const AUXILIARY_TENSES: Partial<Record<Tense, SimpleTense>> = {
  'passe-compose': 'present',
  'plus-que-parfait': 'imparfait',
}

export const PRESENT_ENDINGS_ER: readonly string[] = [
  'e',
  'es',
  'e',
  'ons',
  'ez',
  'ent',
]

export const PRESENT_ENDINGS_IR: readonly string[] = [
  'is',
  'is',
  'it',
  'issons',
  'issez',
  'issent',
]

export const IMPERFECT_ENDINGS: readonly string[] = [
  'ais',
  'ais',
  'ait',
  'ions',
  'iez',
  'aient',
]

/** The "r" is counted with the ending: chante-rai, fini-rai, se-rai. */
export const FUTURE_ENDINGS: readonly string[] = [
  'rai',
  'ras',
  'ra',
  'rons',
  'rez',
  'ront',
]

export const CONDITIONAL_ENDINGS: readonly string[] = [
  'rais',
  'rais',
  'rait',
  'rions',
  'riez',
  'raient',
]

export const PAST_SIMPLE_ENDINGS: Record<PastSimpleType, readonly string[]> = {
  a: ['ai', 'as', 'a', 'âmes', 'âtes', 'èrent'],
  i: ['is', 'is', 'it', 'îmes', 'îtes', 'irent'],
  u: ['us', 'us', 'ut', 'ûmes', 'ûtes', 'urent'],
  in: ['ins', 'ins', 'int', 'înmes', 'întes', 'inrent'],
}

/** What an infinitive may look like at all: lower-case letters, then -er, -ir or -re. */
export const INFINITIVE_SHAPE = /^[a-zàâçéèêëîïôûùü]{1,}(?:er|ir|re)$/

export const VOWEL = /[aàâeéèêëiîïoôuûùüy]/

/** "je" becomes "j'" before these letters. Only verbs with a mute h reach the engine. */
export const ELIDING_START = /^[aàâeéèêiîoôuûh]/

/** céder, espérer, protéger, déléguer: the last é turns into è before a mute e. */
export const ACUTE_STEM = /é((?:gu|qu|[bcdfghjklmnpqrstvwxzç])+)$/

/** lever, mener, peser, semer, dépecer, sevrer: the mute e turns into è before a mute e. */
export const MUTE_E_STEM = /e([cmnsv]|vr)$/

/** Stems that might change in a way the engine has no rule for: it refuses them. */
export const UNSURE_STEM = /e(?:[bdfgjkpqrz]|[bcdfgkptv][lr])$/

/** -eler and -eter verbs that double the consonant: j'appelle, je jette. */
export const DOUBLING_VERBS: readonly string[] = [
  'appeler',
  'rappeler',
  'épeler',
  'ficeler',
  'renouveler',
  'étinceler',
  'ruisseler',
  'atteler',
  'chanceler',
  'jeter',
  'rejeter',
  'projeter',
  'feuilleter',
  'étiqueter',
  'cacheter',
  'épousseter',
]

/** -eler and -eter verbs that take è instead: j'achète, il gèle. */
export const GRAVE_VERBS: readonly string[] = [
  'acheter',
  'racheter',
  'geler',
  'congeler',
  'dégeler',
  'peler',
  'modeler',
  'marteler',
]

/** Their future is built on "enverr-". */
export const ENVOYER_VERBS: readonly string[] = ['envoyer', 'renvoyer']

/** Verbs whose h is mute (j'habite). Any other verb in h- is refused: "je hurle" must not elide. */
export const MUTE_H_VERBS: readonly string[] = [
  'habiter',
  'habiller',
  'habituer',
  'hésiter',
  'hériter',
  'honorer',
  'héberger',
]

/** First-group verbs that take "être" in compound tenses. */
export const ETRE_VERBS: readonly string[] = [
  'arriver',
  'entrer',
  'rentrer',
  'rester',
  'tomber',
  'retourner',
  'monter',
]

/** Verbs in -ir conjugated like "finir". A verb in -ir missing from this list is not guessed. */
export const SECOND_GROUP_VERBS: readonly string[] = [
  'finir',
  'choisir',
  'réussir',
  'grandir',
  'obéir',
  'désobéir',
  'réfléchir',
  'remplir',
  'rougir',
  'punir',
  'bâtir',
  'agir',
  'réagir',
  'applaudir',
  'avertir',
  'bondir',
  'démolir',
  'éblouir',
  'élargir',
  'enrichir',
  'envahir',
  'établir',
  'fleurir',
  'fournir',
  'franchir',
  'frémir',
  'garantir',
  'gémir',
  'gravir',
  'grossir',
  'guérir',
  'jaunir',
  'maigrir',
  'mûrir',
  'noircir',
  'nourrir',
  'pâlir',
  'ralentir',
  'réunir',
  'unir',
  'saisir',
  'salir',
  'subir',
  'trahir',
  'vieillir',
  'verdir',
  'blanchir',
  'atterrir',
  'accomplir',
  'agrandir',
  'arrondir',
  'raccourcir',
  'rafraîchir',
  'refroidir',
  'réjouir',
  'rétablir',
  'surgir',
  'définir',
  'durcir',
  'embellir',
  'investir',
  'aboutir',
  'vomir',
]

export const IRREGULAR_VERBS: Record<string, IrregularVerb> = {
  être: {
    present: ['|suis', '|es', '|est', '|sommes', '|êtes', '|sont'],
    imperfectStem: 'ét',
    futureStem: 'se',
    pastSimple: { stem: 'f', type: 'u' },
    participle: 'été',
    auxiliary: 'avoir',
    imperative: ['|sois', 'soy|ons', 'soy|ez'],
  },
  avoir: {
    present: ['|ai', '|as', '|a', 'av|ons', 'av|ez', '|ont'],
    imperfectStem: 'av',
    futureStem: 'au',
    pastSimple: { stem: 'e', type: 'u' },
    participle: 'eu',
    auxiliary: 'avoir',
    imperative: ['|aie', 'ay|ons', 'ay|ez'],
  },
  aller: {
    present: ['|vais', '|vas', '|va', 'all|ons', 'all|ez', '|vont'],
    imperfectStem: 'all',
    futureStem: 'i',
    pastSimple: { stem: 'all', type: 'a' },
    participle: 'allé',
    auxiliary: 'être',
    imperative: ['|va', 'all|ons', 'all|ez'],
  },
  faire: {
    present: ['fai|s', 'fai|s', 'fai|t', 'fais|ons', '|faites', '|font'],
    imperfectStem: 'fais',
    futureStem: 'fe',
    pastSimple: { stem: 'f', type: 'i' },
    participle: 'fait',
    auxiliary: 'avoir',
  },
  dire: {
    present: ['di|s', 'di|s', 'di|t', 'dis|ons', '|dites', 'dis|ent'],
    imperfectStem: 'dis',
    futureStem: 'di',
    pastSimple: { stem: 'd', type: 'i' },
    participle: 'dit',
    auxiliary: 'avoir',
  },
  pouvoir: {
    present: ['peu|x', 'peu|x', 'peu|t', 'pouv|ons', 'pouv|ez', 'peuv|ent'],
    imperfectStem: 'pouv',
    futureStem: 'pour',
    pastSimple: { stem: 'p', type: 'u' },
    participle: 'pu',
    auxiliary: 'avoir',
    imperative: null,
  },
  vouloir: {
    present: ['veu|x', 'veu|x', 'veu|t', 'voul|ons', 'voul|ez', 'veul|ent'],
    imperfectStem: 'voul',
    futureStem: 'voud',
    pastSimple: { stem: 'voul', type: 'u' },
    participle: 'voulu',
    auxiliary: 'avoir',
    imperative: ['|veuille', 'veuill|ons', 'veuill|ez'],
  },
  venir: {
    present: ['vien|s', 'vien|s', 'vien|t', 'ven|ons', 'ven|ez', 'vienn|ent'],
    imperfectStem: 'ven',
    futureStem: 'viend',
    pastSimple: { stem: 'v', type: 'in' },
    participle: 'venu',
    auxiliary: 'être',
  },
  prendre: {
    present: [
      'pren|ds',
      'pren|ds',
      'pren|d',
      'pren|ons',
      'pren|ez',
      'prenn|ent',
    ],
    imperfectStem: 'pren',
    futureStem: 'prend',
    pastSimple: { stem: 'pr', type: 'i' },
    participle: 'pris',
    auxiliary: 'avoir',
  },
  voir: {
    present: ['voi|s', 'voi|s', 'voi|t', 'voy|ons', 'voy|ez', 'voi|ent'],
    imperfectStem: 'voy',
    futureStem: 'ver',
    pastSimple: { stem: 'v', type: 'i' },
    participle: 'vu',
    auxiliary: 'avoir',
  },
  devoir: {
    present: ['doi|s', 'doi|s', 'doi|t', 'dev|ons', 'dev|ez', 'doiv|ent'],
    imperfectStem: 'dev',
    futureStem: 'dev',
    pastSimple: { stem: 'd', type: 'u' },
    participle: 'dû',
    auxiliary: 'avoir',
  },
  savoir: {
    present: ['sai|s', 'sai|s', 'sai|t', 'sav|ons', 'sav|ez', 'sav|ent'],
    imperfectStem: 'sav',
    futureStem: 'sau',
    pastSimple: { stem: 's', type: 'u' },
    participle: 'su',
    auxiliary: 'avoir',
    imperative: ['|sache', 'sach|ons', 'sach|ez'],
  },
  mettre: {
    present: ['me|ts', 'me|ts', 'me|t', 'mett|ons', 'mett|ez', 'mett|ent'],
    imperfectStem: 'mett',
    futureStem: 'mett',
    pastSimple: { stem: 'm', type: 'i' },
    participle: 'mis',
    auxiliary: 'avoir',
  },
  partir: {
    present: ['par|s', 'par|s', 'par|t', 'part|ons', 'part|ez', 'part|ent'],
    imperfectStem: 'part',
    futureStem: 'parti',
    pastSimple: { stem: 'part', type: 'i' },
    participle: 'parti',
    auxiliary: 'être',
  },
}

/** Verbs that follow one of the tables above with other first letters. */
export const DERIVED_VERBS: Record<string, DerivedVerb> = {
  apprendre: { model: 'prendre', strip: '', prefix: 'ap' },
  comprendre: { model: 'prendre', strip: '', prefix: 'com' },
  reprendre: { model: 'prendre', strip: '', prefix: 're' },
  surprendre: { model: 'prendre', strip: '', prefix: 'sur' },
  revenir: { model: 'venir', strip: '', prefix: 're' },
  devenir: { model: 'venir', strip: '', prefix: 'de' },
  tenir: { model: 'venir', strip: 'v', prefix: 't', auxiliary: 'avoir' },
  retenir: { model: 'venir', strip: 'v', prefix: 'ret', auxiliary: 'avoir' },
  obtenir: { model: 'venir', strip: 'v', prefix: 'obt', auxiliary: 'avoir' },
  permettre: { model: 'mettre', strip: '', prefix: 'per' },
  promettre: { model: 'mettre', strip: '', prefix: 'pro' },
  remettre: { model: 'mettre', strip: '', prefix: 're' },
  repartir: { model: 'partir', strip: '', prefix: 're' },
  sortir: { model: 'partir', strip: 'par', prefix: 'sor' },
  sentir: { model: 'partir', strip: 'par', prefix: 'sen', auxiliary: 'avoir' },
  mentir: { model: 'partir', strip: 'par', prefix: 'men', auxiliary: 'avoir' },
  refaire: { model: 'faire', strip: '', prefix: 're' },
  défaire: { model: 'faire', strip: '', prefix: 'dé' },
  revoir: { model: 'voir', strip: '', prefix: 're' },
  redire: { model: 'dire', strip: '', prefix: 're' },
}

/** How many misleading labels a practice challenge adds, from the first one on. */
export const PRACTICE_DISTRACTORS: readonly number[] = [0, 2, 3]

/** Endings of neighbouring tenses, offered as wrong labels in practice. */
export const ENDING_DISTRACTORS: Record<Tense, readonly string[]> = {
  present: ['s', 'es', 't', 'e', 'x', 'ent'],
  imparfait: ['ons', 'ez', 'ai', 'ent', 'as'],
  futur: ['rais', 'rait', 'rions', 'raient'],
  conditionnel: ['rai', 'ra', 'rons', 'ront'],
  'passe-simple': ['ais', 'ait', 'ons', 'aient'],
  imperatif: ['es', 'ent', 't', 'x'],
  'passe-compose': [],
  'plus-que-parfait': [],
}

/** Tense names stay in French in both editions; the Spanish selector adds a gloss. */
export const TENSE_NAMES: Record<
  Tense,
  { name: string; label: L10n; inTense: L10n }
> = {
  present: {
    name: 'présent',
    label: { fr: 'présent', es: 'présent (presente)' },
    inTense: { fr: 'au présent', es: 'en présent' },
  },
  imparfait: {
    name: 'imparfait',
    label: { fr: 'imparfait', es: 'imparfait (pretérito imperfecto)' },
    inTense: { fr: 'à l’imparfait', es: 'en imparfait' },
  },
  futur: {
    name: 'futur',
    label: { fr: 'futur', es: 'futur (futuro)' },
    inTense: { fr: 'au futur', es: 'en futur' },
  },
  'passe-compose': {
    name: 'passé composé',
    label: {
      fr: 'passé composé',
      es: 'passé composé (pretérito perfecto compuesto)',
    },
    inTense: { fr: 'au passé composé', es: 'en passé composé' },
  },
  'passe-simple': {
    name: 'passé simple',
    label: {
      fr: 'passé simple',
      es: 'passé simple (pretérito perfecto simple)',
    },
    inTense: { fr: 'au passé simple', es: 'en passé simple' },
  },
  'plus-que-parfait': {
    name: 'plus-que-parfait',
    label: {
      fr: 'plus-que-parfait',
      es: 'plus-que-parfait (pluscuamperfecto)',
    },
    inTense: { fr: 'au plus-que-parfait', es: 'en plus-que-parfait' },
  },
  conditionnel: {
    name: 'conditionnel',
    label: { fr: 'conditionnel', es: 'conditionnel (condicional)' },
    inTense: { fr: 'au conditionnel', es: 'en conditionnel' },
  },
  imperatif: {
    name: 'impératif',
    label: { fr: 'impératif', es: 'impératif (imperativo)' },
    inTense: { fr: 'à l’impératif', es: 'en impératif' },
  },
}

/** What to look at after a wrong label, tense by tense. */
export const CONJUGATOR_HINTS: Record<Tense, L10n> = {
  present: {
    fr: 'Au présent, « nous » finit presque toujours par -ons et « vous » par -ez. Pour les autres personnes, pense au groupe du verbe.',
    es: 'En présent, «nous» termina casi siempre en -ons y «vous» en -ez. Para las otras personas, piensa en el grupo del verbo.',
  },
  imparfait: {
    fr: 'À l’imparfait, les terminaisons sont les mêmes pour tous les verbes : -ais, -ais, -ait, -ions, -iez, -aient.',
    es: 'En imparfait, las terminaciones son las mismas para todos los verbos: -ais, -ais, -ait, -ions, -iez, -aient.',
  },
  futur: {
    fr: 'Au futur, on entend toujours un « r » : -rai, -ras, -ra, -rons, -rez, -ront.',
    es: 'En futur siempre se oye una «r»: -rai, -ras, -ra, -rons, -rez, -ront.',
  },
  conditionnel: {
    fr: 'Au conditionnel, on garde le « r » du futur et on ajoute les terminaisons de l’imparfait : -rais, -rais, -rait, -rions, -riez, -raient.',
    es: 'En conditionnel se conserva la «r» del futur y se añaden las terminaciones del imparfait: -rais, -rais, -rait, -rions, -riez, -raient.',
  },
  'passe-simple': {
    fr: 'Au passé simple, « nous » finit par -mes, « vous » par -tes et « ils » par -rent.',
    es: 'En passé simple, «nous» termina en -mes, «vous» en -tes e «ils» en -rent.',
  },
  'passe-compose': {
    fr: 'Au passé composé, l’auxiliaire est au présent. Cherche la forme qui va avec ce pronom.',
    es: 'En passé composé, el auxiliar va en présent. Busca la forma que corresponde a ese pronombre.',
  },
  'plus-que-parfait': {
    fr: 'Au plus-que-parfait, l’auxiliaire est à l’imparfait. Cherche la forme qui va avec ce pronom.',
    es: 'En plus-que-parfait, el auxiliar va en imparfait. Busca la forma que corresponde a ese pronombre.',
  },
  imperatif: {
    fr: 'À l’impératif, il n’y a pas de pronom sujet. Pense à la personne à qui on parle : tu, nous ou vous.',
    es: 'En impératif no hay pronombre sujeto. Piensa en la persona a quien se habla: tu, nous o vous.',
  },
}

export const GROUP_NAMES: Record<1 | 2 | 3, L10n> = {
  1: { fr: '1er groupe', es: '1.er grupo' },
  2: { fr: '2e groupe', es: '2.º grupo' },
  3: { fr: '3e groupe', es: '3.er grupo' },
}

export const ROLE_NAMES: Record<FormRole, L10n> = {
  stem: { fr: 'radical', es: 'radical' },
  ending: { fr: 'terminaison', es: 'terminación' },
  irregular: { fr: 'forme à retenir en entier', es: 'forma para memorizar' },
  auxiliary: { fr: 'auxiliaire', es: 'auxiliar' },
  participle: { fr: 'participe passé', es: 'participio pasado' },
}

export const SEGMENT_STYLES: Record<SegmentKind, string> = {
  stem: 'inline-block text-foreground',
  ending: 'inline-block font-semibold text-francais',
  irregular: 'inline-block font-semibold text-histoire',
  auxiliary: 'inline-block font-semibold text-francais',
  participle: 'inline-block text-maths',
  blank:
    'mx-0.5 inline-block h-7 min-w-14 rounded-lg bg-signal/10 align-middle ring-1 ring-signal/40 ring-inset',
  filled: 'inline-block font-semibold text-good',
  missed: 'inline-block font-semibold text-bad line-through decoration-2',
}

/** The space between an auxiliary, or its gap, and the participle. */
export const SEGMENT_SPACED = 'mr-[0.3em]'

/** A placed label grows from this scale to its size. */
export const GAP_POP = { scale: 0.6 }

export const GAP_REST = { scale: 1 }

export const ROW_STYLES: Record<RowState, string> = {
  idle: 'bg-background ring-foreground/10',
  active: 'bg-signal/8 ring-signal',
  right: 'bg-good/10 ring-good/50',
  wrong: 'bg-bad/8 ring-bad',
}

export const LEGEND_STYLES: Record<FormRole, string> = {
  stem: 'bg-foreground',
  ending: 'bg-francais',
  irregular: 'bg-histoire',
  auxiliary: 'bg-francais',
  participle: 'bg-maths',
}

export const CONJUGATOR_TEXT = {
  verb: { fr: 'Verbe', es: 'Verbo' },
  tense: { fr: 'Temps', es: 'Tiempo' },
  mode: { fr: 'Activité', es: 'Actividad' },
  observe: { fr: 'Observer', es: 'Observar' },
  practice: { fr: 'À toi', es: 'Tu turno' },
  observeMission: {
    fr: 'Observe « {verb} » {tense} : regarde ce qui change d’une personne à l’autre. Ensuite, complète les formes toi-même.',
    es: 'Observa «{verb}» {tense}: mira qué cambia de una persona a otra. Después, completa las formas tú mismo.',
  },
  practiceMission: {
    fr: 'Complète « {verb} » {tense}. Regarde la ligne encadrée, puis touche l’étiquette qui lui manque.',
    es: 'Completa «{verb}» {tense}. Mira la línea enmarcada y toca la etiqueta que le falta.',
  },
  practiceWrong: {
    fr: 'Cette étiquette ne va pas avec « {pronoun} ». {hint}',
    es: 'Esa etiqueta no va con «{pronoun}». {hint}',
  },
  practiceDone: {
    fr: 'Tu as complété les {count} formes de « {verb} » {tense}.',
    es: 'Completaste las {count} formas de «{verb}» {tense}.',
  },
  unknown: {
    fr: 'Je ne sais pas encore conjuguer « {verb} ». Choisis un autre verbe.',
    es: 'Todavía no sé conjugar «{verb}». Elige otro verbo.',
  },
  missing: {
    fr: 'Le verbe « {verb} » ne s’emploie pas {tense}. Choisis un autre temps ou un autre verbe.',
    es: 'El verbo «{verb}» no se usa {tense}. Elige otro tiempo u otro verbo.',
  },
  start: { fr: 'À toi', es: 'Tu turno' },
  next: { fr: 'Un autre', es: 'Otro' },
  skip: { fr: 'Changer', es: 'Cambiar' },
  listen: { fr: 'Écouter', es: 'Escuchar' },
  listenAll: { fr: 'Tout écouter', es: 'Escuchar todo' },
  stop: { fr: 'Arrêter', es: 'Detener' },
  tiles: { fr: 'Étiquettes', es: 'Etiquetas' },
  toFill: { fr: 'à compléter', es: 'por completar' },
  group: { fr: 'Groupe', es: 'Grupo' },
  participle: { fr: 'Participe passé', es: 'Participio pasado' },
  auxiliary: { fr: 'Auxiliaire', es: 'Auxiliar' },
  progress: { fr: 'Formes complétées', es: 'Formas completadas' },
  readSimple: {
    fr: 'Le radical porte le sens du verbe. La terminaison change avec la personne et avec le temps.',
    es: 'El radical lleva el sentido del verbo. La terminación cambia con la persona y con el tiempo.',
  },
  readIrregular: {
    fr: 'Ici, certaines formes ne se découpent pas en radical et terminaison. On les apprend en entier.',
    es: 'Aquí, algunas formas no se dividen en radical y terminación. Se aprenden enteras.',
  },
  readAvoir: {
    fr: 'Un temps composé s’écrit en deux mots : l’auxiliaire conjugué, puis le participe passé. Avec « avoir », le participe passé ne s’accorde pas avec le sujet.',
    es: 'Un tiempo compuesto se escribe en dos palabras: el auxiliar conjugado y luego el participio pasado. Con «avoir», el participio pasado no concuerda con el sujeto.',
  },
  readEtre: {
    fr: 'Avec l’auxiliaire « être », le participe passé s’accorde avec le sujet : {forms}.',
    es: 'Con el auxiliar «être», el participio pasado concuerda con el sujeto: {forms}.',
  },
  readImperative: {
    fr: 'L’impératif sert à donner un ordre ou un conseil. Il n’a que trois personnes et pas de pronom sujet.',
    es: 'El impératif sirve para dar una orden o un consejo. Solo tiene tres personas y no lleva pronombre sujeto.',
  },
  readUnknown: {
    fr: 'Ce laboratoire ne montre que les formes dont il est sûr.',
    es: 'Este laboratorio solo muestra las formas de las que está seguro.',
  },
} satisfies Record<string, L10n>
