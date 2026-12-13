'use client'

import { motion } from 'motion/react'

import { LabMission } from '@/components/controls/lab-mission'
import { LabStage } from '@/components/controls/lab-stage'
import { Reading } from '@/components/controls/reading'
import { useEnergyChainLab } from '@/hooks/labs/use-energy-chain-lab'
import { keyActivate } from '@/lib/controls/utils'
import type { LabProps } from '@/lib/labs/types'
import { ITEM_STYLES } from '@/lib/lesson/constants'
import { SPRING_BOUNCY } from '@/lib/motion/constants'
import { cn } from '@/lib/utils'

/** A source, a converter and the energy used at the end, link by link. */
export const EnergyChainLab = ({ spec }: LabProps<'energy-chain'>) => {
  const lab = useEnergyChainLab(spec)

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
          <text
            x={lab.title.x}
            y={lab.title.y}
            textAnchor='middle'
            className='fill-foreground text-[15px] font-semibold'
          >
            {lab.title.text}
          </text>
          {lab.arrows.map((arrow) => (
            <g key={arrow.key}>
              <path
                d={arrow.d}
                fill='none'
                strokeWidth={3}
                strokeLinecap='round'
                strokeDasharray='6 6'
                className={cn(
                  'transition-colors duration-300',
                  arrow.isFlowing
                    ? 'anim-dash stroke-warn'
                    : 'stroke-foreground/25',
                )}
              />
              <polygon
                points={arrow.head}
                className={cn(
                  'transition-colors duration-300',
                  arrow.isFlowing ? 'fill-warn' : 'fill-foreground/25',
                )}
              />
            </g>
          ))}
          {lab.slots.map((slot) => (
            <g
              key={slot.id}
              role='button'
              tabIndex={0}
              aria-label={slot.ariaLabel}
              aria-pressed={slot.isActive}
              onClick={slot.onSelect}
              onKeyDown={keyActivate(slot.onSelect)}
              className='group cursor-pointer outline-none'
            >
              {slot.isActive && (
                <rect
                  x={slot.ring.x}
                  y={slot.ring.y}
                  width={slot.ring.width}
                  height={slot.ring.height}
                  rx={15}
                  fill='none'
                  strokeWidth={2.5}
                  strokeDasharray='5 5'
                  className='stroke-signal'
                />
              )}
              <rect
                x={slot.x}
                y={slot.y}
                width={slot.width}
                height={slot.height}
                rx={12}
                strokeWidth={1.75}
                className={cn(
                  'transition-colors duration-300 group-focus-visible:stroke-ring group-focus-visible:stroke-[3px]',
                  slot.tone,
                )}
              />
              <text
                x={slot.centre}
                y={slot.y + 17}
                textAnchor='middle'
                className='fill-muted-foreground text-[10.5px]'
              >
                {slot.title}
              </text>
              {slot.state === 'empty' && (
                <text
                  x={slot.centre}
                  y={slot.y + 62}
                  textAnchor='middle'
                  className='fill-foreground/30 text-[34px] font-semibold'
                >
                  ?
                </text>
              )}
              <g transform={slot.iconTransform}>
                <motion.g
                  key={slot.item}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={SPRING_BOUNCY}
                >
                  {slot.icon.map((shape) => (
                    <path
                      key={shape.d}
                      d={shape.d}
                      strokeWidth={shape.width}
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      className={shape.tone}
                    />
                  ))}
                </motion.g>
              </g>
              <text
                x={slot.centre}
                y={slot.y + 93}
                textAnchor='middle'
                className='fill-foreground text-[12px] font-semibold'
              >
                {slot.label}
              </text>
            </g>
          ))}
          {lab.badge && (
            <g>
              <rect
                x={lab.badge.x}
                y={lab.badge.y}
                width={lab.badge.width}
                height={lab.badge.height}
                rx={11}
                strokeWidth={1.25}
                className={lab.badge.tone}
              />
              <text
                x={lab.badge.centre}
                y={lab.badge.y + 15}
                textAnchor='middle'
                className='fill-foreground text-[10px] font-medium'
              >
                {lab.badge.text}
              </text>
            </g>
          )}
          {lab.loss && (
            <g>
              <path
                d={lab.loss.d}
                fill='none'
                strokeWidth={3}
                strokeLinecap='round'
                strokeDasharray='6 6'
                className='anim-dash stroke-fire'
              />
              <polygon points={lab.loss.head} className='fill-fire' />
              <text
                x={lab.loss.x}
                y={lab.loss.y}
                textAnchor='middle'
                className='fill-foreground text-[11px] font-medium'
              >
                {lab.loss.label}
              </text>
            </g>
          )}
        </svg>
      </LabStage>
      {lab.options.length > 0 && (
        <div className='px-5 pt-4 pb-1'>
          <p className='text-sm font-medium'>{lab.question}</p>
          <div className='mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4'>
            {lab.options.map((option) => (
              <button
                key={option.id}
                type='button'
                onClick={option.onPick}
                className={cn(
                  'min-h-12 rounded-2xl px-3 py-2 text-left text-sm leading-5 ring-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95',
                  ITEM_STYLES[option.state],
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}
      <Reading>{lab.reading}</Reading>
    </>
  )
}
