'use client'

import { motion } from 'motion/react'

import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { ClassificationAnimal } from '@/components/labs/classification-animal'
import { useClassificationLab } from '@/hooks/labs/use-classification-lab'
import { keyActivate } from '@/lib/controls/utils'
import {
  SPRITE_TRANSFORM,
  TOKEN_BADGE_X,
  TOKEN_BADGE_Y,
  TOKEN_CENTER,
  TOKEN_HEIGHT,
  TOKEN_NAME_Y,
  TOKEN_TONES,
  TOKEN_WIDTH,
} from '@/lib/labs/classification/constants'
import type { LabProps } from '@/lib/labs/types'
import { ITEM_STYLES } from '@/lib/lesson/constants'
import { SPRING } from '@/lib/motion/constants'
import { cn } from '@/lib/utils'

/** A collection of animals sorted into nested boxes by what each one has. */
export const ClassificationLab = ({ spec }: LabProps<'classification'>) => {
  const lab = useClassificationLab(spec)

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
        <svg viewBox={lab.viewBox} className='h-auto w-full max-w-xl'>
          {lab.boxes.map((box) => (
            <g key={box.id}>
              <rect
                x={box.x}
                y={box.y}
                width={box.width}
                height={box.height}
                rx={9}
                strokeWidth={1.5}
                className={cn('transition-all duration-300', box.tone)}
              />
              <text
                x={box.labelX}
                y={box.labelY}
                className='fill-foreground/85 text-[9px] font-semibold'
              >
                {box.label}
              </text>
            </g>
          ))}
          {lab.tokens.map((token) => (
            <motion.g
              key={token.id}
              initial={false}
              animate={{ x: token.x, y: token.y }}
              transition={SPRING}
              role='button'
              tabIndex={0}
              aria-label={token.ariaLabel}
              aria-pressed={token.isSelected}
              onClick={token.onSelect}
              onKeyDown={keyActivate(token.onSelect)}
              className='group cursor-pointer outline-none'
            >
              <rect
                width={TOKEN_WIDTH}
                height={TOKEN_HEIGHT}
                rx={9}
                className={cn(
                  'transition-colors duration-300 group-focus-visible:stroke-ring group-focus-visible:stroke-[3px]',
                  TOKEN_TONES[token.status],
                  token.isSelected ? 'stroke-signal stroke-[3px]' : 'stroke-1',
                )}
              />
              <g transform={SPRITE_TRANSFORM}>
                <ClassificationAnimal shapes={token.shapes} />
              </g>
              <text
                x={TOKEN_CENTER}
                y={TOKEN_NAME_Y}
                textAnchor='middle'
                textLength={token.textLength}
                lengthAdjust='spacingAndGlyphs'
                className='fill-foreground text-[9px] font-medium'
              >
                {token.name}
              </text>
              {token.status === 'done' && (
                <g className='pointer-events-none'>
                  <circle
                    cx={TOKEN_BADGE_X}
                    cy={TOKEN_BADGE_Y}
                    r={5.5}
                    className='fill-good'
                  />
                  <path
                    d='M43.4 8 l1.9 2 l3.4 -3.9'
                    fill='none'
                    strokeWidth={1.4}
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    className='stroke-background'
                  />
                </g>
              )}
            </motion.g>
          ))}
        </svg>
      </LabStage>
      <div className='px-5 pt-4 pb-1'>
        <p aria-live='polite' className='text-[0.95rem] font-medium'>
          {lab.panel.title}
        </p>
        <div className='flex flex-wrap gap-2 pt-3'>
          {lab.panel.chips.map((chip) => (
            <button
              key={chip.id}
              type='button'
              aria-pressed={chip.isTicked}
              onClick={chip.onToggle}
              className={cn(
                'min-h-11 rounded-2xl px-3.5 py-2 text-left text-sm ring-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95',
                ITEM_STYLES[chip.state],
              )}
            >
              {chip.label}
            </button>
          ))}
        </div>
      </div>
      {lab.groups.length > 0 && (
        <div className='px-5 pt-3'>
          <p className='text-xs text-muted-foreground'>{lab.groupsTitle}</p>
          <ul className='flex flex-wrap gap-x-4 gap-y-1 pt-1 text-sm'>
            {lab.groups.map((group) => (
              <li key={group.id}>{group.text}</li>
            ))}
          </ul>
        </div>
      )}
      <StatRow stats={lab.stats} />
      <Reading>{lab.reading}</Reading>
    </>
  )
}
