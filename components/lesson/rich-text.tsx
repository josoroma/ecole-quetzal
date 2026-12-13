import { RichInline } from '@/components/lesson/rich-inline'
import type { RichTextProps } from '@/lib/rich-text/types'
import { splitParagraphs } from '@/lib/rich-text/utils'
import { cn } from '@/lib/utils'

/** Paragraphs of lesson text, with **gras** and *italique* rendered. */
export const RichText = ({ text, className }: RichTextProps) => (
  <div className={cn('prose-lesson', className)}>
    {splitParagraphs(text).map((paragraph) => (
      <p key={paragraph}>
        <RichInline text={paragraph} />
      </p>
    ))}
  </div>
)
