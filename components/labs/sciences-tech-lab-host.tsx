import { EnergyChainLab } from '@/components/labs/energy-chain-lab'
import { GearsLab } from '@/components/labs/gears-lab'
import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "sciences-tech" group. Each lab is one line here. */
export const SciencesTechLabHost = ({ spec }: LabHostProps) => (
  <>
    {spec.id === 'energy-chain' && <EnergyChainLab spec={spec} />}
    {spec.id === 'gears' && <GearsLab spec={spec} />}
  </>
)
