'use client'

import { motion } from 'motion/react'

import { ChoiceField } from '@/components/controls/choice-field'
import { ControlGrid } from '@/components/controls/control-grid'
import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { FoodWebSpecies } from '@/components/labs/food-web-species'
import { useFoodWebLab } from '@/hooks/labs/use-food-web-lab'
import { keyActivate } from '@/lib/controls/utils'
import {
  ARROW_TONES,
  NODE_CENTER,
  NODE_HEIGHT,
  NODE_NAME_Y,
  NODE_TONES,
  NODE_WIDTH,
} from '@/lib/labs/food-web/constants'
import type { LabProps } from '@/lib/labs/types'
import { SPRING } from '@/lib/motion/constants'
import { cn } from '@/lib/utils'

/** Food chains and webs: arrows go from the eaten to the eater. */
export const FoodWebLab = ({ spec }: LabProps<'food-web'>) => {
  const lab = useFoodWebLab(spec)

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
        <svg viewBox={lab.viewBox} className='h-auto w-full max-w-md'>
          <rect
            x={lab.strip.x}
            y={lab.strip.y}
            width={lab.strip.width}
            height={lab.strip.height}
            rx={12}
            className='fill-soil/10 stroke-soil/40 stroke-1'
          />
          <text
            x={lab.strip.labelX}
            y={lab.strip.labelY}
            className='fill-foreground/70 text-[10px]'
          >
            {lab.strip.label}
          </text>
          <path
            d={lab.strip.arrow.d}
            className='stroke-foreground/60 stroke-[1.6px]'
            fill='none'
          />
          <polygon
            points={lab.strip.arrow.head}
            className='fill-foreground/60'
          />
          {lab.arrows.map((arrow) => (
            <motion.g
              key={arrow.key}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={SPRING}
            >
              <path
                d={arrow.d}
                fill='none'
                strokeLinecap='round'
                className={cn(
                  'stroke-[1.8px] transition-colors duration-300',
                  ARROW_TONES[arrow.tone].line,
                )}
              />
              <polygon
                points={arrow.head}
                className={cn(
                  'transition-colors duration-300',
                  ARROW_TONES[arrow.tone].head,
                )}
              />
            </motion.g>
          ))}
          {lab.nodes.map((node) => (
            <g
              key={node.id}
              transform={`translate(${node.x} ${node.y})`}
              role={node.onTap ? 'button' : undefined}
              tabIndex={node.onTap ? 0 : undefined}
              aria-label={node.onTap ? node.ariaLabel : undefined}
              onClick={node.onTap}
              onKeyDown={keyActivate(node.onTap)}
              className={cn(
                'outline-none',
                node.onTap &&
                  'cursor-pointer focus-visible:[&>rect]:stroke-ring',
              )}
            >
              <rect
                width={NODE_WIDTH}
                height={NODE_HEIGHT}
                rx={10}
                strokeWidth={1.6}
                className={cn(
                  'transition-[fill,stroke] duration-300',
                  NODE_TONES[node.state],
                )}
              />
              <g
                className={cn(
                  'transition-opacity duration-300',
                  node.isGone ? 'opacity-25 grayscale' : 'opacity-100',
                )}
              >
                <FoodWebSpecies shapes={node.shapes} />
              </g>
              <text
                x={NODE_CENTER}
                y={NODE_NAME_Y}
                textAnchor='middle'
                textLength={node.textLength}
                lengthAdjust='spacingAndGlyphs'
                className={cn(
                  'pointer-events-none fill-foreground text-[10px] font-medium',
                  node.isGone && 'fill-foreground/50 line-through',
                )}
              >
                {node.name}
              </text>
            </g>
          ))}
        </svg>
      </LabStage>
      <p className='px-5 pt-3 text-center text-sm font-medium'>{lab.legend}</p>
      <ControlGrid className='pt-3'>
        <ChoiceField
          label={lab.environment.label}
          options={lab.environment.options}
          value={lab.environment.value}
          onChange={lab.environment.onChange}
        />
      </ControlGrid>
      {lab.notes && (
        <div className='px-5 pt-3'>
          <p className='text-sm font-semibold'>{lab.notes.title}</p>
          <ul className='mt-1 space-y-1 text-sm leading-5'>
            {lab.notes.items.map((item) => (
              <li
                key={item.id}
                className={cn(
                  'transition-colors duration-300',
                  item.isDone ? 'text-good' : 'text-muted-foreground',
                )}
              >
                {item.text}
              </li>
            ))}
          </ul>
        </div>
      )}
      <StatRow stats={lab.stats} />
      <Reading>{lab.reading}</Reading>
    </>
  )
}
