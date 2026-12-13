import type { IconSvgElement } from '@hugeicons/react'

import type { LessonRef } from '@/lib/content/types'
import type { SubjectId, SubjectStyle } from '@/lib/course/types'
import type { Locale } from '@/lib/i18n/types'
import type { MascotMood } from '@/lib/mascot/types'
import type { Profile, Vault } from '@/lib/progress/schema'

export type DashboardViewProps = {
  lessons: LessonRef[]
  locale: Locale
}

export type DashboardBoardProps = {
  lessons: LessonRef[]
}

/** Numbers and names put into a sentence of the dashboard. */
export type TextValues = Record<string, string | number>

/** What the pupil did from Monday to today. */
export type WeekSummary = {
  answers: number
  correct: number
  activeDays: number
  /** Lessons touched this week. */
  lessons: number
}

export type LinkView = {
  href: string
  label: string
}

export type PupilSummaryView = {
  greeting: string
  avatar: Profile['avatar']
  mood: MascotMood
  sentences: string[]
  streak: string
  hasStreak: boolean
  /** The lesson to open, shown when the week is still empty. */
  next: (LinkView & { title: string }) | null
}

export type ActivityCell = {
  day: string
  x: number
  y: number
  /** 0 (nothing) to 4 (a very full day). */
  level: number
  isToday: boolean
  isFuture: boolean
  label: string
}

export type ActivityHeading = {
  x: number
  label: string
}

export type ActivityRow = {
  day: string
  date: string
  answers: string
  correct: string
}

export type ActivityGridView = {
  width: number
  height: number
  size: number
  headings: ActivityHeading[]
  cells: ActivityCell[]
  /** The days with answers, newest first: the grid in figures. */
  rows: ActivityRow[]
  summary: string
  isEmpty: boolean
}

export type SubjectBarView = {
  id: SubjectId
  title: string
  href: string
  icon: IconSvgElement
  style: SubjectStyle
  /** CSS width of the filled part: "25%". */
  width: string
  doneLabel: string
  starsLabel: string
}

export type ChartTick = {
  y: number
  labelY: number
  label: string
}

export type ChartPoint = {
  key: string
  x: number
  y: number
  labelY: number
  /** The mark as written above the point: "16,5". */
  label: string
  /** The day under the point: "12/12". */
  date: string
}

export type MarkRow = {
  key: string
  date: string
  mark: string
}

export type MarksChartView = {
  isEmpty: boolean
  width: number
  height: number
  left: number
  right: number
  middle: number
  tickX: number
  dateY: number
  titleY: number
  ticks: ChartTick[]
  points: ChartPoint[]
  /** The `points` attribute of the line. */
  line: string
  label: string
  caption: string
  rows: MarkRow[]
}

export type ToolCardId = 'mental' | 'dictations' | 'writings' | 'experiments'

export type ToolCardView = {
  id: ToolCardId
  title: string
  icon: IconSvgElement
  /** What the pupil has done, or the first step when there is nothing yet. */
  lines: string[]
  isEmpty: boolean
  link: LinkView
}

export type ScaleLevelView = {
  stars: number
  /** The wording of the school report: "Atteints". */
  report: string
  /** What it means in the course: "quiz réussi". */
  course: string
}

export type ScaleRowView = {
  id: SubjectId
  title: string
  /** Lessons at 0, 1, 2 and 3 stars. */
  counts: number[]
}

export type NextLookKind = 'retry' | 'start' | 'strengthen' | 'none'

export type NextLookView = {
  id: SubjectId
  subject: string
  kind: NextLookKind
  action: string
  /** The lesson to open; null when everything is mastered. */
  lesson: LinkView | null
  detail: string
}

export type MarkListView = {
  id: 'evaluations' | 'dictations'
  title: string
  items: MarkRow[]
}

export type SourceLinkView = {
  url: string
  label: string
}

export type AdultReportView = {
  title: string
  /** "CM2 · 12 décembre 2026". */
  heading: string
  intro: string
  caveat: string
  caption: string
  levels: ScaleLevelView[]
  rows: ScaleRowView[]
  next: NextLookView[]
  facts: string
  marks: MarkListView[]
  sources: SourceLinkView[]
}

export type BoardView = {
  summary: PupilSummaryView
  grid: ActivityGridView
  subjectsTitle: string
  subjects: SubjectBarView[]
  marks: MarksChartView
  tools: ToolCardView[]
  report: AdultReportView
}

export type SectionTitleProps = {
  id: string
  eyebrow?: string
  title: string
}

export type PupilSummaryProps = {
  summary: PupilSummaryView
}

export type ActivityGridProps = {
  grid: ActivityGridView
  locale: Locale
}

export type SubjectBarsProps = {
  title: string
  bars: SubjectBarView[]
  locale: Locale
}

export type MarksChartProps = {
  chart: MarksChartView
  locale: Locale
}

export type ToolCardsProps = {
  cards: ToolCardView[]
  locale: Locale
}

export type AdultReportProps = {
  report: AdultReportView
  locale: Locale
  onPrint: () => void
}

/** What a text field hands to its handler. */
export type FieldEvent = {
  target: { value: string }
}

export type SubmitLike = {
  preventDefault: () => void
}

export type FileEvent = {
  target: { files: ArrayLike<File> | null; value: string }
}

export type ProfileDraft = Omit<Profile, 'id'>

/** What the profiles section is showing besides the list. */
export type ProfilePanel =
  | { kind: 'idle' }
  | { kind: 'add'; draft: ProfileDraft }
  | { kind: 'edit'; id: string; draft: ProfileDraft }
  | { kind: 'remove'; id: string }

export type VaultSetter = (update: (current: Vault) => Vault) => void

export type PanelSetter = (panel: ProfilePanel) => void

export type ChoiceView<Id extends string> = {
  id: Id
  label: string
  isPicked: boolean
  onPick: () => void
}

export type ProfileFormView = {
  title: string
  name: string
  canSave: boolean
  saveLabel: string
  avatars: ChoiceView<Profile['avatar']>[]
  levels: ChoiceView<Profile['level']>[]
  onName: (event: FieldEvent) => void
  onSubmit: (event: SubmitLike) => void
  onCancel: () => void
}

export type ConfirmView = {
  question: string
  confirmLabel: string
  onConfirm: () => void
  onCancel: () => void
}

export type ProfileRowView = {
  id: string
  name: string
  avatar: Profile['avatar']
  level: string
  isActive: boolean
  canRemove: boolean
  switchLabel: string
  editLabel: string
  removeLabel: string
  /** The edit form, when this pupil is being changed. */
  form: ProfileFormView | null
  /** The question asked before this pupil is deleted. */
  removal: ConfirmView | null
  onSwitch: () => void
  onEdit: () => void
  onAskRemove: () => void
}

export type ProfilesView = {
  intro: string
  rows: ProfileRowView[]
  /** The form for a new pupil, once "add" is pressed. */
  addForm: ProfileFormView | null
  canAdd: boolean
  /** Why nobody can be added or deleted right now. */
  notes: string[]
  onAdd: () => void
}

export type ProfileFormProps = {
  form: ProfileFormView
  locale: Locale
}

export type ConfirmBoxProps = {
  confirm: ConfirmView
  locale: Locale
}

export type BackupStep =
  | 'idle'
  | 'downloaded'
  | 'invalid'
  | 'restore'
  | 'restored'
  | 'reset'
  | 'resetDone'

export type BackupState = {
  step: BackupStep
  /** The file just written, for the message that follows. */
  file: string
  /** A valid backup waiting for the adult's confirmation. */
  incoming: Vault | null
}

export type BackupActions = {
  onDownload: () => void
  onFile: (event: FileEvent) => void
  onRestore: () => void
  onAskReset: () => void
  onReset: () => void
  onCancel: () => void
}

export type NoticeTone = 'done' | 'problem'

export type NoticeView = {
  tone: NoticeTone
  text: string
}

export type BackupView = {
  notice: NoticeView | null
  restore: ConfirmView | null
  reset: ConfirmView | null
  resetTitle: string
  resetHelp: string
  onDownload: () => void
  onFile: (event: FileEvent) => void
  onAskReset: () => void
}

export type ProfileRowProps = {
  row: ProfileRowView
  locale: Locale
}

export type NoticeBoxProps = {
  notice: NoticeView
}

export type SectionProps = {
  locale: Locale
}
