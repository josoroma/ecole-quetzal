import { AngleExplorerLab } from '@/components/labs/angle-explorer-lab'
import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "maths-geometry" group. Each lab is one line here. */
export const MathsGeometryLabHost = ({ spec }: LabHostProps) => (
  <>{spec.id === 'angle-explorer' && <AngleExplorerLab spec={spec} />}</>
)
