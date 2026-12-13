import { UnitConverterLab } from '@/components/labs/unit-converter-lab'
import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "maths-measure" group. Each lab is one line here. */
export const MathsMeasureLabHost = ({ spec }: LabHostProps) => (
  <>{spec.id === 'unit-converter' && <UnitConverterLab spec={spec} />}</>
)
