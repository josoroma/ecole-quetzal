import { InlineCheck } from '@/components/exercises/inline-check'
import { LabHost } from '@/components/labs/lab-host'
import { Callout } from '@/components/lesson/callout'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { ReadingBlock } from '@/components/lesson/reading-block'
import { RichInline } from '@/components/lesson/rich-inline'
import { RichText } from '@/components/lesson/rich-text'
import { StepsBlock } from '@/components/lesson/steps-block'
import { TableBlock } from '@/components/lesson/table-block'
import { VisualView } from '@/components/visuals/visual-view'
import type { BlockViewProps } from '@/lib/content/types'
import { UI } from '@/lib/i18n/constants'
import { tx } from '@/lib/i18n/utils'

/** Draws one block of a lesson section from its data. */
export const BlockView = ({ block, subject, locale }: BlockViewProps) => (
  <>
    {block.kind === 'text' && <RichText text={tx(block.body, locale)} />}
    {block.kind === 'list' && block.ordered && (
      <ol className='prose-lesson list-decimal space-y-1.5 pl-6 marker:text-muted-foreground'>
        {block.items.map((item, index) => (
          <li key={`i${index}`}>
            <RichInline text={tx(item, locale)} />
          </li>
        ))}
      </ol>
    )}
    {block.kind === 'list' && !block.ordered && (
      <ul className='prose-lesson list-disc space-y-1.5 pl-6 marker:text-muted-foreground'>
        {block.items.map((item, index) => (
          <li key={`i${index}`}>
            <RichInline text={tx(item, locale)} />
          </li>
        ))}
      </ul>
    )}
    {block.kind === 'callout' && (
      <Callout tone={block.tone} title={tx(block.title, locale)}>
        <RichText
          text={tx(block.body, locale)}
          className='text-[1rem] leading-7'
        />
      </Callout>
    )}
    {block.kind === 'steps' && (
      <FigureFrame
        kind={tx(UI.exampleKind, locale)}
        title={tx(block.title, locale)}
        subject={subject}
        className='max-w-3xl'
      >
        <StepsBlock block={block} locale={locale} />
      </FigureFrame>
    )}
    {block.kind === 'table' && <TableBlock block={block} locale={locale} />}
    {block.kind === 'visual' && (
      <FigureFrame
        kind={tx(UI.figureKind, locale)}
        title={tx(block.title, locale)}
        subject={subject}
        caption={block.caption ? tx(block.caption, locale) : undefined}
        className='max-w-3xl'
      >
        <VisualView
          visual={block.visual}
          locale={locale}
          className='px-5 pb-5'
        />
      </FigureFrame>
    )}
    {block.kind === 'lab' && (
      <FigureFrame
        kind={tx(UI.labKind, locale)}
        title={tx(block.title, locale)}
        subject={subject}
        caption={block.caption ? tx(block.caption, locale) : undefined}
        className='max-w-4xl'
      >
        <LabHost spec={block.lab} />
      </FigureFrame>
    )}
    {block.kind === 'check' && <InlineCheck exercise={block.exercise} />}
    {block.kind === 'reading' && (
      <FigureFrame
        kind={tx(UI.readingKind, locale)}
        title={block.title}
        subject={subject}
        className='max-w-3xl'
      >
        <ReadingBlock block={block} locale={locale} />
      </FigureFrame>
    )}
  </>
)
