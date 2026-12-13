import { ColumnOperationLab } from '@/components/labs/column-operation-lab'
import { DivisionLab } from '@/components/labs/division-lab'
import { ProportionLab } from '@/components/labs/proportion-lab'
import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "maths-calc" group. Each lab is one line here. */
export const MathsCalcLabHost = ({ spec }: LabHostProps) => (
  <>
    {spec.id === 'column-operation' && <ColumnOperationLab spec={spec} />}
    {spec.id === 'division' && <DivisionLab spec={spec} />}
    {spec.id === 'proportion' && <ProportionLab spec={spec} />}
  </>
)
