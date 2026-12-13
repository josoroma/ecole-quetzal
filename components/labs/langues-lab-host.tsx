import { ConjugatorLab } from '@/components/labs/conjugator-lab'
import { DialogueLab } from '@/components/labs/dialogue-lab'
import { VocabCardsLab } from '@/components/labs/vocab-cards-lab'
import type { LabHostProps } from '@/lib/labs/types'

/** Draws the labs of the "langues" group. Each lab is one line here. */
export const LanguesLabHost = ({ spec }: LabHostProps) => (
  <>
    {spec.id === 'conjugator' && <ConjugatorLab spec={spec} />}
    {spec.id === 'dialogue' && <DialogueLab spec={spec} />}
    {spec.id === 'vocab-cards' && <VocabCardsLab spec={spec} />}
  </>
)
