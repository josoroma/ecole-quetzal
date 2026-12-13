import Link from 'next/link'

import { FigureFrame } from '@/components/lesson/figure-frame'
import { DASHBOARD_TEXT } from '@/lib/dashboard/constants'
import type { MarksChartProps } from '@/lib/dashboard/types'
import { tx, localizePath } from '@/lib/i18n/utils'

/** The last evaluation marks out of 20, as a line and as a table. */
export const MarksChart = ({ chart, locale }: MarksChartProps) => (
  <FigureFrame
    kind={tx(DASHBOARD_TEXT.marksKind, locale)}
    title={tx(DASHBOARD_TEXT.marksTitle, locale)}
    caption={chart.isEmpty ? undefined : chart.caption}
  >
    {chart.isEmpty ? (
      <div className='px-5 pb-5'>
        <p className='max-w-[66ch] leading-7'>
          {tx(DASHBOARD_TEXT.marksEmpty, locale)}
        </p>
        <Link
          href={localizePath('/evaluations', locale)}
          className='mt-3 inline-flex min-h-10 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-primary/80'
        >
          {tx(DASHBOARD_TEXT.marksLink, locale)}
        </Link>
      </div>
    ) : (
      <>
        <div className='overflow-x-auto px-3 pb-3'>
          <svg
            viewBox={`0 0 ${chart.width} ${chart.height}`}
            role='img'
            aria-label={chart.label}
            className='mx-auto h-auto w-full max-w-md'
          >
            {chart.ticks.map((tick) => (
              <g key={tick.label}>
                <line
                  x1={chart.left}
                  x2={chart.right}
                  y1={tick.y}
                  y2={tick.y}
                  className='stroke-foreground/15'
                />
                <text
                  x={chart.tickX}
                  y={tick.labelY}
                  textAnchor='end'
                  className='fill-muted-foreground font-mono text-[10px]'
                >
                  {tick.label}
                </text>
              </g>
            ))}
            {chart.points.length > 1 && (
              <polyline
                points={chart.line}
                fill='none'
                strokeWidth={2.5}
                strokeLinejoin='round'
                className='stroke-primary'
              />
            )}
            {chart.points.map((point) => (
              <g key={point.key}>
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={5}
                  className='fill-primary stroke-card stroke-2'
                />
                <text
                  x={point.x}
                  y={point.labelY}
                  textAnchor='middle'
                  className='fill-foreground font-mono text-[10px]'
                >
                  {point.label}
                </text>
                <text
                  x={point.x}
                  y={chart.dateY}
                  textAnchor='middle'
                  className='fill-muted-foreground font-mono text-[9px]'
                >
                  {point.date}
                </text>
              </g>
            ))}
            <text
              x={chart.middle}
              y={chart.titleY}
              textAnchor='middle'
              className='fill-muted-foreground text-[10px]'
            >
              {tx(DASHBOARD_TEXT.marksAxisX, locale)}
            </text>
          </svg>
        </div>
        <details className='border-t px-5 py-3 text-sm'>
          <summary className='min-h-10 cursor-pointer py-2 font-medium'>
            {tx(DASHBOARD_TEXT.marksTable, locale)}
          </summary>
          <table className='w-full text-left'>
            <thead className='text-muted-foreground'>
              <tr>
                <th className='py-1 pr-3 font-medium'>
                  {tx(DASHBOARD_TEXT.colDate, locale)}
                </th>
                <th className='py-1 font-medium'>
                  {tx(DASHBOARD_TEXT.colMark, locale)}
                </th>
              </tr>
            </thead>
            <tbody>
              {chart.rows.map((row) => (
                <tr key={row.key} className='border-t'>
                  <td className='py-1 pr-3'>{row.date}</td>
                  <td className='py-1 tabular-nums'>{row.mark}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      </>
    )}
  </FigureFrame>
)
