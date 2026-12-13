import type { SourceListProps } from '@/lib/sources/types'
import { formatDate } from '@/lib/format/utils'
import { tx } from '@/lib/i18n/utils'

/** The official texts a lesson follows, with a link to each. */
export const SourceList = ({ sources, locale }: SourceListProps) => (
  <ul className='flex max-w-3xl flex-col gap-2 text-sm leading-6'>
    {sources.map((source) => (
      <li key={source.id} className='rounded-2xl bg-muted/50 px-4 py-2.5'>
        <a
          href={source.url}
          target='_blank'
          rel='noreferrer'
          className='font-medium text-signal underline underline-offset-4'
        >
          {source.title}
        </a>
        <span className='text-muted-foreground'>
          {' '}
          · {source.publisher} · {source.published} ·{' '}
          {formatDate(source.accessed, locale)}
        </span>
        {source.note && (
          <p className='text-muted-foreground'>{tx(source.note, locale)}</p>
        )}
      </li>
    ))}
  </ul>
)
