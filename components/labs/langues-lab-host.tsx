import { ConjugatorLab } from '@/components/labs/conjugator-lab'
import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "langues" group. Each lab is one line here. */
export const LanguesLabHost = ({ spec }: LabHostProps) => (
  <>{spec.id === 'conjugator' && <ConjugatorLab spec={spec} />}</>
)
