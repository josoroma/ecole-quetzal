import type { GrammarTag } from '@/lib/grammar/schema'
import type { L10n } from '@/lib/i18n/types'
import type { StepState, TokenMark } from '@/lib/labs/tagger/types'

/** Outline of a token: plain while the pupil works, coloured after "Vérifier". */
export const TOKEN_MARK_STYLES: Record<TokenMark, string> = {
  none: 'ring-1 ring-foreground/12 enabled:hover:ring-foreground/30',
  right: 'ring-2 ring-good',
  wrong: 'ring-2 ring-bad',
}

/** A sign beside the label, so the verdict does not rest on colour alone. */
export const TOKEN_MARK_SIGNS: Record<TokenMark, string> = {
  none: '',
  right: '✓',
  wrong: '✗',
}

export const TOKEN_SIGN_STYLES: Record<TokenMark, string> = {
  none: '',
  right: 'text-good',
  wrong: 'text-bad',
}

/** The dashes of the sentence counter. */
export const STEP_STYLES: Record<StepState, string> = {
  todo: 'bg-foreground/15',
  current: 'bg-signal',
  done: 'bg-good',
}

/** How to recognise each class or function: shown while its label is in hand. */
export const TAG_HINTS: Record<GrammarTag, L10n> = {
  nom: {
    fr: 'Un nom désigne une personne, un animal, une chose ou une idée. On peut souvent mettre « un » ou « une » devant.',
    es: 'Un sustantivo nombra a una persona, un animal, una cosa o una idea. Muchas veces se puede poner «un» o «une» delante.',
  },
  determinant: {
    fr: 'Un déterminant se place avant le nom et l’annonce : le, une, des, mon, ce, trois.',
    es: 'Un determinante va delante del sustantivo y lo anuncia: le, une, des, mon, ce, trois.',
  },
  adjectif: {
    fr: 'Un adjectif donne une précision sur le nom : sa couleur, sa taille, une qualité. Il s’accorde avec lui.',
    es: 'Un adjetivo da una precisión sobre el sustantivo: su color, su tamaño, una cualidad. Concuerda con él.',
  },
  verbe: {
    fr: 'Le verbe change quand on change le temps de la phrase. Dis-la avec « hier » ou « demain » : le mot qui change est le verbe.',
    es: 'El verbo cambia cuando cambia el tiempo de la frase. Dila con «hier» o «demain»: la palabra que cambia es el verbo.',
  },
  pronom: {
    fr: 'Un pronom remplace un nom ou un groupe nominal : je, tu, il, elle, nous, le, lui, celui-ci.',
    es: 'Un pronombre reemplaza a un sustantivo o a un grupo nominal: je, tu, il, elle, nous, le, lui, celui-ci.',
  },
  adverbe: {
    fr: 'Un adverbe est invariable. Il précise un verbe, un adjectif ou un autre adverbe : vite, très, souvent, ici.',
    es: 'Un adverbio es invariable. Precisa un verbo, un adjetivo u otro adverbio: vite, très, souvent, ici.',
  },
  preposition: {
    fr: 'Une préposition est un mot invariable qui introduit un complément : à, de, dans, sur, avec, pour, chez.',
    es: 'Una preposición es una palabra invariable que introduce un complemento: à, de, dans, sur, avec, pour, chez.',
  },
  conjonction: {
    fr: 'Une conjonction relie deux mots, deux groupes ou deux propositions : et, ou, mais, car, parce que, quand.',
    es: 'Una conjunción une dos palabras, dos grupos o dos proposiciones: et, ou, mais, car, parce que, quand.',
  },
  sujet: {
    fr: 'Le sujet commande l’accord du verbe. Pour le trouver, encadre-le avec « C’est … qui ».',
    es: 'El sujeto manda en la concordancia del verbo. Para encontrarlo, enciérralo entre «C’est … qui».',
  },
  cod: {
    fr: 'Le COD complète le verbe directement, sans préposition. Pose « qui ? » ou « quoi ? » après le verbe.',
    es: 'El COD completa el verbo directamente, sin preposición. Pregunta «qui ?» o «quoi ?» después del verbo.',
  },
  coi: {
    fr: 'Le COI complète le verbe avec une préposition (à, de). Pose « à qui ? », « à quoi ? », « de qui ? » ou « de quoi ? » après le verbe.',
    es: 'El COI completa el verbo con una preposición (à, de). Pregunta «à qui ?», «à quoi ?», «de qui ?» o «de quoi ?» después del verbo.',
  },
  attribut: {
    fr: 'L’attribut du sujet vient après un verbe d’état (être, sembler, devenir, rester). Il dit ce qu’est le sujet ou comment il est.',
    es: 'El atributo del sujeto va después de un verbo de estado (être, sembler, devenir, rester). Dice qué es el sujeto o cómo es.',
  },
  cc: {
    fr: 'Un complément circonstanciel dit où, quand ou comment. On peut le déplacer ou le supprimer : la phrase reste correcte.',
    es: 'Un complemento circunstancial dice dónde, cuándo o cómo. Se puede mover o quitar: la frase sigue siendo correcta.',
  },
  'cc-lieu': {
    fr: 'Le CC de lieu répond à la question « où ? ». On peut le déplacer ou le supprimer.',
    es: 'El CC de lugar responde a la pregunta «où ?» (¿dónde?). Se puede mover o quitar.',
  },
  'cc-temps': {
    fr: 'Le CC de temps répond à la question « quand ? ». On peut le déplacer ou le supprimer.',
    es: 'El CC de tiempo responde a la pregunta «quand ?» (¿cuándo?). Se puede mover o quitar.',
  },
  'cc-maniere': {
    fr: 'Le CC de manière répond à la question « comment ? ». On peut le déplacer ou le supprimer.',
    es: 'El CC de modo responde a la pregunta «comment ?» (¿cómo?). Se puede mover o quitar.',
  },
  'complement-du-nom': {
    fr: 'Le complément du nom précise un nom. Il le suit, souvent après une préposition : « de », « à », « en ».',
    es: 'El complemento del nombre precisa un sustantivo. Va después de él, muchas veces tras una preposición: «de», «à», «en».',
  },
  gn: {
    fr: 'Un groupe nominal est construit autour d’un nom : son déterminant, et parfois un adjectif ou un complément du nom.',
    es: 'Un grupo nominal se construye alrededor de un sustantivo: su determinante y, a veces, un adjetivo o un complemento del nombre.',
  },
}

export const TAGGER_TEXT = {
  classes: {
    fr: 'Choisis une étiquette, puis touche les mots de cette classe.',
    es: 'Elige una etiqueta y toca las palabras de esa clase.',
  },
  fonctions: {
    fr: 'Choisis une étiquette, puis touche le groupe qui a cette fonction.',
    es: 'Elige una etiqueta y toca el grupo que tiene esa función.',
  },
  spare: {
    fr: 'Certains mots restent sans étiquette.',
    es: 'Algunas palabras se quedan sin etiqueta.',
  },
  wrongOne: {
    fr: 'L’étiquette marquée ✗ ne convient pas : change-la ou enlève-la.',
    es: 'La etiqueta marcada con ✗ no corresponde: cámbiala o quítala.',
  },
  wrongMany: {
    fr: 'Les {count} étiquettes marquées ✗ ne conviennent pas : change-les ou enlève-les.',
    es: 'Las {count} etiquetas marcadas con ✗ no corresponden: cámbialas o quítalas.',
  },
  missing: {
    fr: 'Il manque encore : {list}.',
    es: 'Todavía falta: {list}.',
  },
  done: {
    fr: 'Chaque étiquette est à sa place.',
    es: 'Cada etiqueta está en su sitio.',
  },
  doneSpare: {
    fr: 'Chaque étiquette est à sa place, et tu as laissé libres les autres mots.',
    es: 'Cada etiqueta está en su sitio, y has dejado libres las otras palabras.',
  },
  next: { fr: 'Phrase suivante', es: 'Frase siguiente' },
  skip: { fr: 'Passer', es: 'Saltar' },
  restart: { fr: 'Recommencer', es: 'Volver a empezar' },
  check: { fr: 'Vérifier', es: 'Comprobar' },
  clear: { fr: 'Tout enlever', es: 'Quitar todo' },
  counter: {
    fr: 'Phrase {current} / {total}',
    es: 'Frase {current} / {total}',
  },
  palette: { fr: 'Étiquettes', es: 'Etiquetas' },
  sentence: { fr: 'Phrase à étiqueter', es: 'Frase para etiquetar' },
  placed: { fr: 'Étiquettes posées', es: 'Etiquetas puestas' },
  solved: { fr: 'Phrases réussies', es: 'Frases logradas' },
  noLabel: { fr: 'sans étiquette', es: 'sin etiqueta' },
  right: { fr: 'juste', es: 'correcto' },
  wrong: { fr: 'à revoir', es: 'para revisar' },
} satisfies Record<string, L10n>
