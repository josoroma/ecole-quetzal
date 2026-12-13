'use client'

import { Callout } from '@/components/lesson/callout'
import { MentalPlay } from '@/components/mental/mental-play'
import { Button } from '@/components/ui/button'
import { useMentalRound } from '@/hooks/use-mental-round'
import type { MentalGameProps } from '@/lib/mental/types'

/** One skill being played on the page: the round, its tip and the ways out. */
export const MentalGame = ({
  skill,
  mode,
  backLabel,
  switchLabel,
  onBack,
  onSwitchMode,
}: MentalGameProps) => {
  const round = useMentalRound(skill, mode)

  return (
    <>
      <MentalPlay round={round} />
      <div className='px-5 py-4'>
        <Callout tone='astuce' title={round.tipTitle}>
          <p>{round.tip}</p>
        </Callout>
      </div>
      <div className='flex flex-wrap gap-2 border-t px-5 py-4'>
        <Button variant='outline' size='lg' onClick={onBack}>
          {backLabel}
        </Button>
        <Button variant='ghost' size='lg' onClick={onSwitchMode}>
          {switchLabel}
        </Button>
      </div>
    </>
  )
}
