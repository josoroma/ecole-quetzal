import type { ChangeEvent } from 'react'

import type { StatItem } from '@/lib/controls/types'
import { pickedValue } from '@/lib/controls/utils'
import type { Tense } from '@/lib/grammar/schema'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  ACUTE_STEM,
  AUXILIARY_TENSES,
  CONDITIONAL_ENDINGS,
  CONJUGATOR_HINTS,
  CONJUGATOR_TEXT,
  DERIVED_VERBS,
  DOUBLING_VERBS,
  ELIDING_START,
  ENDING_DISTRACTORS,
  ENVOYER_VERBS,
  ETRE_VERBS,
  FUTURE_ENDINGS,
  GRAVE_VERBS,
  GROUP_NAMES,
  IMPERATIVE_PERSONS,
  IMPERFECT_ENDINGS,
  INFINITIVE_SHAPE,
  IRREGULAR_VERBS,
  MUTE_E_STEM,
  MUTE_H_VERBS,
  PAST_SIMPLE_ENDINGS,
  PRACTICE_DISTRACTORS,
  PRESENT_ENDINGS_ER,
  PRESENT_ENDINGS_IR,
  PRONOUNS,
  ROLE_NAMES,
  SECOND_GROUP_VERBS,
  SIMPLE_TENSES,
  SPOKEN_PRONOUNS,
  SUBJECTS,
  TENSE_NAMES,
  UNSURE_STEM,
  VOWEL,
} from '@/lib/labs/conjugator/constants'
import type {
  Agreement,
  Auxiliary,
  ConjugatedForm,
  Conjugation,
  ConjugatorLegend,
  ConjugatorMode,
  ConjugatorRowView,
  ConjugatorSpeech,
  ConjugatorState,
  ConjugatorTile,
  ConjugatorView,
  FormPart,
  FormRole,
  FormSplit,
  RowSegment,
  SimpleTense,
  Subject,
  VerbModel,
} from '@/lib/labs/conjugator/types'
import type { LabSpecOf } from '@/lib/labs/types'
import { hashString, shuffle } from '@/lib/random/utils'

const splitForm = (marked: string): FormSplit => {
  const [stem, ending] = marked.split('|')
  return { stem, ending }
}

const withEndings = (stem: string, endings: readonly string[]): FormSplit[] =>
  endings.map((ending) => ({ stem, ending }))

const wordOf = ({ stem, ending }: FormSplit) => `${stem}${ending}`

const isSimpleTense = (tense: Tense): tense is SimpleTense =>
  SIMPLE_TENSES.some((simple) => simple === tense)

/** -cer and -ger keep their soft sound before a and o: commençons, mangeais. */
const softened = (stem: string, ending: string) => {
  if (!/^[aâo]/.test(ending)) return stem
  if (stem.endsWith('c')) return `${stem.slice(0, -1)}ç`
  return stem.endsWith('g') ? `${stem}e` : stem
}

/**
 * The stem of a first-group verb before a mute e (j'appelle, je lève, je cède,
 * j'essaie), or `null` when the verb may follow a rule the engine does not know.
 */
const strongStem = (infinitive: string, stem: string): string | null => {
  if (/e[lt]er$/.test(infinitive)) {
    if (DOUBLING_VERBS.includes(infinitive)) return `${stem}${stem.slice(-1)}`
    if (GRAVE_VERBS.includes(infinitive)) return stem.replace(/e([lt])$/, 'è$1')
    return null
  }
  if (infinitive.endsWith('yer'))
    return /[aou]y$/.test(stem) ? `${stem.slice(0, -1)}i` : null
  if (ACUTE_STEM.test(stem)) return stem.replace(ACUTE_STEM, 'è$1')
  if (MUTE_E_STEM.test(stem)) return stem.replace(MUTE_E_STEM, 'è$1')
  return UNSURE_STEM.test(stem) ? null : stem
}

const irregularModel = (infinitive: string): VerbModel | null => {
  if (!Object.hasOwn(IRREGULAR_VERBS, infinitive)) return null
  const verb = IRREGULAR_VERBS[infinitive]
  const present = verb.present.map(splitForm)
  const fromPresent = IMPERATIVE_PERSONS.map((person) => present[person])
  return {
    infinitive,
    group: 3,
    auxiliary: verb.auxiliary,
    participle: verb.participle,
    tenses: {
      present,
      imparfait: withEndings(verb.imperfectStem, IMPERFECT_ENDINGS),
      futur: withEndings(verb.futureStem, FUTURE_ENDINGS),
      conditionnel: withEndings(verb.futureStem, CONDITIONAL_ENDINGS),
      'passe-simple': withEndings(
        verb.pastSimple.stem,
        PAST_SIMPLE_ENDINGS[verb.pastSimple.type],
      ),
    },
    imperative:
      verb.imperative === null
        ? null
        : (verb.imperative?.map(splitForm) ?? fromPresent),
  }
}

/** apprendre from prendre, tenir from venir: the same forms with other first letters. */
const derivedModel = (infinitive: string): VerbModel | null => {
  if (!Object.hasOwn(DERIVED_VERBS, infinitive)) return null
  const rule = DERIVED_VERBS[infinitive]
  const base = irregularModel(rule.model)
  if (!base) return null
  const rename = (text: string) =>
    `${rule.prefix}${text.slice(rule.strip.length)}`
  const derive = ({ stem, ending }: FormSplit): FormSplit =>
    stem === ''
      ? { stem, ending: rename(ending) }
      : { stem: rename(stem), ending }
  return {
    infinitive,
    group: 3,
    auxiliary: rule.auxiliary ?? base.auxiliary,
    participle: rename(base.participle),
    tenses: {
      present: base.tenses.present.map(derive),
      imparfait: base.tenses.imparfait.map(derive),
      futur: base.tenses.futur.map(derive),
      conditionnel: base.tenses.conditionnel.map(derive),
      'passe-simple': base.tenses['passe-simple'].map(derive),
    },
    imperative: base.imperative ? base.imperative.map(derive) : null,
  }
}

const secondGroupModel = (infinitive: string): VerbModel | null => {
  if (!SECOND_GROUP_VERBS.includes(infinitive)) return null
  const stem = infinitive.slice(0, -2)
  const present = withEndings(stem, PRESENT_ENDINGS_IR)
  return {
    infinitive,
    group: 2,
    auxiliary: 'avoir',
    participle: `${stem}i`,
    tenses: {
      present,
      imparfait: withEndings(`${stem}iss`, IMPERFECT_ENDINGS),
      futur: withEndings(`${stem}i`, FUTURE_ENDINGS),
      conditionnel: withEndings(`${stem}i`, CONDITIONAL_ENDINGS),
      'passe-simple': withEndings(stem, PAST_SIMPLE_ENDINGS.i),
    },
    imperative: IMPERATIVE_PERSONS.map((person) => present[person]),
  }
}

const firstGroupModel = (infinitive: string): VerbModel | null => {
  const stem = infinitive.slice(0, -2)
  if (!infinitive.endsWith('er') || stem.length < 2 || !VOWEL.test(stem))
    return null
  // "je hurle", not "j'hurle": without a list of every aspirated h, refuse.
  if (infinitive.startsWith('h') && !MUTE_H_VERBS.includes(infinitive))
    return null
  const strong = strongStem(infinitive, stem)
  if (strong === null) return null
  const future = ENVOYER_VERBS.includes(infinitive)
    ? `${stem.slice(0, -2)}er`
    : `${ACUTE_STEM.test(stem) ? stem : strong}e`
  const soft = (endings: readonly string[]): FormSplit[] =>
    endings.map((ending) => ({ stem: softened(stem, ending), ending }))
  const present = PRESENT_ENDINGS_ER.map((ending, person) => ({
    stem: person === 3 || person === 4 ? softened(stem, ending) : strong,
    ending,
  }))
  return {
    infinitive,
    group: 1,
    auxiliary: ETRE_VERBS.includes(infinitive) ? 'être' : 'avoir',
    participle: `${stem}é`,
    tenses: {
      present,
      imparfait: soft(IMPERFECT_ENDINGS),
      futur: withEndings(future, FUTURE_ENDINGS),
      conditionnel: withEndings(future, CONDITIONAL_ENDINGS),
      'passe-simple': soft(PAST_SIMPLE_ENDINGS.a),
    },
    // "mange", without the -s of "tu manges".
    imperative: [present[0], present[3], present[4]],
  }
}

/**
 * What the engine knows about a verb, or `null` when the verb is outside the
 * tables and rules: an unknown verb is never guessed.
 */
export const verbModel = (verb: string): VerbModel | null => {
  const infinitive = verb.trim().toLowerCase()
  if (!INFINITIVE_SHAPE.test(infinitive)) return null
  return (
    irregularModel(infinitive) ??
    derivedModel(infinitive) ??
    secondGroupModel(infinitive) ??
    firstGroupModel(infinitive)
  )
}

/** allé, allée, allés, allées; "allé(e)" and "allé(e)s" when the subject can be either. */
export const agree = (participle: string, agreement: Agreement) => {
  const hasS = participle.endsWith('s')
  if (agreement === 'm') return participle
  if (agreement === 'f') return `${participle}e`
  if (agreement === 'mp') return hasS ? participle : `${participle}s`
  if (agreement === 'fp') return `${participle}es`
  if (agreement === 'x') return `${participle}(e)`
  return hasS ? `${participle}(es)` : `${participle}(e)s`
}

const auxiliaryForms = (auxiliary: Auxiliary, tense: SimpleTense) =>
  (irregularModel(auxiliary)?.tenses[tense] ?? []).map(wordOf)

/** "je" + "aime" → "j'aime"; "je" + "suis" → "je suis". */
const withSubject = (subject: string, isFirst: boolean, rest: string) =>
  isFirst && ELIDING_START.test(rest) ? `j'${rest}` : `${subject} ${rest}`

const simpleForm = (
  split: FormSplit,
  person: number,
  isBare: boolean,
): ConjugatedForm => {
  const word = wordOf(split)
  const isWhole = split.stem === ''
  const isElided = person === 0 && ELIDING_START.test(word)
  const parts: FormPart[] = isWhole
    ? [{ text: word, role: 'irregular' }]
    : [
        { text: split.stem, role: 'stem' },
        { text: split.ending, role: 'ending' },
      ]
  return {
    person,
    subject: isBare ? '' : isElided ? "j'" : PRONOUNS[person],
    parts,
    text: isBare ? word : withSubject(PRONOUNS[person], person === 0, word),
    spoken: isBare
      ? word
      : withSubject(SPOKEN_PRONOUNS[person], person === 0, word),
    gap: split.ending,
    isWholeGap: isWhole,
  }
}

const compoundForm = (
  model: VerbModel,
  auxiliary: string,
  person: number,
): ConjugatedForm => {
  const isEtre = model.auxiliary === 'être'
  const shown = isEtre
    ? agree(model.participle, person < 3 ? 'x' : 'xp')
    : model.participle
  const said =
    isEtre && person >= 3 ? agree(model.participle, 'mp') : model.participle
  return {
    person,
    subject:
      person === 0 && ELIDING_START.test(auxiliary) ? "j'" : PRONOUNS[person],
    parts: [
      { text: auxiliary, role: 'auxiliary' },
      { text: shown, role: 'participle' },
    ],
    text: withSubject(PRONOUNS[person], person === 0, `${auxiliary} ${shown}`),
    spoken: withSubject(
      SPOKEN_PRONOUNS[person],
      person === 0,
      `${auxiliary} ${said}`,
    ),
    gap: auxiliary,
    isWholeGap: true,
  }
}

const formsOf = (model: VerbModel, tense: Tense): ConjugatedForm[] | null => {
  if (tense === 'imperatif')
    return model.imperative
      ? model.imperative.map((split, index) =>
          simpleForm(split, IMPERATIVE_PERSONS[index], true),
        )
      : null
  if (isSimpleTense(tense))
    return model.tenses[tense].map((split, person) =>
      simpleForm(split, person, false),
    )
  const auxiliaryTense = AUXILIARY_TENSES[tense]
  if (!auxiliaryTense) return null
  return auxiliaryForms(model.auxiliary, auxiliaryTense).map(
    (auxiliary, person) => compoundForm(model, auxiliary, person),
  )
}

/** The full table of a verb in a tense, or the reason there is none. */
export const conjugate = (verb: string, tense: Tense): Conjugation => {
  const infinitive = verb.trim().toLowerCase()
  const model = verbModel(infinitive)
  if (!model) return { kind: 'unknown', infinitive }
  const forms = formsOf(model, tense)
  if (!forms || forms.length === 0)
    return { kind: 'missing', infinitive, tense }
  return {
    kind: 'forms',
    infinitive,
    tense,
    group: model.group,
    auxiliary: model.auxiliary,
    participle: model.participle,
    forms,
  }
}

/**
 * One form with a precise subject: "elle était partie", "nous mangeons".
 * `null` when the verb is unknown or has no such form.
 */
export const phrase = (
  verb: string,
  tense: Tense,
  subject: Subject,
): string | null => {
  const model = verbModel(verb)
  if (!model) return null
  const { person, agreement } = SUBJECTS[subject]
  const isFirst = subject === 'je'
  if (tense === 'imperatif') {
    const slot = IMPERATIVE_PERSONS.indexOf(person)
    const isAddressed =
      subject === 'tu' || subject === 'nous' || subject === 'vous'
    return model.imperative && isAddressed
      ? wordOf(model.imperative[slot])
      : null
  }
  if (isSimpleTense(tense))
    return withSubject(subject, isFirst, wordOf(model.tenses[tense][person]))
  const auxiliaryTense = AUXILIARY_TENSES[tense]
  if (!auxiliaryTense) return null
  const auxiliary = auxiliaryForms(model.auxiliary, auxiliaryTense)[person]
  const participle =
    model.auxiliary === 'être'
      ? agree(model.participle, agreement)
      : model.participle
  return withSubject(subject, isFirst, `${auxiliary} ${participle}`)
}

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

const unique = <Item>(items: Item[]) =>
  items.filter((item, index) => items.indexOf(item) === index)

/** A label is known by its text and by what it is: an ending ("e:ons") or a whole word ("w:sont"). */
export const tileKey = (text: string, isWhole: boolean) =>
  `${isWhole ? 'w' : 'e'}:${text}`

const tileLabel = (key: string) =>
  key.startsWith('e:') ? `-${key.slice(2)}` : key.slice(2)

/**
 * The labels of a practice challenge: every answer once, plus wrong labels
 * taken from neighbouring tenses once the pupil has solved a challenge.
 */
export const practiceTiles = (
  conjugation: Extract<Conjugation, { kind: 'forms' }>,
  solved: number,
): string[] => {
  const { forms, tense, auxiliary, infinitive } = conjugation
  const answers = unique(
    forms.map((form) => tileKey(form.gap, form.isWholeGap)),
  )
  const auxiliaryTense = AUXILIARY_TENSES[tense]
  const pool = auxiliaryTense
    ? [0, 2, 5].map((person) =>
        tileKey(
          auxiliaryForms(
            auxiliary,
            auxiliaryTense === 'present' ? 'imparfait' : 'present',
          )[person],
          true,
        ),
      )
    : forms.some((form) => !form.isWholeGap)
      ? ENDING_DISTRACTORS[tense].map((ending) => tileKey(ending, false))
      : []
  const count =
    PRACTICE_DISTRACTORS[Math.min(solved, PRACTICE_DISTRACTORS.length - 1)]
  const extra = pool.filter((key) => !answers.includes(key)).slice(0, count)
  return shuffle(
    [...answers, ...extra],
    hashString(`${infinitive}|${tense}|${solved}`),
  )
}

/** The row that receives the next label: the one the pupil chose, else the first one left. */
export const activeRow = (state: ConjugatorState, rows: number) => {
  if (
    state.active !== null &&
    state.active < rows &&
    !state.done.includes(state.active)
  )
    return state.active
  return Array.from({ length: rows }, (_unused, row) => row).find(
    (row) => !state.done.includes(row),
  )
}

/** Tries a label on the active row: the row is completed, or the miss is kept to explain it. */
export const pickTile = (
  state: ConjugatorState,
  forms: ConjugatedForm[],
  key: string,
): ConjugatorState => {
  const row = activeRow(state, forms.length)
  if (row === undefined) return state
  const form = forms[row]
  return tileKey(form.gap, form.isWholeGap) === key
    ? { ...state, done: [...state.done, row], active: null, miss: null }
    : { ...state, miss: { row, tile: key } }
}

export const initialConjugator = (): ConjugatorState => ({
  mode: 'observe',
  verb: 0,
  tense: 0,
  done: [],
  active: null,
  miss: null,
  solved: 0,
})

const cleared = (state: ConjugatorState): ConjugatorState => ({
  ...state,
  done: [],
  active: null,
  miss: null,
})

/** The next verb of the list; after the last one, the next tense. */
export const nextChallenge = (
  state: ConjugatorState,
  verbs: number,
  tenses: number,
  isSolved: boolean,
): ConjugatorState => {
  const verb = (state.verb + 1) % verbs
  return {
    ...cleared(state),
    verb,
    tense: verb === 0 ? (state.tense + 1) % tenses : state.tense,
    solved: state.solved + (isSolved ? 1 : 0),
  }
}

const isGapRole = (role: FormRole) =>
  role === 'ending' || role === 'irregular' || role === 'auxiliary'

const practiceSegment = (
  part: FormPart,
  key: string,
  isDone: boolean,
  missed: string | null,
): RowSegment => {
  const isSpaced = part.role === 'auxiliary'
  if (!isGapRole(part.role))
    return { key, text: part.text, kind: part.role, isSpaced, isFresh: false }
  if (isDone)
    return { key, text: part.text, kind: 'filled', isSpaced, isFresh: true }
  return missed === null
    ? { key, text: '', kind: 'blank', isSpaced, isFresh: false }
    : { key, text: missed, kind: 'missed', isSpaced, isFresh: true }
}

const legendOf = (forms: ConjugatedForm[], locale: Locale) =>
  unique(forms.flatMap((form) => form.parts.map((part) => part.role))).map(
    (role): ConjugatorLegend => ({ role, label: tx(ROLE_NAMES[role], locale) }),
  )

/**
 * Everything the conjugation lab shows for one verb, one tense and one mode,
 * with the handlers bound to `update` and to the voice.
 */
export const buildConjugator = (
  spec: LabSpecOf<'conjugator'>,
  state: ConjugatorState,
  locale: Locale,
  update: (change: (current: ConjugatorState) => ConjugatorState) => void,
  speech: ConjugatorSpeech,
): ConjugatorView => {
  const text = (key: keyof typeof CONJUGATOR_TEXT) =>
    tx(CONJUGATOR_TEXT[key], locale)
  const verbIndex = Math.min(state.verb, spec.verbs.length - 1)
  const tenseIndex = Math.min(state.tense, spec.tenses.length - 1)
  const tense = spec.tenses[tenseIndex]
  const conjugation = conjugate(spec.verbs[verbIndex], tense)
  const forms = conjugation.kind === 'forms' ? conjugation.forms : []
  const isPractice = state.mode === 'practice'
  const names = {
    verb: conjugation.infinitive,
    tense: tx(TENSE_NAMES[tense].inTense, locale),
    count: forms.length,
  }
  const active = isPractice ? activeRow(state, forms.length) : undefined
  const isDone =
    isPractice && forms.length > 0 && state.done.length >= forms.length
  const missedRow = state.miss && isPractice ? state.miss.row : null
  const verbValues = spec.verbs.map((_verb, index) => String(index))
  const modeValues: ConjugatorMode[] = ['observe', 'practice']

  const rows = forms.map((form, row): ConjugatorRowView => {
    const id = `row-${row}`
    const isRowDone = state.done.includes(row)
    const isMissed = missedRow === row && !isRowDone
    const pronoun =
      form.subject === '' ? `(${PRONOUNS[form.person]})` : form.subject
    const listen =
      speech.isSupported && (!isPractice || isRowDone)
        ? {
            label: text('listen'),
            stopLabel: text('stop'),
            isSpeaking: speech.speaking === id,
            onClick: () => speech.onSpeak(id, form.spoken),
          }
        : null
    if (!isPractice)
      return {
        key: id,
        pronoun: pronoun.replace("'", '’'),
        isElided: pronoun.endsWith("'"),
        segments: form.parts.map((part, index) => ({
          key: `${id}-${index}`,
          text: part.text,
          kind: part.role,
          isSpaced: part.role === 'auxiliary',
          isFresh: false,
        })),
        state: 'idle',
        label: tx(form.text, locale),
        listen,
      }
    return {
      key: id,
      pronoun: pronoun.replace("'", '’'),
      isElided: pronoun.endsWith("'"),
      segments: form.parts.map((part, index) =>
        practiceSegment(
          part,
          `${id}-${index}`,
          isRowDone,
          isMissed && state.miss ? state.miss.tile.slice(2) : null,
        ),
      ),
      state: isRowDone
        ? 'right'
        : isMissed
          ? 'wrong'
          : row === active
            ? 'active'
            : 'idle',
      label: isRowDone
        ? tx(form.text, locale)
        : `${PRONOUNS[form.person]}, ${text('toFill')}`,
      onSelect: isRowDone
        ? undefined
        : () => update((current) => ({ ...current, active: row, miss: null })),
      listen,
    }
  })

  const tiles =
    isPractice && conjugation.kind === 'forms' && !isDone
      ? practiceTiles(conjugation, state.solved).map((key): ConjugatorTile => ({
          key,
          label: tileLabel(key),
          state:
            state.miss?.tile === key && missedRow === active ? 'wrong' : 'idle',
          onPick: () => update((current) => pickTile(current, forms, key)),
        }))
      : []

  const message =
    conjugation.kind === 'unknown'
      ? fill(text('unknown'), names)
      : conjugation.kind === 'missing'
        ? fill(text('missing'), names)
        : null

  const stats: StatItem[] =
    conjugation.kind === 'forms'
      ? [
          {
            id: 'group',
            label: text('group'),
            value: tx(GROUP_NAMES[conjugation.group], locale),
          },
          {
            id: 'participle',
            label: text('participle'),
            value: conjugation.participle,
            tone: 'accent',
          },
          {
            id: 'auxiliary',
            label: text('auxiliary'),
            value: conjugation.auxiliary,
          },
          ...(isPractice
            ? [
                {
                  id: 'progress',
                  label: text('progress'),
                  value: `${state.done.length} / ${forms.length}`,
                },
              ]
            : []),
        ]
      : []

  const reading =
    conjugation.kind !== 'forms'
      ? text('readUnknown')
      : tense === 'imperatif'
        ? text('readImperative')
        : AUXILIARY_TENSES[tense]
          ? conjugation.auxiliary === 'être'
            ? fill(text('readEtre'), {
                forms: (['m', 'f', 'mp', 'fp'] as const)
                  .map((mark) => agree(conjugation.participle, mark))
                  .join(', '),
              })
            : text('readAvoir')
          : forms.some((form) => form.isWholeGap)
            ? text('readIrregular')
            : text('readSimple')

  const missedForm = missedRow === null ? undefined : forms[missedRow]

  return {
    mission: {
      text:
        message ??
        (!isPractice
          ? fill(text('observeMission'), names)
          : missedForm
            ? fill(text('practiceWrong'), {
                pronoun: PRONOUNS[missedForm.person],
                hint: tx(CONJUGATOR_HINTS[tense], locale),
              })
            : fill(text('practiceMission'), names)),
      doneText: fill(text('practiceDone'), names),
      isDone,
      nextLabel: text(
        message || (isPractice && !isDone)
          ? 'skip'
          : isPractice
            ? 'next'
            : 'start',
      ),
      onNext:
        isPractice || message
          ? () =>
              update((current) =>
                nextChallenge(
                  current,
                  spec.verbs.length,
                  spec.tenses.length,
                  isDone,
                ),
              )
          : () =>
              update((current) => ({ ...cleared(current), mode: 'practice' })),
    },
    verbs: {
      label: text('verb'),
      options: spec.verbs.map((verb, index) => ({
        value: String(index),
        label: verb,
      })),
      value: String(verbIndex),
      onChange: (next: string[]) =>
        update((current) => ({
          ...cleared(current),
          verb: Number(pickedValue(next, String(current.verb), verbValues)),
        })),
    },
    tenses: {
      label: text('tense'),
      options: spec.tenses.map((option, index) => ({
        value: String(index),
        label: tx(TENSE_NAMES[option].label, locale),
      })),
      value: String(tenseIndex),
      onChange: (event: ChangeEvent<HTMLSelectElement>) => {
        const picked = Number(event.target.value)
        if (!Number.isInteger(picked) || picked < 0) return
        update((current) => ({
          ...cleared(current),
          tense: Math.min(picked, spec.tenses.length - 1),
        }))
      },
    },
    modes: {
      label: text('mode'),
      options: [
        { value: 'observe', label: text('observe') },
        { value: 'practice', label: text('practice') },
      ],
      value: state.mode,
      onChange: (next: string[]) =>
        update((current) => ({
          ...cleared(current),
          mode: pickedValue(next, current.mode, modeValues),
        })),
    },
    title: `${conjugation.infinitive} · ${TENSE_NAMES[tense].name}`,
    message,
    rows,
    legend: legendOf(forms, locale),
    tiles,
    tilesLabel: text('tiles'),
    listenAll:
      speech.isSupported && !isPractice && forms.length > 0
        ? {
            label: text('listenAll'),
            stopLabel: text('stop'),
            isSpeaking: speech.speaking === 'all',
            onClick: () =>
              speech.onSpeak(
                'all',
                forms.map((form) => form.spoken).join(', '),
              ),
          }
        : null,
    stats,
    reading,
  }
}
