'use client'

import { motion } from 'motion/react'

import { ControlGrid } from '@/components/controls/control-grid'
import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { StepperField } from '@/components/controls/stepper-field'
import { ProportionChoices } from '@/components/labs/proportion-choices'
import { useProportionLab } from '@/hooks/labs/use-proportion-lab'
import {
  CELL_STYLES,
  LINE_A_Y,
  LINE_B_Y,
  TICK_HALF,
  TICK_STYLES,
  TICK_TEXT_STYLES,
} from '@/lib/labs/proportion/constants'
import type { LabProps } from '@/lib/labs/types'
import { SPRING } from '@/lib/motion/constants'

/** A table of proportionality and a double number line, tied to one value. */
export const ProportionLab = ({ spec }: LabProps<'proportion'>) => {
  const lab = useProportionLab(spec)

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
          className='h-auto w-full max-w-md'
        >
          <defs>
            <marker
              id='proportion-arrow'
              viewBox='0 0 8 8'
              refX={6}
              refY={4}
              markerWidth={6}
              markerHeight={6}
              orient='auto'
            >
              <path d='M0 0 L8 4 L0 8 Z' className='fill-foreground/60' />
            </marker>
          </defs>
          {lab.bands.map((band) => (
            <rect
              key={band.key}
              x={band.x}
              y={band.y}
              width={band.width}
              height={band.height}
              rx={10}
              className='fill-muted'
            />
          ))}
          {lab.unknown && (
            <rect
              x={lab.unknown.x}
              y={lab.unknown.y}
              width={lab.unknown.width}
              height={lab.unknown.height}
              rx={8}
              strokeWidth={1.5}
              strokeDasharray='4 3'
              className='anim-pulse-soft fill-fire/10 stroke-fire'
            />
          )}
          {lab.heads.map((head) => (
            <text
              key={head.key}
              x={head.x}
              y={head.y}
              textAnchor='middle'
              className='fill-foreground/60 text-[11px] font-medium'
            >
              {head.text}
            </text>
          ))}
          {lab.rowLabels.map((label) => (
            <text
              key={label.key}
              x={label.x}
              y={label.y}
              className='fill-foreground/80 text-[11px] font-semibold'
            >
              {label.text}
            </text>
          ))}
          {lab.cells.map((cell) => (
            <motion.text
              key={cell.key}
              x={cell.x}
              y={cell.y}
              textAnchor='middle'
              className={CELL_STYLES[cell.tone]}
              initial={{ opacity: 0.4 }}
              animate={{ opacity: 1 }}
              transition={SPRING}
            >
              {cell.text}
            </motion.text>
          ))}
          {lab.arrows.map((arrow) => (
            <g key={arrow.key}>
              <path
                d={arrow.path}
                fill='none'
                strokeWidth={1.75}
                strokeLinecap='round'
                markerEnd='url(#proportion-arrow)'
                className='stroke-foreground/60'
              />
              <text
                x={arrow.label.x}
                y={arrow.label.y}
                textAnchor='middle'
                className='fill-foreground text-[13px] font-bold'
              >
                {arrow.label.text}
              </text>
            </g>
          ))}
          {lab.lines.map((line) => (
            <g key={line.key}>
              <text
                x={line.title.x}
                y={line.title.y}
                className='fill-foreground/60 text-[11px] font-medium'
              >
                {line.title.text}
              </text>
              <line
                x1={line.x1}
                y1={line.y}
                x2={line.x2}
                y2={line.y}
                strokeWidth={2.5}
                strokeLinecap='round'
                className='stroke-foreground/50'
              />
            </g>
          ))}
          {lab.ticks.map((tick) => (
            <motion.g
              key={tick.key}
              initial={{ x: tick.x }}
              animate={{ x: tick.x }}
              transition={SPRING}
            >
              {tick.isLinked && (
                <line
                  x1={0}
                  y1={LINE_A_Y + TICK_HALF + 2}
                  x2={0}
                  y2={LINE_B_Y - TICK_HALF - 2}
                  strokeWidth={1.5}
                  strokeDasharray='3 3'
                  className={TICK_STYLES[tick.tone]}
                />
              )}
              <line
                x1={0}
                y1={LINE_A_Y - TICK_HALF}
                x2={0}
                y2={LINE_A_Y + TICK_HALF}
                strokeWidth={2.5}
                strokeLinecap='round'
                className={TICK_STYLES[tick.tone]}
              />
              <line
                x1={0}
                y1={LINE_B_Y - TICK_HALF}
                x2={0}
                y2={LINE_B_Y + TICK_HALF}
                strokeWidth={2.5}
                strokeLinecap='round'
                className={TICK_STYLES[tick.tone]}
              />
              <text
                x={0}
                y={LINE_A_Y - TICK_HALF - 5}
                textAnchor='middle'
                className={TICK_TEXT_STYLES[tick.tone]}
              >
                {tick.aText}
              </text>
              <text
                x={0}
                y={LINE_B_Y + TICK_HALF + 15}
                textAnchor='middle'
                className={TICK_TEXT_STYLES[tick.tone]}
              >
                {tick.bText}
              </text>
            </motion.g>
          ))}
        </svg>
      </LabStage>
      {lab.choices.length > 0 && (
        <ProportionChoices label={lab.choicesLabel} choices={lab.choices} />
      )}
      {lab.control && (
        <ControlGrid className='pt-4'>
          <StepperField
            label={lab.control.label}
            display={lab.control.display}
            canDecrease={lab.control.canDecrease}
            canIncrease={lab.control.canIncrease}
            onDecrease={lab.control.onDecrease}
            onIncrease={lab.control.onIncrease}
          />
          <SliderField
            label={lab.control.label}
            display={lab.control.display}
            value={lab.control.value}
            min={lab.control.min}
            max={lab.control.max}
            step={lab.control.step}
            onChange={lab.control.onChange}
          />
        </ControlGrid>
      )}
      <StatRow stats={lab.stats} />
      <Reading>{lab.reading}</Reading>
    </>
  )
}
