import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "maths-calc" group. Each lab is one line here. */
export const MathsCalcLabHost = ({ spec }: LabHostProps) => (
  <>{spec.id === 'fraction-bars' && null}</>
)
