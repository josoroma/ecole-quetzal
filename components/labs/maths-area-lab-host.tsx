import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "maths-area" group. Each lab is one line here. */
export const MathsAreaLabHost = ({ spec }: LabHostProps) => (
  <>{spec.id === 'fraction-bars' && null}</>
)
