import Link from 'next/link'

import { DASHBOARD_TEXT } from '@/lib/dashboard/constants'
import type { AdultReportProps } from '@/lib/dashboard/types'
import { tx } from '@/lib/i18n/utils'

/** Mastered, under way, not started: one table for the adult, printable. */
export const AdultReport = ({ report, locale, onPrint }: AdultReportProps) => (
  <article
    aria-labelledby='adulte'
    className='rounded-4xl bg-card p-5 shadow-md ring-1 ring-foreground/5 sm:p-7 dark:ring-foreground/10 print:rounded-none print:p-0 print:shadow-none print:ring-0'
  >
    <p className='font-mono text-xs tracking-widest text-signal uppercase'>
      {tx(DASHBOARD_TEXT.adultEyebrow, locale)}
    </p>
    <h2
      id='adulte'
      className='mt-1 scroll-mt-24 font-heading text-2xl font-semibold text-balance sm:text-3xl'
    >
      {report.title}
    </h2>
    <p className='mt-1 font-mono text-sm text-muted-foreground'>
      {report.heading}
    </p>
    <p className='mt-4 max-w-[70ch] leading-7'>{report.intro}</p>
    <p className='mt-2 max-w-[70ch] text-sm leading-6 text-muted-foreground'>
      {report.caveat}
    </p>
    <p className='mt-3 max-w-[70ch] leading-7'>{report.facts}</p>

    <div className='mt-5 overflow-x-auto'>
      <table className='w-full min-w-[30rem] text-left text-sm'>
        <caption className='pb-2 text-left text-muted-foreground'>
          {report.caption}
        </caption>
        <thead>
          <tr>
            <th className='py-1.5 pr-3 font-medium' />
            {report.levels.map((level) => (
              <th key={level.stars} className='py-1.5 pr-3 align-bottom'>
                <span className='block font-medium'>{level.report}</span>
                <span className='block text-xs font-normal text-muted-foreground'>
                  {level.course}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {report.rows.map((row) => (
            <tr key={row.id} className='border-t'>
              <th scope='row' className='py-2 pr-3 font-medium'>
                {row.title}
              </th>
              {row.counts.map((count, index) => (
                <td
                  key={report.levels[index].stars}
                  className='py-2 pr-3 tabular-nums'
                >
                  {count}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <h3 className='mt-6 font-heading text-lg font-semibold'>
      {tx(DASHBOARD_TEXT.nextTitle, locale)}
    </h3>
    <ul className='mt-2 space-y-2 text-sm leading-6'>
      {report.next.map((look) => (
        <li key={look.id}>
          <span className='font-medium'>{look.subject}</span> : {look.action}{' '}
          {look.lesson && (
            <Link
              href={look.lesson.href}
              className='text-primary underline underline-offset-4 print:no-underline'
            >
              {look.lesson.label}
            </Link>
          )}
          <span className='block text-muted-foreground'>{look.detail}</span>
        </li>
      ))}
    </ul>

    <h3 className='mt-6 font-heading text-lg font-semibold'>
      {tx(DASHBOARD_TEXT.adultMarks, locale)}
    </h3>
    {report.marks.length === 0 ? (
      <p className='mt-2 text-sm'>{tx(DASHBOARD_TEXT.adultNoMarks, locale)}</p>
    ) : (
      <div className='mt-2 grid gap-4 sm:grid-cols-2'>
        {report.marks.map((list) => (
          <div key={list.id}>
            <p className='font-medium'>{list.title}</p>
            <ul className='mt-1 text-sm leading-6 text-muted-foreground'>
              {list.items.map((item) => (
                <li key={item.key}>
                  {item.date} : {item.mark}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    )}

    <p className='mt-6 max-w-[70ch] text-sm leading-6 text-muted-foreground'>
      {tx(DASHBOARD_TEXT.adultWhy, locale)}
    </p>
    <p className='mt-3 text-sm font-medium'>
      {tx(DASHBOARD_TEXT.adultSources, locale)}
    </p>
    <ul className='text-sm wrap-anywhere text-muted-foreground'>
      {report.sources.map((source) => (
        <li key={source.url}>
          {source.label} ({source.url})
        </li>
      ))}
    </ul>
    <button
      type='button'
      onClick={onPrint}
      className='mt-5 inline-flex min-h-10 items-center rounded-full border px-5 text-sm font-medium hover:bg-muted print:hidden'
    >
      {tx(DASHBOARD_TEXT.print, locale)}
    </button>
  </article>
)
