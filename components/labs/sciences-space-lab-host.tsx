import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "sciences-space" group. Each lab is one line here. */
export const SciencesSpaceLabHost = ({ spec }: LabHostProps) => (
  <>{spec.id === 'fraction-bars' && null}</>
)
