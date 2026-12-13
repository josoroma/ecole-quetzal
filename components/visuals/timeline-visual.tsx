import { tx } from '@/lib/i18n/utils'
import type { TimelineVisualProps } from '@/lib/visuals/types'
import { yearShare } from '@/lib/visuals/utils'

/** A few dates placed along a line, in proportion. */
export const TimelineVisual = ({ visual, locale }: TimelineVisualProps) => (
  <div className='w-full max-w-2xl overflow-x-auto pb-2'>
    <div className='relative mx-6 h-36 min-w-[28rem]'>
      <div className='absolute inset-x-0 top-16 h-1 rounded-full bg-histoire/60' />
      <span className='absolute top-20 left-0 -translate-x-1/2 font-mono text-xs text-muted-foreground'>
        {visual.start}
      </span>
      <span className='absolute top-20 right-0 translate-x-1/2 font-mono text-xs text-muted-foreground'>
        {visual.end}
      </span>
      {visual.events.map((event, index) => (
        <div
          key={`${event.year}-${index}`}
          className='absolute top-0 flex w-28 -translate-x-1/2 flex-col items-center text-center'
          style={{
            left: `${yearShare(event.year, visual.start, visual.end)}%`,
            top: index % 2 === 0 ? '0' : '4.6rem',
          }}
        >
          {index % 2 === 1 && (
            <span className='size-3 rounded-full bg-histoire ring-2 ring-background' />
          )}
          <span className='font-mono text-sm font-semibold text-histoire'>
            {event.year}
          </span>
          <span className='text-xs leading-4'>{tx(event.label, locale)}</span>
          {index % 2 === 0 && (
            <span className='mt-1 size-3 rounded-full bg-histoire ring-2 ring-background' />
          )}
        </div>
      ))}
    </div>
  </div>
)
