'use client'

import { Cancel01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { Button } from '@/components/ui/button'
import type { RobotProgramProps } from '@/lib/labs/robot/types'
import { ITEM_STYLES } from '@/lib/lesson/constants'
import { cn } from '@/lib/utils'

/** The program as a list of blocks, and the blocks to tap to build it. */
export const RobotProgram = ({ program }: RobotProgramProps) => (
  <div className='flex flex-col gap-4 px-5 pt-4'>
    <div className='flex items-center justify-between gap-2'>
      <h3 className='font-semibold'>{program.title}</h3>
      <span className='flex items-center gap-2'>
        <span className='font-mono text-sm text-muted-foreground tabular-nums'>
          {program.count}
        </span>
        <Button
          variant={program.clear.variant}
          size='sm'
          disabled={program.clear.isDisabled}
          onClick={program.clear.onClick}
        >
          <HugeiconsIcon icon={program.clear.icon} strokeWidth={2} />
          {program.clear.label}
        </Button>
      </span>
    </div>
    {program.blocks.length === 0 ? (
      <p className='rounded-2xl border border-dashed px-4 py-3 text-sm text-muted-foreground'>
        {program.emptyText}
      </p>
    ) : (
      <ol className='flex flex-col gap-2'>
        {program.blocks.map((block) => (
          <li
            key={block.key}
            className={cn(
              'flex flex-col gap-2 rounded-2xl px-3 py-2 ring-1 transition-colors duration-300',
              ITEM_STYLES[block.state],
            )}
          >
            <div className='flex items-center gap-3'>
              <span className='flex size-6 items-center justify-center rounded-full bg-muted font-mono text-xs'>
                {block.number}
              </span>
              <HugeiconsIcon
                icon={block.icon}
                strokeWidth={2}
                className='size-5'
              />
              <span className='flex-1 font-medium'>{block.label}</span>
              {block.loop && (
                <span className='flex items-center gap-1'>
                  <button
                    type='button'
                    aria-label={block.loop.decreaseLabel}
                    disabled={!block.loop.canDecrease}
                    onClick={block.loop.onDecrease}
                    className='size-9 rounded-xl bg-muted font-mono text-lg outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95 disabled:opacity-35'
                  >
                    −
                  </button>
                  <span className='min-w-14 text-center font-mono text-sm'>
                    {block.loop.count} {block.loop.timesLabel}
                  </span>
                  <button
                    type='button'
                    aria-label={block.loop.increaseLabel}
                    disabled={!block.loop.canIncrease}
                    onClick={block.loop.onIncrease}
                    className='size-9 rounded-xl bg-muted font-mono text-lg outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95 disabled:opacity-35'
                  >
                    +
                  </button>
                </span>
              )}
              <button
                type='button'
                aria-label={block.removeLabel}
                onClick={block.onRemove}
                className='flex size-9 items-center justify-center rounded-xl text-muted-foreground outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring active:scale-95'
              >
                <HugeiconsIcon
                  icon={Cancel01Icon}
                  strokeWidth={2}
                  className='size-4'
                />
              </button>
            </div>
            {block.loop && (
              <div
                className={cn(
                  'ml-9 flex flex-col gap-2 rounded-xl border-l-4 bg-background/60 p-2 transition-colors',
                  block.loop.isOpen ? 'border-signal' : 'border-foreground/20',
                )}
              >
                {block.loop.lines.length === 0 ? (
                  <p className='text-sm text-muted-foreground'>
                    {block.loop.emptyText}
                  </p>
                ) : (
                  <ul className='flex flex-wrap gap-2'>
                    {block.loop.lines.map((line) => (
                      <li key={line.key}>
                        <button
                          type='button'
                          aria-label={line.removeLabel}
                          onClick={line.onRemove}
                          className={cn(
                            'flex size-10 items-center justify-center rounded-xl ring-1 outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95',
                            ITEM_STYLES[line.state],
                          )}
                        >
                          <HugeiconsIcon
                            icon={line.icon}
                            strokeWidth={2}
                            className='size-5'
                          />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                {block.loop.toggle && (
                  <Button
                    variant={block.loop.isOpen ? 'default' : 'outline'}
                    size='sm'
                    className='self-start'
                    onClick={block.loop.toggle.onClick}
                  >
                    {block.loop.toggle.label}
                  </Button>
                )}
              </div>
            )}
          </li>
        ))}
      </ol>
    )}
    <div className='flex flex-col gap-2'>
      <p className='text-sm text-muted-foreground'>{program.paletteLabel}</p>
      <div className='flex flex-wrap gap-2'>
        {program.palette.map((item) => (
          <button
            key={item.kind}
            type='button'
            disabled={item.isDisabled}
            onClick={item.onAdd}
            className='flex min-h-11 items-center gap-2 rounded-2xl bg-background px-3.5 text-sm font-medium ring-1 ring-foreground/15 transition-all outline-none hover:ring-foreground/35 focus-visible:ring-2 focus-visible:ring-ring active:scale-95 disabled:opacity-40'
          >
            <HugeiconsIcon
              icon={item.icon}
              strokeWidth={2}
              className='size-5'
            />
            {item.label}
          </button>
        ))}
      </div>
    </div>
  </div>
)
