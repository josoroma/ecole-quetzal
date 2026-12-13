import { DecimalGridLab } from '@/components/labs/decimal-grid-lab'
import { FractionBarsLab } from '@/components/labs/fraction-bars-lab'
import { NumberLineLab } from '@/components/labs/number-line-lab'
import { PlaceValueLab } from '@/components/labs/place-value-lab'
import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "maths-number" group. Each lab is one line here. */
export const MathsNumberLabHost = ({ spec }: LabHostProps) => (
  <>
    {spec.id === 'decimal-grid' && <DecimalGridLab spec={spec} />}
    {spec.id === 'fraction-bars' && <FractionBarsLab spec={spec} />}
    {spec.id === 'number-line' && <NumberLineLab spec={spec} />}
    {spec.id === 'place-value' && <PlaceValueLab spec={spec} />}
  </>
)
