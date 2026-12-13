import { BarChartLab } from '@/components/labs/bar-chart-lab'
import { ClockLab } from '@/components/labs/clock-lab'
import { UnitConverterLab } from '@/components/labs/unit-converter-lab'
import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "maths-measure" group. Each lab is one line here. */
export const MathsMeasureLabHost = ({ spec }: LabHostProps) => (
  <>
    {spec.id === 'bar-chart' && <BarChartLab spec={spec} />}
    {spec.id === 'clock' && <ClockLab spec={spec} />}
    {spec.id === 'unit-converter' && <UnitConverterLab spec={spec} />}
  </>
)
