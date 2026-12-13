'use client'

import { useExperimentStatus } from '@/hooks/use-experiment-status'
import type { ExperimentDoneBadgeProps } from '@/lib/experiments/types'
import { cn } from '@/lib/utils'

/** Done, started or to do, for the pupil using this device. */
export const ExperimentDoneBadge = ({ slug }: ExperimentDoneBadgeProps) => {
  const status = useExperimentStatus(slug)

  return (
    <span
      className={cn(
        'shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ring-1',
        status.className,
      )}
    >
      {status.label}
    </span>
  )
}
