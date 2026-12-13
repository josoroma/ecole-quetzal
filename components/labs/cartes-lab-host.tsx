import { FranceMapLab } from '@/components/labs/france-map-lab'
import { WorldMapLab } from '@/components/labs/world-map-lab'
import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "cartes" group. Each lab is one line here. */
export const CartesLabHost = ({ spec }: LabHostProps) => (
  <>
    {spec.id === 'france-map' && <FranceMapLab spec={spec} />}
    {spec.id === 'world-map' && <WorldMapLab spec={spec} />}
  </>
)
