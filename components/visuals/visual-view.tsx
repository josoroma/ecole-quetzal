import { AngleVisual } from '@/components/visuals/angle-visual'
import { BarsVisual } from '@/components/visuals/bars-visual'
import { ClockVisual } from '@/components/visuals/clock-visual'
import { ConjugationVisual } from '@/components/visuals/conjugation-visual'
import { CubesVisual } from '@/components/visuals/cubes-visual'
import { FractionVisual } from '@/components/visuals/fraction-visual'
import { GridVisual } from '@/components/visuals/grid-visual'
import { NumberLineVisual } from '@/components/visuals/number-line-visual'
import { PolygonVisual } from '@/components/visuals/polygon-visual'
import { RectangleVisual } from '@/components/visuals/rectangle-visual'
import { SentenceVisual } from '@/components/visuals/sentence-visual'
import { TableVisual } from '@/components/visuals/table-visual'
import { TimelineVisual } from '@/components/visuals/timeline-visual'
import { tx } from '@/lib/i18n/utils'
import type { VisualViewProps } from '@/lib/visuals/types'
import { cn } from '@/lib/utils'

/** Draws any static visual from its data. */
export const VisualView = ({ visual, locale, className }: VisualViewProps) => (
  <div className={cn('flex justify-center', className)}>
    {visual.kind === 'fraction' && (
      <FractionVisual
        numerator={visual.numerator}
        denominator={visual.denominator}
        shape={visual.shape}
      />
    )}
    {visual.kind === 'number-line' && (
      <NumberLineVisual visual={visual} locale={locale} />
    )}
    {visual.kind === 'grid' && (
      <GridVisual
        rows={visual.rows}
        cols={visual.cols}
        filled={visual.filled}
      />
    )}
    {visual.kind === 'angle' && (
      <AngleVisual degrees={visual.degrees} label={visual.label} />
    )}
    {visual.kind === 'clock' && (
      <ClockVisual hour={visual.hour} minute={visual.minute} />
    )}
    {visual.kind === 'rectangle' && (
      <RectangleVisual visual={visual} locale={locale} />
    )}
    {visual.kind === 'cubes' && (
      <CubesVisual
        length={visual.length}
        width={visual.width}
        height={visual.height}
      />
    )}
    {visual.kind === 'polygon' && <PolygonVisual shape={visual.shape} />}
    {visual.kind === 'bars' && <BarsVisual visual={visual} locale={locale} />}
    {visual.kind === 'picture' && (
      <span className='flex flex-col items-center gap-1'>
        <span aria-hidden className='text-7xl leading-none'>
          {visual.glyph}
        </span>
        {visual.label && (
          <span className='text-sm text-muted-foreground'>
            {tx(visual.label, locale)}
          </span>
        )}
      </span>
    )}
    {visual.kind === 'sentence' && (
      <SentenceVisual visual={visual} locale={locale} />
    )}
    {visual.kind === 'conjugation' && (
      <ConjugationVisual visual={visual} locale={locale} />
    )}
    {visual.kind === 'timeline' && (
      <TimelineVisual visual={visual} locale={locale} />
    )}
    {visual.kind === 'table' && <TableVisual visual={visual} locale={locale} />}
  </div>
)
