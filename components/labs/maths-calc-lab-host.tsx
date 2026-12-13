import { ColumnOperationLab } from '@/components/labs/column-operation-lab'
import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "maths-calc" group. Each lab is one line here. */
export const MathsCalcLabHost = ({ spec }: LabHostProps) => (
  <>{spec.id === 'column-operation' && <ColumnOperationLab spec={spec} />}</>
)
