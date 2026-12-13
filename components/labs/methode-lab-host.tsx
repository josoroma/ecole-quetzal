import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "methode" group. Each lab is one line here. */
export const MethodeLabHost = ({ spec }: LabHostProps) => (
  <>{spec.id === 'fraction-bars' && null}</>
)
