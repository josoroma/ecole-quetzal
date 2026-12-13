import type { ExperimentTableProps } from '@/lib/experiments/types'

/** The empty grid of an experiment, to copy or fill in the note. */
export const ExperimentTable = ({ table, caption }: ExperimentTableProps) => (
  <div className='overflow-x-auto rounded-2xl ring-1 ring-foreground/10'>
    <table className='w-full min-w-[28rem] border-collapse text-sm'>
      <caption className='px-3 pt-2.5 pb-1 text-left font-mono text-[11px] tracking-widest text-sciences uppercase'>
        {caption}
      </caption>
      <thead>
        <tr>
          {table.columns.map((column) => (
            <th
              key={column}
              scope='col'
              className='border-b border-foreground/10 bg-muted/50 px-3 py-2 text-left font-semibold'
            >
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {table.rows.map((row) => (
          <tr key={row}>
            <th
              scope='row'
              className='border-b border-foreground/10 px-3 py-2.5 text-left font-medium'
            >
              {row}
            </th>
            {table.blanks.map((column) => (
              <td
                key={column}
                className='border-b border-l border-foreground/10 px-3 py-2.5'
              />
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)
