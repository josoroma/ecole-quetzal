'use client'

import { motion } from 'motion/react'

import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { useWordBuilderLab } from '@/hooks/labs/use-word-builder-lab'
import type { LabProps } from '@/lib/labs/types'
import {
  CAPTION_Y,
  FAMILY_STYLES,
  PART_STYLES,
  PIECE_STYLES,
  RESULT_STYLES,
  TILE_OFF_STYLE,
  TILE_ON_STYLES,
} from '@/lib/labs/word-builder/constants'
import { SPRING, SPRING_BOUNCY } from '@/lib/motion/constants'
import { cn } from '@/lib/utils'

/** Prefix, base and suffix pieces that lock together into real words. */
export const WordBuilderLab = ({ spec }: LabProps<'word-builder'>) => {
  const lab = useWordBuilderLab(spec)

  return (
    <>
      <LabMission
        text={lab.mission.text}
        doneText={lab.mission.doneText}
        isDone={lab.mission.isDone}
        nextLabel={lab.mission.nextLabel}
        onNext={lab.mission.onNext}
      />
      <LabStage className='flex-col gap-3'>
        <svg
          viewBox={lab.viewBox}
          role='img'
          aria-label={lab.stageLabel}
          className='h-auto w-full max-w-md'
        >
          {lab.pieces.map((piece) => (
            <motion.g
              key={piece.slot}
              initial={false}
              animate={{ x: piece.x }}
              transition={SPRING}
            >
              <path
                d={piece.path}
                strokeWidth={2}
                strokeLinejoin='round'
                strokeDasharray={piece.state === 'ghost' ? '5 5' : undefined}
                className={cn(
                  'transition-colors duration-300',
                  PIECE_STYLES[piece.slot][piece.state],
                )}
              />
              <text
                x={piece.textX}
                y={piece.textY}
                textAnchor='middle'
                fontSize={piece.fontSize}
                textLength={piece.textLength}
                lengthAdjust='spacingAndGlyphs'
                className='fill-foreground font-heading font-semibold'
              >
                {piece.text}
              </text>
              <text
                x={piece.captionX}
                y={CAPTION_Y}
                textAnchor='middle'
                className='fill-muted-foreground text-[11px]'
              >
                {piece.caption}
              </text>
            </motion.g>
          ))}
        </svg>
        <div aria-live='polite' className='min-h-20 max-w-md text-center'>
          {lab.result.parts && (
            <motion.p
              key={lab.result.key}
              lang='fr'
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              transition={SPRING_BOUNCY}
              className='font-heading text-3xl font-semibold tracking-tight'
            >
              <span className={PART_STYLES.prefix}>
                {lab.result.parts.start}
              </span>
              <span className={PART_STYLES.base}>
                {lab.result.parts.middle}
              </span>
              <span className={PART_STYLES.suffix}>{lab.result.parts.end}</span>
            </motion.p>
          )}
          <p
            className={cn(
              'mt-1 text-sm leading-6 text-pretty',
              RESULT_STYLES[lab.result.kind],
            )}
          >
            {lab.result.text}
          </p>
        </div>
      </LabStage>
      <div className='flex flex-col gap-3 px-5 pt-4'>
        {lab.rows.map((row) => (
          <div
            key={row.slot}
            role='group'
            aria-label={row.label}
            className='flex flex-wrap items-center gap-2'
          >
            <span className='w-full text-xs text-muted-foreground sm:w-20'>
              {row.label}
            </span>
            {row.tiles.map((tile) => (
              <button
                key={tile.key}
                type='button'
                aria-pressed={tile.isActive}
                onClick={tile.onPick}
                className={cn(
                  'min-h-11 min-w-11 rounded-2xl px-3.5 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95',
                  tile.isNone
                    ? 'text-sm text-muted-foreground'
                    : 'font-heading text-lg font-semibold',
                  tile.isActive ? TILE_ON_STYLES[row.slot] : TILE_OFF_STYLE,
                )}
              >
                {tile.label}
              </button>
            ))}
          </div>
        ))}
      </div>
      <div className='px-5 pt-5'>
        <p className='text-xs text-muted-foreground'>{lab.family.title}</p>
        <ul className='mt-2 grid gap-1.5 sm:grid-cols-2'>
          {lab.family.words.map((item) => (
            <li
              key={item.key}
              className={cn(
                'flex items-baseline gap-2 rounded-xl px-3 py-2 text-sm leading-5 ring-1 transition-colors duration-300',
                FAMILY_STYLES[item.state],
              )}
            >
              <span lang='fr' className='shrink-0 font-semibold'>
                {item.word}
              </span>
              <span className='text-muted-foreground'>{item.meaning}</span>
            </li>
          ))}
        </ul>
      </div>
      <StatRow stats={lab.stats} />
      <Reading>{lab.reading}</Reading>
    </>
  )
}
