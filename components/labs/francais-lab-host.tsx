import { AgreementLab } from '@/components/labs/agreement-lab'
import { TaggerLab } from '@/components/labs/tagger-lab'
import { WordBuilderLab } from '@/components/labs/word-builder-lab'
import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "francais" group. Each lab is one line here. */
export const FrancaisLabHost = ({ spec }: LabHostProps) => (
  <>
    {spec.id === 'tagger' && <TaggerLab spec={spec} />}
    {spec.id === 'word-builder' && <WordBuilderLab spec={spec} />}
    {spec.id === 'agreement' && <AgreementLab spec={spec} />}
  </>
)
