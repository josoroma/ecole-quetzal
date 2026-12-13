import type { ChoiceOption, StatItem } from '@/lib/controls/types'
import type { ItemState } from '@/lib/exercises/types'
import type { LabSpecOf } from '@/lib/labs/types'

export type DialogueLine = LabSpecOf<'dialogue'>['lines'][number]

export type DialogueLanguage = LabSpecOf<'dialogue'>['language']

export type DialogueMode = 'read' | 'role' | 'order'

export type DialogueState = {
  mode: DialogueMode
  /** Read: lines already listened to (or read aloud by the pupil). */
  heard: number[]
  /** Read: lines whose translation is open. */
  translated: number[]
  isAllTranslated: boolean
  /** Role: position of the speaker the pupil plays. */
  role: number
  /** Role: the next line to come. Earlier lines are on screen. */
  turn: number
  /** Order: a larger set of lines in each round. */
  round: number
  /** Order: lines put back in place, in order. */
  placed: number[]
  /** Order: the last line that did not belong yet. */
  miss: number | null
}

/** What the lab needs from `useSpeech`. */
export type DialogueSpeech = {
  isSupported: boolean
  speaking: string | null
  isSlow: boolean
  onSpeak: (id: string, text: string) => void
  onToggleSlow: () => void
}

export type DialogueAction = {
  label: string
  onClick: () => void
}

export type BubbleState = 'idle' | 'heard' | 'speaking' | 'pending' | 'right'

export type BubbleView = {
  key: string
  speaker: string
  /** 0, 1 or 2: picks the colour and, for 0 and 2, the left side. */
  side: number
  /** Absent while the pupil has to say the line first. */
  text: string | null
  /** The meaning shown instead of the text, to help the pupil say it. */
  cue: string | null
  translation: string | null
  state: BubbleState
  listen: (DialogueAction & { isSpeaking: boolean }) | null
  translate: (DialogueAction & { isOn: boolean }) | null
}

export type TrayItemView = {
  key: string
  speaker: string
  side: number
  text: string
  state: ItemState
  onPick: () => void
}

export type DialogueView = {
  language: DialogueLanguage
  modes: {
    label: string
    options: ChoiceOption[]
    value: string
    onChange: (next: string[]) => void
  }
  roles: {
    label: string
    options: ChoiceOption[]
    value: string
    onChange: (next: string[]) => void
  } | null
  mission: {
    text: string
    doneText: string
    isDone: boolean
    nextLabel: string
    onNext: () => void
  }
  bubbles: BubbleView[]
  tray: TrayItemView[]
  trayLabel: string
  playAll: (DialogueAction & { stopLabel: string; isSpeaking: boolean }) | null
  translateAll: (DialogueAction & { isOn: boolean }) | null
  advance: DialogueAction | null
  slow: { label: string; isOn: boolean; onToggle: () => void } | null
  stats: StatItem[]
  reading: string
}

export type DialogueBubbleProps = {
  bubble: BubbleView
  language: DialogueLanguage
}

export type DialogueTrayProps = {
  items: TrayItemView[]
  label: string
  language: DialogueLanguage
}
