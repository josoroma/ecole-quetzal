import { CircuitLab } from '@/components/labs/circuit-lab'
import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "sciences-physics" group. Each lab is one line here. */
export const SciencesPhysicsLabHost = ({ spec }: LabHostProps) => (
  <>{spec.id === 'circuit' && <CircuitLab spec={spec} />}</>
)
