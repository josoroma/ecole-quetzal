import { RichInline } from '@/components/lesson/rich-inline'
import type { TableBlockProps } from '@/lib/content/types'
import { tx } from '@/lib/i18n/utils'

/** A table of the lesson, scrollable sideways on a phone. */
export const TableBlock = ({ block, locale }: TableBlockProps) => (
  <figure className='max-w-3xl'>
    <div className='overflow-x-auto rounded-3xl bg-card ring-1 ring-foreground/5 dark:ring-foreground/10'>
      <table className='w-full border-collapse text-left text-[0.98rem] leading-6'>
        <thead>
          <tr>
            {block.headers.map((header, index) => (
              <th
                key={`h${index}`}
                scope='col'
                className='border-b bg-muted/60 px-4 py-2.5 font-medium'
              >
                {tx(header, locale)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row, rowIndex) => (
            <tr key={`r${rowIndex}`} className='border-b last:border-b-0'>
              {row.map((cell, cellIndex) => (
                <td
                  key={`c${rowIndex}-${cellIndex}`}
                  className='px-4 py-2.5 align-top first:font-medium'
                >
                  <RichInline text={tx(cell, locale)} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <figcaption className='mt-2 px-1 text-sm text-muted-foreground'>
      {tx(block.caption, locale)}
    </figcaption>
  </figure>
)
