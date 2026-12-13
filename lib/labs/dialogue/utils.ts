import type { StatItem } from '@/lib/controls/types'
import { pickedValue } from '@/lib/controls/utils'
import type { Locale } from '@/lib/i18n/types'
import { tx } from '@/lib/i18n/utils'
import {
  DIALOGUE_MODES,
  DIALOGUE_TEXT,
  ORDER_ROUNDS,
} from '@/lib/labs/dialogue/constants'
import type {
  BubbleState,
  BubbleView,
  DialogueLine,
  DialogueMode,
  DialogueSpeech,
  DialogueState,
  DialogueView,
  TrayItemView,
} from '@/lib/labs/dialogue/types'
import type { LabSpecOf } from '@/lib/labs/types'
import { hashString, scramble } from '@/lib/random/utils'

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    String(values[key] ?? ''),
  )

/** The speakers in the order they first talk. */
export const speakersOf = (lines: DialogueLine[]) =>
  lines.reduce<string[]>(
    (found, line) =>
      found.includes(line.speaker) ? found : [...found, line.speaker],
    [],
  )

/** How many lines the ordering game uses in a round. */
export const orderSize = (lines: DialogueLine[], round: number) =>
  Math.min(lines.length, ORDER_ROUNDS[Math.min(round, ORDER_ROUNDS.length - 1)])

/** The lines of an ordering round, shuffled so they never come in the right order. */
export const orderTray = (lines: DialogueLine[], round: number) => {
  const size = orderSize(lines, round)
  const seed =
    hashString(lines.map((line) => line.text).join('|')) + round * 977
  return scramble(
    Array.from({ length: size }, (_item, index) => index),
    seed,
  )
}

const sameLine = (first: DialogueLine, second: DialogueLine) =>
  first.speaker === second.speaker && first.text === second.text

export const initialDialogue = (): DialogueState => ({
  mode: 'read',
  heard: [],
  translated: [],
  isAllTranslated: false,
  role: 0,
  turn: 0,
  round: 0,
  placed: [],
  miss: null,
})

/** A fresh start in a mode. What was heard stays heard. */
export const enterMode = (
  state: DialogueState,
  mode: DialogueMode,
  change: Partial<DialogueState> = {},
): DialogueState => ({
  ...initialDialogue(),
  heard: state.heard,
  translated: state.translated,
  isAllTranslated: state.isAllTranslated,
  mode,
  ...change,
})

const addOnce = (list: number[], value: number) =>
  list.includes(value) ? list : [...list, value]

/**
 * A tap on a line in the ordering game. It is placed when it is the next line
 * (or an identical one); otherwise the miss is remembered.
 */
export const pickOrder = (
  state: DialogueState,
  lines: DialogueLine[],
  index: number,
): DialogueState => {
  const expected = lines[state.placed.length]
  if (!expected || state.placed.includes(index)) return state
  return sameLine(lines[index], expected)
    ? { ...state, placed: [...state.placed, index], miss: null }
    : { ...state, miss: index }
}

/** The first role is the second speaker: the pupil answers the one who starts. */
const firstRole = (speakers: string[]) => (speakers.length > 1 ? 1 : 0)

/**
 * Everything the dialogue shows for one mode and one state, with the handlers
 * bound to `update` and to the voice.
 */
export const buildDialogue = (
  spec: LabSpecOf<'dialogue'>,
  state: DialogueState,
  locale: Locale,
  update: (change: (current: DialogueState) => DialogueState) => void,
  speech: DialogueSpeech,
): DialogueView => {
  const text = (key: keyof typeof DIALOGUE_TEXT) =>
    tx(DIALOGUE_TEXT[key], locale)
  const { lines } = spec
  const speakers = speakersOf(lines)
  const sideOf = (line: DialogueLine) =>
    Math.min(speakers.indexOf(line.speaker), 2)
  const isSilent = !speech.isSupported
  const total = lines.length
  const say = (id: string, index: number) =>
    speech.onSpeak(id, lines[index].text)

  const bubble = (
    index: number,
    overrides: Partial<BubbleView> = {},
  ): BubbleView => {
    const line = lines[index]
    const id = `line-${index}`
    const isSpeaking = speech.speaking === id
    const isOpen = state.isAllTranslated || state.translated.includes(index)
    const stateName: BubbleState = isSpeaking
      ? 'speaking'
      : state.heard.includes(index)
        ? 'heard'
        : 'idle'
    return {
      key: id,
      speaker: line.speaker,
      side: sideOf(line),
      text: line.text,
      cue: null,
      translation: isOpen ? tx(line.translation, locale) : null,
      state: stateName,
      listen: {
        label: text(isSilent ? 'markRead' : 'listen'),
        isSpeaking,
        onClick: () => {
          say(id, index)
          update((current) => ({
            ...current,
            heard: addOnce(current.heard, index),
          }))
        },
      },
      translate: null,
      ...overrides,
    }
  }

  const base = {
    language: spec.language,
    modes: {
      label: text('mode'),
      options: DIALOGUE_MODES.map((mode) => ({
        value: mode,
        label: text(mode),
      })),
      value: state.mode,
      onChange: (next: string[]) => {
        const picked = pickedValue(next, state.mode, DIALOGUE_MODES)
        if (picked === state.mode) return
        update((current) =>
          enterMode(
            current,
            picked,
            picked === 'role' ? { role: firstRole(speakers) } : {},
          ),
        )
      },
    },
    roles: null,
    tray: [],
    trayLabel: text('tray'),
    playAll: null,
    translateAll: null,
    advance: null,
    slow: isSilent
      ? null
      : {
          label: text('slower'),
          isOn: speech.isSlow,
          onToggle: speech.onToggleSlow,
        },
  }
  const silentNote = isSilent ? text('silent') : ''

  if (state.mode === 'role') {
    const role = Math.min(state.role, speakers.length - 1)
    const me = speakers[role]
    const isDone = state.turn >= total
    const turn = Math.min(state.turn, total - 1)
    const upcoming = lines[turn]
    const isMine = upcoming.speaker === me
    const done = lines.filter(
      (line, index) => line.speaker === me && index < state.turn,
    ).length
    const mine = lines.filter((line) => line.speaker === me).length
    const bubbles = lines
      .slice(0, state.turn)
      .map((_line, index) => bubble(index))
    if (!isDone && isMine)
      bubbles.push(
        bubble(turn, {
          text: null,
          cue: tx(upcoming.translation, locale),
          state: 'pending',
          listen: null,
        }),
      )
    const stats: StatItem[] = [
      {
        id: 'said',
        label: text('said'),
        value: `${done} / ${mine}`,
        tone: isDone ? 'good' : 'default',
      },
      { id: 'role', label: text('roleLabel'), value: me },
    ]
    const values = { speaker: me }
    return {
      ...base,
      roles: {
        label: text('roleLabel'),
        options: speakers.map((speaker, index) => ({
          value: String(index),
          label: speaker,
        })),
        value: String(role),
        onChange: (next) => {
          const picked = Number(next[next.length - 1])
          if (Number.isInteger(picked) && picked !== role)
            update((current) => enterMode(current, 'role', { role: picked }))
        },
      },
      mission: {
        text: isDone
          ? ''
          : isMine
            ? fill(text('roleSay'), values)
            : fill(text(isSilent ? 'roleListenSilent' : 'roleListen'), {
                speaker: upcoming.speaker,
              }),
        doneText: fill(text('roleDone'), values),
        isDone,
        nextLabel: text(isDone ? 'nextRole' : 'skip'),
        onNext: () =>
          update((current) =>
            enterMode(current, 'role', {
              role: (role + 1) % speakers.length,
            }),
          ),
      },
      bubbles,
      advance: isDone
        ? null
        : {
            label: text(isMine ? 'showMine' : 'hearNext'),
            onClick: () => {
              say(`line-${turn}`, turn)
              update((current) => ({
                ...current,
                turn: current.turn + 1,
                heard: addOnce(current.heard, turn),
              }))
            },
          },
      stats,
      reading: text('roleReading') + silentNote,
    }
  }

  if (state.mode === 'order') {
    const size = orderSize(lines, state.round)
    const isDone = state.placed.length === size
    const trayOrder = orderTray(lines, state.round).filter(
      (index) => !state.placed.includes(index),
    )
    const tray: TrayItemView[] = trayOrder.map((index) => ({
      key: `tray-${index}`,
      speaker: lines[index].speaker,
      side: sideOf(lines[index]),
      text: lines[index].text,
      state: state.miss === index ? 'wrong' : 'idle',
      onPick: () => {
        const next = lines[state.placed.length]
        if (next && sameLine(lines[index], next)) say(`line-${index}`, index)
        update((current) => pickOrder(current, lines, index))
      },
    }))
    const previous = state.placed.length
      ? lines[state.placed.length - 1].text
      : null
    const stats: StatItem[] = [
      {
        id: 'placed',
        label: text('placed'),
        value: `${state.placed.length} / ${size}`,
        tone: isDone ? 'good' : 'default',
      },
      { id: 'round', label: text('round'), value: String(state.round + 1) },
    ]
    const isLastRound = size === total
    return {
      ...base,
      mission: {
        text:
          state.miss !== null
            ? previous
              ? fill(text('orderMiss'), { previous })
              : text('orderFirst')
            : fill(text('orderMission'), {
                placed: state.placed.length,
                total: size,
              }),
        doneText: fill(text('orderDone'), { total: size }),
        isDone,
        nextLabel: text(
          isDone ? (isLastRound ? 'again' : 'nextOrder') : 'skip',
        ),
        onNext: () =>
          update((current) =>
            enterMode(current, 'order', {
              round: isDone && isLastRound ? 0 : current.round + 1,
            }),
          ),
      },
      bubbles: state.placed.map((index) =>
        bubble(index, { state: isDone ? 'right' : 'idle' }),
      ),
      tray,
      stats,
      reading: text('orderReading') + silentNote,
    }
  }

  const isAllOpen = state.isAllTranslated
  const heard = state.heard.length
  const counts = { heard, total }
  const stats: StatItem[] = [
    {
      id: 'heard',
      label: text(isSilent ? 'readCount' : 'heardCount'),
      value: `${heard} / ${total}`,
      tone: heard === total ? 'good' : 'default',
    },
    {
      id: 'translated',
      label: text('translated'),
      value: `${isAllOpen ? total : state.translated.length} / ${total}`,
    },
  ]
  return {
    ...base,
    mission: {
      text: fill(text(isSilent ? 'readMissionSilent' : 'readMission'), counts),
      doneText: fill(text('readDone'), counts),
      isDone: heard === total,
      nextLabel: text('toRole'),
      onNext: () =>
        update((current) =>
          enterMode(current, 'role', { role: firstRole(speakers) }),
        ),
    },
    bubbles: lines.map((_line, index) => {
      const isOpen = isAllOpen || state.translated.includes(index)
      return bubble(index, {
        translate: {
          label: text(isOpen ? 'hideTranslation' : 'translate'),
          isOn: isOpen,
          onClick: () =>
            update((current) => ({
              ...current,
              isAllTranslated: false,
              translated: isOpen
                ? current.translated.filter((other) => other !== index)
                : [...current.translated, index],
            })),
        },
      })
    }),
    playAll: isSilent
      ? null
      : {
          label: text('playAll'),
          stopLabel: text('stop'),
          isSpeaking: speech.speaking === 'all',
          onClick: () => {
            speech.onSpeak('all', lines.map((line) => line.text).join(' '))
            update((current) => ({
              ...current,
              heard: lines.map((_line, index) => index),
            }))
          },
        },
    translateAll: {
      label: text(isAllOpen ? 'hideAll' : 'translateAll'),
      isOn: isAllOpen,
      onClick: () =>
        update((current) => ({
          ...current,
          isAllTranslated: !current.isAllTranslated,
          translated: [],
        })),
    },
    stats,
    reading: text('readReading') + silentNote,
  }
}
