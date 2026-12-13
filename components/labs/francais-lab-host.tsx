import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "francais" group. Each lab is one line here. */
export const FrancaisLabHost = ({ spec }: LabHostProps) => (
  <>{spec.id === 'fraction-bars' && null}</>
)
