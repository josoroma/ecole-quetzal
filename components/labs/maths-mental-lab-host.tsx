import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "maths-mental" group. Each lab is one line here. */
export const MathsMentalLabHost = ({ spec }: LabHostProps) => (
  <>{spec.id === 'fraction-bars' && null}</>
)
