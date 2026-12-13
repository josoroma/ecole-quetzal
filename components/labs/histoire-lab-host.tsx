import { TimelineLab } from '@/components/labs/timeline-lab'
import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "histoire" group. Each lab is one line here. */
export const HistoireLabHost = ({ spec }: LabHostProps) => (
  <>{spec.id === 'timeline' && <TimelineLab spec={spec} />}</>
)
