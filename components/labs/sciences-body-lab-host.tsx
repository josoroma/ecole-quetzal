import { BodyLab } from '@/components/labs/body-lab'
import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "sciences-body" group. Each lab is one line here. */
export const SciencesBodyLabHost = ({ spec }: LabHostProps) => (
  <>{spec.id === 'body' && <BodyLab spec={spec} />}</>
)
