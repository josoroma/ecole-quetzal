import type { RichInlineProps } from '@/lib/rich-text/types'
import { parseInline } from '@/lib/rich-text/utils'

/** One line of text with its bold and italic runs. */
export const RichInline = ({ text }: RichInlineProps) => (
  <>
    {parseInline(text).map((run, index) =>
      run.style === 'strong' ? (
        <strong key={`${index}-${run.text}`}>{run.text}</strong>
      ) : run.style === 'em' ? (
        <em key={`${index}-${run.text}`}>{run.text}</em>
      ) : (
        <span key={`${index}-${run.text}`}>{run.text}</span>
      ),
    )}
  </>
)
