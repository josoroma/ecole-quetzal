import { useAtomValue } from 'jotai'

import { useLocale } from '@/hooks/use-locale'
import {
  EXPERIMENTS_TEXT,
  STATUS_STYLES,
} from '@/lib/experiments/flow/constants'
import { experimentStatus } from '@/lib/experiments/flow/utils'
import { tx } from '@/lib/i18n/utils'
import { progressAtom } from '@/lib/progress/atoms'

/** Whether the active pupil has done, started or not yet opened an experiment. */
export const useExperimentStatus = (slug: string) => {
  const locale = useLocale()
  const progress = useAtomValue(progressAtom)
  const status = experimentStatus(progress.experiments[slug])

  return {
    label: tx(EXPERIMENTS_TEXT[status], locale),
    className: STATUS_STYLES[status],
  }
}
