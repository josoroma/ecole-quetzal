import { useAtom } from 'jotai'
import { useEffect, useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import { SAVE_DELAY } from '@/lib/experiments/flow/constants'
import {
  buildExperimentFlow,
  logOf,
  withExperimentLog,
} from '@/lib/experiments/flow/utils'
import type { Experiment } from '@/lib/experiments/schema'
import type { LogDrafts } from '@/lib/experiments/types'
import { progressAtom } from '@/lib/progress/atoms'

/**
 * One experiment page: the notes the pupil types (saved a moment after the
 * last key, and at once when the field is left), the ticked steps and the
 * revealed explanation.
 */
export const useExperimentFlow = (
  experiment: Experiment,
  labPath: string | null,
) => {
  const locale = useLocale()
  const [progress, setProgress] = useAtom(progressAtom)
  const [drafts, setDrafts] = useState<LogDrafts>({})
  const [ticks, setTicks] = useState<Record<string, boolean>>({})
  const [isRevealed, setRevealed] = useState(false)
  const { slug } = experiment

  useEffect(() => {
    if (Object.keys(drafts).length === 0) return
    const timer = window.setTimeout(
      () => setProgress((current) => withExperimentLog(current, slug, drafts)),
      SAVE_DELAY,
    )
    return () => window.clearTimeout(timer)
  }, [drafts, slug, setProgress])

  const save = (done: boolean) =>
    setProgress((current) =>
      withExperimentLog(current, slug, done ? { ...drafts, done } : drafts),
    )

  return buildExperimentFlow(
    experiment,
    labPath,
    {
      log: logOf(progress.experiments, slug),
      drafts,
      ticks,
      isRevealed,
    },
    locale,
    {
      onType: (field, value) =>
        setDrafts((current) => ({ ...current, [field]: value })),
      onSave: () => save(false),
      onTick: (key) =>
        setTicks((current) => ({ ...current, [key]: !current[key] })),
      onReveal: () => {
        save(false)
        setRevealed(true)
      },
      onFinish: () => save(true),
    },
  )
}
