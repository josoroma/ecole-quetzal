import { AngleExplorerLab } from '@/components/labs/angle-explorer-lab'
import { ShapeExplorerLab } from '@/components/labs/shape-explorer-lab'
import { SymmetryLab } from '@/components/labs/symmetry-lab'
import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "maths-geometry" group. Each lab is one line here. */
export const MathsGeometryLabHost = ({ spec }: LabHostProps) => (
  <>
    {spec.id === 'angle-explorer' && <AngleExplorerLab spec={spec} />}
    {spec.id === 'shape-explorer' && <ShapeExplorerLab spec={spec} />}
    {spec.id === 'symmetry' && <SymmetryLab spec={spec} />}
  </>
)
