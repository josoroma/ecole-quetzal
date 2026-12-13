import type { ChangeEvent } from 'react'
import { describe, expect, it, vi } from 'vitest'

import {
  appendNote,
  buildExperimentFlow,
  emptyLog,
  experimentStatus,
  flowStage,
  logOf,
  tableNote,
  ticksOf,
  withExperimentLog,
  withExperimentTick,
} from '@/lib/experiments/flow/utils'
import type { FlowActions, FlowState } from '@/lib/experiments/types'
import { findExperiment } from '@/lib/experiments/utils'
import { EMPTY_PROGRESS } from '@/lib/progress/constants'

const EXPERIMENT = findExperiment('huile-et-eau')

const actions = (): FlowActions => ({
  onType: vi.fn(),
  onSave: vi.fn(),
  onTick: vi.fn(),
  onReveal: vi.fn(),
  onFinish: vi.fn(),
})

const state = (patch: Partial<FlowState> = {}): FlowState => ({
  log: emptyLog(),
  drafts: {},
  ticks: {},
  isRevealed: false,
  ...patch,
})

const allSteps = (count: number) =>
  Object.fromEntries(
    Array.from({ length: count }, (_, index) => [`s-${index}`, true]),
  )

describe('withExperimentLog', () => {
  it('merges a change into an empty or existing log', () => {
    const first = withExperimentLog(EMPTY_PROGRESS, 'test', {
      prediction: 'Elle flotte',
    })
    expect(first.experiments.test).toEqual({
      ...emptyLog(),
      prediction: 'Elle flotte',
    })
    const second = withExperimentLog(first, 'test', { done: true })
    expect(second.experiments.test.prediction).toBe('Elle flotte')
    expect(second.experiments.test.done).toBe(true)
    expect(EMPTY_PROGRESS.experiments.test).toBeUndefined()
  })

  it('cuts notes to the lengths the vault accepts', () => {
    const next = withExperimentLog(EMPTY_PROGRESS, 'test', {
      prediction: 'a'.repeat(2500),
    })
    expect(next.experiments.test.prediction).toHaveLength(2000)
  })

  it('reads a missing log as empty', () => {
    expect(logOf({}, 'test')).toEqual(emptyLog())
  })
})

describe('withExperimentTick', () => {
  it('keeps ticked boxes, unticks on a second touch, and keeps the notes', () => {
    const noted = withExperimentLog(EMPTY_PROGRESS, 'test', {
      prediction: 'Elle flotte',
    })
    const once = withExperimentTick(noted, 'test', 's-0')
    const twice = withExperimentTick(once, 'test', 'm-1')
    expect(ticksOf(twice.experiments.test)).toEqual({
      's-0': true,
      'm-1': true,
    })
    expect(twice.experiments.test.prediction).toBe('Elle flotte')
    const undone = withExperimentTick(twice, 'test', 's-0')
    expect(ticksOf(undone.experiments.test)).toEqual({ 'm-1': true })
  })

  it('survives a later note and reads logs saved before ticks were kept', () => {
    const ticked = withExperimentTick(EMPTY_PROGRESS, 'test', 's-2')
    const typed = withExperimentLog(ticked, 'test', { observation: 'Rien' })
    expect(typed.experiments.test.ticks).toEqual(['s-2'])
    expect(ticksOf(emptyLog())).toEqual({})
  })
})

describe('experimentStatus', () => {
  it('tells apart new, started and done', () => {
    expect(experimentStatus(undefined)).toBe('nouveau')
    expect(experimentStatus(emptyLog())).toBe('nouveau')
    expect(experimentStatus({ ...emptyLog(), prediction: 'Oui' })).toBe(
      'commence',
    )
    expect(experimentStatus({ ...emptyLog(), done: true })).toBe('fait')
  })
})

describe('flowStage', () => {
  const values = { prediction: '', observation: '', conclusion: '' }

  it('keeps everything closed until a prediction is written', () => {
    const stage = flowStage({ ...values, prediction: 'Oh' }, false, true, true)
    expect(stage.isPlanOpen).toBe(false)
    expect(stage.isObserveOpen).toBe(false)
    expect(stage.isExplained).toBe(false)
  })

  it('opens the observation once every step is ticked', () => {
    const written = { ...values, prediction: 'Elle monte' }
    expect(flowStage(written, false, false, false).isObserveOpen).toBe(false)
    expect(flowStage(written, false, true, false).isObserveOpen).toBe(true)
  })

  it('keeps a saved observation open when the ticks are gone', () => {
    const saved = {
      ...values,
      prediction: 'Elle monte',
      observation: 'En haut',
    }
    const stage = flowStage(saved, false, false, false)
    expect(stage.isObserveOpen).toBe(true)
    expect(stage.canReveal).toBe(true)
    expect(stage.isExplained).toBe(false)
  })

  it('shows the explanation on request, or when a conclusion exists', () => {
    const saved = {
      ...values,
      prediction: 'Elle monte',
      observation: 'En haut',
    }
    expect(flowStage(saved, false, false, true).isExplained).toBe(true)
    const kept = { ...saved, conclusion: 'L’huile flotte' }
    const stage = flowStage(kept, false, false, false)
    expect(stage.isExplained).toBe(true)
    expect(stage.canFinish).toBe(true)
    expect(flowStage(kept, true, false, false).canFinish).toBe(false)
  })
})

describe('tableNote and appendNote', () => {
  it('writes one line per row, naming the columns to fill', () => {
    if (!EXPERIMENT?.table) throw new Error('fixture')
    const plain = (text: string) => text.replace(/[\u00a0\u202f]/g, ' ')
    expect(plain(tableNote(EXPERIMENT.table, 'fr'))).toBe(
      'Huile (Où il se place / Se mélange à l’eau ?) : \nVinaigre (Où il se place / Se mélange à l’eau ?) : ',
    )
    expect(
      tableNote(
        { columns: ['A', { fr: 'Valeur', es: 'Valor' }], rows: ['x', 'y'] },
        'es',
      ),
    ).toBe('x : \ny : ')
  })

  it('adds the template under what is already written', () => {
    expect(appendNote('', 'a :')).toBe('a :')
    expect(appendNote('Déjà vu  \n', 'a :')).toBe('Déjà vu\na :')
  })
})

describe('buildExperimentFlow', () => {
  if (!EXPERIMENT) throw new Error('fixture')
  const steps = EXPERIMENT.steps.length

  it('starts with only the prediction open', () => {
    const flow = buildExperimentFlow(EXPERIMENT, null, state(), 'fr', actions())
    expect(flow.stages.predict.isOpen).toBe(true)
    expect(flow.stages.plan.isOpen).toBe(false)
    expect(flow.stages.explain.isOpen).toBe(false)
    expect(flow.prediction.isReadOnly).toBe(false)
    expect(flow.steps[0].marker).toBe('1')
    expect(flow.material[0].marker).toBe('')
    expect(flow.stepsCounter).toBe(`0 / ${steps} étapes cochées`)
    expect(flow.lab).toBeNull()
  })

  it('prefers what is being typed over what was saved', () => {
    const flow = buildExperimentFlow(
      EXPERIMENT,
      null,
      state({
        log: { ...emptyLog(), prediction: 'ancien' },
        drafts: { prediction: 'nouveau texte' },
      }),
      'fr',
      actions(),
    )
    expect(flow.prediction.value).toBe('nouveau texte')
    expect(flow.stages.plan.isOpen).toBe(true)
  })

  it('binds the handlers to their field and step', () => {
    const bound = actions()
    const flow = buildExperimentFlow(EXPERIMENT, null, state(), 'es', bound)
    flow.steps[2].onToggle()
    expect(bound.onTick).toHaveBeenCalledWith('s-2')
    flow.material[1].onToggle()
    expect(bound.onTick).toHaveBeenCalledWith('m-1')
    flow.observation.onChange({
      target: { value: 'Arriba' },
    } as ChangeEvent<HTMLTextAreaElement>)
    expect(bound.onType).toHaveBeenCalledWith('observation', 'Arriba')
    flow.onUseTable()
    expect(bound.onType).toHaveBeenLastCalledWith(
      'observation',
      expect.stringContaining('Aceite'),
    )
  })

  it('locks the prediction once the explanation is shown', () => {
    const flow = buildExperimentFlow(
      EXPERIMENT,
      '/laboratoire',
      state({
        log: { ...emptyLog(), prediction: 'Arriba', observation: 'Arriba' },
        ticks: allSteps(steps),
        isRevealed: true,
      }),
      'es',
      actions(),
    )
    expect(flow.isExplained).toBe(true)
    expect(flow.prediction.isReadOnly).toBe(true)
    expect(flow.stages.retain.isOpen).toBe(true)
    expect(flow.lab?.href).toBe('/es/laboratoire')
  })
})
