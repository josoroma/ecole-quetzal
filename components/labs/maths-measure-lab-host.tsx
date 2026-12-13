import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "maths-measure" group. Each lab is one line here. */
export const MathsMeasureLabHost = ({ spec }: LabHostProps) => (
  <>{spec.id === 'fraction-bars' && null}</>
)
