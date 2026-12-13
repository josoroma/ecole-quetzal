import { WritingPanel } from '@/components/writing/writing-panel'
import { tx } from '@/lib/i18n/utils'
import type { WritingSourceProps } from '@/lib/writing/types'
import { paragraphsOf } from '@/lib/writing/utils'
import { WRITING_TEXT } from '@/lib/writing/workshop/constants'

/** The French text the task starts from, with what it says in /es. */
export const WritingSource = ({ source, locale }: WritingSourceProps) => (
  <WritingPanel kind={tx(WRITING_TEXT.sourceKind, locale)} title={source.title}>
    <div
      lang='fr'
      className='max-w-[66ch] rounded-2xl bg-muted/50 px-4 py-4 text-[1.05rem] leading-8 [&>p+p]:mt-3'
    >
      {paragraphsOf(source.text).map((paragraph) => (
        <p key={paragraph}>{tx(paragraph, 'fr')}</p>
      ))}
    </div>
    {locale === 'es' && (
      <div className='mt-4 max-w-[66ch]'>
        <h3 className='text-sm font-semibold'>
          {tx(WRITING_TEXT.sourceGloss, locale)}
        </h3>
        <p className='mt-1 text-[0.95rem] leading-6 text-muted-foreground'>
          {source.gloss}
        </p>
      </div>
    )}
  </WritingPanel>
)
