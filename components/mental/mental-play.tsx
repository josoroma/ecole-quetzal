'use client'

import { LabStage } from '@/components/controls/lab-stage'
import { MentalBoard } from '@/components/mental/mental-board'
import { MentalPad } from '@/components/mental/mental-pad'
import { MentalResult } from '@/components/mental/mental-result'
import { useMentalScroll } from '@/hooks/use-mental-scroll'
import type { MentalPlayProps } from '@/lib/mental/types'

/** A round on screen: the board over the pad, then the result. Used by the lab and the page. */
export const MentalPlay = ({ round }: MentalPlayProps) => {
  const panelRef = useMentalScroll(round.phase === 'running', 'nearest')

  return (
    <div ref={panelRef} className='scroll-mt-20 scroll-mb-4'>
      <LabStage className='flex-col gap-3'>
        {round.result ? (
          <MentalResult result={round.result} />
        ) : (
          <>
            <MentalBoard board={round.board} />
            <MentalPad pad={round.pad} />
          </>
        )}
      </LabStage>
    </div>
  )
}
