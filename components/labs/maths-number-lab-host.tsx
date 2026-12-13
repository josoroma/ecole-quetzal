import { FractionBarsLab } from '@/components/labs/fraction-bars-lab'
import { PlaceValueLab } from '@/components/labs/place-value-lab'
import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "maths-number" group. Each lab is one line here. */
export const MathsNumberLabHost = ({ spec }: LabHostProps) => (
  <>
    {spec.id === 'fraction-bars' && <FractionBarsLab spec={spec} />}
    {spec.id === 'place-value' && <PlaceValueLab spec={spec} />}
  </>
)
