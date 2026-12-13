'use client'

import { FlipCard } from '@/components/revisions/flip-card'
import { RevisionBoxes } from '@/components/revisions/revision-boxes'
import { RevisionNotice } from '@/components/revisions/revision-notice'
import { Button } from '@/components/ui/button'
import { useRevisions } from '@/hooks/use-revisions'
import type { RevisionDeckProps } from '@/lib/revisions/types'
import { cn } from '@/lib/utils'
import { SCOPE_STYLES } from '@/lib/revisions/constants'

/** The scope switch, the card that is up or a notice, and the boxes. */
export const RevisionDeck = ({ cards }: RevisionDeckProps) => {
  const deck = useRevisions(cards)

  return (
    <div className='flex flex-col gap-8'>
      <div
        role='group'
        aria-label={deck.scopeLabel}
        className='flex flex-wrap gap-2'
      >
        {deck.scopes.map((scope) => (
          <button
            key={scope.id}
            type='button'
            aria-pressed={scope.isActive}
            onClick={scope.onPick}
            className={cn(
              'min-h-10 rounded-full px-4 text-sm font-medium ring-1 transition-colors',
              scope.isActive ? SCOPE_STYLES.on : SCOPE_STYLES.off,
            )}
          >
            {scope.label}
          </button>
        ))}
      </div>
      {/* The arrow keys answer while focus is anywhere inside the deck. */}
      <div onKeyDown={deck.onKeyDown} className='flex flex-col gap-4'>
        {deck.card && (
          <FlipCard
            key={deck.card.key}
            card={deck.card}
            isFlipped={deck.isFlipped}
            labels={deck.labels}
            cardRef={deck.cardRef}
            onFlip={deck.onFlip}
          />
        )}
        {deck.card && deck.isFlipped && (
          <div className='grid grid-cols-2 gap-3'>
            <Button
              size='lg'
              variant='outline'
              className='h-14 text-base'
              onClick={deck.onNotYet}
            >
              {deck.labels.notYet}
            </Button>
            <Button size='lg' className='h-14 text-base' onClick={deck.onKnown}>
              {deck.labels.known}
            </Button>
          </div>
        )}
        {deck.card && (
          <p className='text-sm text-muted-foreground'>
            {deck.labels.gradeHelp}
            <span className='hidden sm:inline'> {deck.labels.keyboard}</span>
          </p>
        )}
        {deck.notice && <RevisionNotice notice={deck.notice} />}
      </div>
      <RevisionBoxes boxes={deck.boxes} />
    </div>
  )
}
