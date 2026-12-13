import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "sciences-tech" group. Each lab is one line here. */
export const SciencesTechLabHost = ({ spec }: LabHostProps) => (
  <>{spec.id === 'fraction-bars' && null}</>
)
