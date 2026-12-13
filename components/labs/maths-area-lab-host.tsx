import { AreaGridLab } from '@/components/labs/area-grid-lab'
import { VolumeCubesLab } from '@/components/labs/volume-cubes-lab'
import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "maths-area" group. Each lab is one line here. */
export const MathsAreaLabHost = ({ spec }: LabHostProps) => (
  <>
    {spec.id === 'area-grid' && <AreaGridLab spec={spec} />}
    {spec.id === 'volume-cubes' && <VolumeCubesLab spec={spec} />}
  </>
)
