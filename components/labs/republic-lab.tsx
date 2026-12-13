'use client'

import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { RepublicInstitutions } from '@/components/labs/republic-institutions'
import { RepublicSymbolIcon } from '@/components/labs/republic-symbol-icon'
import { useRepublicLab } from '@/hooks/labs/use-republic-lab'
import { keyActivate } from '@/lib/controls/utils'
import type { LabProps } from '@/lib/labs/types'
import { cn } from '@/lib/utils'

/** The Republic: touch its symbols, or follow who elects whom. */
export const RepublicLab = ({ spec }: LabProps<'republic'>) => {
  const lab = useRepublicLab(spec)

  return (
    <>
      <LabMission
        text={lab.mission.text}
        doneText={lab.mission.doneText}
        isDone={lab.mission.isDone}
        nextLabel={lab.mission.nextLabel}
        onNext={lab.mission.onNext}
      />
      <LabStage>
        {lab.view === 'institutions' ? (
          <RepublicInstitutions lab={lab} />
        ) : (
          <svg viewBox={lab.viewBox} className='h-auto w-full max-w-md'>
            {lab.parts.map((part) => (
              <g
                key={part.id}
                role='button'
                tabIndex={0}
                aria-label={part.ariaLabel}
                aria-pressed={part.isSelected}
                onClick={part.onPick}
                onKeyDown={keyActivate(part.onPick)}
                className='group cursor-pointer outline-none'
              >
                <rect
                  x={part.x}
                  y={part.y}
                  width={part.width}
                  height={part.height}
                  rx={14}
                  strokeWidth={part.isSelected ? 3 : 1.5}
                  className={cn(
                    'transition-[fill,stroke] duration-300 group-focus-visible:stroke-ring group-focus-visible:stroke-[3px]',
                    part.state === 'idle' &&
                      'fill-card stroke-foreground/30 group-hover:fill-muted/60',
                    part.state === 'right' && 'fill-good/20 stroke-good',
                    part.state === 'wrong' && 'fill-bad/15 stroke-bad',
                  )}
                />
                <RepublicSymbolIcon
                  id={part.id}
                  transform={`translate(${part.x} ${part.y + 6})`}
                />
                <text
                  x={part.x + part.width / 2}
                  y={part.y + part.height - 10}
                  textAnchor='middle'
                  className='fill-foreground text-[12px] font-semibold'
                >
                  {part.lines.join(' ')}
                </text>
              </g>
            ))}
          </svg>
        )}
      </LabStage>
      <div aria-live='polite' className='px-5 pt-4'>
        {lab.panel ? (
          <div className='rounded-2xl border bg-card px-4 py-3'>
            <p className='font-heading text-lg font-semibold'>
              {lab.panel.title}
            </p>
            <p className='mt-1.5 text-sm leading-6 text-muted-foreground'>
              {lab.panel.detail}
            </p>
          </div>
        ) : (
          <p className='text-sm text-muted-foreground'>{lab.panelHint}</p>
        )}
      </div>
      <StatRow stats={lab.stats} className='pt-4' />
      <Reading>{lab.reading}</Reading>
    </>
  )
}
