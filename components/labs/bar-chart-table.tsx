import type { BarChartTableProps } from '@/lib/labs/bar-chart/types'
import { cn } from '@/lib/utils'

/** The data as a table; while the chart is built, the pupil's bars sit beside it. */
export const BarChartTable = ({ table }: BarChartTableProps) => (
  <div className='overflow-x-auto px-5 pt-4'>
    <table className='w-full text-sm'>
      <caption className='pb-2 text-left font-medium'>{table.caption}</caption>
      <thead>
        <tr className='text-left text-muted-foreground'>
          <th scope='col' className='py-1 pr-3 font-normal'>
            {table.labelHead}
          </th>
          <th scope='col' className='py-1 pr-3 text-right font-normal'>
            {table.valueHead}
          </th>
          {table.mineHead && (
            <th scope='col' className='py-1 text-right font-normal'>
              {table.mineHead}
            </th>
          )}
        </tr>
      </thead>
      <tbody>
        {table.rows.map((row) => (
          <tr key={row.key} className='border-t'>
            <th scope='row' className='py-1.5 pr-3 text-left font-normal'>
              {row.label}
            </th>
            <td className='py-1.5 pr-3 text-right font-mono tabular-nums'>
              {row.value}
            </td>
            {row.mine !== null && (
              <td
                className={cn(
                  'py-1.5 text-right font-mono tabular-nums',
                  row.isMatch ? 'text-good' : 'text-muted-foreground',
                )}
              >
                {row.mine}
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)
