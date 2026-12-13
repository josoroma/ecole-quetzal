'use client'

import { motion } from 'motion/react'

import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { ColumnOperationKeypad } from '@/components/labs/column-operation-keypad'
import { useDivisionLab } from '@/hooks/labs/use-division-lab'
import {
  DIVISION_SETTLED,
  DIVISION_STYLES,
} from '@/lib/labs/division/constants'
import type { LabProps } from '@/lib/labs/types'

/** A division set out like on paper, with the "potence", one digit at a time. */
export const DivisionLab = ({ spec }: LabProps<'division'>) => {
  const lab = useDivisionLab(spec)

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
          aria-label={lab.label}
          className='h-auto w-full max-w-md font-mono'
        >
          {lab.focus && (
            <rect
              x={lab.focus.x}
              y={lab.focus.y}
              width={lab.focus.width}
              height={lab.focus.height}
              rx={6}
              className='fill-maths/15'
            />
          )}
          {lab.target && (
            <rect
              x={lab.target.x}
              y={lab.target.y}
              width={lab.target.width}
              height={lab.target.height}
              rx={6}
              strokeWidth={1.5}
              strokeDasharray='4 3'
              className='anim-pulse-soft fill-maths/10 stroke-maths'
            />
          )}
          {lab.frame.map((line) => (
            <line
              key={line.key}
              x1={line.x1}
              y1={line.y1}
              x2={line.x2}
              y2={line.y2}
              strokeWidth={2}
              strokeLinecap='round'
              className='stroke-foreground/70'
            />
          ))}
          {lab.rules.map((rule) => (
            <motion.line
              key={rule.key}
              x1={rule.x1}
              y1={rule.y1}
              x2={rule.x2}
              y2={rule.y2}
              strokeWidth={2}
              strokeLinecap='round'
              className='stroke-foreground/70'
              initial={rule.enter}
              animate={DIVISION_SETTLED}
              transition={rule.transition}
            />
          ))}
          {lab.inked.map((digit) => (
            <text
              key={digit.key}
              x={digit.x}
              y={digit.y}
              textAnchor='middle'
              className={DIVISION_STYLES[digit.tone]}
            >
              {digit.text}
            </text>
          ))}
          {lab.written.map((digit) => (
            <motion.g
              key={digit.key}
              initial={digit.enter}
              animate={DIVISION_SETTLED}
              transition={digit.transition}
            >
              <text
                x={digit.x}
                y={digit.y}
                textAnchor='middle'
                className={DIVISION_STYLES[digit.tone]}
              >
                {digit.text}
              </text>
            </motion.g>
          ))}
        </svg>
      </LabStage>
      <p
        aria-live='polite'
        className='min-h-12 px-5 pt-3 text-center text-[0.95rem] leading-6 text-pretty text-foreground/80'
      >
        {lab.told}
      </p>
      <ColumnOperationKeypad label={lab.keypadLabel} keys={lab.keys} />
      <StatRow stats={lab.stats} />
      <Reading>{lab.reading}</Reading>
    </>
  )
}
