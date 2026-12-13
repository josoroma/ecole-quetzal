'use client'

import { ChoiceField } from '@/components/controls/choice-field'
import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { VocabCardsListen } from '@/components/labs/vocab-cards-listen'
import { VocabCardsLook } from '@/components/labs/vocab-cards-look'
import { VocabCardsMatch } from '@/components/labs/vocab-cards-match'
import { Button } from '@/components/ui/button'
import { useVocabCardsLab } from '@/hooks/labs/use-vocab-cards-lab'
import type { LabProps } from '@/lib/labs/types'

/** Pictures and words: look and listen, match them, then recognise them by ear. */
export const VocabCardsLab = ({ spec }: LabProps<'vocab-cards'>) => {
  const lab = useVocabCardsLab(spec)

  return (
    <>
      <LabMission
        text={lab.mission.text}
        doneText={lab.mission.doneText}
        isDone={lab.mission.isDone}
        nextLabel={lab.mission.nextLabel}
        onNext={lab.mission.onNext}
      />
      <div className='flex flex-wrap items-center gap-3 px-5 py-4'>
        <ChoiceField
          label={lab.activities.label}
          options={lab.activities.options}
          value={lab.activities.value}
          onChange={lab.activities.onChange}
        />
        {lab.slow && (
          <Button
            variant={lab.slow.isOn ? 'default' : 'outline'}
            size='sm'
            aria-pressed={lab.slow.isOn}
            onClick={lab.slow.onToggle}
          >
            {lab.slow.label}
          </Button>
        )}
      </div>
      <LabStage>
        {lab.activities.value === 'look' && (
          <VocabCardsLook cards={lab.cards} language={lab.language} />
        )}
        {lab.activities.value === 'match' && (
          <VocabCardsMatch
            words={lab.words}
            pictures={lab.pictures}
            wordsLabel={lab.wordsLabel}
            picturesLabel={lab.picturesLabel}
            language={lab.language}
          />
        )}
        {lab.activities.value === 'listen' && lab.listen && (
          <VocabCardsListen panel={lab.listen} language={lab.language} />
        )}
      </LabStage>
      <StatRow stats={lab.stats} />
      <Reading>{lab.reading}</Reading>
    </>
  )
}
