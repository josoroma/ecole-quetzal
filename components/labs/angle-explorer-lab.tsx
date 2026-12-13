'use client'

import { motion } from 'motion/react'

import { ChoiceField } from '@/components/controls/choice-field'
import { ControlGrid } from '@/components/controls/control-grid'
import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { StepperField } from '@/components/controls/stepper-field'
import { AngleExplorerProtractor } from '@/components/labs/angle-explorer-protractor'
import { Button } from '@/components/ui/button'
import { useAngleExplorerLab } from '@/hooks/labs/use-angle-explorer-lab'
import { GRIP_WIDTH, KNOB_RADIUS } from '@/lib/labs/angle-explorer/constants'
import type { LabProps } from '@/lib/labs/types'
import { cn } from '@/lib/utils'

/** Two arms from one vertex: drag one to open the angle, name it, measure it or estimate it. */
export const AngleExplorerLab = ({ spec }: LabProps<'angle-explorer'>) => {
  const lab = useAngleExplorerLab(spec)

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
          className='h-auto w-full max-w-xl select-none'
          onPointerDown={lab.pointer.onPointerDown}
          onPointerMove={lab.pointer.onPointerMove}
          onPointerUp={lab.pointer.onPointerUp}
          onPointerCancel={lab.pointer.onPointerCancel}
        >
          {lab.protractor && (
            <AngleExplorerProtractor protractor={lab.protractor} />
          )}
          <motion.path d={lab.arm.sector} className='fill-maths/15' />
          {lab.rightMark ? (
            <path
              d={lab.rightMark}
              fill='none'
              strokeWidth={2.5}
              strokeLinejoin='round'
              className='stroke-maths'
            />
          ) : (
            <motion.path
              d={lab.arm.arc}
              fill='none'
              strokeWidth={2.5}
              strokeLinecap='round'
              className='stroke-maths'
            />
          )}
          <line
            x1={lab.vertex.x}
            y1={lab.vertex.y}
            x2={lab.fixedTip.x}
            y2={lab.fixedTip.y}
            strokeWidth={5}
            strokeLinecap='round'
            className='stroke-foreground/70'
          />
          <motion.line
            x1={lab.vertex.x}
            y1={lab.vertex.y}
            x2={lab.arm.tipX}
            y2={lab.arm.tipY}
            strokeWidth={5}
            strokeLinecap='round'
            className='stroke-maths'
          />
          <circle
            cx={lab.vertex.x}
            cy={lab.vertex.y}
            r={5}
            className='fill-foreground'
          />
          <motion.circle
            cx={lab.arm.knobX}
            cy={lab.arm.knobY}
            r={KNOB_RADIUS}
            strokeWidth={3}
            className={cn(
              'transition-[fill,stroke] duration-200',
              lab.isLocked ? 'fill-good' : 'fill-maths',
              lab.isGrabbed ? 'stroke-sun' : 'stroke-background',
            )}
          />
          <motion.line
            x1={lab.arm.gripX}
            y1={lab.arm.gripY}
            x2={lab.arm.tipX}
            y2={lab.arm.tipY}
            strokeWidth={GRIP_WIDTH}
            strokeLinecap='round'
            aria-label={lab.knobLabel}
            className={cn(
              'touch-none stroke-transparent',
              !lab.isLocked &&
                (lab.isGrabbed ? 'cursor-grabbing' : 'cursor-grab'),
            )}
          />
          <text
            x={lab.measure.x}
            y={lab.measure.y}
            textAnchor='middle'
            className='fill-foreground font-heading text-[22px] font-semibold tabular-nums'
          >
            {lab.measure.text}
          </text>
        </svg>
      </LabStage>
      {(lab.protractorChoice || lab.check) && (
        <div className='flex flex-wrap items-center justify-center gap-3 px-5 pt-4'>
          {lab.protractorChoice && (
            <ChoiceField
              label={lab.protractorChoice.label}
              options={lab.protractorChoice.options}
              value={lab.protractorChoice.value}
              onChange={lab.protractorChoice.onChange}
            />
          )}
          {lab.check && (
            <Button
              size='lg'
              disabled={lab.check.isDisabled}
              onClick={lab.check.onCheck}
            >
              {lab.check.label}
            </Button>
          )}
        </div>
      )}
      <ControlGrid className='pt-4'>
        {lab.steppers.map((stepper) => (
          <StepperField
            key={stepper.id}
            label={stepper.label}
            display={stepper.display}
            canDecrease={stepper.canDecrease}
            canIncrease={stepper.canIncrease}
            onDecrease={stepper.onDecrease}
            onIncrease={stepper.onIncrease}
          />
        ))}
      </ControlGrid>
      <StatRow stats={lab.stats} />
      <Reading>{lab.reading}</Reading>
    </>
  )
}
