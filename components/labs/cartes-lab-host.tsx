import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "cartes" group. Each lab is one line here. */
export const CartesLabHost = ({ spec }: LabHostProps) => (
  <>{spec.id === 'fraction-bars' && null}</>
)
