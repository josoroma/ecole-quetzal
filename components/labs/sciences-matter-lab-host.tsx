import { MixturesLab } from '@/components/labs/mixtures-lab'
import { StatesOfMatterLab } from '@/components/labs/states-of-matter-lab'
import { WaterCycleLab } from '@/components/labs/water-cycle-lab'
import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "sciences-matter" group. Each lab is one line here. */
export const SciencesMatterLabHost = ({ spec }: LabHostProps) => (
  <>
    {spec.id === 'states-of-matter' && <StatesOfMatterLab spec={spec} />}
    {spec.id === 'water-cycle' && <WaterCycleLab spec={spec} />}
    {spec.id === 'mixtures' && <MixturesLab spec={spec} />}
  </>
)
