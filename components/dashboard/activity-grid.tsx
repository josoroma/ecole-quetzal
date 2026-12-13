import { FigureFrame } from '@/components/lesson/figure-frame'
import { ACTIVITY_FILL, DASHBOARD_TEXT } from '@/lib/dashboard/constants'
import type { ActivityGridProps } from '@/lib/dashboard/types'
import { tx } from '@/lib/i18n/utils'
import { cn } from '@/lib/utils'

/** Five weeks, one square per day, with the same days in a table. */
export const ActivityGrid = ({ grid, locale }: ActivityGridProps) => (
  <FigureFrame
    kind={tx(DASHBOARD_TEXT.gridKind, locale)}
    title={tx(DASHBOARD_TEXT.gridTitle, locale)}
    caption={
      grid.isEmpty
        ? tx(DASHBOARD_TEXT.gridEmpty, locale)
        : `${grid.summary} ${tx(DASHBOARD_TEXT.gridHelp, locale)}`
    }
  >
    <div className='overflow-x-auto px-5 pb-4'>
      <svg
        viewBox={`0 0 ${grid.width} ${grid.height}`}
        role='img'
        aria-label={
          grid.isEmpty ? tx(DASHBOARD_TEXT.gridEmpty, locale) : grid.summary
        }
        className='mx-auto h-auto w-full max-w-md'
      >
        {grid.headings.map((heading) => (
          <text
            key={heading.label}
            x={heading.x}
            y={14}
            textAnchor='middle'
            className='fill-muted-foreground font-mono text-[11px]'
          >
            {heading.label}
          </text>
        ))}
        {grid.cells.map((cell) => (
          <rect
            key={cell.day}
            x={cell.x}
            y={cell.y}
            width={grid.size}
            height={grid.size}
            rx={8}
            className={cn(
              ACTIVITY_FILL[cell.level],
              cell.isFuture && 'opacity-40',
              cell.isToday
                ? 'stroke-foreground stroke-2'
                : 'stroke-transparent',
            )}
          >
            <title>{cell.label}</title>
          </rect>
        ))}
      </svg>
      <div
        aria-hidden
        className='mt-2 flex items-center justify-center gap-1.5 text-xs text-muted-foreground'
      >
        {tx(DASHBOARD_TEXT.gridLess, locale)}
        {ACTIVITY_FILL.map((fill) => (
          <svg key={fill} viewBox='0 0 12 12' className='size-3.5'>
            <rect width={12} height={12} rx={3} className={fill} />
          </svg>
        ))}
        {tx(DASHBOARD_TEXT.gridMore, locale)}
      </div>
    </div>
    {!grid.isEmpty && (
      <details className='border-t px-5 py-3 text-sm'>
        <summary className='min-h-10 cursor-pointer py-2 font-medium'>
          {tx(DASHBOARD_TEXT.gridTable, locale)}
        </summary>
        <div className='overflow-x-auto'>
          <table className='w-full text-left'>
            <thead className='text-muted-foreground'>
              <tr>
                <th className='py-1 pr-3 font-medium'>
                  {tx(DASHBOARD_TEXT.colDay, locale)}
                </th>
                <th className='py-1 pr-3 font-medium'>
                  {tx(DASHBOARD_TEXT.colAnswers, locale)}
                </th>
                <th className='py-1 font-medium'>
                  {tx(DASHBOARD_TEXT.colRight, locale)}
                </th>
              </tr>
            </thead>
            <tbody>
              {grid.rows.map((row) => (
                <tr key={row.day} className='border-t'>
                  <td className='py-1 pr-3'>{row.date}</td>
                  <td className='py-1 pr-3 tabular-nums'>{row.answers}</td>
                  <td className='py-1 tabular-nums'>{row.correct}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    )}
  </FigureFrame>
)
