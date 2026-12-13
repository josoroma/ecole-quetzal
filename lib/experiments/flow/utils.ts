import {
  EXPERIMENTS_TEXT,
  MIN_NOTE,
  NOTE_LIMITS,
} from '@/lib/experiments/flow/constants'
import type {
  Experiment,
  ExperimentTable,
  Material,
} from '@/lib/experiments/schema'
import type {
  ChecklistItem,
  ExperimentFlowView,
  ExperimentStatus,
  FlowActions,
  FlowStage,
  FlowState,
  FlowText,
  LogDrafts,
  LogField,
  NoteView,
} from '@/lib/experiments/types'
import type { Locale } from '@/lib/i18n/types'
import { localizePath, tx } from '@/lib/i18n/utils'
import type { ExperimentLog, Progress } from '@/lib/progress/schema'

export const emptyLog = (): ExperimentLog => ({
  prediction: '',
  observation: '',
  conclusion: '',
  done: false,
})

export const logOf = (
  experiments: Progress['experiments'],
  slug: string,
): ExperimentLog => experiments[slug] ?? emptyLog()

/** Merges a change into one log, cut to the lengths the vault accepts. */
export const withExperimentLog = (
  progress: Progress,
  slug: string,
  patch: Partial<ExperimentLog>,
): Progress => {
  const next = { ...logOf(progress.experiments, slug), ...patch }
  return {
    ...progress,
    experiments: {
      ...progress.experiments,
      [slug]: {
        prediction: next.prediction.slice(0, NOTE_LIMITS.prediction),
        observation: next.observation.slice(0, NOTE_LIMITS.observation),
        conclusion: next.conclusion.slice(0, NOTE_LIMITS.conclusion),
        done: next.done,
        ...(next.ticks ? { ticks: next.ticks.slice(0, 64) } : {}),
      },
    },
  }
}

/** The ticked boxes of a saved log, as the screen reads them. */
export const ticksOf = (log: ExperimentLog): Record<string, boolean> =>
  Object.fromEntries((log.ticks ?? []).map((key) => [key, true]))

/** Ticks or unticks one box and keeps it, so a reload does not lose it. */
export const withExperimentTick = (
  progress: Progress,
  slug: string,
  key: string,
): Progress => {
  const ticks = logOf(progress.experiments, slug).ticks ?? []
  const next = ticks.includes(key)
    ? ticks.filter((tick) => tick !== key)
    : [...ticks, key]
  return withExperimentLog(progress, slug, { ticks: next })
}

export const hasText = (text: string) => text.trim().length >= MIN_NOTE

export const experimentStatus = (
  log: ExperimentLog | undefined,
): ExperimentStatus => {
  if (!log) return 'nouveau'
  if (log.done) return 'fait'
  return log.prediction.trim() === '' ? 'nouveau' : 'commence'
}

/** What a note shows: the pupil's typing, or what was saved before. */
export const noteValue = (
  log: ExperimentLog,
  drafts: LogDrafts,
  field: LogField,
) => drafts[field] ?? log[field]

/**
 * The scientific approach, in order: the plan opens on a written prediction,
 * the observation once every step is ticked, the explanation on request
 * after an observation, and the end once something is kept.
 */
export const flowStage = (
  values: Record<LogField, string>,
  done: boolean,
  stepsTicked: boolean,
  isRevealed: boolean,
): FlowStage => {
  const isPlanOpen = hasText(values.prediction)
  const isObserveOpen =
    isPlanOpen && (stepsTicked || values.observation.trim() !== '')
  const canReveal = isObserveOpen && hasText(values.observation)
  const isExplained =
    canReveal && (isRevealed || values.conclusion.trim() !== '' || done)
  return {
    isPlanOpen,
    isObserveOpen,
    canReveal,
    isExplained,
    canFinish: isExplained && hasText(values.conclusion) && !done,
    isDone: done,
  }
}

/** One line per row of the table, for the pupil to fill in after the colon. */
export const tableNote = (table: ExperimentTable, locale: Locale) => {
  const [, ...columns] = table.columns.map((column) => tx(column, locale))
  return table.rows
    .map((row) => {
      const label = tx(row, locale)
      return columns.length === 1
        ? `${label} : `
        : `${label} (${columns.join(' / ')}) : `
    })
    .join('\n')
}

export const appendNote = (current: string, addition: string) =>
  current.trim() === '' ? addition : `${current.trimEnd()}\n${addition}`

export const flowText = (locale: Locale) =>
  Object.fromEntries(
    Object.entries(EXPERIMENTS_TEXT).map(([key, text]) => [
      key,
      tx(text, locale),
    ]),
  ) as FlowText

const materialItem = (
  material: Material,
  index: number,
  state: FlowState,
  locale: Locale,
  actions: FlowActions,
): ChecklistItem => {
  const key = `m-${index}`
  return {
    key,
    marker: '',
    text: tx(material.item, locale),
    detail: material.alternative
      ? `${tx(EXPERIMENTS_TEXT.instead, locale)} ${tx(material.alternative, locale)}`
      : null,
    isDone: state.ticks[key] === true,
    onToggle: () => actions.onTick(key),
  }
}

/** Builds the view of an experiment page from the saved log and the screen state. */
export const buildExperimentFlow = (
  experiment: Experiment,
  labPath: string | null,
  state: FlowState,
  locale: Locale,
  actions: FlowActions,
): ExperimentFlowView => {
  const text = flowText(locale)
  const values = {
    prediction: noteValue(state.log, state.drafts, 'prediction'),
    observation: noteValue(state.log, state.drafts, 'observation'),
    conclusion: noteValue(state.log, state.drafts, 'conclusion'),
  }
  const steps = experiment.steps.map((step, index) => {
    const key = `s-${index}`
    return {
      key,
      marker: String(index + 1),
      text: tx(step, locale),
      detail: null,
      isDone: state.ticks[key] === true,
      onToggle: () => actions.onTick(key),
    }
  })
  const ticked = steps.filter((step) => step.isDone).length
  const stage = flowStage(
    values,
    state.log.done,
    ticked === steps.length,
    state.isRevealed,
  )
  const note = (
    field: LogField,
    label: string,
    placeholder: string,
    isReadOnly: boolean,
  ): NoteView => ({
    id: `${experiment.slug}-${field}`,
    label,
    value: values[field],
    placeholder,
    maxLength: NOTE_LIMITS[field],
    isReadOnly,
    savedText: text.saved,
    onChange: (event) => actions.onType(field, event.target.value),
    onBlur: actions.onSave,
  })
  const { table } = experiment

  return {
    locale,
    text,
    experiment,
    captions: {
      before: tx(experiment.scene.before, locale),
      after: tx(experiment.scene.after, locale),
    },
    stages: {
      predict: {
        id: `${experiment.slug}-etape-1`,
        number: 1,
        title: text.predictTitle,
        isOpen: true,
        lockedText: '',
      },
      plan: {
        id: `${experiment.slug}-etape-2`,
        number: 2,
        title: text.planTitle,
        isOpen: stage.isPlanOpen,
        lockedText: text.planLocked,
      },
      observe: {
        id: `${experiment.slug}-etape-3`,
        number: 3,
        title: text.observeTitle,
        isOpen: stage.isObserveOpen,
        lockedText: text.observeLocked,
      },
      explain: {
        id: `${experiment.slug}-etape-4`,
        number: 4,
        title: text.explainTitle,
        isOpen: stage.isExplained,
        lockedText: text.explainLocked,
      },
      retain: {
        id: `${experiment.slug}-etape-5`,
        number: 5,
        title: text.retainTitle,
        isOpen: stage.isExplained,
        lockedText: text.explainLocked,
      },
    },
    predictPrompt: tx(experiment.predict, locale),
    // Once the explanation is shown, the prediction stays as it was written.
    prediction: note(
      'prediction',
      text.predictLabel,
      text.predictPlaceholder,
      stage.isExplained,
    ),
    material: experiment.material.map((material, index) =>
      materialItem(material, index, state, locale, actions),
    ),
    safety: tx(experiment.safety, locale),
    adultLine: experiment.adult ? text.adultLine : null,
    steps,
    stepsCounter: `${ticked} / ${steps.length} ${text.stepsDone}`,
    observePrompt: tx(experiment.observe, locale),
    table: table
      ? {
          columns: table.columns.map((column) => tx(column, locale)),
          rows: table.rows.map((row) => tx(row, locale)),
          blanks: table.columns.slice(1).map((column) => tx(column, locale)),
        }
      : null,
    onUseTable: () => {
      if (table)
        actions.onType(
          'observation',
          appendNote(values.observation, tableNote(table, locale)),
        )
    },
    observation: note(
      'observation',
      text.observeLabel,
      text.observePlaceholder,
      false,
    ),
    canReveal: stage.canReveal,
    isExplained: stage.isExplained,
    onReveal: actions.onReveal,
    explanation: tx(experiment.explanation, locale),
    misconception: tx(experiment.misconception, locale),
    conclusion: note(
      'conclusion',
      text.retainLabel,
      text.retainPlaceholder,
      false,
    ),
    canFinish: stage.canFinish,
    isDone: stage.isDone,
    onFinish: actions.onFinish,
    further: tx(experiment.further, locale),
    lab:
      experiment.lab && labPath
        ? {
            name: tx(experiment.lab.name, locale),
            href: localizePath(labPath, locale),
          }
        : null,
  }
}
