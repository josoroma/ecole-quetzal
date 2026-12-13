import { CircuitLab } from '@/components/labs/circuit-lab'
import { EarthSunLab } from '@/components/labs/earth-sun-lab'
import { SolarSystemLab } from '@/components/labs/solar-system-lab'
import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "sciences-physics" group. Each lab is one line here. */
export const SciencesPhysicsLabHost = ({ spec }: LabHostProps) => (
  <>
    {spec.id === 'circuit' && <CircuitLab spec={spec} />}
    {spec.id === 'earth-sun' && <EarthSunLab spec={spec} />}
    {spec.id === 'solar-system' && <SolarSystemLab spec={spec} />}
  </>
)
