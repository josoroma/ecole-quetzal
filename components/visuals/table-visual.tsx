import { tx } from '@/lib/i18n/utils'
import type { TableVisualProps } from '@/lib/visuals/types'

/** A small table: proportionality, data to read, conversions. */
export const TableVisual = ({ visual, locale }: TableVisualProps) => (
  <div className='w-full max-w-xl overflow-x-auto'>
    <table className='w-full border-collapse text-center text-[0.95rem]'>
      {visual.headers && (
        <thead>
          <tr>
            {visual.headers.map((header, index) => (
              <th
                key={`h${index}`}
                scope='col'
                className='border bg-muted px-3 py-2 font-medium'
              >
                {tx(header, locale)}
              </th>
            ))}
          </tr>
        </thead>
      )}
      <tbody>
        {visual.rows.map((row, rowIndex) => (
          <tr key={`r${rowIndex}`}>
            {row.map((cell, cellIndex) => (
              <td
                key={`c${rowIndex}-${cellIndex}`}
                className='border px-3 py-2 font-mono tabular-nums first:bg-muted/60 first:font-sans first:font-medium'
              >
                {tx(cell, locale)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)
