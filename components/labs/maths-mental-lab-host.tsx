import { MentalMathLab } from '@/components/labs/mental-math-lab'
import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "maths-mental" group. Each lab is one line here. */
export const MathsMentalLabHost = ({ spec }: LabHostProps) => (
  <>{spec.id === 'mental-math' && <MentalMathLab spec={spec} />}</>
)
