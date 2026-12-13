import type { ClozeBodyProps } from '@/lib/exercises/types'
import { ITEM_STYLES } from '@/lib/lesson/constants'
import { cn } from '@/lib/utils'

/** A text with gaps; each gap is a short menu. */
export const ClozeBody = ({ view }: ClozeBodyProps) => (
  <p className='max-w-[66ch] text-[1.1rem] leading-[2.6rem]'>
    {view.segments.map((segment) =>
      segment.gap ? (
        <select
          key={segment.key}
          aria-label={`${segment.gap.id}`}
          value={segment.gap.value}
          disabled={segment.gap.isDisabled}
          onChange={segment.gap.onChange}
          className={cn(
            'mx-1 h-10 max-w-[calc(100%-0.5rem)] rounded-xl px-2 align-middle text-[1.02rem] ring-1 outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-100',
            ITEM_STYLES[segment.gap.state],
          )}
        >
          <option value={-1}>…</option>
          {segment.gap.options.map((option, index) => (
            <option key={`${segment.key}-${index}`} value={index}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <span key={segment.key}>{segment.text}</span>
      ),
    )}
  </p>
)
