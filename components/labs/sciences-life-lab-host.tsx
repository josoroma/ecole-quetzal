import { ClassificationLab } from '@/components/labs/classification-lab'
import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "sciences-life" group. Each lab is one line here. */
export const SciencesLifeLabHost = ({ spec }: LabHostProps) => (
  <>{spec.id === 'classification' && <ClassificationLab spec={spec} />}</>
)
