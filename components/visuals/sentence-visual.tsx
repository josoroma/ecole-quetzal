import { GRAMMAR_TAGS } from '@/lib/grammar/constants'
import { tx } from '@/lib/i18n/utils'
import type { SentenceVisualProps } from '@/lib/visuals/types'
import { cn } from '@/lib/utils'

/** A sentence cut into groups, each underlined and named in its colour. */
export const SentenceVisual = ({ visual, locale }: SentenceVisualProps) => (
  <p
    lang='fr'
    className='flex max-w-[66ch] flex-wrap items-start gap-x-1.5 gap-y-3 text-lg leading-7'
  >
    {visual.parts.map((part, index) =>
      part.tag ? (
        <span
          key={`${index}-${part.text}`}
          className='flex flex-col items-center'
        >
          <span
            className={cn(
              'rounded-lg px-1.5 font-medium',
              GRAMMAR_TAGS[part.tag].bg,
            )}
          >
            {part.text}
          </span>
          <span
            className={cn(
              'mt-1 h-0.5 w-full rounded-full',
              GRAMMAR_TAGS[part.tag].line,
            )}
          />
          <span
            className={cn(
              'mt-0.5 font-mono text-[11px] tracking-wide',
              GRAMMAR_TAGS[part.tag].text,
            )}
          >
            {tx(GRAMMAR_TAGS[part.tag].label, locale)}
          </span>
        </span>
      ) : (
        <span key={`${index}-${part.text}`}>{part.text}</span>
      ),
    )}
  </p>
)
