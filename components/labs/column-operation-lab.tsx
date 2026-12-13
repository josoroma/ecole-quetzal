'use client'

import { motion } from 'motion/react'

import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { ColumnOperationKeypad } from '@/components/labs/column-operation-keypad'
import { useColumnOperationLab } from '@/hooks/labs/use-column-operation-lab'
import {
  DIGIT_SETTLED,
  DIGIT_STYLES,
} from '@/lib/labs/column-operation/constants'
import type { LabProps } from '@/lib/labs/types'
import { SPRING } from '@/lib/motion/constants'

/** An addition, a subtraction or a multiplication set out in columns, French style. */
export const ColumnOperationLab = ({ spec }: LabProps<'column-operation'>) => {
  const lab = useColumnOperationLab(spec)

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
          className='h-auto w-full max-w-sm font-mono'
        >
          {lab.focus.map((box) => (
            <rect
              key={box.key}
              x={box.x}
              y={box.y}
              width={box.width}
              height={box.height}
              rx={6}
              className='fill-maths/15'
            />
          ))}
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
          {lab.rules.map((rule) => (
            <line
              key={rule.key}
              x1={rule.x1}
              y1={rule.y1}
              x2={rule.x2}
              y2={rule.y2}
              strokeWidth={2}
              strokeLinecap='round'
              className='stroke-foreground/70'
            />
          ))}
          {lab.inked.map((digit) => (
            <text
              key={digit.key}
              x={digit.x}
              y={digit.y}
              textAnchor='middle'
              className={DIGIT_STYLES[digit.tone]}
            >
              {digit.text}
            </text>
          ))}
          {lab.written.map((digit) => (
            <motion.g
              key={digit.key}
              initial={digit.enter}
              animate={DIGIT_SETTLED}
              transition={SPRING}
            >
              <text
                x={digit.x}
                y={digit.y}
                textAnchor='middle'
                className={DIGIT_STYLES[digit.tone]}
              >
                {digit.text}
              </text>
            </motion.g>
          ))}
          {lab.strikes.map((strike) => (
            <line
              key={strike.key}
              x1={strike.x1}
              y1={strike.y1}
              x2={strike.x2}
              y2={strike.y2}
              strokeWidth={2}
              strokeLinecap='round'
              className='stroke-fire'
            />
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
