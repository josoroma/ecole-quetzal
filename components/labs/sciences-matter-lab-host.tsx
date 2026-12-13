import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "sciences-matter" group. Each lab is one line here. */
export const SciencesMatterLabHost = ({ spec }: LabHostProps) => (
  <>{spec.id === 'fraction-bars' && null}</>
)
