import { pickedValue } from '@/lib/controls/utils'
import type { ItemState } from '@/lib/exercises/types'
import { GRAMMAR_TAGS } from '@/lib/grammar/constants'
import type { L10n, Locale } from '@/lib/i18n/types'
import { typeset } from '@/lib/i18n/utils'
import {
  AGREEMENT_FORMS,
  AGREEMENT_MARGIN,
  AGREEMENT_MODES,
  AGREEMENT_READINGS,
  AGREEMENT_TEXT,
  AGREEMENT_VIEW_HEIGHT,
  AGREEMENT_VIEW_WIDTH,
  ARROW_SIZE,
  ARROW_TIP,
  BADGE_CHAR,
  BADGE_HEIGHT,
  BADGE_PADDING,
  BADGE_TOP,
  CARD_CHAR,
  CARD_FONT,
  CARD_GAP,
  CARD_HEIGHT,
  CARD_MIN_FONT,
  CARD_MIN_WIDTH,
  CARD_PADDING,
  CARD_TOP,
  CHALLENGE_TARGETS,
  FEATURE_NAMES,
  FORM_BY_FEATURES,
  FORM_FEATURES,
  GENDERS,
  NUMBERS,
  OBSERVE_TARGETS,
  SLOT_KEYS,
} from '@/lib/labs/agreement/constants'
import type {
  AgreementFeature,
  AgreementForm,
  AgreementMission,
  AgreementPhrase,
  AgreementSpec,
  AgreementState,
  AgreementUpdate,
  AgreementView,
  ArcView,
  BadgeView,
  CardLayout,
  CardState,
  CardView,
  PickRow,
  SwitchView,
  WordForms,
  WordSegments,
} from '@/lib/labs/agreement/types'
import { hashString, shuffle } from '@/lib/random/utils'

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

/** A sentence of the lab in the reader's language, with its blanks filled. */
const say = (
  text: L10n,
  locale: Locale,
  values: Record<string, string | number> = {},
) => typeset(fill(text[locale], values))

const sum = (values: number[]) =>
  values.reduce((total, value) => total + value, 0)

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max)

/** How many letters two words share from their first letter on. */
export const commonPrefixLength = (left: string, right: string) => {
  const limit = Math.min(left.length, right.length)
  const firstGap = Array.from(
    { length: limit },
    (_unused, index) => index,
  ).find((index) => left[index] !== right[index])
  return firstGap ?? limit
}

/** One word of the group in its four forms. */
export const wordForms = (
  phrase: AgreementPhrase,
  slot: number,
): WordForms => ({
  ms: phrase.ms[slot],
  fs: phrase.fs[slot],
  mp: phrase.mp[slot],
  fp: phrase.fp[slot],
})

/**
 * Cuts a form into what it shares with the masculine singular, what the
 * feminine changes and what the plural changes: "petit" + "e" + "s".
 */
export const wordSegments = (
  forms: WordForms,
  form: AgreementForm,
): WordSegments => {
  const word = forms[form]
  const stemLength = commonPrefixLength(word, forms.ms)
  const stem = word.slice(0, stemLength)
  const rest = word.slice(stemLength)
  if (form === 'ms') return { stem: word, gender: '', number: '' }
  if (form === 'fs') return { stem, gender: rest, number: '' }
  if (form === 'mp') return { stem, gender: '', number: rest }
  const numberStart = Math.max(stemLength, commonPrefixLength(word, forms.fs))
  return {
    stem,
    gender: word.slice(stemLength, numberStart),
    number: word.slice(numberStart),
  }
}

/** The group as it is written: no space after an elided "l’". */
export const phraseText = (words: readonly string[]) =>
  words
    .filter((word) => word !== '')
    .reduce(
      (text, word) =>
        text === '' || /['’]$/.test(text)
          ? `${text}${word}`
          : `${text} ${word}`,
      '',
    )

/**
 * The phrase and the form of a challenge. Each new round over the phrases
 * shifts the forms by one, so every phrase meets every form.
 */
export const missionAt = (
  index: number,
  phraseCount: number,
  targets: readonly AgreementForm[],
): AgreementMission => {
  const phrase = index % phraseCount
  const round = Math.floor(index / phraseCount)
  return { phrase, target: targets[(phrase + round) % targets.length] }
}

/** The features on which a form differs from the one asked for. */
export const wrongFeatures = (
  form: AgreementForm,
  target: AgreementForm,
): AgreementFeature[] => [
  ...(FORM_FEATURES[form].gender === FORM_FEATURES[target].gender
    ? []
    : ['gender' as const]),
  ...(FORM_FEATURES[form].number === FORM_FEATURES[target].number
    ? []
    : ['number' as const]),
]

/**
 * Among the forms written like the picked word, the one nearest to the form
 * asked for: "heureux" is masculine singular and plural, so against a feminine
 * plural only its gender is wrong.
 */
export const closestForm = (
  forms: WordForms,
  picked: string,
  target: AgreementForm,
): AgreementForm | undefined =>
  AGREEMENT_FORMS.filter((form) => forms[form] === picked).sort(
    (left, right) =>
      wrongFeatures(left, target).length - wrongFeatures(right, target).length,
  )[0]

/** The different spellings of a word, in an order that changes with each challenge. */
export const pickOptions = (forms: WordForms, seed: string) => {
  const texts = [...new Set(AGREEMENT_FORMS.map((form) => forms[form]))]
  return shuffle(texts, hashString(`${seed}:${texts.join('|')}`))
}

/**
 * Three cards in a row, each wide enough for the longest of its four forms so
 * the row does not move when the switches do. Long words shrink the font, and
 * past the smallest font the cards themselves, so nothing leaves the view.
 */
export const cardLayout = (lengths: number[]): CardLayout => {
  const gaps = CARD_GAP * (lengths.length - 1)
  const room = AGREEMENT_VIEW_WIDTH - 2 * AGREEMENT_MARGIN - gaps
  const widthsAt = (size: number) =>
    lengths.map((length) =>
      Math.max(
        CARD_MIN_WIDTH,
        Math.ceil(length * size * CARD_CHAR) + CARD_PADDING,
      ),
    )
  const sizes = Array.from(
    { length: CARD_FONT - CARD_MIN_FONT + 1 },
    (_unused, step) => CARD_FONT - step,
  )
  const fontSize =
    sizes.find((size) => sum(widthsAt(size)) <= room) ?? CARD_MIN_FONT
  const natural = widthsAt(fontSize)
  const shrink = Math.min(1, room / sum(natural))
  const widths = natural.map((width) => width * shrink)
  const start = (AGREEMENT_VIEW_WIDTH - sum(widths) - gaps) / 2

  return {
    fontSize,
    boxes: widths.map((width, index) => {
      const x = start + sum(widths.slice(0, index)) + CARD_GAP * index
      const inner = Math.max(width - 10, 8)
      return {
        x,
        width,
        centre: x + width / 2,
        textLength:
          lengths[index] * fontSize * CARD_CHAR > inner ? inner : undefined,
      }
    }),
  }
}

/** The label above the noun that says its gender and number. */
export const badgeBox = (text: string, nounCentre: number): BadgeView => {
  const width = Math.min(
    [...text].length * BADGE_CHAR + BADGE_PADDING,
    AGREEMENT_VIEW_WIDTH - 2 * AGREEMENT_MARGIN,
  )
  const x = clamp(
    nounCentre - width / 2,
    AGREEMENT_MARGIN,
    AGREEMENT_VIEW_WIDTH - AGREEMENT_MARGIN - width,
  )
  return { x, width, centre: x + width / 2, text }
}

/**
 * The arrow from the badge to a word that agrees with the noun: out of the
 * side of the badge, then down onto the card. When the card sits under the
 * badge the arrow drops straight from it.
 */
export const agreementArc = (
  key: string,
  badge: BadgeView,
  target: number,
): ArcView => {
  const middle = BADGE_TOP + BADGE_HEIGHT / 2
  const end = ARROW_TIP - ARROW_SIZE * 1.6
  const isLeft = target < badge.centre
  const from = isLeft ? badge.x : badge.x + badge.width
  const isAside = isLeft ? target < from - 6 : target > from + 6
  return {
    key,
    path: isAside
      ? `M ${from} ${middle} C ${target} ${middle} ${target} ${middle} ${target} ${end}`
      : `M ${target} ${BADGE_TOP + BADGE_HEIGHT} V ${end}`,
    head: `${target - ARROW_SIZE},${end} ${target + ARROW_SIZE},${end} ${target},${ARROW_TIP}`,
  }
}

export const agreementViewBox = () =>
  `0 0 ${AGREEMENT_VIEW_WIDTH} ${AGREEMENT_VIEW_HEIGHT}`

export const initialAgreement = (): AgreementState => ({
  mode: 'observer',
  observed: 0,
  challenged: 0,
  form: 'ms',
  picks: [null, null, null],
})

/** Puts a word in a slot of the "défi". */
export const pickWord = (
  state: AgreementState,
  slot: number,
  word: string,
): AgreementState => ({
  ...state,
  picks: state.picks.map((pick, index) => (index === slot ? word : pick)),
})

export const nextMission = (state: AgreementState): AgreementState =>
  state.mode === 'defi'
    ? { ...state, challenged: state.challenged + 1, picks: [null, null, null] }
    : { ...state, observed: state.observed + 1, form: 'ms' }

/** "« élève » et « rouge »": words quoted and joined as each language does. */
const quoteList = (words: string[], locale: Locale) => {
  const quoted = words.map((word) =>
    locale === 'fr' ? `« ${word} »` : `«${word}»`,
  )
  const last = words[words.length - 1] ?? ''
  const and =
    locale === 'fr' ? 'et' : /^h?i(?![aeiouáéó])/i.test(last) ? 'e' : 'y'
  return quoted.length < 2
    ? quoted.join('')
    : `${quoted.slice(0, -1).join(', ')} ${and} ${quoted[quoted.length - 1]}`
}

/**
 * Everything the agreement lab draws for one state and one language, with the
 * handlers bound to `update`.
 */
export const buildAgreement = (
  spec: AgreementSpec,
  state: AgreementState,
  locale: Locale,
  update: AgreementUpdate,
): AgreementView => {
  const text = (key: keyof typeof AGREEMENT_TEXT) =>
    say(AGREEMENT_TEXT[key], locale)
  const isChallenge = state.mode === 'defi'
  const count = spec.phrases.length
  const mission = isChallenge
    ? missionAt(state.challenged, count, CHALLENGE_TARGETS)
    : missionAt(state.observed, count, OBSERVE_TARGETS)
  const phrase = spec.phrases[mission.phrase]
  const target = mission.target
  const shown = isChallenge ? target : state.form
  const features = FORM_FEATURES[shown]
  const forms = SLOT_KEYS.map((_key, slot) => wordForms(phrase, slot))
  const names = {
    gender: FEATURE_NAMES[FORM_FEATURES[target].gender][locale],
    number: FEATURE_NAMES[FORM_FEATURES[target].number][locale],
    phrase: phraseText(phrase[target]),
  }

  const picks = SLOT_KEYS.map((_key, slot) => state.picks[slot] ?? null)
  const isComplete = picks.every((pick) => pick !== null)
  const isRight = (slot: number) => picks[slot] === forms[slot][target]
  const isDone = isChallenge
    ? isComplete && SLOT_KEYS.every((_key, slot) => isRight(slot))
    : state.form === target

  const layout = cardLayout(
    forms.map((word) =>
      Math.max(1, ...AGREEMENT_FORMS.map((form) => [...word[form]].length)),
    ),
  )
  const cardState = (slot: number): CardState => {
    if (!isChallenge) return 'idle'
    if (picks[slot] === null) return 'empty'
    if (!isComplete) return 'idle'
    return isRight(slot) ? 'right' : 'wrong'
  }
  const segmentsOf = (slot: number): WordSegments => {
    if (!isChallenge || isDone) return wordSegments(forms[slot], shown)
    return { stem: picks[slot] ?? text('empty'), gender: '', number: '' }
  }
  const cards: CardView[] = layout.boxes.map((box, slot) => {
    const segments = segmentsOf(slot)
    const word = `${segments.stem}${segments.gender}${segments.number}`
    return {
      ...box,
      key: SLOT_KEYS[slot],
      wordKey: `${SLOT_KEYS[slot]}-${mission.phrase}-${word}`,
      caption: typeset(GRAMMAR_TAGS[SLOT_KEYS[slot]].label[locale]),
      state: cardState(slot),
      segments,
      fontSize: layout.fontSize,
      textY: CARD_TOP + CARD_HEIGHT / 2 + layout.fontSize * 0.35,
    }
  })

  const badge = badgeBox(
    `${FEATURE_NAMES[features.gender][locale]} · ${FEATURE_NAMES[features.number][locale]}`,
    layout.boxes[1].centre,
  )
  const arcs: ArcView[] = [
    agreementArc('determinant', badge, layout.boxes[0].centre),
    agreementArc('adjectif', badge, layout.boxes[2].centre),
  ]

  const setForm = (pick: (current: AgreementForm) => AgreementForm) => () =>
    update((current) => ({ ...current, form: pick(current.form) }))
  const switches: SwitchView[] = isChallenge
    ? []
    : [
        {
          key: 'gender',
          label: text('gender'),
          options: GENDERS.map((gender) => ({
            value: gender,
            label: FEATURE_NAMES[gender][locale],
            isOn: features.gender === gender,
            onPick: setForm(
              (form) => FORM_BY_FEATURES[gender][FORM_FEATURES[form].number],
            ),
          })),
        },
        {
          key: 'number',
          label: text('number'),
          options: NUMBERS.map((number) => ({
            value: number,
            label: FEATURE_NAMES[number][locale],
            isOn: features.number === number,
            onPick: setForm(
              (form) => FORM_BY_FEATURES[FORM_FEATURES[form].gender][number],
            ),
          })),
        },
      ]

  const optionState = (slot: number, option: string): ItemState => {
    if (picks[slot] !== option) return 'idle'
    if (!isComplete) return 'checked'
    return isRight(slot) ? 'right' : 'wrong'
  }
  const rows: PickRow[] = isChallenge
    ? SLOT_KEYS.map((key, slot) => ({
        key,
        label: typeset(GRAMMAR_TAGS[key].label[locale]),
        options: pickOptions(forms[slot], `${state.challenged}:${slot}`).map(
          (option) => ({
            key: `${key}-${option}`,
            text: option === '' ? '—' : option,
            state: optionState(slot, option),
            isPicked: picks[slot] === option,
            isLocked: isDone,
            onPick: () => update((current) => pickWord(current, slot, option)),
          }),
        ),
      }))
    : []

  const firstWrong =
    isChallenge && isComplete
      ? SLOT_KEYS.findIndex((_key, slot) => !isRight(slot))
      : -1
  const hint = () => {
    const word = picks[firstWrong] ?? ''
    const form = closestForm(forms[firstWrong], word, target) ?? 'ms'
    const wrong = wrongFeatures(form, target)
    return wrong.length === 1
      ? say(AGREEMENT_TEXT.wrongOne, locale, {
          word,
          feature: names[wrong[0]],
        })
      : say(AGREEMENT_TEXT.wrongBoth, locale, { ...names, word })
  }

  const unchanged = SLOT_KEYS.map((_key, slot) => forms[slot])
    .filter((word) => word[shown] !== '' && word[shown] === word.ms)
    .map((word) => word[shown])
  const sameNote =
    shown === 'ms' || unchanged.length === 0
      ? ''
      : ` ${say(
          AGREEMENT_TEXT[unchanged.length === 1 ? 'sameOne' : 'sameMany'],
          locale,
          { words: quoteList(unchanged, locale) },
        )}`
  const changed = forms.filter((word) => word[shown] !== word.ms).length
  const featureText = `${FEATURE_NAMES[features.gender][locale]} ${FEATURE_NAMES[features.number][locale]}`
  const challengeTotal = count * CHALLENGE_TARGETS.length

  return {
    viewBox: agreementViewBox(),
    stageLabel: `${
      isChallenge && !isDone
        ? picks.map((pick) => pick ?? '?').join(' ')
        : phraseText(phrase[shown])
    } (${featureText})`,
    cards,
    arcs,
    badge,
    stemX: layout.boxes[1].centre,
    modes: {
      label: text('modes'),
      options: AGREEMENT_MODES.map((mode) => ({
        value: mode,
        label: text(mode),
      })),
      value: state.mode,
      onChange: (next) =>
        update((current) => ({
          ...current,
          mode: pickedValue(next, current.mode, AGREEMENT_MODES),
        })),
    },
    switches,
    rows,
    mission: {
      text:
        firstWrong >= 0
          ? hint()
          : say(
              AGREEMENT_TEXT[
                isChallenge ? 'challengeMission' : 'observeMission'
              ],
              locale,
              names,
            ),
      doneText: say(
        AGREEMENT_TEXT[isChallenge ? 'challengeDone' : 'observeDone'],
        locale,
        names,
      ),
      isDone,
      nextLabel: text(isDone ? 'next' : 'skip'),
      onNext: () => update(nextMission),
    },
    stats: isChallenge
      ? [
          {
            id: 'target',
            label: text('target'),
            value: featureText,
            tone: isDone ? 'good' : 'accent',
          },
          {
            id: 'counter',
            label: text('counter'),
            value: `${(state.challenged % challengeTotal) + 1} / ${challengeTotal}`,
          },
        ]
      : [
          {
            id: 'form',
            label: text('form'),
            value: featureText,
            tone: 'accent',
          },
          {
            id: 'changed',
            label: text('changed'),
            value: `${changed} / ${SLOT_KEYS.length}`,
          },
        ],
    reading: isChallenge
      ? text('readChallenge')
      : `${say(AGREEMENT_READINGS[shown], locale)}${sameNote}`,
  }
}
