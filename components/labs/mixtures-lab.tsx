'use client'

import { motion } from 'motion/react'

import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { MixturesChips } from '@/components/labs/mixtures-chips'
import { MixturesContent } from '@/components/labs/mixtures-content'
import { MixturesTool } from '@/components/labs/mixtures-tool'
import { useMixturesLab } from '@/hooks/labs/use-mixtures-lab'
import {
  MIX_AFTER_GLASSES,
  MIX_CORNER,
  MIX_GLASSES,
  MIX_REGIONS,
  MIX_WALL,
} from '@/lib/labs/mixtures/constants'
import type { LabProps } from '@/lib/labs/types'
import { FADE_UP } from '@/lib/motion/constants'
import { cn } from '@/lib/utils'

/** A glass to mix two things in, and five ways to try to separate them. */
export const MixturesLab = ({ spec }: LabProps<'mixtures'>) => {
  const lab = useMixturesLab(spec)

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
        <svg
          viewBox={lab.viewBox}
          role='img'
          aria-label={lab.caption}
          className='h-auto w-full max-w-xl'
        >
          <defs>
            {MIX_GLASSES.map(({ id, region }) => (
              <clipPath key={id} id={`mixtures-clip-${id}`}>
                <rect
                  x={region.x}
                  y={region.y}
                  width={region.width}
                  height={region.height}
                  rx={MIX_CORNER - MIX_WALL}
                />
              </clipPath>
            ))}
          </defs>
          <text
            x={76}
            y={54}
            textAnchor='middle'
            className='fill-foreground/70 text-[13px] font-semibold'
          >
            {lab.labels.before}
          </text>
          <g clipPath='url(#mixtures-clip-before)'>
            <motion.g
              key={lab.beforeKey}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <MixturesContent content={lab.before} />
            </motion.g>
          </g>
          {lab.after && (
            <motion.g key={lab.after.key} {...FADE_UP}>
              <path
                d='M138 125 H196 M188 117 L198 125 L188 133'
                fill='none'
                strokeWidth={3}
                strokeLinecap='round'
                strokeLinejoin='round'
                className='stroke-foreground/50'
              />
              <g clipPath='url(#mixtures-clip-upper)'>
                <MixturesContent content={lab.after.upper} />
              </g>
              <g clipPath='url(#mixtures-clip-lower)'>
                <MixturesContent content={lab.after.lower} />
              </g>
              <MixturesTool
                method={lab.after.method}
                hasVapour={lab.after.hasVapour}
                hasDrip={lab.after.hasDrip}
              />
              <text
                x={206}
                y={50}
                textAnchor='end'
                className='fill-foreground/70 text-[12px]'
              >
                {lab.after.upperTag}
              </text>
              <text
                x={206}
                y={180}
                textAnchor='end'
                className='fill-foreground/70 text-[12px]'
              >
                {lab.after.lowerTag}
              </text>
              {MIX_AFTER_GLASSES.map(({ id, region }) => (
                <rect
                  key={id}
                  x={region.x - MIX_WALL}
                  y={region.y - MIX_WALL}
                  width={region.width + 2 * MIX_WALL}
                  height={region.height + 2 * MIX_WALL}
                  rx={MIX_CORNER}
                  fill='none'
                  strokeWidth={3}
                  className='pointer-events-none stroke-foreground/60'
                />
              ))}
              <text
                x={330}
                y={125}
                textAnchor='middle'
                className={cn('text-[28px] font-bold', lab.after.verdictTone)}
              >
                {lab.after.verdictMark}
              </text>
            </motion.g>
          )}
          <rect
            x={MIX_REGIONS.before.x - MIX_WALL}
            y={MIX_REGIONS.before.y - MIX_WALL}
            width={MIX_REGIONS.before.width + 2 * MIX_WALL}
            height={MIX_REGIONS.before.height + 2 * MIX_WALL}
            rx={MIX_CORNER}
            fill='none'
            strokeWidth={3}
            className='pointer-events-none stroke-foreground/60'
          />
        </svg>
      </LabStage>
      <p className='px-5 pt-3 text-sm text-pretty text-muted-foreground'>
        {lab.caption}
      </p>
      <div className='flex flex-col gap-4 px-5 pt-4'>
        <MixturesChips label={lab.labels.base} chips={lab.bases} />
        <MixturesChips label={lab.labels.added} chips={lab.additions} />
        <MixturesChips label={lab.labels.method} chips={lab.methods} />
      </div>
      <StatRow stats={lab.stats} />
      <Reading>{lab.reading}</Reading>
    </>
  )
}
